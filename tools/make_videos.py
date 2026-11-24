"""Make the story videos, narrated in the same Chatterbox voice as Comet.

    python tools/make_videos.py record  [ids]   # record narration (Chatterbox + Whisper check), cached in tools/.video-cache
    python tools/make_videos.py sheet   [ids]   # preview frames as a contact sheet (no audio needed)
    python tools/make_videos.py render  [ids]   # new films  -> videos/<id>.mp4 + .jpg poster + .vtt captions
    python tools/make_videos.py revoice [ids]   # re-narrate the original Apollo and Sojourner videos

Scripts are in tools/video_scripts.py. Needs ffmpeg, node, and in this Python: playwright, faster-whisper,
num2words, soundfile, numpy, demucs (revoice only). The voice runs in its own environment (see narration.py).
After rendering, register each video in data/videos.js (one line, see videos/README.md).
"""
import functools, hashlib, http.server, json, os, shutil, socketserver, subprocess, sys, tempfile, threading

import numpy as np
import soundfile as sf

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import narration
from video_scripts import NEW, REVOICE, STATUS

ROOT = narration.ROOT
CACHE = os.path.join(ROOT, 'tools', '.video-cache')
VIDEOS = os.path.join(ROOT, 'videos')
SR, FPS = 24000, 24
TAIL = 0.25                      # silence the voice worker leaves after each line


def stories():
    js = "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.RR_STORIES))"
    return {s['id']: s for s in json.loads(subprocess.run(['node', '-e', js, os.path.join(ROOT, 'data', 'stories.js')],
                                                          capture_output=True, text=True, check=True).stdout)}


def clip_path(vid, text):
    return os.path.join(CACHE, vid, hashlib.sha1(text.encode()).hexdigest()[:12] + '.wav')


def lines_of(vid):
    return [l[2] for l in NEW[vid]['lines']] if vid in NEW else [l[1] for l in REVOICE[vid]['lines']]


def record(ids):
    rec = None
    for vid in ids:
        os.makedirs(os.path.join(CACHE, vid), exist_ok=True)
        for text in lines_of(vid):
            path = clip_path(vid, text)
            if os.path.exists(path):
                continue
            rec = rec or narration.Recorder(narration.DEFAULT_TTS)
            dur, score, takes = rec.record(text, path)
            print(f'  {vid}: {score:.2f} {takes} take(s) {dur:.1f}s  {text[:60]}', flush=True)


def duration(vid, text, draft=False):
    path = clip_path(vid, text)
    if os.path.exists(path):
        return sf.info(path).duration
    if draft:
        return len(text.split()) / 2.7 + TAIL
    raise SystemExit(f'{vid}: narration not recorded yet, run: make_videos.py record {vid}')


def timeline(vid, story, draft=False):
    """Scenes and their times: title, one card per line, Today, then the end card."""
    t, events, lines = 0.8, [], NEW[vid]['lines']
    for n, (kicker, card, text) in enumerate(lines):
        if n == len(lines) - 1:
            t += 0.35
        d = duration(vid, text, draft)
        kind = 'title' if n == 0 else 'today' if n == len(lines) - 1 else 'line'
        events.append({'kind': kind, 'n': n, 't0': round(t, 3), 't1': round(t + d - TAIL, 3), 'kicker': kicker, 'card': card, 'text': text})
        t += d + (0.6 if n == 0 else 0.3)
    events.append({'kind': 'end', 'n': len(lines), 't0': round(t + 0.3, 3), 't1': round(t + 3.3, 3)})
    return {'id': vid, 'title': story['title'], 'tagline': story['tagline'], 'world': story['world'],
            'status': STATUS[story['status']], 'kicker': lines[0][0], 'events': events, 'total': round(t + 3.3, 3)}


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    httpd = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
    httpd.daemon_threads = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{httpd.server_address[1]}/'


def film_page(pw, film):
    exe = os.environ.get('CHROMIUM_PATH')
    browser = pw.chromium.launch(**({'executable_path': exe} if exe else {}), args=['--ignore-gpu-blocklist'])
    page = browser.new_page(viewport={'width': 1280, 'height': 720}, device_scale_factor=1)
    page.goto(serve() + 'tools/film/film.html')
    page.evaluate('f => setup(f)', film)
    return browser, page


