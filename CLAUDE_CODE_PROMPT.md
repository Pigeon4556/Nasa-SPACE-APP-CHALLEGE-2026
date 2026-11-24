# Rocket Raccoons: next round of changes

You're working on **Rocket Raccoons**, a NASA-hackathon website. It tells the stories of 13 machines NASA left on the Moon, on Mars and in deep space. A raccoon astronaut guide called **Comet** reads the pages aloud with the browser's text-to-speech.

## What's in this folder

```
index.html                 the whole site: HTML, CSS and JS inline (about 235 KB)
videos/
  apollo-lunar-modules.mp4 + .jpg   (vertical 720x1280 video + poster)
  sojourner-rover.mp4 + .jpg        (16:9 1280x720 video + poster)
CLAUDE_CODE_PROMPT.md      this file
```

Facts about the current code that you'll need:

- **Routing is hash-based.** `#<story-id>` opens a story page; an empty hash shows home. Story metadata lives in a JS array `ST` (id, world, title, tagline). Per-story HTML lives in an object `SC[id] = {n: <story paragraphs HTML>, x: <facts/How it worked/What it taught us/Watch HTML>}`. The `SC` object sits inside a JSON-like string literal with escaped quotes (`\"`), so be careful when editing it.
- **The 13 story ids:** `apollo-lunar-modules`, `lunar-roving-vehicles`, `alsep-science-packages`, `surveyor-landers`, `sojourner-rover`, `spirit-opportunity`, `viking-landers`, `phoenix-insight`, `ingenuity-helicopter`, `dawn-spacecraft`, `near-shoemaker`, `kepler-telescope`, `pioneer-10`.
- **Pioneer 10 is a special case.** Its story text and a Comet "story film" are hard-coded in the render function, not in `SC`.
- **Two stories embed HTML cinematics as base64 `data:text/html` iframes:** `lunar-roving-vehicles` (Apollo 15 Falcon) and `surveyor-landers`.
- **The Explore section** draws a procedurally textured spinning Moon and Mars on a `<canvas>` (`setWorld`, `mkTex`, `draw`). It lists each world's machines from an object `D`.
- **3D models** use Three.js r128, loaded from 3 CDNs in turn (`loadThree`). `buildHardware(T,id)` builds a model per story, with `buildPioneer` for Pioneer 10.
- **Comet's guided tour** is a list of "stops" (`stops()`). Voice selection is in `pick()`. `moodFor()` picks an expression from regexes over the spoken text.
- `prefers-reduced-motion` is already respected (variable `rm`). Keep that.

## Ground rules

- **Keep the look.** Keep the palette (`--void #05060d`, `--deep #0d1230`, `--signal #bfe9ff`, `--ember #ffb25c`, `--rust #e0643c`, `--dust #9aa3c7`), the fonts (Bricolage Grotesque for display, Newsreader for body) and all current behaviour, unless a task below says otherwise.
- **No build step.** This must stay a static site that works from any static host. Opening `index.html` from a local web server must be enough.
- **Don't invent facts.** Use only the facts already in the site's text, plus the corrections listed in task 3. If a rewrite needs a fact that isn't there, leave it out.
- **Work in order.** After each task, run the site with `python3 -m http.server`, visit every story hash, and confirm there are no console errors before moving on.

## Tasks, in order

### 1. Split the single file into maintainable files (no visible change)

```
index.html
css/site.css
js/app.js          (routing, rendering, Explore globe, Comet tour)
js/models.js       (Three.js loading + buildHardware/buildPioneer)
data/stories.js    (ST array + all story content as plain JS objects, NOT an escaped JSON string)
data/videos.js     (video registry, see task 4)
cinematics/apollo-15-falcon.html   (extracted from the base64 iframe)
cinematics/surveyor-3.html         (extracted from the base64 iframe)
lib/three.min.js   (vendored Three.js r128, so the site works offline at the venue; keep the CDN as fallback)
```

