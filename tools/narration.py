"""Record Comet's narration with Chatterbox, the same local AI voice as the YouTube channels.

Every phrase Comet can say (tour lines, story paragraphs, prompts, Pioneer's film) is collected from the
live page, recorded once into audio/<key>.mp3 and listed in audio/manifest.js. The page plays these
recordings and falls back to the browser voice for any phrase that has none. Every take is checked with
Whisper and re-recorded with a new seed (up to 4 takes) when words come out wrong.

Two Python environments are used, so nothing gets installed into the YouTube pipeline:
  * this script's own: playwright, faster-whisper, num2words, soundfile
  * the voice's: --tts-python, e.g. ~/yt/Mathezmatics/Studio/pipeline/tts/chatterbox-env/bin/python

Run after editing story text (only new or changed phrases are recorded; unused clips are deleted):
    python tools/narration.py --tts-python ~/yt/Mathezmatics/Studio/pipeline/tts/chatterbox-env/bin/python
Needs ffmpeg. Set CHROMIUM_PATH to use an installed Chromium.
"""
import argparse, difflib, functools, http.server, json, os, re, socketserver, subprocess, sys, tempfile, threading

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = os.path.join(ROOT, 'audio')
MANIFEST = os.path.join(AUDIO, 'manifest.js')
WORKER = os.path.join(ROOT, 'tools', 'tts_worker.py')
DEFAULT_TTS = os.path.expanduser('~/yt/Mathezmatics/Studio/pipeline/tts/chatterbox-env/bin/python')
TAKES, GOOD = 4, 0.88

UNITS = {'km/h': 'kilometers per hour', 'mph': 'miles per hour', 'km': 'kilometers', 'kg': 'kilograms',
         'cm': 'centimeters', 'kPa': 'kilopascals', 'psi': 'P S I', 'lb': 'pounds', 'mi': 'miles',
         'ft': 'feet', 'in': 'inches', 'm': 'meters'}
SINGULAR = {'kilometers': 'kilometer', 'kilograms': 'kilogram', 'centimeters': 'centimeter', 'pounds': 'pound',
            'miles': 'mile', 'feet': 'foot', 'inches': 'inch', 'meters': 'meter'}
MONTHS = 'January|February|March|April|May|June|July|August|September|October|November|December'


def numbers_in_words(t):
    """Chatterbox garbles digits; say them as words ("July twentieth, nineteen sixty-nine")."""
    from num2words import num2words
    t = re.sub(rf'\b({MONTHS}) (\d{{1,2}}), (\d{{4}})\b',
               lambda m: f'{m.group(1)} {num2words(int(m.group(2)), to="ordinal")}, {num2words(int(m.group(3)), to="year")}', t)
    t = re.sub(rf'\b({MONTHS}) (\d{{4}})\b', lambda m: f'{m.group(1)} {num2words(int(m.group(2)), to="year")}', t)
    t = re.sub(r'\b(?:in|of|by|until|since|around|from|to) (1[6-9]\d\d|20\d\d)\b',
               lambda m: m.group(0)[:-4] + num2words(int(m.group(1)), to='year'), t)
    t = re.sub(r'\b(1[6-9]\d\d|20[0-2]\d)\b(?![,.]\d)', lambda m: num2words(int(m.group(1)), to='year'), t)
    t = re.sub(r'(\d[\d,]*)\.(\d+)', lambda m: num2words(int(m.group(1).replace(',', ''))) + ' point ' +
               ' '.join(num2words(int(d)) for d in m.group(2)), t)
    t = re.sub(r'\d[\d,]*', lambda m: num2words(int(m.group(0).replace(',', ''))), t)
    return t


