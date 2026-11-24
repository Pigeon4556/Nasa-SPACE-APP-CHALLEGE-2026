# Space Apps submission: what to paste where

Field names follow the Space Apps project form as used in recent years. Match them to the form you see; if a field isn't listed here, it's yours to fill (team, location, challenge).

---

## Project name
Rocket Raccoons

## Challenge
**Abandoned but not Forgotten: Storytelling about NASA's Discarded Equipment on the Moon and Mars** (2026; levels: Intermediate, Beginner/Youth)
Brief: https://www.spaceappschallenge.org/2026/challenges/abandoned-but-not-forgotten-storytelling-about-nasas-discarded-equipment-on-the-moon-and-mars/

How we answer it. The brief asks teams to tell school-age space fans the story of hardware NASA left on the Moon, on Mars and in deep space, and the science it made possible. It notes the hardware differs in purpose and in whether it still works.
- 13 machines across all three places, each telling its own story with a "What it taught us" section.
- A status badge for each: resting, orbiting or still travelling, plus "Still in use" for the Apollo laser mirrors.
- Live positions, so "left behind" becomes "here, right now".

Open the brief in your browser and check its *Objectives* and *Potential considerations* against this list. (It couldn't be read from the build machine.)

## High-level project summary
*(Keep it to a short paragraph.)*

> NASA has left 13 machines on the Moon, on Mars and in deep space, but their records are written for experts. Rocket Raccoons lets each machine tell its own story in the first person, written for a 12-year-old, while Comet, a raccoon astronaut, reads it aloud and highlights every word. Each story has a narrated short film, an interactive 3D model, a real NASA photo, a live day counter and a quiz that earns explorer badges. The story ends with a live panel built from NASA JPL Horizons data: Pioneer 10 is over 21 billion km from Earth right now, and a radio hello you send takes about 19½ hours to arrive. It works on phones and offline, has captions and screen-reader support, and every fact links to its NASA source.

## Project demo
*(The form asks for a public link: no login, no download.)*

- **30-second video:** https://rocket-raccoons.ebti5098561.workers.dev/videos/trailer.mp4
  - If the form wants YouTube or Google Drive, upload `videos/trailer.mp4` there as public or unlisted and paste that link instead.

## Final project
*(Must be a public link.)*

- **Live site:** https://rocket-raccoons.ebti5098561.workers.dev/

## Project details
*(What it does, how it works, its benefits, the intended impact, the tools used, and creative choices.)*

**What it does.** Rocket Raccoons is a "museum with no walls" for 13 machines NASA left behind: Eagle, Falcon and the first Moon car, Intrepid and its science station, Surveyor 3, Sojourner, Spirit and Opportunity, Viking 1 and 2, Phoenix and InSight, Ingenuity, Dawn, NEAR Shoemaker, Kepler, and Pioneer 10. Each one tells its own story in the first person.

**How a visitor uses it.**
1. Start on spinning Moon and Mars globes with every landing site at its real coordinates, a deep-space distance strip, and a timeline from 1966 to today.
2. Open a story. Comet reads it aloud and highlights each word. Comet pauses when you scroll or play a film, and never drags you back.
3. Watch the machine's narrated film, which has captions, and turn its 3D model.
4. See the real NASA photo, the live counter ("18,380 days waiting on Mars"), and **where it is right now**: live distance, light time, and a *Send a radio hello* button.
5. Answer the Mission check to earn an explorer badge.
6. Teachers can print one mission card per machine.

**Benefits and intended impact.** It turns expert mission records into something a 12-year-old can follow and feel: plain words, metric first with imperial in brackets, and paragraphs under 90 words. The live numbers make "far away" concrete, for example 1.3 seconds of light to the Moon against 19½ hours to Pioneer 10. It's built for classrooms (printable cards, works offline at school) and for everyone (captions, keyboard and screen-reader support, reduced motion, works on a 375 px phone).

**How it works.**
- A static site with no build step, hosted on Cloudflare.
- Content lives in plain data files (`data/stories.js`, `data/videos.js`, `data/live.js`).
- 3D models are drawn with Three.js.
- Comet's 407 narration lines are recorded ahead of time, and every take is checked by speech recognition so no words come out wrong.
- The films are rendered from the site's own 3D models.
- `tools/fetch_horizons.py` pulls three years of trajectory samples from the JPL Horizons API, and the page interpolates them every second.
- A Playwright test suite checks every page, film, voice line and feature.

**Tools.**
- **Code:** HTML, CSS and JavaScript; Three.js; Python for the tools.
- **Media:** Chatterbox TTS (narration), faster-whisper (checking takes), FFmpeg, Demucs, Playwright.
- **Hosting:** Cloudflare Workers.

## Use of AI / "SI" tools
*(This must be disclosed. Copy as is.)*

> - **Code and drafting:** the site, tools and tests were written with Claude Code (Anthropic) under our direction. The story drafts were rewritten with Claude from NASA mission pages, then checked against those pages. No facts were added beyond the NASA sources.
> - **Voices:** Comet's narration and the film narration are AI-generated with Chatterbox TTS (open source, run locally). Every recorded line was checked with Whisper speech recognition.
> - **Labelling:** the AI-made media is labelled. The site footer says so, and every video and narration file carries an "AI-generated narration" metadata tag.
> - **NASA branding:** no AI tool was used to create or change NASA branding. The site uses no NASA logos, flags or insignia, and says it is not affiliated with or endorsed by NASA.

Checked: the Apollo (Eagle) and Sojourner videos are 3D animations, not AI-generated pictures, and show no NASA logos, flags or insignia.

## NASA data and resources used
- **NASA JPL Horizons** (https://ssd.jpl.nasa.gov/horizons/): live distances of the Moon, Mars, Ceres, Eros, Kepler, Pioneer 10 and Pioneer 11, from Earth and from the Sun, plus the light travel time.
- **NASA Image and Video Library** (https://images.nasa.gov): the 13 mission photos, credited on each story.
- **NASA mission pages** (science.nasa.gov, nasa.gov, NSSDCA): every story fact, landing-site coordinate and date. Each story links its sources, and the full list is on the home page under *NASA sources we used*.

## Space agency partner data
None.

## References
- NASA JPL Horizons API: https://ssd-api.jpl.nasa.gov/doc/horizons.html
- NASA Image and Video Library: https://images.nasa.gov
- The per-story NASA pages: in `data/stories.js` (`resources`) and on the site's home page.
- Three.js (MIT): https://threejs.org
- Chatterbox TTS (MIT, Resemble AI): https://github.com/resemble-ai/chatterbox
- faster-whisper (MIT): https://github.com/SYSTRAN/faster-whisper
- Fonts: Bricolage Grotesque and Newsreader (Google Fonts, OFL)

## Tags
storytelling, education, kids, open data, JPL Horizons, Moon, Mars, deep space, accessibility, 3D

## Before you press submit
- [ ] Challenge chosen
- [ ] Team details filled in
- [x] Demo link opens with no login (checked: the trailer and the site both return 200)
