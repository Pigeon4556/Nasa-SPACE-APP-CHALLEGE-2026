# Rocket Raccoons

**Stories told by the machines NASA left behind.**

Thirteen machines are still out there: landers on the Moon, rovers on Mars, probes orbiting distant worlds or coasting toward the stars. Each one tells its own story in the first person, and **Comet**, a raccoon astronaut, reads it aloud as you scroll.

**Watch the [30-second trailer](videos/trailer.mp4)**, or try it live: https://rocket-raccoons.ebti5098561.workers.dev/

## For judges: the five criteria

Built for the 2026 NASA Space Apps challenge **Abandoned but not Forgotten**: tell school-age space fans the stories of the hardware NASA left on the Moon, on Mars and in deep space, and the science it made possible.

| Criterion | How Rocket Raccoons answers it |
| --- | --- |
| **Impact** | It turns expert mission records into stories a 12-year-old can follow and feel. It's ready for classrooms: printable mission cards, and it works offline. It works for everyone: captions, screen readers, reduced motion, phones. |
| **Creativity** | Each machine tells its own story in the first person. A raccoon astronaut reads it aloud and reacts to the mood. You can send a radio hello to Pioneer 10 and watch it travel at the speed of light. |
| **Validity** | Every fact comes from a NASA mission page, and each story links to its sources. Live positions are computed from NASA JPL Horizons trajectory data. Units are metric first. Every narration take is checked by speech recognition, and a Playwright suite checks every page, film and voice line. |
| **Relevance** | It covers 13 machines across all three places the brief names. It covers the science each one made possible ("What it taught us") and its status today: resting, orbiting, still travelling, or still in use like the Apollo laser mirrors. |
| **Presentation** | A [30-second trailer](videos/trailer.mp4), a narrated film for every machine, and live numbers right on the home page. |

## The problem

NASA's mission records are rich, but they are written for experts: dates, acronyms, kilograms of regolith. A curious 12-year-old meets Opportunity or Pioneer 10 as a list of numbers, and the wonder never lands.

## What we built

- **13 first-person stories** (Eagle, Falcon and the first Moon car, Intrepid, Surveyor 3, Sojourner, Spirit & Opportunity, Viking 1 & 2, Phoenix & InSight, Ingenuity, Dawn, NEAR Shoemaker, Kepler, Pioneer 10), written for a 12-year-old reading level, with every fact taken from NASA mission pages.
- **Comet the raccoon astronaut** reads each story aloud with a natural, pre-recorded voice, highlights each word, changes expression with the mood of the passage, and pauses for you when you scroll or play a film.
- **A short narrated film for every machine**, built from the site's own 3D models, with captions.
- **Interactive 3D models** of all 13 machines, and **real NASA photos** with credits.
- **Explore**: landing sites on spinning Moon and Mars globes at their real coordinates, a deep-space distance strip, and a timeline from 1966 to today.
- **Where is it right now?** Live distances from **NASA JPL Horizons** trajectory data, ticking every second: Pioneer 10 is over 21 billion km from Earth. Press *Send a radio hello* and watch your signal fly at the speed of light: 1.3 seconds to the Moon, about 19½ hours to Pioneer 10.
- **Live day counters**: "18,380 days waiting on Mars", counting every day.
- **Mission checks**: one question per story; right answers earn explorer badges.

## True to the record

Every story links to the NASA pages it comes from (listed on the home page under *NASA sources we used*). Units are metric first, with imperial in brackets. Photos come from the [NASA Image and Video Library](https://images.nasa.gov). Live positions come from [NASA JPL Horizons](https://ssd.jpl.nasa.gov/horizons/) (refresh them with `python3 tools/fetch_horizons.py`).

## Built for everyone

Plain words and short sentences, captions on every film, keyboard and screen-reader support, reduced-motion support, and it works on a 375 px phone. It runs offline at the venue: Three.js is vendored and all narration is pre-recorded.

## How it is built

A static site with no build step: `index.html`, `css/`, `js/`, and all content in `data/stories.js` and `data/videos.js`.

| Folder | What it holds |
| --- | --- |
| `data/` | stories, quiz questions, landing sites, video registry, live JPL Horizons positions |
| `audio/` | Comet's recorded narration (Chatterbox, checked by Whisper) |
| `videos/` | the films, posters and captions ([how to add one](videos/README.md)) |
| `images/` | NASA photos |
| `cinematics/` | interactive Apollo 15 and Surveyor 3 animations |
| `tools/` | narration and film generators |
| `tests/smoke.py` | Playwright checks for every page, film, voice line and feature |

Run it locally with `python3 -m http.server`, then open http://localhost:8000.

Built for the NASA hackathon. Not affiliated with or endorsed by NASA. Mission facts and imagery courtesy of NASA.