Story content in `data/stories.js` should be one object per story, in this shape:

```js
{ id, world, title, tagline, location, paragraphs: [..], howItWorked: [{label, text}], whatItTaught: [{label, text}], resources: [url] }
```

The Pioneer 10 hard-coded text moves into this file as well. Render the HTML from this data instead of from HTML strings.

**Check:** compare before and after screenshots of home plus 3 story pages. They should look identical.

### 2. Rewrite every story in the machine's own voice

The site promises "stories told by the machines", but only Pioneer 10 is written in the first person.

- Rewrite the `paragraphs` of the other 12 stories in the first person, present-day framing ("I am Intrepid…", "Today I still stand…"). Use Pioneer 10's existing text as the tone reference.
- **Paired stories:**
  - Spirit & Opportunity alternate speakers, with each paragraph starting with the speaker's name.
  - Phoenix & InSight do the same.
  - Viking speaks as Viking 1 and refers to its twin.
- **Reading level:** aim at a curious 12-year-old.
  - Sentences under about 25 words.
  - One number per sentence, with a familiar comparison where possible.
  - Keep "museum with no walls" once per story; it's the series phrase.
  - Lift the Kepler story up to the same level and detail as the others, using only facts already on its page.
- **Units:** metric first with imperial in brackets, e.g. "1.8 kg (4 lb)". Do this everywhere, including the How it worked and What it taught us cards.
- Leave the "How it worked" and "What it taught us" sections in the third person, as factual cards.
- **Comet compatibility:** Comet reads paragraphs aloud, so keep each paragraph under about 90 words. Check that `moodFor()` still picks sensible moods for the new wording, and extend its regexes if needed.

### 3. Fact corrections (apply during task 2)

- **Intrepid (`alsep-science-packages`):** the SNAP-27 nuclear generator powered the separate ALSEP science station, a short walk from the lander, not Intrepid itself. (Already patched in the current text; keep it right.)
- **Spirit & Opportunity:** Opportunity's 45.16 km record "still stands". Never say "for two decades".
- **Ingenuity:** the first flight lasted 39.1 seconds, including about 30 seconds of hover, and reached about 3 m.
- **Units:** convert consistently. Don't round in a way that changes the meaning; for example, keep 45.16 km.

### 4. Data-driven videos

The owner is producing 13 videos, one per story. Make adding one a one-line change.

- In `data/videos.js`, create a registry like this:

  ```js
  window.RR_VIDEOS = {
    'apollo-lunar-modules': { src:'videos/apollo-lunar-modules.mp4', poster:'videos/apollo-lunar-modules.jpg', captions:null, aspect:'9:16', description:'…' },
    'sojourner-rover':      { src:'videos/sojourner-rover.mp4',      poster:'videos/sojourner-rover.jpg',      captions:null, aspect:'16:9', description:'…' },
    'lunar-roving-vehicles':{ cinematic:'cinematics/apollo-15-falcon.html' },
    'surveyor-landers':     { cinematic:'cinematics/surveyor-3.html' }
  };
  ```

- **Watch block rendering:**
  - A `src` gets a `<video controls playsinline preload="none" poster=…>`, plus a `<track kind="captions" srclang="en" default>` when `captions` is set.
  - A `cinematic` gets the existing iframe with the full-screen button.
  - No entry gets the existing "Video coming soon" placeholder.
- Render `description` as a short paragraph under the player.
- Support both 16:9 and 9:16 cleanly. Show vertical videos centred at a sensible max height, not stretched to full width.
- Write a short `videos/README.md` covering:
  - naming `videos/<story-id>.mp4`, `<story-id>.jpg`, `<story-id>.vtt`
  - target 1280×720, H.264, `+faststart`, at most 12 MB
  - the one-line registry edit
  - an ffmpeg command to encode: `ffmpeg -i in.mp4 -vf scale=1280:-2 -c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart videos/<id>.mp4`