def ambient(total):
    """A calm, self-made space pad (open fifths with slow swells) so the films never use outside music."""
    t = np.arange(int(total * SR)) / SR
    pad = sum(a * np.sin(2 * np.pi * f * t) * (0.55 + 0.45 * np.sin(2 * np.pi * lfo * t + ph))
              for a, f, lfo, ph in [(.5, 110, .05, 0), (.32, 164.81, .07, 1), (.22, 220, .04, 2), (.1, 329.63, .09, 3), (.06, 440, .06, 4)])
    pad *= np.minimum(1, t / 2.0) * np.minimum(1, (total - t) / 2.5)
    return (pad / np.max(np.abs(pad)) * 0.035).astype(np.float32)


def soundtrack(vid, film):
    total = film['total']
    voice = np.zeros(int(total * SR) + SR, np.float32)
    for ev in film['events']:
        if ev['kind'] == 'end':
            continue
        a, sr = sf.read(clip_path(vid, ev['text']), dtype='float32')
        i = int(ev['t0'] * SR)
        voice[i:i + len(a)] += a[:len(voice) - i]
    voice = voice[:int(total * SR)]
    env = np.convolve(np.abs(voice), np.ones(int(.3 * SR)) / int(.3 * SR), mode='same')
    duck = 1 - 0.55 * np.minimum(1, env / 0.02)                 # music steps back while Comet speaks
    return voice + ambient(total) * duck


def vtt(cues, path):
    def ts(x):
        return f'{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{x % 60:06.3f}'
    with open(path, 'w', encoding='utf-8') as f:
        f.write('WEBVTT\n\n' + ''.join(f'{ts(a)} --> {ts(b)}\n{text}\n\n' for a, b, text in cues))


def render(ids):
    from playwright.sync_api import sync_playwright
    meta = stories()
    for vid in ids:
        film = timeline(vid, meta[vid])
        with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
            wav = os.path.join(tmp, 'audio.wav')
            sf.write(wav, soundtrack(vid, film), SR)
            out = os.path.join(VIDEOS, vid + '.mp4')
            ff = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                                   '-i', wav, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24', '-pix_fmt', 'yuv420p',
                                   '-af', 'loudnorm=I=-16:TP=-1.5', '-c:a', 'aac', '-b:a', '128k', '-ac', '2', '-movflags', '+faststart', '-shortest', out],
                                  stdin=subprocess.PIPE)
            browser, page = film_page(pw, film)
            n = int(film['total'] * FPS)
            for i in range(n):
                page.evaluate(f'seek({i / FPS})')
                ff.stdin.write(page.screenshot(type='jpeg', quality=92))
                if i % (FPS * 10) == 0:
                    print(f'\r  {vid}: {i}/{n} frames', end='', flush=True)
            ff.stdin.close(); ff.wait()
            title = film['events'][0]
            page.evaluate(f"seek({title['t0'] + 1.8})")
            page.screenshot(path=os.path.join(VIDEOS, vid + '.jpg'), type='jpeg', quality=72)
            browser.close()
        vtt([(e['t0'], e['t1'], e['text']) for e in film['events'] if e['kind'] != 'end'], os.path.join(VIDEOS, vid + '.vtt'))
        print(f'\r  {vid}: {film["total"]:.1f}s, {os.path.getsize(out) / 1e6:.1f} MB -> videos/{vid}.mp4')


def sheet(ids):
    from playwright.sync_api import sync_playwright
    meta = stories()
    for vid in ids:
        film = timeline(vid, meta[vid], draft=True)
        times = [e['t0'] + 1.2 for e in film['events']]
        with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
            browser, page = film_page(pw, film)
            for k, t in enumerate(times):
                page.evaluate(f'seek({t})'); page.screenshot(path=os.path.join(tmp, f'{k:02d}.jpg'), type='jpeg', quality=80)
            browser.close()
            cols = 4
            out = os.path.join(CACHE, vid + '-sheet.jpg')
            os.makedirs(CACHE, exist_ok=True)
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-framerate', '1', '-i', os.path.join(tmp, '%02d.jpg'),
                            '-vf', f'scale=480:-1,tile={cols}x{(len(times) + cols - 1) // cols}', '-frames:v', '1', out], check=True)
        print(f'  {vid}: {film["total"]:.0f}s (estimated) -> {out}')


