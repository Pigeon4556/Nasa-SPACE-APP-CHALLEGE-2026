"""Make the 30-second trailer (videos/trailer.mp4): stills of the real site, gently zoomed, with Chatterbox narration.

    python tools/make_trailer.py

Same environments as make_videos.py. Shots are captured from the local site with Playwright.
"""
import os, subprocess, sys, tempfile

import numpy as np
import soundfile as sf

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import narration
import make_videos as mv

ROOT, SR = narration.ROOT, 24000
SHOTS = [  # (what to capture, narration)
    ('hero', 'Thirteen machines are still out there, on the Moon, on Mars, and drifting through deep space.'),
    ('globe', 'Rocket Raccoons shows you where each one rests,'),
    ('reading', 'and lets every machine tell its own story, read aloud by Comet, our raccoon astronaut.'),
    ('film', 'Watch how each one worked,'),
    ('photo', 'see the real NASA photo,'),
    ('quiz', 'and earn an explorer badge in the Mission check.'),
    ('end', 'Every fact comes from NASA. Every machine is still waiting. Come and listen.'),
]


def capture(base, tmp):
    from playwright.sync_api import sync_playwright
    exe = os.environ.get('CHROMIUM_PATH')
    paths = {}
    with sync_playwright() as pw:
        b = pw.chromium.launch(**({'executable_path': exe} if exe else {}))
        ctx = b.new_context(viewport={'width': 1280, 'height': 720}, reduced_motion='reduce')
        pg = ctx.new_page(); pg.set_default_timeout(20000)
        hide = "document.querySelectorAll('#bot,#bub,#snd,#voice,#robot,#botshow').forEach(e => e.style.visibility = 'hidden')"
        def shot(name):
            pg.evaluate(hide); print('  shot', name, flush=True); pg.wait_for_timeout(400); paths[name] = f'{tmp}/{name}.png'; pg.screenshot(path=paths[name])
        pg.goto(base); pg.wait_for_timeout(2500); shot('hero')
        pg.click('.tabs button[data-w=mars]'); pg.locator('#worlds .worlds').scroll_into_view_if_needed(); pg.evaluate('scrollBy(0, -60)')
        pg.hover('#sites .site >> nth=0'); pg.wait_for_timeout(500); shot('globe')
        pg.goto(base + '#spirit-opportunity'); pg.wait_for_timeout(1200)
        pg.evaluate("""() => { const p = document.querySelectorAll('#story .story-copy p')[3]; p.scrollIntoView({block: 'center'});
            const ws = p.innerHTML.split(' '); p.innerHTML = ws.map((w, i) => i === 14 ? '<span class="w on">' + w + '</span>' : w).join(' ') }""")
        shot('reading')
        pg.goto(base + '#viking-landers'); pg.wait_for_timeout(800)
        pg.evaluate("document.querySelector('#story video').scrollIntoView({block: 'center'})")
        pg.evaluate("""async () => { const v = document.querySelector('#story video'); v.muted = true; v.preload = 'auto'; v.removeAttribute('poster');
            const wait = (ev) => new Promise(r => { v.addEventListener(ev, r, {once: true}); setTimeout(r, 8000) });
            if (v.readyState < 1) { const m = wait('loadedmetadata'); v.load(); await m }
            const s = wait('seeked'); v.currentTime = 20; await s }""")
        pg.wait_for_timeout(600); shot('film')
        pg.goto(base + '#surveyor-landers'); pg.wait_for_timeout(800)
        pg.locator('#story .photo').scroll_into_view_if_needed(); pg.evaluate('scrollBy(0, 160)'); pg.wait_for_timeout(1200); shot('photo')
        pg.goto(base + '#ingenuity-helicopter'); pg.wait_for_timeout(800)
        pg.locator('.quiz').scroll_into_view_if_needed(); pg.evaluate('scrollBy(0, 200)')
        ok = pg.evaluate('window.RR_STORIES.find(s => s.id === "ingenuity-helicopter").quiz.ok')
        pg.locator('.quiz-a button').nth(ok).click(); pg.wait_for_timeout(300); shot('quiz')
        pg.goto(base + 'tools/film/film.html')
        pg.evaluate("f => setup(f)", {'id': 'pioneer-10', 'title': '', 'tagline': '', 'world': 'deep', 'status': '', 'kicker': '',
                                      'events': [{'kind': 'title', 't0': -9, 't1': -8}, {'kind': 'end', 't0': 0, 't1': 9}], 'total': 9})
        pg.evaluate('seek(4)'); pg.wait_for_timeout(300); paths['end'] = f'{tmp}/end.png'; pg.screenshot(path=paths['end'])
        b.close()
    return paths