### 5. Explore: show where the machines are

- On the spinning Moon and Mars globes, draw a small ember dot for each machine's landing site at its real coordinates. Project latitude/longitude with the same rotation the globe uses. Hide dots on the far side.
- Each dot gets a label on hover or focus, and opens the story on click or Enter.
- Moon coordinates (from the story text): Apollo 11 0.674°N 23.473°E; Apollo 15 26.132°N 3.633°E; Apollo 12 3.013°S 23.422°W; Surveyor 3 3.0°S 23.41°W.
- Mars coordinates (from the story text): Pathfinder 19.13°N 33.22°W; InSight 4.5°N 135.9°E.
- Spirit, Opportunity, Viking 1 & 2, Phoenix and Ingenuity are named but have no coordinates in the text. Add a `coords` field in `data/stories.js` and leave it `null`; the owner will fill those in. Machines with null coordinates don't get a dot.
- Deep space has no globe. Instead, show a simple distance strip from the Sun outward: asteroid belt (Dawn at Ceres), Eros (NEAR), Earth-trailing orbit (Kepler), Pioneer 10 far off-scale with an arrow.
- Add a status badge to every story card and page, as a `status` field in the data:
  - **Resting:** landers and rovers
  - **Orbiting:** Dawn at Ceres, Kepler around the Sun
  - **Still travelling:** Pioneer 10
  - **Still in use:** the Apollo 11 laser reflector, as an extra badge on `apollo-lunar-modules`
- **Timeline strip:** add one horizontal strip on the home page from 1966 to today, with each machine at its landing or arrival year. Each item links to its story. On narrow screens it must be keyboard-scrollable.

### 6. Polish

- **Brand consistency:** the nav logo says "Rocket Raccoon" while the title says "Rocket Raccoons". Make every instance "Rocket Raccoons". Don't rename the site otherwise.
- **3D model heading:** the model block starts with the literal text "MODEL HEADING" until JS fills it in. Render the real title directly. Remove the "Story text goes here" fallback branch, since every story now has data.
- **Comet's voice:** `pick()` prefers novelty robotic macOS voices (Zarvox, Trinoids, Cellos), which are hard to understand. Prefer clear natural English voices. Keep a small "Robot voice" toggle that switches to the robotic ones for fun, and remember the choice in `localStorage` wrapped in try/catch.
- **Footer:** add a credit and disclaimer line: "Built for the NASA hackathon. Not affiliated with or endorsed by NASA. Mission facts and imagery courtesy of NASA." Don't use NASA logos.
- **Accessibility pass:**
  - Every button has an accessible name.
  - The 3D canvas has a text alternative listing the parts shown.
  - Focus order through the Comet bubble is sensible.
  - Colour contrast of `--dust` text on `--void` meets WCAG AA at body size. Lighten it slightly if not.
- **Tab titles:** story titles containing "&" were showing `&amp;` in the browser tab. That's fixed with a `.replace`; make sure the new renderer doesn't reintroduce it.

## Definition of done

- [ ] `python3 -m http.server` → home and all 13 `#<story-id>` pages render with no console errors. Write a small Playwright script, `tests/smoke.py`, that checks this.
- [ ] Total page weight before pressing play is under 1 MB, not counting fonts and the vendored Three.js.
- [ ] Apollo and Sojourner videos play. Surveyor and Falcon cinematics load. The other 9 stories show "Video coming soon".
- [ ] Adding a new video takes only dropping files into `videos/` plus one registry line, and this is documented in `videos/README.md`.
- [ ] Moon and Mars dots sit on the right places and open the right stories. The timeline and status badges are present.
- [ ] Every story reads in the first person, with metric-first units, and Comet reads each one aloud without errors.
- [ ] Works on a 375 px wide phone and on desktop.

When finished, give me a short summary:

- what changed per task
- anything you couldn't do
- the list of `coords: null` machines I still need to fill in