def revoice(ids):
    for vid in ids:
        work = os.path.join(CACHE, vid)
        os.makedirs(work, exist_ok=True)
        original = os.path.join(work, 'original.mp4')           # always re-narrate from the untouched original
        if not os.path.exists(original):
            shutil.copy(os.path.join(VIDEOS, vid + '.mp4'), original)
        sep = os.path.join(work, 'htdemucs', 'mix')
        if not os.path.exists(os.path.join(sep, 'no_vocals.wav')):
            mix = os.path.join(work, 'mix.wav')
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', original, '-vn', '-ac', '2', '-ar', '44100', mix], check=True)
            subprocess.run([sys.executable, '-m', 'demucs', '--two-stems=vocals', '-n', 'htdemucs', '-o', work, mix], check=True)
        music, msr = sf.read(os.path.join(sep, 'no_vocals.wav'), dtype='float32')
        old_voice, _ = sf.read(os.path.join(sep, 'vocals.wav'), dtype='float32')
        total = len(music) / msr
        lines = REVOICE[vid]['lines']
        voice = np.zeros(len(music), np.float32)
        cues, shift = [], 0.0
        for k, (start, text) in enumerate(lines):
            start = max(start, shift)
            end_by = (lines[k + 1][0] if k + 1 < len(lines) else total - 0.3) - 0.12
            a, _ = sf.read(clip_path(vid, text), dtype='float32')
            a = a[:max(1, len(a) - int(TAIL * SR))]
            fit = (len(a) / SR) / max(0.5, end_by - start)
            if fit > 1:                                         # speed up a little to fit the original timing
                with tempfile.TemporaryDirectory() as tmp:
                    sf.write(f'{tmp}/a.wav', a, SR)
                    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f'{tmp}/a.wav', '-filter:a', f'atempo={min(fit, 1.3):.3f}', f'{tmp}/b.wav'], check=True)
                    a, _ = sf.read(f'{tmp}/b.wav', dtype='float32')
            a = np.interp(np.arange(int(len(a) * msr / SR)) * SR / msr, np.arange(len(a)), a).astype(np.float32)
            i = int(start * msr)
            seg = a[:len(voice) - i]
            voice[i:i + len(seg)] += seg
            cues.append((start, start + len(a) / msr, text))
            shift = start + len(a) / msr + 0.1
            print(f'  {vid}: line {k + 1} at {start:5.2f}s, {len(a) / msr:4.1f}s' + (f' (sped up x{min(fit, 1.3):.2f})' if fit > 1 else ''))
        # match the original voice-to-music balance
        speech = lambda x: np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2))
        voice *= speech(old_voice.mean(axis=1)) / speech(voice)
        mixdown = music + voice[:, None]
        peak = np.max(np.abs(mixdown))
        if peak > 0.98:
            mixdown *= 0.98 / peak
        with tempfile.TemporaryDirectory() as tmp:
            sf.write(f'{tmp}/mix.wav', mixdown, msr)
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', original, '-i', f'{tmp}/mix.wav', '-map', '0:v', '-map', '1:a',
                            '-c:v', 'copy', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', os.path.join(VIDEOS, vid + '.mp4')], check=True)
        if REVOICE[vid]['captions']:
            vtt(cues, os.path.join(VIDEOS, vid + '.vtt'))
        print(f'  {vid}: re-narrated -> videos/{vid}.mp4')


if __name__ == '__main__':
    cmd, ids = sys.argv[1], sys.argv[2:]
    if not ids:
        ids = list(REVOICE) if cmd == 'revoice' else list(NEW) if cmd in ('render', 'sheet') else list(NEW) + list(REVOICE)
    {'record': record, 'render': render, 'sheet': sheet, 'revoice': revoice}[cmd](ids)
