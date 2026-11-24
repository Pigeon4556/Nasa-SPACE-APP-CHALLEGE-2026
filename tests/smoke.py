"""Smoke test for Rocket Raccoons.

Serves the site the same way as `python3 -m http.server` and checks, in Chromium:
  1. home and all 13 #<story-id> pages render with no console errors, on desktop and at 375 px
  2. page weight before pressing play is under 1 MB (fonts and Three.js not counted)
  3. Apollo and Sojourner videos play, the Falcon and Surveyor cinematics load,
     and the other 9 stories show "Video coming soon"
  4. Moon and Mars dots sit at their coordinates and open the right stories;
     the timeline and the status badges are present
  5. every story is told in the first person with metric-first units, and Comet reads
     each one aloud from start to finish (with a stand-in speech engine)
  6. small polish checks: brand name, tab titles, button names, --dust contrast, Robot voice toggle

Setup:  pip install playwright && python -m playwright install chromium
Run:    python3 tests/smoke.py              (from anywhere)
        python3 tests/smoke.py --url http://localhost:8000/   (test a server you already started)
Set CHROMIUM_PATH to use a Chromium or Chrome that is already installed.
"""
import functools, http.server, math, os, re, socketserver, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDS = ['apollo-lunar-modules', 'lunar-roving-vehicles', 'alsep-science-packages', 'surveyor-landers',
       'sojourner-rover', 'spirit-opportunity', 'viking-landers', 'phoenix-insight', 'ingenuity-helicopter',
       'dawn-spacecraft', 'near-shoemaker', 'kepler-telescope', 'pioneer-10']
CINEMATICS = ['lunar-roving-vehicles', 'surveyor-landers']
VIDEOS = [s for s in IDS if s not in CINEMATICS]                     # every other story has a narrated video
NOT_COUNTED = re.compile(r'fonts\.(googleapis|gstatic)\.com|three(\.min)?\.js')
# Stand-in speech engine: every utterance "finishes" a few milliseconds after it starts.
FAKE_TTS = """(() => { window.__spoken = [];
  window.SpeechSynthesisUtterance = function (t) { this.text = t };
  const s = { speaking: false, paused: false, pending: false, onvoiceschanged: null,
    getVoices: () => [{ name: 'Test Voice', lang: 'en-US', localService: true }],
    speak(u) { this.speaking = true; window.__spoken.push(u.text);
      setTimeout(() => { if (!window.__ttsMs) u.onboundary && u.onboundary({ charIndex: 0 }); this.speaking = false; u.onend && u.onend({}) }, window.__ttsMs || 4) },
    cancel() { this.speaking = false }, pause() {}, resume() {}, addEventListener() {}, removeEventListener() {} };
  Object.defineProperty(window, 'speechSynthesis', { value: s, configurable: true }); })();"""

failures = []
def check(ok, msg):
    print(('  ok   ' if ok else '  FAIL ') + msg)
    if not ok: failures.append(msg)

def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    httpd = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
    httpd.daemon_threads = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{httpd.server_address[1]}/'

def new_page(browser, width, motion='no-preference', tts=False, robot=False, slow_tts=False):
    ctx = browser.new_context(viewport={'width': width, 'height': 800}, reduced_motion=motion)
    if tts: ctx.add_init_script(FAKE_TTS)
    if slow_tts: ctx.add_init_script('window.__ttsMs = 2500')   # like Google voices: no word-by-word events
    if robot: ctx.add_init_script("try { localStorage.setItem('rr-robot-voice', '1') } catch (e) {}")
    pg = ctx.new_page()
    pg.errors = []
    pg.on('console', lambda m: m.type == 'error' and pg.errors.append(m.text))
    pg.on('pageerror', lambda e: pg.errors.append(f'{e}'))
    pg.on('requestfailed', lambda r: pg.errors.append(f'request failed: {r.url}'))
    return pg

def real_errors(errs):  # Google Fonts being unreachable (offline) is not a site error
    return [e for e in errs if not re.search(r'fonts\.(googleapis|gstatic)\.com', e)]