def main():
    os.makedirs(os.path.join(mv.CACHE, 'trailer'), exist_ok=True)
    rec = None
    clips = []
    for name, text in SHOTS:
        path = mv.clip_path('trailer', text)
        if not os.path.exists(path):
            rec = rec or narration.Recorder(narration.DEFAULT_TTS)
            print(' ', rec.record(text, path)[:2], text)
        clips.append(sf.read(path, dtype='float32')[0])
    with tempfile.TemporaryDirectory() as tmp:
        stills = capture(mv.serve(), tmp)
        lead, gap, fade = 0.5, 0.15, 0.5
        durs = [len(c) / SR + gap for c in clips]
        durs[0] += lead; durs[-1] += 1.6
        voice = np.zeros(int((sum(durs) + 1) * SR), np.float32)
        t = lead
        for k, c in enumerate(clips):
            voice[int(t * SR):int(t * SR) + len(c)] += c
            t += len(c) / SR + gap
        total = sum(durs)
        voice = voice[:int(total * SR)]
        env = np.convolve(np.abs(voice), np.ones(int(.3 * SR)) / int(.3 * SR), mode='same')
        sf.write(f'{tmp}/a.wav', voice + mv.ambient(total) * 1.6 * (1 - 0.5 * np.minimum(1, env / 0.02)), SR)
        # each still: slow zoom in, then cross-fade into the next
        inputs, filters = [], []
        for k, (name, _) in enumerate(SHOTS):
            d = durs[k] + (fade if k < len(SHOTS) - 1 else 0)
            frames = int(d * 30)
            inputs += ['-loop', '1', '-framerate', '30', '-t', f'{d:.3f}', '-i', stills[name]]
            filters.append(f"[{k}:v]scale=1600:900,zoompan=z='1+0.06*on/{frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1280x720:fps=30,setsar=1[v{k}]")
        chain = '[v0]'
        for k in range(1, len(SHOTS)):
            off = sum(durs[:k])
            filters.append(f'{chain}[v{k}]xfade=transition=fade:duration={fade}:offset={off:.3f}[x{k}]')
            chain = f'[x{k}]'
        out = os.path.join(ROOT, 'videos', 'trailer.mp4')
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *inputs, '-i', f'{tmp}/a.wav', '-filter_complex', ';'.join(filters),
                        '-map', chain, '-map', f'{len(SHOTS)}:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-pix_fmt', 'yuv420p',
                        '-af', 'loudnorm=I=-16:TP=-1.5', '-c:a', 'aac', '-b:a', '128k', '-ac', '2', '-movflags', '+faststart', '-shortest', out], check=True)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', stills['hero'], '-vf', 'scale=1280:-2', '-q:v', '6',
                        os.path.join(ROOT, 'videos', 'trailer.jpg')], check=True)
        cues, t = [], lead
        for (name, text), c in zip(SHOTS, clips):
            cues.append((t, t + len(c) / SR - 0.25, text)); t += len(c) / SR + gap
        mv.vtt(cues, os.path.join(ROOT, 'videos', 'trailer.vtt'))
    print(f'videos/trailer.mp4: {total:.1f}s')


if __name__ == '__main__':
    main()