def spoken(text):
    """How a phrase should sound: units as words, conversions as an aside, numbers as words, no symbols."""
    t = text.replace('—', ', ').replace('–', ' to ').replace('’', "'").replace('‘', "'")
    t = t.replace('“', '"').replace('”', '"').replace('&', 'and')
    t = re.sub(r'\bKepler-22b\b', 'Kepler twenty-two b', t)
    t = re.sub(r'\bK2\b', 'K two', t)
    t = re.sub(r'\b3D\b', 'three D', t)
    t = re.sub(r'\s*°\s*C\b', ' degrees Celsius', t)
    t = re.sub(r'\s*°\s*F\b', ' degrees Fahrenheit', t)
    t = t.replace('°', ' degrees')

    def unit(m):
        num, word = m.group(1), UNITS[m.group(2)]
        return f'{num} {SINGULAR.get(word, word) if num == "1" else word}'
    t = re.sub(r'(\d[\d,.]*)\s?(km/h|mph|km|kg|cm|kPa|psi|lb|mi|ft|in|m)\b', unit, t)
    t = re.sub(r'\s*\(([^)]*)\)', r', or \1,', t)          # "1.8 kilograms (4 pounds)" -> "1.8 kilograms, or 4 pounds,"
    t = re.sub(r',\s*([,.!?;:])', r'\1', t)
    return re.sub(r'\s+', ' ', numbers_in_words(t)).strip()


def _words(t):
    return re.sub(r"[^a-z' ]+", ' ', numbers_in_words(t).lower().replace('-', ' ')).split()


def similarity(expected, heard):
    return difflib.SequenceMatcher(None, _words(expected), _words(heard)).ratio()


class Worker:
    """A model in its own process and environment, one JSON line in, one JSON line out."""
    def __init__(self, python, engine):
        self.p = subprocess.Popen([python, WORKER, engine], stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True,
                                  stderr=open(os.path.join(tempfile.gettempdir(), 'rr-tts-worker.log'), 'a'))
        if not self._reply().get('ready'):
            raise RuntimeError('voice worker failed to start (see rr-tts-worker.log in the temp folder)')

    def _reply(self):
        while True:
            line = self.p.stdout.readline()
            if not line:
                raise RuntimeError('voice worker stopped (see rr-tts-worker.log in the temp folder)')
            if line.startswith('{'):
                return json.loads(line)

    def say(self, text, out, seed):
        self.p.stdin.write(json.dumps({'text': text, 'out': out, 'seed': seed}) + '\n'); self.p.stdin.flush()
        return self._reply()['duration']


class Recorder:
    """Records a line, checks it with Whisper and retakes it until it is clean (or keeps the best take)."""
    def __init__(self, tts_python, engine='chatterbox', check=True):
        self.worker = Worker(tts_python, engine)
        self.asr = None
        if check:
            from faster_whisper import WhisperModel
            self.asr = WhisperModel('small.en', device='cpu', compute_type='int8')

    def heard(self, wav):
        import numpy as np
        pcm = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', wav, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'],
                             capture_output=True, check=True).stdout
        segs, _ = self.asr.transcribe(np.frombuffer(pcm, np.float32), beam_size=1, language='en')
        return ' '.join(s.text for s in segs)

    def record(self, text, out_wav, seed=0):
        """Returns (duration, score, takes). out_wav holds the best take."""
        say = spoken(text)
        best = None
        for take in range(TAKES if self.asr else 1):
            tmp = out_wav + f'.take{take}.wav'
            dur = self.worker.say(say, tmp, seed + take)
            score = similarity(say, self.heard(tmp)) if self.asr else 1.0
            if best is None or score > best[1]:
                best = (dur, score, tmp)
            if score >= GOOD:
                break
        os.replace(best[2], out_wav)
        for f in os.listdir(os.path.dirname(out_wav)):
            if f.startswith(os.path.basename(out_wav) + '.take'):
                os.remove(os.path.join(os.path.dirname(out_wav), f))
        return best[0], best[1], take + 1