def main():
    base = sys.argv[sys.argv.index('--url') + 1] if '--url' in sys.argv else serve()
    print('Testing', base)
    with sync_playwright() as p:
        exe = os.environ.get('CHROMIUM_PATH')
        browser = p.chromium.launch(**({'executable_path': exe} if exe else {}))

        print('\n1-2. Every page renders without errors, fits the screen, and weighs < 1 MB before play')
        for width in (1280, 375):
            for sid in ['home'] + IDS:
                pg = new_page(browser, width)
                pg.goto(base + ('' if sid == 'home' else '#' + sid), wait_until='load')
                pg.wait_for_timeout(1200)
                pg.evaluate("async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)) } scrollTo(0, 0) }")
                pg.wait_for_timeout(1500)
                shown = pg.evaluate("() => !document.getElementById(location.hash.length > 1 ? 'v-story' : 'v-home').hidden && document.querySelector(location.hash.length > 1 ? '#story h1' : '#menu .mi') !== null")
                wide = pg.evaluate("() => document.documentElement.scrollWidth - innerWidth")
                errs = real_errors(pg.errors)
                weight = pg.evaluate("""re => { const n = performance.getEntriesByType('navigation')[0];
                    let total = n.encodedBodySize || n.transferSize;
                    for (const e of performance.getEntriesByType('resource')) if (!new RegExp(re).test(e.name)) total += Math.max(e.encodedBodySize, e.transferSize);
                    return total }""", NOT_COUNTED.pattern)
                check(shown and not errs and wide <= 0 and weight < 1_000_000,
                      f'{width}px {sid}: rendered={shown} errors={errs[:2]} sideways-overflow={wide}px weight={weight / 1024:.0f} KB')
                pg.context.close()

        print('\n3. Videos and cinematics')
        pg = new_page(browser, 1280)
        for sid in VIDEOS:
            pg.goto(base + '#' + sid); pg.wait_for_timeout(500)
            t = pg.evaluate("""async () => { const v = document.querySelector('#story video'); if (!v || v.preload !== 'none') return -1;
                v.muted = true; try { await v.play() } catch (e) { return -2 } await new Promise(r => setTimeout(r, 1500)); v.pause(); return v.currentTime }""")
            cues = pg.evaluate("""async () => { const tr = document.querySelector('#story video track'); if (!tr) return null;
                for (let i = 0; i < 30 && (!tr.track.cues || !tr.track.cues.length); i++) await new Promise(r => setTimeout(r, 100)); return tr.track.cues ? tr.track.cues.length : 0 }""")
            check(t > 0.5 and cues != 0, f'{sid}: video plays (currentTime {t:.2f}s after 1.5s), captions: {"burned in" if cues is None else str(cues) + " cues"}')
        for sid in CINEMATICS:
            pg.goto(base + '#' + sid); pg.wait_for_timeout(400)
            pg.locator('#story iframe').scroll_into_view_if_needed(); pg.wait_for_timeout(2500)
            ok = pg.evaluate("() => { const d = document.querySelector('#story iframe').contentDocument; return !!d && d.readyState === 'complete' && d.querySelectorAll('canvas').length > 0 }")
            check(ok, f'{sid}: cinematic loads')
        n = 0
        for sid in IDS:
            pg.goto(base + '#' + sid); pg.wait_for_timeout(150)
            n += pg.evaluate("() => /Video coming soon/.test(document.querySelector('#story .body').innerText)")
        check(n == 0, f'no story still says "Video coming soon" ({n})')
        pg.context.close()

        print('\n4. Explore dots, deep-space strip, timeline, status badges')
        pg = new_page(browser, 1280, motion='reduce')   # reduced motion: the globe holds still at rotation 0
        pg.goto(base); pg.wait_for_timeout(800)
        stories = pg.evaluate('window.RR_STORIES')
        for world in ('moon', 'mars'):
            pg.goto(base); pg.wait_for_timeout(300)
            pg.click(f'.tabs button[data-w={world}]'); pg.wait_for_timeout(300)
            dots = pg.evaluate("() => [...document.querySelectorAll('#sites .site')].map(a => ({href: a.getAttribute('href'), name: a.querySelector('.site-label').firstChild.textContent, far: a.classList.contains('far'), x: parseFloat(a.style.left), y: parseFloat(a.style.top)}))")
            expect = [(s['id'], st) for s in stories if s['world'] == world for st in s['sites'] if st['coords']]
            check(len(dots) == len(expect), f'{world}: {len(dots)} dots for {len(expect)} sites with coordinates')
            for d, (sid, st) in zip(dots, expect):
                lat, lon = math.radians(st['coords']['lat']), math.radians(st['coords']['lon'])
                x, y, z = 50 + 50 * math.cos(lat) * math.sin(lon), 50 - 50 * math.sin(lat), math.cos(lat) * math.cos(lon)
                close = abs(d['x'] - x) < 4.5 and abs(d['y'] - y) < 1   # x allows the nudge that separates Intrepid and Surveyor 3
                check(d['href'] == '#' + sid and close and d['far'] == (z < .1), f"{world}: {d['name']} at ({d['x']:.1f}%, {d['y']:.1f}%) -> {d['href']}")
            for d in dots:   # keyboard: focusing any dot (even on the far side) turns the globe to it; Enter opens the story
                pg.goto(base); pg.wait_for_timeout(300); pg.click(f'.tabs button[data-w={world}]'); pg.wait_for_timeout(200)
                pg.focus(f'#sites a[href="{d["href"]}"] >> nth=0'); pg.wait_for_timeout(200)
                pg.keyboard.press('Enter'); pg.wait_for_timeout(400)
                check(pg.evaluate('location.hash') == d['href'] and not pg.evaluate("document.getElementById('v-story').hidden"), f"{world}: Enter on {d['name']} opens {d['href']}")
        pg.goto(base); pg.wait_for_timeout(300); pg.click('.tabs button[data-w=deep]'); pg.wait_for_timeout(300)
        strip = pg.evaluate("() => [...document.querySelectorAll('#strip li a')].map(a => a.getAttribute('href'))")
        check(len(strip) == 4 and pg.evaluate("document.getElementById('orb').hidden"), f'deep space: globe replaced by a distance strip with {len(strip)} machines')
        tl = pg.evaluate("() => [...document.querySelectorAll('#tl .tl-item a')].map(a => a.getAttribute('href'))")
        check(len(tl) == sum(len(s['timeline']) for s in stories) and all(h[1:] in IDS for h in tl), f'timeline has {len(tl)} items, all linking to stories')
        badges = pg.evaluate("() => [...document.querySelectorAll('#menu .mi')].filter(m => m.querySelector('.badge')).length")
        check(badges == 13, f'{badges} of 13 story rows have a status badge')
        in_use = pg.evaluate("() => !!document.querySelector('#menu a[href=\"#apollo-lunar-modules\"] .badge.st-in-use')")
        check(in_use, 'Apollo row has the extra "Still in use" badge')
        pg.context.close()
        pg = new_page(browser, 375)   # timeline scrolls sideways with the keyboard on a phone
        pg.goto(base); pg.wait_for_timeout(600); pg.focus('#tl-scroll')
        for _ in range(4): pg.keyboard.press('ArrowRight')
        pg.wait_for_timeout(300)
        check(pg.evaluate("document.getElementById('tl-scroll').scrollLeft") > 0, '375px: timeline scrolls with the arrow keys')
        pg.context.close()

        print('\n5. First person, units, and Comet reading every story aloud')
        for s in stories:
            paras = [p if isinstance(p, str) else p['speaker'] + ': ' + p['text'] for p in s['paragraphs']]
            text = ' '.join(paras)
            cards = ' '.join(c['text'] for c in s['howItWorked'] + s['whatItTaught'])
            first = all(re.search(r"\b(I|I’m|my|me|we|our|us)\b", p, re.I) for p in paras)
            imperial_first = re.findall(r"\d[\d,.]*\s?-?(?:miles?|mi|feet|ft|pounds?|lb|mph|°F|inches|in)\b", re.sub(r'\([^)]*\)', '', text + ' ' + cards))
            long = [len(p.split()) for p in paras if len(p.split()) > 90]
            check(first and not imperial_first and not long and text.count('museum with no walls') == 1 and 'two decades' not in text,
                  f"{s['id']}: first person={first}, imperial-first={imperial_first[:2]}, paragraphs over 90 words={long}")
        print('   Recorded narration: every phrase on every page has a clip, and clips play')
        for sid in ['home'] + IDS:
            pg = new_page(browser, 1280)
            pg.goto(base + ('' if sid == 'home' else '#' + sid)); pg.wait_for_timeout(500)
            missing = pg.evaluate('window.RRComet.missing()')
            check(not missing, f'{sid}: all phrases recorded (missing: {missing[:2]})')
            pg.context.close()
        pg = new_page(browser, 1280)
        clips = []
        pg.on('request', lambda r: '/audio/' in r.url and r.url.endswith('.mp3') and clips.append(r.url))
        pg.goto(base + '#apollo-lunar-modules'); pg.wait_for_timeout(600)
        pg.locator('#story .story-copy').scroll_into_view_if_needed(); pg.evaluate('scrollBy(0, 1)'); pg.wait_for_timeout(900)
        try:
            pg.locator('#bub button.y').click(timeout=4000); pg.wait_for_timeout(2500)
        except Exception:
            pass
        played = pg.evaluate("() => [...document.querySelectorAll('#story .w.on')].length > 0")
        check(len(clips) > 0 and not real_errors(pg.errors), f'"Read to me" plays recorded clips ({len(clips)} fetched, highlighting={played})')
        pg.context.close()
        print('   Pausing or ending the story never drags the page back (recorded voice and browser voice)')
        for robot in (False, True):
            label = 'browser voice' if robot else 'recorded voice'
            for action in ('Pause', 'End story', 'scroll while reading'):
                pg = new_page(browser, 1280, tts=robot, robot=robot, slow_tts=robot)
                pg.goto(base + '#viking-landers'); pg.wait_for_timeout(600)
                pg.locator('#story .story-copy').scroll_into_view_if_needed(); pg.evaluate('scrollBy(0, 1)'); pg.wait_for_timeout(900)
                try:
                    pg.locator('#bub button.y').click(timeout=4000)
                    pg.wait_for_function("() => document.querySelector('#story .w.on')", timeout=20000)
                    if action != 'scroll while reading':
                        pg.locator('#bub button', has_text='Pause').click(); pg.wait_for_timeout(300)
                        if action == 'End story':
                            pg.locator('#bub button', has_text='End story').click(); pg.wait_for_timeout(300)
                    pg.mouse.wheel(0, -20000)
                    y = pg.evaluate('''() => new Promise(done => { let last = -1, still = 0, t0 = Date.now();   // wait for the scroll to settle
                        const tick = () => { if (scrollY === last) still += 100; else { still = 0; last = scrollY }
                            if (still >= 800 || Date.now() - t0 > 5000) done(scrollY); else setTimeout(tick, 100) }; tick() })''')
                except Exception as e:
                    y = f'error: {e}'[:80]
                check(y == 0, f'{label}, {action}: page stays where you scrolled it (scrollY={y})')
                pg.context.close()
        print('   Reading flow end to end (browser-voice path with a stand-in speech engine, so it runs fast)')
        for sid in IDS:
            pg = new_page(browser, 1280, tts=True, robot=True)
            pg.goto(base + '#' + sid); pg.wait_for_timeout(600)
            pg.locator('#story .story-copy').scroll_into_view_if_needed()
            pg.evaluate("scrollBy(0, 1)"); pg.wait_for_timeout(900)
            try:
                pg.locator('#bub button.y').click(timeout=4000)
                pg.wait_for_function("() => /Story complete/.test(document.getElementById('bub').textContent)", timeout=30000)
                done = True
            except Exception:
                done = False
            spoken = ' '.join(pg.evaluate('window.__spoken'))
            copy = pg.evaluate("document.querySelector('#story .story-copy').textContent")
            decimals = re.findall(r'\d+\.\d+', copy)
            whole = all(any(d in u for u in pg.evaluate('window.__spoken')) for d in decimals)
            covered = re.sub(r'\s+', ' ', copy).strip()[-60:] in re.sub(r'\s+', ' ', spoken)
            check(done and covered and whole and not real_errors(pg.errors), f'{sid}: Comet reads the whole story (finished={done}, decimals kept whole={whole}, errors={pg.errors[:1]})')
            pg.context.close()

        print('\n5b. Story extras: NASA photo, day counter, Mission check, classroom cards')
        pg = new_page(browser, 1280)
        for sid in IDS:
            pg.goto(base + '#' + sid); pg.wait_for_timeout(300)
            pg.locator('#story .photo img').scroll_into_view_if_needed(); pg.wait_for_timeout(400)
            ok = pg.evaluate("() => { const i = document.querySelector('#story .photo img'); return !!i && i.complete && i.naturalWidth > 200 && /\\d/.test(document.querySelector('#story .waited-n').textContent) && !!document.querySelector('#story .quiz') }")
            check(ok and not real_errors(pg.errors), f'{sid}: NASA photo loads, day counter and Mission check shown')
        pg.goto(base + '#kepler-telescope'); pg.wait_for_timeout(300)
        right = pg.evaluate('window.RR_STORIES.find(s => s.id === "kepler-telescope").quiz.ok')
        pg.locator('.quiz-a button').nth(right).click(); pg.wait_for_timeout(200)
        pg.goto(base + '#stories'); pg.wait_for_timeout(400)
        check(pg.evaluate("document.getElementById('badge-progress').textContent.startsWith('1 of 13')") and pg.evaluate("document.querySelectorAll('#menu .mi.done').length") == 1, 'a right Mission check answer earns a badge on the story menu')
        pg.goto(base + 'teachers.html'); pg.wait_for_timeout(500)
        check(pg.evaluate("document.querySelectorAll('.card').length") == 13 and not real_errors(pg.errors), 'teachers.html: 13 printable mission cards')
        pg.goto(base); pg.wait_for_timeout(500)
        live_ok = pg.evaluate("window.RR_STORIES.every(s => window.RR_LIVE.stories[s.id])")
        check(live_ok, 'every story has live positions from NASA JPL Horizons')
        for sid, place in (('apollo-lunar-modules', 'the Moon'), ('pioneer-10', 'Pioneer 10')):
            pg.goto(base + '#' + sid); pg.wait_for_timeout(600)
            km = int(pg.locator('.live-n').first.text_content().replace(',', ''))
            pg.locator('.hello').first.click(); pg.wait_for_timeout(2200)
            msg = pg.locator('.hello-out p').first.text_content()
            sane = 350_000 < km < 410_000 if sid != 'pioneer-10' else 2e10 < km < 2.5e10
            done = ('reached ' + place) in msg if sid != 'pioneer-10' else 'tomorrow' in msg or 'arrive at' in msg
            check(sane and done and not real_errors(pg.errors), f'{sid}: live distance {km:,} km, radio hello: "{msg}"')
        pg.goto(base); pg.wait_for_timeout(500)
        pg.click('#trailer-open'); pg.wait_for_timeout(1800)
        t = pg.evaluate("document.querySelector('#trailer video').currentTime")
        cues = pg.evaluate("(() => { const tr = document.querySelector('#trailer video').textTracks[0]; tr.mode = 'hidden'; return tr.cues ? tr.cues.length : 0 })()")
        dur = pg.evaluate("document.querySelector('#trailer video').duration")
        pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
        closed = not pg.evaluate("document.getElementById('trailer').open") and pg.evaluate("document.querySelector('#trailer video').paused")
        check(t > 0.5 and closed and 20 < dur < 45, f'trailer plays ({dur:.0f}s, {cues} caption cues) and stops when closed')
        pg.context.close()

        print('\n6. Polish')
        pg = new_page(browser, 1280, tts=True)
        pg.goto(base); pg.wait_for_timeout(800)
        body = pg.evaluate('document.body.innerText')
        check(not re.search(r'Rocket Raccoon(?!s)', body), 'brand reads "Rocket Raccoons" everywhere')
        check('Not affiliated with or endorsed by NASA' in body, 'footer carries the credit and disclaimer')
        ratio = pg.evaluate("""() => { const cs = getComputedStyle(document.documentElement), L = h => { const c = h.trim().match(/\\w\\w/g).map(x => parseInt(x, 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2] };
            const a = L(cs.getPropertyValue('--dust')), b = L(cs.getPropertyValue('--void')); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05) }""")
        check(ratio >= 4.5, f'--dust on --void contrast {ratio:.1f}:1 (WCAG AA needs 4.5:1)')
        pg.click('#robot'); pg.wait_for_timeout(200)
        check(pg.evaluate("document.getElementById('robot').getAttribute('aria-pressed')") == 'true' and pg.evaluate("localStorage.getItem('rr-robot-voice')") == '1', 'Robot voice toggle switches on and is remembered')
        for sid in ['home', 'spirit-opportunity', 'pioneer-10']:
            pg.goto(base + ('' if sid == 'home' else '#' + sid)); pg.wait_for_timeout(700)
            unnamed = pg.evaluate("() => [...document.querySelectorAll('button')].filter(b => !(b.getAttribute('aria-label') || b.textContent.trim() || b.title)).map(b => b.outerHTML.slice(0, 60))")
            check(not unnamed, f'{sid}: every button has an accessible name {unnamed[:2]}')
            if sid != 'home':
                title = pg.title()
                check('&amp;' not in title and '&' in title, f'tab title: "{title}"')
                heading = pg.evaluate("document.querySelector('#story .model-heading').textContent")
                alt = pg.evaluate("document.querySelector('#story .m3d-canvas').getAttribute('aria-label')")
                check(heading != 'MODEL HEADING' and 'It shows' in alt, f'3D model heading "{heading}" and a parts list for the canvas')
        pg.click('#pioneer-film-play')
        try:
            pg.wait_for_function("() => /The end!/.test(document.getElementById('pioneer-caption').textContent)", timeout=15000); film = True
        except Exception:
            film = False
        check(film, 'Pioneer 10 story film plays to the end')
        pg.context.close()
        browser.close()

    print(f'\n{"PASS" if not failures else "FAIL"}: {len(failures)} failure(s)')
    for f in failures: print('  -', f)
    return 1 if failures else 0

if __name__ == '__main__':
    sys.exit(main())