def collect_phrases():
    from playwright.sync_api import sync_playwright

    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    httpd = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
    httpd.daemon_threads = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{httpd.server_address[1]}/'
    found = {}
    with sync_playwright() as p:
        exe = os.environ.get('CHROMIUM_PATH')
        browser = p.chromium.launch(**({'executable_path': exe} if exe else {}))
        page = browser.new_page()
        page.goto(base); page.wait_for_timeout(500)
        for h in [''] + page.evaluate('window.RR_STORIES.map(s => s.id)'):
            page.goto(base + ('#' + h if h else '')); page.wait_for_timeout(400)
            for o in page.evaluate('window.RRComet.lines()'):
                found[o['key']] = o['text']
        browser.close()
    httpd.shutdown()
    return found


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--tts-python', default=DEFAULT_TTS, help='Python of an environment with Chatterbox installed')
    ap.add_argument('--engine', default='chatterbox', choices=['chatterbox', 'kokoro'])
    ap.add_argument('--force', action='store_true', help='re-record every phrase')
    ap.add_argument('--no-check', action='store_true', help='skip the Whisper check (faster, not recommended)')
    args = ap.parse_args()

    phrases = collect_phrases()
    print(f'{len(phrases)} phrases on the site')
    os.makedirs(AUDIO, exist_ok=True)
    old, old_engine = {}, None
    if os.path.exists(MANIFEST):
        src = open(MANIFEST, encoding='utf-8').read()
        m = re.search(r'engine: (\S+)', src)
        old_engine = m and m.group(1)
        old = json.loads(re.search(r'window\.RR_AUDIO\s*=\s*(\{.*\});', src, re.S).group(1))
    keep = old_engine == args.engine and not args.force
    progress_file = os.path.join(AUDIO, '.progress.json')     # survives an interrupted run
    progress = json.load(open(progress_file)) if os.path.exists(progress_file) and not args.force else {}
    progress = {k: v for k, v in progress.items() if v.get('engine') == args.engine}
    if not keep:
        old = {}
    for k, v in progress.items():
        old[k] = v['duration']
    todo = [k for k in phrases if not (k in old and os.path.exists(os.path.join(AUDIO, k + '.mp3')))]
    print(f'{len(todo)} to record with {args.engine}')

    durations = {k: old[k] for k in phrases if k in old and k not in todo}
    weak = []
    if todo:
        rec = Recorder(args.tts_python, args.engine, check=not args.no_check)
        with tempfile.TemporaryDirectory() as tmp:
            for n, k in enumerate(todo, 1):
                wav = os.path.join(tmp, k + '.wav')
                dur, score, takes = rec.record(phrases[k], wav)
                subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-b:a', '48k',
                                os.path.join(AUDIO, k + '.mp3')], check=True)
                durations[k] = round(dur, 2)
                progress[k] = {'engine': args.engine, 'duration': durations[k]}
                json.dump(progress, open(progress_file, 'w'))
                if score < GOOD:
                    weak.append((score, phrases[k]))
                print(f'  {n}/{len(todo)}  {score:.2f}  {takes} take(s)  {phrases[k][:60]}', flush=True)

    for f in os.listdir(AUDIO):                               # drop clips no phrase uses any more
        if f.endswith('.mp3') and f[:-4] not in phrases:
            os.remove(os.path.join(AUDIO, f))
    with open(MANIFEST, 'w', encoding='utf-8') as fh:
        fh.write(f'/* Comet narration: recorded phrase -> seconds. Generated by tools/narration.py, do not edit.\n'
                 f'   engine: {args.engine} */\n')
        fh.write('window.RR_AUDIO=' + json.dumps(dict(sorted(durations.items())), separators=(',', ':')) + ';\n')
    if os.path.exists(progress_file):
        os.remove(progress_file)
    total = sum(os.path.getsize(os.path.join(AUDIO, k + '.mp3')) for k in durations)
    print(f'audio/: {len(durations)} clips, {sum(durations.values()) / 60:.1f} min, {total / 1e6:.1f} MB')
    for score, text in sorted(weak):
        print(f'  check by ear ({score:.2f}): {text}')


if __name__ == '__main__':
    sys.exit(main())
