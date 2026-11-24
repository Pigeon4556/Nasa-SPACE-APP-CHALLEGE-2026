/* Rocket Raccoons: story content.
 *
 * One object per story, in menu order. All text is plain text (no HTML); the renderer escapes it.
 * No build step: edit this file and reload the page.
 *
 * Story fields
 *   id            used in the URL (#id) and to match videos in data/videos.js
 *   world         'moon' | 'mars' | 'deep'
 *   title, tagline, location
 *   status        'resting' | 'orbiting' | 'travelling'
 *   stillInUse    optional: the part that is still in use today (adds a "Still in use" badge)
 *   sites         landing sites drawn as dots on the Explore globes:
 *                   { name, coords: { lat, lon } }   lat: north +, south -   lon: east +, west -
 *                 Use coords: null when the position is not known yet; null sites get no dot.
 *   since, sinceWhere   date the machine arrived (or launched) and where it waits: drives the "days" counter
 *   photo         a real NASA image: { src, caption, credit, link } (images/<id>.jpg, from images.nasa.gov)
 *   quiz          one Mission check question: { q, a: [options], ok: index of the right one, why }
 *   timeline      [{ year, label }] items for the home-page timeline (landing or arrival year)
 *   paragraphs    the story, told by the machine. A paragraph is a string, or { speaker, text }
 *                 for stories with two narrators. Keep each under about 90 words: Comet reads them aloud.
 *   howItWorked, whatItTaught   [{ label, text }] fact cards, in the third person
 *   resources     links shown at the end of the page
 *   film          optional: Comet's animated story film (Pioneer 10), one line per scene
 *
 * Units: metric first, imperial in brackets, e.g. "1.8 kg (4 lb)".
 */

window.RR_WORLDS = {
  moon: {
    name: "The Moon",
    blurb: "Since 1966 the Moon has been a quiet museum of landers, descent stages, and experiments. Many are still exactly where they stopped.",
    machines: [
      { label: "Eagle", id: "apollo-lunar-modules" },
      { label: "Falcon", id: "lunar-roving-vehicles" },
      { label: "Intrepid", id: "alsep-science-packages" },
      { label: "Surveyor 3", id: "surveyor-landers" }
    ]
  },
  mars: {
    name: "Mars",
    blurb: "Rovers and landers crossed a dusty red desert to read the planet’s history. Some stopped. Some are still working.",
    machines: [
      { label: "Mars Pathfinder", id: "sojourner-rover" },
      { label: "Spirit and Opportunity Rovers", id: "spirit-opportunity" },
      { label: "Viking", id: "viking-landers" },
      { label: "InSight Lander", id: "phoenix-insight" },
      { label: "Ingenuity Helicopter", id: "ingenuity-helicopter" }
    ]
  },
  deep: {
    name: "Deep space",
    blurb: "Probes that left the neighborhood of the planets are still moving away, carrying instruments into space no one has measured before.",
    machines: [
      { label: "Dawn Spacecraft", id: "dawn-spacecraft" },
      { label: "NEAR Spacecraft", id: "near-shoemaker" },
      { label: "Pioneer 10", id: "pioneer-10" },
      { label: "Kepler Space Telescope", id: "kepler-telescope" }
    ],
    // Distance strip shown instead of a globe, from the Sun outward. Not to scale.
    strip: [
      { id: "kepler-telescope", name: "Kepler", where: "Earth-trailing orbit" },
      { id: "near-shoemaker", name: "NEAR Shoemaker", where: "on Eros, near Earth’s orbit" },
      { id: "dawn-spacecraft", name: "Dawn", where: "orbiting Ceres" },
      { id: "pioneer-10", name: "Pioneer 10", where: "far beyond the planets", offScale: true }
    ]
  }
};

window.RR_STORIES = [
  {
    id: "apollo-lunar-modules",
    since: "1969-07-20",
    sinceWhere: "on the Moon",
    photo: {"src": "images/apollo-lunar-modules.jpg", "caption": "Buzz Aldrin walks on the Moon beside one of Eagle’s landing legs, July 1969.", "credit": "NASA", "link": "https://images.nasa.gov/details/as11-40-5902"},
    quiz: {"q": "What does Eagle’s mirror panel still do today?", "a": ["Astronomers bounce lasers off it to measure the distance to the Moon", "It reflects sunlight to keep the base warm", "It sends radio messages to Earth"], "ok": 0, "why": "More than 57 years later, laser pulses still bounce off it and show the Moon drifting away 3.8 cm (1.5 in) a year."},
    world: "moon",
    title: "Apollo Lunar Modules",
    tagline: "The first ship to touch another world.",
    location: "Apollo 11 Lunar Module Eagle & EASEP · Mare Tranquillitatis (0.67416° N, 23.47314° E)",
    status: "resting",
    stillInUse: "the Apollo 11 laser reflector",
    sites: [
      { name: "Eagle (Apollo 11)", coords: { lat: 0.674, lon: 23.473 } }
    ],
    timeline: [
      { year: 1969, label: "Eagle lands" }
    ],
    paragraphs: [
      "I am Eagle, the Apollo 11 Lunar Module. On July 20, 1969, I dropped toward the Moon with two astronauts inside. Boulders loomed beneath my landing legs. I had less than thirty seconds of fuel left when I finally touched down. Then Neil Armstrong radioed home: “Houston, Tranquility Base here. The Eagle has landed.”",
      "I had settled on a dusty plain called the Sea of Tranquility. Hours later, Neil Armstrong and Buzz Aldrin climbed down my nine-rung ladder. They became the first people ever to walk on another world. I was their home for 21 hours and 36 minutes.",
      "My astronauts collected 21.55 kg (47.5 lb) of Moon rocks, about as heavy as a packed suitcase. They uncovered a steel plaque on my front leg. It says: “We came in peace for all mankind.” They also left two science gifts on the gray soil. One was EASEP, a solar-powered experiment station. The other was a panel of tiny quartz mirrors, called a Laser Ranging Retroreflector.",
      "Then my upper cabin blasted off and carried the crew safely back to orbit. My golden, four-legged base stayed behind under a pitch-black sky. The experiment station’s solar-powered radio fell silent on August 27, 1969.",
      "But the little mirrors never stopped working. More than 57 years later, astronomers still bounce laser beams off them from Earth. That lets them measure the distance to the Moon down to the millimeter. Today I stand in the Moon’s “museum with no walls,” beside the first footprints anyone left on another world. There is no wind here to blow them away."
    ],
    howItWorked: [
      { label: "Two-Stage Lander", text: "A deep-throttling descent rocket landed the crew safely, and the four-legged base doubled as a launchpad for the upper cabin’s return to orbit." },
      { label: "Solar-Powered EASEP", text: "Two east-west solar panels powered a 48 kg (106 lb) surface station with a passive seismometer and a lunar dust detector." },
      { label: "Zero-Power Laser Mirror", text: "A panel of 100 fused-silica corner cubes reflected laser pulses fired from Earth without needing batteries or wires." },
      { label: "Earth Telemetry Link", text: "A central transmitter beamed seismic and dust data back to Earth on 2276.5 MHz during the scorching lunar day." }
    ],
    whatItTaught: [
      { label: "Precision Moon Distance", text: "Laser pulses bouncing off Apollo 11’s reflector proved the Moon is slowly drifting away from Earth at 3.8 cm (1.5 in) per year." },
      { label: "First Lunar Seismic Data", text: "Recorded the first seismic vibrations on the Moon, paving the way for deeper interior mapping on later Apollo flights." },
      { label: "Extreme Thermal Survival", text: "Operated normally even when lunar surface temperatures climbed 30 °C (54 °F) hotter than engineers originally predicted." }
    ],
    resources: [
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1969-059C"
    ]
  },
  {
    id: "lunar-roving-vehicles",
    since: "1971-07-30",
    sinceWhere: "on the Moon",
    photo: {"src": "images/lunar-roving-vehicles.jpg", "caption": "James Irwin works at the Lunar Roving Vehicle during Apollo 15.", "credit": "NASA", "link": "https://images.nasa.gov/details/as15-86-11603"},
    quiz: {"q": "What landed first when Scott dropped a hammer and a feather?", "a": ["The hammer", "The feather", "Both at the same moment"], "ok": 2, "why": "With no air to slow the feather, both hit the dust together, just as Galileo predicted."},
    world: "moon",
    title: "Lunar Roving Vehicles (LRVs)",
    tagline: "Falcon and the first car on the Moon.",
    location: "Apollo 15 Lunar Module Falcon, LRV & ALSEP · Hadley–Apennine (26.13239° N, 3.63330° E)",
    status: "resting",
    sites: [
      { name: "Falcon and the Lunar Rover (Apollo 15)", coords: { lat: 26.132, lon: 3.633 } }
    ],
    timeline: [
      { year: 1971, label: "Falcon brings the first Moon car" }
    ],
    paragraphs: [
      "I am the Lunar Roving Vehicle from Apollo 15, the first car ever driven on another world. I made the trip folded up tight inside the lunar module Falcon. On July 30, 1971, Falcon landed below the razor-sharp peaks of the Apennine Mountains. Its rocket kicked up a silver storm of dust.",
      "Astronauts David Scott and James Irwin pulled a release cord, and I unfolded onto the gray ground. I am an electric moon buggy with four wheels and batteries for power. My crew climbed aboard, and we were ready to drive.",
      "Together we spent nearly 67 hours on the surface. I carried my crew 27.9 km (17.3 mi) across craters and mountain slopes. That is five times farther than any astronaut had walked before. Along the way, they gathered 77.31 kg (170.4 lb) of ancient Moon rocks, about the weight of a grown-up.",
      "Before we left, my commander, David Scott, did a famous test on camera. He dropped a heavy hammer and a falcon feather side by side. There is no air here to slow a feather down. Both hit the dust at exactly the same moment. Galileo had predicted that centuries earlier, and now it was proven on another world.",
      "Then Falcon’s upper cabin blasted back to orbit with the crew. I stayed parked beside Falcon’s four-legged base. A science station with seven instruments stayed too. It ran on nuclear power and measured heat escaping from inside the Moon. It also tracked moonquakes and radioed Earth until September 30, 1977.",
      "Today I am parked in the Moon’s “museum with no walls,” right where my crew left me. There is no wind to erase my tire tracks. Nearby lies a tiny memorial plaque honoring space explorers who lost their lives."
    ],
    howItWorked: [
      { label: "First Lunar Rover (LRV)", text: "A battery-powered, four-wheel electric buggy unfolded from Falcon’s descent bay to drive 27.9 km (17.3 mi) across rough lunar terrain." },
      { label: "Two-Stage Lander", text: "Falcon’s descent stage landed the crew and cargo, then served as a launchpad for the upper cabin’s return to orbit." },
      { label: "Nuclear Power & ALSEP", text: "A SNAP-27 plutonium-238 generator produced 70 watts of steady electricity to power seven surface instruments, including a new deep heat-flow probe." },
      { label: "Earth Telemetry Link", text: "A central station beamed continuous lunar data back to Earth on 2278.0 MHz until September 1977." }
    ],
    whatItTaught: [
      { label: "Extended Surface Mobility", text: "Proved wheeled electric vehicles could safely climb mountain slopes and multiply human exploration range on another world." },
      { label: "Deep Lunar History", text: "Returned 77.31 kg (170.4 lb) of ancient highland rocks and a 3 m (10 ft) deep core sample revealing how the Moon’s crust formed." },
      { label: "Internal Heat & Gravity", text: "Measured heat escaping from the Moon’s interior and visually confirmed Galileo’s law that objects fall at the exact same rate in a vacuum." }
    ],
    resources: [
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1971-063C"
    ]
  },
  {
    id: "alsep-science-packages",
    since: "1969-11-19",
    sinceWhere: "on the Moon",
    photo: {"src": "images/alsep-science-packages.jpg", "caption": "Alan Bean sets up the ALSEP science station during Apollo 12.", "credit": "NASA", "link": "https://images.nasa.gov/details/as12-47-6919"},
    quiz: {"q": "What did ALSEP feel when Intrepid’s empty cabin crashed into the Moon?", "a": ["Nothing at all", "The ground ringing for nearly an hour", "A dust storm"], "ok": 1, "why": "It was the first artificial moonquake, and it showed the Moon rings like a stone bell."},
    world: "moon",
    title: "ALSEP Scientific Packages",
    tagline: "The lander that taught the Moon to sing.",
    location: "Apollo 12 Lunar Module Intrepid & ALSEP · Oceanus Procellarum (3.0128° S, 23.4219° W)",
    status: "resting",
    sites: [
      { name: "Intrepid (Apollo 12)", coords: { lat: -3.013, lon: -23.422 } }
    ],
    timeline: [
      { year: 1969, label: "Intrepid lands" }
    ],
    paragraphs: [
      "I am Intrepid, the Apollo 12 Lunar Module, and I was built for a one-way trip. On November 19, 1969, I carried astronauts Pete Conrad and Alan Bean to the Moon. We landed on a dark, dusty plain called the Ocean of Storms.",
      "My landing was a bullseye. I set down just 180 m (590 ft) from Surveyor 3, a robot probe that had gone to sleep long before. That is less than two football fields away. For the first time ever, human explorers had landed right beside an old robot friend.",
      "My crew spent 31 hours on the surface. Before leaving, they set up a science station called ALSEP, a short walk away from me. It had six instruments and its own nuclear generator. That way, the Moon could keep reporting after everyone went home.",
      "Then came the hardest part: saying goodbye. Explosive bolts split me in two. My upper cabin blasted off, using my four-legged bottom half as a launchpad. It carried my crew safely back to orbit.",
      "Once the crew was safe, NASA steered my empty upper cabin back into the Moon. It crashed 60 km (37 mi) away. ALSEP’s seismometer felt the ground ring for nearly an hour. It was the first artificial moonquake in history. It showed that the Moon rings like a giant stone bell.",
      "ALSEP kept listening until September 30, 1977. It tracked deep moonquakes, meteoroid impacts and invisible solar winds. It sent its news home across 384,000 km (239,000 mi) of space. That is about 30 Earths lined up in a row. Today I stand silent in the Moon’s “museum with no walls.” Footprints still circle my golden footpads."
    ],
    howItWorked: [
      { label: "Two-Stage Design", text: "The four-legged descent base landed the crew and doubled as a launchpad for the upper cabin’s return to orbit." },
      { label: "Nuclear Power", text: "A plutonium-238 rod inside a SNAP-27 generator produced 70 watts of steady electricity through freezing lunar nights. It powered the separate ALSEP science station, a short walk from the lander, not Intrepid itself." },
      { label: "Six ALSEP Sensors", text: "Surface cables linked a seismometer, magnetometer, dust detector, and three solar-wind and gas instruments." },
      { label: "Earth Radio Link", text: "ALSEP’s central station beamed live lunar telemetry back to Earth on 2278.5 MHz for nearly eight years." }
    ],
    whatItTaught: [
      { label: "First Artificial Moonquake", text: "After the crew returned to orbit, NASA steered Intrepid’s empty upper cabin back into the Moon 60 km (37 mi) away. ALSEP’s seismometer felt the crust reverberate for nearly an hour, proving the Moon’s dry, fractured interior rings like a stone bell." },
      { label: "Moonquakes, Meteoroids & Solar Wind", text: "Until it shut down on September 30, 1977, ALSEP mapped deep moonquakes, tracked meteoroid impacts, and measured invisible solar winds." },
      { label: "How Space Wears Machines", text: "Years on the surface revealed how harsh lunar dust and radiation wear spacecraft down." }
    ],
    resources: [
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1969-099C"
    ]
  },
  {
    id: "surveyor-landers",
    since: "1967-04-20",
    sinceWhere: "on the Moon",
    photo: {"src": "images/surveyor-landers.jpg", "caption": "An Apollo 12 astronaut visits Surveyor 3, with the lunar module Intrepid in the distance.", "credit": "NASA", "link": "https://images.nasa.gov/details/AS12-48-7133"},
    quiz: {"q": "What big question did Surveyor 3 answer?", "a": ["Is there water on the Moon?", "Is the ground firm enough for astronauts to land?", "How far away is the Moon?"], "ok": 1, "why": "Its claw dug four trenches and showed the soil behaves like wet sand, firm enough for a lunar module."},
    world: "moon",
    title: "Surveyor Landers",
    tagline: "The little robot that bounced into history.",
    location: "NASA Surveyor 3 Lunar Lander · Oceanus Procellarum (3° S, 23.41° W)",
    status: "resting",
    sites: [
      { name: "Surveyor 3", coords: { lat: -3.0, lon: -23.41 } }
    ],
    timeline: [
      { year: 1967, label: "Surveyor 3 bounces down" }
    ],
    paragraphs: [
      "I am Surveyor 3, a three-legged robot scout. Before people dared to land on the Moon, scientists had a scary question. Would a heavy spaceship sink straight into deep, powdery dust? On April 20, 1967, I flew down to the Ocean of Storms to find out.",
      "My landing nearly went wrong. Bright Moon rocks confused my landing radar, so my rocket engine kept firing too long. I bounced like a rubber ball! My first bounce threw me 10 m (33 ft) high, about as tall as a three-story building. My second bounce reached 3 m (10 ft). Then I settled safely into a small crater, shaken but unharmed.",
      "I got straight to work and snapped 6,326 photographs. I stretched out my mechanical claw to dig four trenches and poke the soil. Within two weeks, I had my answer. The ground was firm enough to hold human explorers.",
      "Then the freezing lunar night arrived, and it lasts about two weeks. My batteries ran dry, and I fell silent on May 4, 1967. For two and a half years, I sat alone in the dark.",
      "Then, in November 1969, I had visitors! Apollo 12 astronauts Pete Conrad and Alan Bean landed just 180 m (590 ft) away. They walked down my crater slope to say hello. They took my camera and soil scoop home, so scientists could see how space wears machines down. Today I still rest in the Moon’s “museum with no walls.”"
    ],
    howItWorked: [
      { label: "Soft-Landing Scout", text: "A 998 kg (2,200 lb), three-legged robotic lander designed to test radar-guided touchdowns on the Moon." },
      { label: "Robotic Soil Claw", text: "A mechanical surface sampler reached 1.5 m (5 ft) out and dug 18 cm (7 in) deep to test soil strength." },
      { label: "Swiveling TV Eye", text: "A movable mirror-mounted camera captured 6,326 images of the crater landscape and trenches." },
      { label: "Solar-Powered Operations", text: "Solar panels powered its radio transmitter until the freezing lunar night drained its battery." }
    ],
    whatItTaught: [
      { label: "Safe Apollo Landings", text: "Proved lunar soil behaves like wet sand and is firm enough to support a heavy crewed Lunar Module." },
      { label: "First Soil Strength Data", text: "Measured a bearing strength of roughly 69 kPa (10 psi) through four trenches and seventeen surface tests." },
      { label: "Long-Term Space Aging", text: "Parts retrieved by Apollo 12 revealed how 31 months of vacuum, radiation, and micrometeoroids wear down spacecraft hardware." }
    ],
    resources: [
      "https://science.nasa.gov/mission/surveyor-3/"
    ]
  },
  {
    id: "sojourner-rover",
    since: "1997-07-05",
    sinceWhere: "on Mars",
    photo: {"src": "images/sojourner-rover.jpg", "caption": "Sojourner beside the “Rock Garden” in Ares Vallis, seen from the Pathfinder lander.", "credit": "NASA/JPL-Caltech", "link": "https://images.nasa.gov/details/PIA04318"},
    quiz: {"q": "How long was Sojourner built to work?", "a": ["Seven days", "Seven months", "Seven years"], "ok": 0, "why": "It was built for seven days and kept exploring for nearly three months."},
    world: "mars",
    title: "Sojourner Rover",
    tagline: "The microwave-sized pioneer of Mars.",
    location: "NASA Mars Pathfinder & Sojourner Rover · Ares Vallis (19.13° N, 33.22° W)",
    status: "resting",
    sites: [
      { name: "Mars Pathfinder and Sojourner", coords: { lat: 19.13, lon: -33.22 } }
    ],
    timeline: [
      { year: 1997, label: "Sojourner rolls out" }
    ],
    paragraphs: [
      "I am Sojourner, the first rover ever to drive on another world. I weigh just 10.4 kg (23 lb), and I am no bigger than a microwave oven. I have six wheels, and I run on sunlight. I was named after Sojourner Truth, a brave fighter for civil rights.",
      "I rode to Mars inside a lander called Mars Pathfinder. On July 4, 1997, we fell through the Martian sky wrapped in a giant bundle of airbags. We hit the ground at 50 km/h (31 mph), about as fast as a car on a city street. Then we bounced 15 m (50 ft) back into the air!",
      "We rolled to a stop in Ares Vallis, an ancient flood plain covered in boulders. My lander unfolded its solar petals and lowered a ramp. The next day, July 5, I rolled down onto the red dust. My lander was later renamed the Carl Sagan Memorial Station.",
      "I was built to work for just seven days. Instead, I explored for nearly three months! Radio messages take minutes to travel between Earth and Mars. So I used my own cameras and laser eyes to steer around boulders. I pressed my rock-sniffing sensor against Martian stones to learn what they were made of.",
      "I snapped more than 550 photographs. Together, my lander and I sent home 2.3 billion bits of discovery. My lander sent its final message on September 27, 1997. Today I sit parked beside it in Mars’ “museum with no walls,” under a butterscotch sky. My tiny tire tracks cleared the road for Spirit, Opportunity, Curiosity and Perseverance."
    ],
    howItWorked: [
      { label: "Airbag Cocoon Landing", text: "A parachute slowed Pathfinder’s plunge before giant 5.8 m (19 ft) airbags inflated 100 m (330 ft) above Mars, bouncing 15 times to cushion the landing." },
      { label: "Autonomous Six-Wheel Drive", text: "A 10.4 kg (23 lb), 30 cm (1 ft) tall solar-powered rover rolled down a rear ramp and navigated around boulders using stereo cameras and laser hazard sensors." },
      { label: "Rock-Sniffing Spectrometer", text: "An Alpha Proton X-ray Spectrometer (APXS) pressed directly against Martian rocks and soil to read their chemical elements." },
      { label: "Base-Station Weather & Relay", text: "The Carl Sagan Memorial Station tracked winds, pressure, and temperature while relaying 2.3 billion bits of data to Earth." }
    ],
    whatItTaught: [
      { label: "Ancient Flowing Water", text: "Spotted smooth, rounded pebbles and conglomerates shaped by rushing water, proving Mars once had a warmer, wetter climate." },
      { label: "Magnetic Iron Dust", text: "Revealed that Martian dust is rich in magnetic iron oxide (maghemite), hinting that an ancient water cycle once leached iron from the crust." },
      { label: "Dynamic Martian Weather & Core", text: "Caught swirling dust devils, morning water-ice clouds, and sharp sunrise temperature jumps—while radio tracking helped estimate Mars’ metallic core size." }
    ],
    resources: [
      "https://science.nasa.gov/mission/mars-pathfinder/"
    ]
  },
  {
    id: "spirit-opportunity",
    since: "2004-01-03",
    sinceWhere: "on Mars",
    photo: {"src": "images/spirit-opportunity.jpg", "caption": "Opportunity’s self-portrait on Mars, January 2014.", "credit": "NASA/JPL-Caltech/Cornell Univ./Arizona State Univ.", "link": "https://images.nasa.gov/details/PIA17759"},
    quiz: {"q": "How far did Opportunity drive, an off-world record that still stands?", "a": ["4.5 km (2.8 mi)", "45.16 km (28.06 mi)", "451 km (280 mi)"], "ok": 1, "why": "Opportunity drove 45.16 km (28.06 mi), longer than a marathon."},
    world: "mars",
    title: "Spirit & Opportunity",
    tagline: "The twin robots who refused to die.",
    location: "NASA Mars Exploration Rovers · Gusev Crater & Meridiani Planum",
    status: "resting",
    sites: [
      { name: "Spirit", coords: null },
      { name: "Opportunity", coords: null }
    ],
    timeline: [
      { year: 2004, label: "Spirit and Opportunity land" }
    ],
    paragraphs: [
      { speaker: "Spirit", text: "I am Spirit, and Opportunity is my twin. We are robot geologists, and NASA sent us to Mars in 2004. Our job was to answer a big question. Did water ever flow on the Red Planet? We were built for a sprint of just 90 days." },
      { speaker: "Opportunity", text: "I am Opportunity. We each wrapped ourselves in giant airbags and bounced down on opposite sides of Mars. Spirit landed in Gusev Crater on January 3. I arrived on January 24, on the wide, windswept plains of Meridiani Planum." },
      { speaker: "Spirit", text: "I climbed jagged hills and filmed swirling dust devils. I drove 7.7 km (4.8 mi) in all. Then, in 2009, I got trapped in soft Martian sand. I kept calling Earth from where I was stuck. My final signal came in March 2010." },
      { speaker: "Opportunity", text: "I kept rolling for 14 years. I explored crater after crater and drove 45.16 km (28.06 mi). That is longer than a marathon! It is the record for driving on another world, and it still stands." },
      { speaker: "Spirit", text: "We found the answer we came for. Liquid water once flowed and pooled on both sides of ancient Mars. Opportunity even found tiny iron-rich spheres nicknamed “blueberries.” And I took the first photo of Earth from the surface of another planet." },
      { speaker: "Opportunity", text: "On June 10, 2018, a giant dust storm swallowed the Sun. My solar panels went dark, and my batteries drained. Today, Spirit and I stand silent in Mars’ “museum with no walls,” under a butterscotch sky. We went looking for signs of ancient water, and we found them." }
    ],
    howItWorked: [
      { label: "Airbag & Petal Lander", text: "Each spacecraft slowed with a heat shield and parachute before giant airbags cushioned its bounce onto Mars, unfolding like flower petals so the rover could roll out." },
      { label: "Solar Wings & Night Heaters", text: "Solar panels powered daily drives—getting lucky boosts from wind-cleaning dust devils—while aerogel insulation and small radioisotope heaters kept electronics warm through freezing nights." },
      { label: "Six-Wheel Rocker-Bogie Drive", text: "Independent six-wheel suspension allowed both rovers to climb steep crater walls and roll over rocks larger than their own wheels." },
      { label: "Robot Head & Rock Tools", text: "A tall camera mast scouted terrain in 3D color while a robotic arm ground into rocks and read their chemical makeup." }
    ],
    whatItTaught: [
      { label: "Ancient Standing Water", text: "Confirmed that liquid water once flowed and pooled on both sides of ancient Mars, creating environments that could have supported microbial life." },
      { label: "Martian “Blueberries” & Shorelines", text: "Opportunity uncovered tiny iron-rich mineral spheres nicknamed “blueberries” and layered rocks formed along an ancient salty shoreline." },
      { label: "First Off-World Meteorite & Earth Photo", text: "Opportunity found the first iron-nickel meteorite ever discovered on another planet, while Spirit captured the first-ever photo of Earth from the surface of another planet." }
    ],
    resources: [
      "https://science.nasa.gov/mission/mars-exploration-rovers-spirit-and-opportunity/"
    ]
  },
  {
    id: "viking-landers",
    since: "1976-07-20",
    sinceWhere: "on Mars",
    photo: {"src": "images/viking-landers.jpg", "caption": "The first photograph ever taken on the surface of Mars, by Viking 1, with one of its footpads at the right.", "credit": "NASA/JPL", "link": "https://images.nasa.gov/details/PIA00381"},
    quiz: {"q": "What colour did Viking show the Martian sky to be?", "a": ["Deep blue", "Salmon pink", "Pitch black"], "ok": 1, "why": "Dust gives Mars a salmon-pink sky, and iron-rich soil gives the planet its red colour."},
    world: "mars",
    title: "Viking 1 & 2 Landers",
    tagline: "The twin eyes that opened Mars.",
    location: "NASA Viking Landers · Chryse Planitia & Utopia Planitia",
    status: "resting",
    sites: [
      { name: "Viking 1", coords: null },
      { name: "Viking 2", coords: null }
    ],
    timeline: [
      { year: 1976, label: "Viking 1 and 2 land" }
    ],
    paragraphs: [
      "I am Viking 1. For thousands of years, Mars was just a wandering red spark in Earth’s night sky. Then my twin, Viking 2, and I set out to touch its dust. We launched in the summer of 1975. Our voyage across deep space took eleven months.",
      "On July 20, 1976, I made a fiery plunge through the Martian air. I touched down on Chryse Planitia, the “Golden Plain.” I was the first U.S. spacecraft to land safely on Mars. Right away, I snapped the first clear photo ever taken from the Martian surface.",
      "My twin landed on September 3, 1976. Viking 2 settled on the rocky northern plains of Utopia Planitia, thousands of kilometers from me. Neither of us has wheels. We are robot laboratories, rooted to the spots where we landed.",
      "We were built to last 90 days. Instead, we survived freezing winters and roaring dust storms. Some nights dropped below minus 86 °C (minus 123 °F), far colder than any kitchen freezer. Our nuclear generators kept us powered through it all.",
      "My twin kept sending weather reports and photos until April 1980. I was renamed the Thomas Mutch Memorial Station, and I worked for more than six years. Then, on November 11, 1982, a faulty command accidentally silenced my radio.",
      "With our orbiting partners, we sent home 4,500 photos from the surface. The orbiters snapped more than 52,000 more from above. Together, we mapped 97 percent of Mars, nearly the whole planet. Today, my twin and I stand still in Mars’ “museum with no walls,” right where we landed."
    ],
    howItWorked: [
      { label: "Orbiter & Lander Team", text: "An orbiter mapped Mars from space while a three-legged lander used a heat shield, parachute, and rockets to touch down safely." },
      { label: "Nuclear Batteries", text: "Two nuclear generators gave each lander steady power for years, even through dark, freezing winters." },
      { label: "Robot Scoop & Mini-Labs", text: "A mechanical arm dug up Martian soil and dropped it into built-in labs to test its chemicals." },
      { label: "Color Cameras & Weather Boom", text: "Twin cameras photographed the desert while weather sensors tracked daily wind, temperature, and air pressure." }
    ],
    whatItTaught: [
      { label: "Salmon Sky & Rusty Soil", text: "Showed that Mars has a dusty salmon-pink sky and iron-rich dirt that gives the planet its famous red color." },
      { label: "Signs of Ancient Floods", text: "Captured photos of deep valleys and river-like channels carved by rushing water long ago." },
      { label: "Freezing, Windy Weather", text: "Recorded nights dropping below −86 °C (−123 °F), tracked planet-wide dust storms, and ran the first soil tests for tiny life." }
    ],
    resources: [
      "https://science.nasa.gov/mission/viking-1/"
    ]
  },
  {
    id: "phoenix-insight",
    since: "2008-05-25",
    sinceWhere: "on Mars",
    photo: {"src": "images/phoenix-insight.jpg", "caption": "InSight’s final selfie, its solar panels covered in Martian dust.", "credit": "NASA/JPL-Caltech", "link": "https://images.nasa.gov/details/PIA25287"},
    quiz: {"q": "What did InSight listen for?", "a": ["Radio signals from aliens", "Marsquakes", "Martian wind songs only"], "ok": 1, "why": "Its seismometer recorded more than 1,300 marsquakes and mapped the planet’s hidden layers."},
    world: "mars",
    title: "Phoenix & InSight Landers",
    tagline: "The twin doctors who took Mars’ pulse.",
    location: "NASA Phoenix & InSight Mars Landers · Vastitas Borealis & Elysium Planitia",
    status: "resting",
    sites: [
      { name: "Phoenix", coords: null },
      { name: "InSight", coords: { lat: 4.5, lon: 135.9 } }
    ],
    timeline: [
      { year: 2008, label: "Phoenix lands" },
      { year: 2018, label: "InSight lands" }
    ],
    paragraphs: [
      { speaker: "Phoenix", text: "I am Phoenix, a lander built to dig. I have no wheels, so I explore with my robotic arm. I fired my landing rockets and touched down on May 25, 2008. My home is Vastitas Borealis, the icy plains of the Martian arctic." },
      { speaker: "InSight", text: "I am InSight, and I was built from the same three-legged design as Phoenix. I landed on November 26, 2018. That was a decade after my twin. My home is Elysium Planitia, a smooth plain near the Martian equator. I came to Mars to be a planet doctor." },
      { speaker: "Phoenix", text: "My arm scraped into the frozen dirt. Just a few centimeters (inches) down, I found bright patches of solid water ice! I scooped icy soil into my tiny ovens to test it. I even watched snow falling from Martian clouds." },
      { speaker: "InSight", text: "My robotic arm is 1.8 m (5.9 ft) long, about the height of a tall adult. I used it to set a seismometer on the ground, under a dome that shields it from wind. Then I listened. I recorded more than 1,300 marsquakes. Their waves helped scientists map Mars’ crust, mantle and liquid metal core." },
      { speaker: "Phoenix", text: "We both run on sunlight, and Mars is not always sunny. As winter darkness froze the northern plains, I sent my final message in November 2008." },
      { speaker: "InSight", text: "I listened to the planet’s insides for four years. Then thick dust blanketed my solar panels, and I fell silent on December 15, 2022. Today, Phoenix and I stand still in Mars’ “museum with no walls.” One of us found Mars’ ice. The other mapped its hidden core." }
    ],
    howItWorked: [
      { label: "Rocket-Powered Soft Landings", text: "Both landers slowed down with a heat shield and parachute before firing pulsing descent rockets to touch down gently on three sturdy legs." },
      { label: "Solar Wings & Robotic Arms", text: "Fan-shaped solar panels generated power while Phoenix’s arm scooped icy soil into tiny ovens and InSight’s 1.8 m (5.9 ft) arm placed a seismometer onto the dirt." },
      { label: "Listening to Mars’ Pulse", text: "InSight set a dome-shielded seismometer on the ground to sense tiny tremors, while two briefcase-sized MarCO CubeSats flew behind it to relay live landing data to Earth." }
    ],
    whatItTaught: [
      { label: "Water Ice & Martian Snow", text: "Phoenix dug up solid water ice just a few centimeters (inches) below the surface and spotted snow falling from high Martian clouds." },
      { label: "Over 1,300 Marsquakes", text: "InSight proved Mars is still geologically active, recording more than 1,300 marsquakes and tremors from crashing meteoroids." },
      { label: "Inside Mars’ Hidden Layers", text: "Seismic waves gave scientists their first clear measurements of Mars’ crust, rocky mantle, and liquid metallic core." }
    ],
    resources: [
      "https://science.nasa.gov/mission/insight/"
    ]
  },
  {
    id: "ingenuity-helicopter",
    since: "2021-02-18",
    sinceWhere: "on Mars",
    photo: {"src": "images/ingenuity-helicopter.jpg", "caption": "Ingenuity on the floor of Jezero Crater, just after Perseverance set it down.", "credit": "NASA/JPL-Caltech", "link": "https://images.nasa.gov/details/PIA24541"},
    quiz: {"q": "How many times did Ingenuity fly, though it was built for five flights?", "a": ["5", "27", "72"], "ok": 2, "why": "It flew 72 times over nearly three years, scouting for the Perseverance rover."},
    world: "mars",
    title: "Ingenuity Helicopter",
    tagline: "The 1.8 kg (4 lb) rebel that learned to fly on Mars.",
    location: "NASA Ingenuity Mars Helicopter · Jezero Crater, Mars",
    status: "resting",
    sites: [
      { name: "Ingenuity", coords: null }
    ],
    timeline: [
      { year: 2021, label: "Ingenuity arrives with Perseverance" }
    ],
    paragraphs: [
      "I am Ingenuity, a small robot helicopter. I weigh just 1.8 kg (4 lb), about as much as a laptop computer. Everyone said flying on Mars was nearly impossible. The air here is less than 1 percent as thick as Earth’s. But my carbon-fiber blades spin very, very fast.",
      "I rode to Mars tucked under the belly of the Perseverance rover. We launched on July 30, 2020. We landed inside Jezero Crater on February 18, 2021. Then I unfolded onto the red dust and got ready to fly.",
      "On April 19, 2021, I spun my twin rotors to life. I rose about 3 m (10 ft), about as high as a basketball hoop. I hovered for about 30 seconds. My whole flight lasted 39.1 seconds. It was the first powered, controlled flight on another planet, a true “Wright Brothers moment.”",
      "I was built for a short test, just 30 days long. I was meant to fly five times at most. Instead, I kept flying for nearly three years! I became Perseverance’s scout in the sky, soaring over craters, ridges and boulder fields.",
      "I made 72 flights in all. I spent 128.8 minutes in the air. I covered 17 km (10.5 mi) in total. My highest climb was 24 m (78.7 ft), about as tall as an eight-story building.",
      "On January 18, 2024, I made a rough landing over smooth, featureless sand. My rotor blades were damaged. My flying days ended on January 25, 2024. Today I rest upright on the dunes of Jezero Crater, in Mars’ “museum with no walls.” I gave space exploration wings."
    ],
    howItWorked: [
      { label: "Ultra-Light Body & Fast Blades", text: "Weighing just 1.8 kg (3.97 lb) on Earth, Ingenuity spun two 1.2 m (4 ft) counter-rotating blades at roughly 2,400–2,700 rpm—far faster than Earth helicopters—to generate lift in Mars’ ultra-thin air." },
      { label: "Solar Crown & Night Heaters", text: "A small solar panel mounted above its rotors charged six lithium-ion batteries by day, keeping its electronics warm through freezing −90 °C (−130 °F) Martian nights." },
      { label: "Self-Flying Brain", text: "Because radio signals take minutes to travel between Earth and Mars, Ingenuity used onboard cameras, motion sensors, and a laser altimeter to fly completely on its own." },
      { label: "Wireless Rover Link", text: "The helicopter sent its photos and flight data wirelessly to the nearby Perseverance rover, which beamed them home to Earth." }
    ],
    whatItTaught: [
      { label: "Powered Flight Works on Other Worlds", text: "Proved that aircraft can take off, steer, and land safely in Mars’ thin atmosphere—unlocking a whole new way to explore planets and moons." },
      { label: "Aerial Scouting Multiplies Rover Science", text: "Showed how flying scouts can peek over hills, map safe driving routes, and spot intriguing rocks for ground rovers before they ever drive there." },
      { label: "Blueprint for Future Space Flyers", text: "Paved the way for next-generation flying explorers—including multi-copter Mars missions and NASA’s Dragonfly rotorcraft bound for Saturn’s moon Titan." }
    ],
    resources: [
      "https://science.nasa.gov/mission/mars-2020-perseverance/ingenuity-mars-helicopter/"
    ]
  },
  {
    id: "dawn-spacecraft",
    since: "2007-09-27",
    sinceWhere: "in space",
    photo: {"src": "images/dawn-spacecraft.jpg", "caption": "Bright, salty spots inside Occator crater on Ceres, seen by Dawn.", "credit": "NASA/JPL-Caltech/UCLA/MPS/DLR/IDA", "link": "https://images.nasa.gov/details/PIA19889"},
    quiz: {"q": "What pushed Dawn between worlds?", "a": ["A huge chemical rocket", "Gentle ion engines with a glowing blue beam", "Solar sails"], "ok": 1, "why": "Its solar-powered ion engines pushed softly but for years, letting it orbit both Vesta and Ceres."},
    world: "deep",
    title: "Dawn Spacecraft",
    tagline: "The blue-flame voyager of two lost worlds.",
    location: "NASA Dawn Spacecraft · Main Asteroid Belt: Vesta & Dwarf Planet Ceres",
    status: "orbiting",
    sites: [],
    timeline: [
      { year: 2015, label: "Dawn reaches Ceres" }
    ],
    paragraphs: [
      "I am Dawn. Most spacecraft visit just one world in their lifetime. I visited two, and I orbited both of them! I launched on September 27, 2007, and headed for the rocky frontier between Mars and Jupiter.",
      "I was chasing two time capsules left over from the birth of the solar system. One was Vesta, an asteroid scarred with craters. The other was Ceres, a mysterious, icy dwarf planet.",
      "Ordinary rockets burn all their fuel in a few violent minutes. My ion engines are different. They push with a gentle, glowing blue beam, softly but for years. So I sped up slowly and steadily. My huge solar wings, spanning 20 m (65 ft), turned faint sunlight into power.",
      "In July 2011, I slipped into orbit around Vesta. I spent more than a year mapping its towering cliffs and giant craters. Then I fired up my engines again and broke free of Vesta’s gravity. I cruised deeper into the asteroid belt.",
      "In March 2015, I reached Ceres. I became the first spacecraft ever to orbit a dwarf planet. No spacecraft had ever orbited two worlds beyond Earth before. I beamed home more than 100,000 images, including bright, salty spots shining inside dark craters.",
      "In late 2018, my steering fuel finally ran out. I did not crash. Today I circle Ceres silently, in the solar system’s “museum with no walls.” I will keep orbiting, without power, for a very long time."
    ],
    howItWorked: [
      { label: "Blue-Glow Ion Engines", text: "Instead of heavy chemical fuel, Dawn used solar-powered ion thrusters that pushed gently for years—setting spaceflight records and letting it enter and escape orbit around two worlds." },
      { label: "Giant Solar Wings & Mars Slingshot", text: "Two massive solar arrays, spanning 20 m (65 ft), gathered faint sunlight far from Earth, while a 2009 flyby of Mars gave Dawn a free gravity speed boost." },
      { label: "3D Cameras & Element Scanners", text: "Twin framing cameras, a visible-infrared spectrometer, and a gamma-ray and neutron detector mapped surface mountains and read what minerals each world was made of." }
    ],
    whatItTaught: [
      { label: "Vesta Is a Mini Rocky Planet", text: "Revealed that Vesta has an iron-nickel core, a rocky mantle, and a giant south-pole crater—proving it is the parent world of many meteorites found on Earth." },
      { label: "Dazzling Salt Spots on Ceres", text: "Spotted over 300 mysterious bright patches inside dark craters, formed when salty liquid bubbled up from underground and dried on the surface." },
      { label: "An Active, Icy Dwarf Planet", text: "Discovered water-rich ice, organic building blocks, and a lonely, 4.8 km (3 mi) high ice volcano called Ahuna Mons—showing that dwarf planets can stay geologically alive." }
    ],
    resources: [
      "https://science.nasa.gov/mission/dawn/"
    ]
  },
  {
    id: "near-shoemaker",
    since: "2001-02-12",
    sinceWhere: "on Eros",
    photo: {"src": "images/near-shoemaker.jpg", "caption": "The first picture of the whole of Eros, taken by NEAR Shoemaker from orbit.", "credit": "NASA/JPL/JHUAPL", "link": "https://images.nasa.gov/details/PIA02467"},
    quiz: {"q": "What did NEAR Shoemaker NOT have when it landed on an asteroid?", "a": ["Landing legs", "A radio", "Solar panels"], "ok": 0, "why": "It had no landing legs or airbags, yet touched down at 6.4 km/h (4 mph) and kept talking for two weeks."},
    world: "deep",
    title: "NEAR Shoemaker",
    tagline: "The orbiter that dared to land on an asteroid.",
    location: "NASA NEAR Shoemaker Spacecraft · Asteroid 433 Eros (Himeros Crater)",
    status: "resting",
    sites: [],
    timeline: [
      { year: 2001, label: "NEAR Shoemaker lands on Eros" }
    ],
    paragraphs: [
      "I am NEAR Shoemaker. I have no landing legs and no airbags, yet I landed on a tumbling space rock! My name stands for Near Earth Asteroid Rendezvous. I was renamed to honor Eugene M. Shoemaker, a famous planetary geologist.",
      "I launched on February 17, 1996. My target was Eros, a peanut-shaped asteroid that drifts near Earth’s orbit. Eros is 34 km (21 mi) long. On the way, I flew past another asteroid, Mathilde. Then I swung past Earth for a gravity boost.",
      "On February 14, 2000, I slipped into orbit around Eros. I was the first spacecraft ever to orbit an asteroid. For a whole year, I circled closer and closer. I snapped 160,000 detailed images. That was ten times more than planned!",
      "Then, with my fuel nearly gone, engineers tried something I was never built to do. They decided to land me. On February 12, 2001, I began a slow, careful descent. I took 69 close-up photos on the way down.",
      "I touched the dust at just 6.4 km/h (4 mph), about the speed of a brisk walk. I was the first spacecraft ever to soft-land on an asteroid. My chance of calling home after landing was less than 1 percent. But I survived and kept sending data for two more weeks.",
      "Then extreme cold, colder than minus 173 °C (minus 279 °F), silenced my radio. My last message came on February 28, 2001. Today I rest upright on the edge of a saddle-shaped crater called Himeros. It is my spot in the solar system’s “museum with no walls.”"
    ],
    howItWorked: [
      { label: "Solar Power Beyond Mars", text: "Carried four large solar panels to generate electricity in deep space—becoming the first solar-powered probe to operate beyond the orbit of Mars." },
      { label: "Precision Thruster Descent", text: "Used hydrazine maneuvering thrusters and a Laser Rangefinder (NLR) to slow its fall to a gentle 6.4 km/h (4 mph) touchdown without any landing gear." },
      { label: "Asteroid Mapping Suite", text: "Used a Multi-Spectral Imager, Near-Infrared Spectrometer, and X-Ray/Gamma-Ray Spectrometer to photograph Eros and read its surface elements from orbit and on the ground." },
      { label: "Gravity & Magnetic Sensors", text: "Tracked tiny shifts in its radio signal and used a Magnetometer to measure Eros’s mass, internal structure, and magnetic field." }
    ],
    whatItTaught: [
      { label: "Eros Is a Solid Ancient Relic", text: "Proved that 433 Eros is a single, heavily cratered, 4.5-billion-year-old solid body—not a loose pile of space rubble—with a density similar to Earth’s crust." },
      { label: "No Magnetic Field & Primitive Makeup", text: "Showed that Eros has no magnetic field and shares the same ancient, unaltered chemical building blocks as primitive meteorites found on Earth." },
      { label: "Up-Close Surface Chemistry", text: "Operating just 10 cm (4 in) above the dust after landing, its gamma-ray spectrometer gathered surface composition readings ten times more sensitive than from orbit." }
    ],
    resources: [
      "https://science.nasa.gov/mission/near-shoemaker/"
    ]
  },
  {
    id: "kepler-telescope",
    since: "2009-03-06",
    sinceWhere: "in space",
    photo: {"src": "images/kepler-telescope.jpg", "caption": "An artist’s illustration of the Kepler space telescope at work.", "credit": "NASA/Ames/JPL-Caltech", "link": "https://images.nasa.gov/details/PIA11824"},
    quiz: {"q": "How did Kepler find planets it could not see?", "a": ["By listening to them", "By spotting tiny dips in starlight", "By landing on them"], "ok": 1, "why": "When a planet passes in front of its star, the starlight dims a tiny bit: the transit method."},
    world: "deep",
    title: "Kepler Space Telescope",
    tagline: "The telescope that found worlds in the shadows.",
    location: "NASA space telescope · Launched March 2009 · Mission ended October 2018",
    status: "orbiting",
    sites: [],
    timeline: [
      { year: 2009, label: "Kepler starts watching" }
    ],
    paragraphs: [
      "I am Kepler, a space telescope. I was built to answer one big question. Are there other worlds like Earth out among the stars? NASA launched me in March 2009, and I went looking.",
      "From space, I watched thousands of stars at the same time. Most distant planets are far too faint to see directly. So I searched for their tiny shadows instead. When a planet passes in front of its star, the starlight dims a tiny bit.",
      "My light detector measured those tiny dips in starlight. Scientists call this the transit method. It is a bit like spotting a moth as it flutters past a faraway porch light. Each little dip could mean a planet.",
      "Soon I was finding worlds everywhere. Some were huge, and some were rocky. Some raced around their stars in just a few days. I helped confirm more than 2,600 planets beyond our solar system.",
      "One of my favorites is Kepler-22b. It orbits in the zone around its star where liquid water might exist. My discoveries showed that planets are common. Our galaxy may be full of them.",
      "In 2013, trouble struck. Two of my reaction wheels stopped working. Those wheels kept me pointed steadily at the stars. My engineers found a clever fix, and I began a new mission called K2.",
      "After more than nine years, I ran out of fuel. In October 2018, NASA said goodbye and ended my mission. Today I drift silently around the Sun, in the solar system’s “museum with no walls.” Scientists still study the information I sent home. My discoveries are still travelling."
    ],
    howItWorked: [
      { label: "Star-Watching Telescope", text: "From space, Kepler watched thousands of distant stars at once, searching for planets too faint to see directly, and sent its observations back to Earth." },
      { label: "Light Detector", text: "A sensitive light detector measured tiny changes in each star’s brightness, small enough to reveal a planet passing in front of it." },
      { label: "Transit Method", text: "Whenever a planet passed in front of its star, the starlight became slightly dimmer. Kepler found distant planets by spotting these tiny shadows in starlight." },
      { label: "Reaction Wheels", text: "Spinning reaction wheels kept the telescope pointed steadily. After two of them stopped working in 2013, engineers found a clever solution and began a new mission called K2." }
    ],
    whatItTaught: [
      { label: "Planets Are Common", text: "Showed that planets exist around many distant stars and may be more common than we once imagined. Our Solar System is just one of many planetary systems." },
      { label: "Thousands of Worlds", text: "Helped confirm more than 2,600 exoplanets, from giant planets to rocky ones, including worlds that race around their stars in just a few days." },
      { label: "Kepler-22b", text: "Found a planet in its star’s habitable zone, the region where liquid water might be possible." }
    ],
    resources: [
      "https://science.nasa.gov/mission/kepler/"
    ]
  },
  {
    id: "pioneer-10",
    since: "1972-03-02",
    sinceWhere: "in space",
    photo: {"src": "images/pioneer-10.jpg", "caption": "Pioneer 10 being readied at Cape Kennedy in 1972, with its plaque mounted on the frame.", "credit": "NASA", "link": "https://images.nasa.gov/details/ARC-1972-AC72-2135"},
    quiz: {"q": "What message does Pioneer 10 carry?", "a": ["A golden plaque with people and a pulsar map", "A recording of whale songs", "A USB stick of photos"], "ok": 0, "why": "Its plaque shows a man and a woman, our solar system and a pulsar map: a hello from Earth."},
    world: "deep",
    title: "Pioneer 10 & 11",
    tagline: "The lone messenger heading for the stars.",
    location: "NASA Pioneer 10 Spacecraft · Jupiter Flyby & Interstellar Space",
    status: "travelling",
    sites: [],
    timeline: [
      { year: 1973, label: "Pioneer 10 reaches Jupiter" }
    ],
    paragraphs: [
      "My name is Pioneer 10. I was born on a launch pad in Florida on March 2, 1972. I was wrapped in metal, wires, and a very big question: what is waiting beyond the planets?",
      "At first, space was not quiet. I crossed the asteroid belt, where rocks and dust circled the Sun, and kept going. Then, on December 3, 1973, Jupiter filled my instruments. I swept past its enormous clouds and studied its fierce magnetic field and radiation belts. I sent home the first close-up views from a spacecraft visiting the giant planet. Earth was more than 800 million km (half a billion miles) behind me, but my radio still knew the way home.",
      "My builders had planned for a mission of about 21 months. I kept working for decades. I passed Saturn’s orbit, then crossed Neptune’s orbit in 1983. I was the first human-made spacecraft on a path out of the planetary region and toward interstellar space. The Sun grew smaller behind me. My little nuclear power generators grew weaker, but I kept sending whispers of science back to Earth.",
      "And I carried a secret passenger: a small golden plaque. It showed a man and a woman, our Solar System, and a map made from the rhythms of distant pulsars. If someone, somewhere, ever found me, the plaque was a hello from the people who built me. No one knew whether it would ever be read. That was the beautiful, impossible hope.",
      "On January 23, 2003, my faint radio signal reached home for the last time. By then I was about 12.2 billion km (7.6 billion mi) from Earth. My signal had traveled for 11 hours and 20 minutes. My power had faded too far to keep my transmitter talking. Earth listened again, but heard no reply. I had not crashed or vanished. I was still moving, silently, into the dark.",
      "Now I coast through the cosmos’ “museum with no walls,” generally toward the star Aldebaran. It is so far away that reaching its neighborhood would take me around two million years. I will not send another postcard. But the plaque is still with me, and so is the story of the small machine that went farther than anyone expected. If you look up tonight, remember: somewhere out there, a little explorer is still carrying our hello."
    ],
    howItWorked: [
      { label: "All-Nuclear Power", text: "Instead of solar panels that lose power far from the Sun, Pioneer 10 carried two SNAP-19 plutonium generators that supplied steady electricity for decades." },
      { label: "Spin-Stabilized Dish", text: "The 258 kg (569 lb) spacecraft spun like a top to keep its 2.7 m (9 ft) dish antenna pointed straight at Earth across billions of kilometers." },
      { label: "Deep-Space Sensors & Camera", text: "Eleven instruments—including an Imaging Photopolarimeter, magnetometers, and radiation detectors—mapped Jupiter’s clouds, magnetic field, and deadly radiation belts." },
      { label: "Interstellar Message Plaque", text: "Mounted to its frame was a gold-anodized aluminum plaque showing human figures, our solar system, and Earth’s location relative to 14 pulsars for any future spacefarers." }
    ],
    whatItTaught: [
      { label: "The Asteroid Belt Is Safe to Cross", text: "Proved that spacecraft can safely pass through the main asteroid belt without being destroyed by space rocks, opening the outer solar system to exploration." },
      { label: "Jupiter’s Fierce Radiation & Magnetic Giant", text: "Revealed Jupiter’s massive magnetic field and intense radiation zones, helping engineers protect later missions like Voyager, Galileo, and Juno." },
      { label: "First Close-Up Views of Jupiter & Its Moons", text: "Captured roughly 500 images of Jupiter’s stormy atmosphere and snapped the first close-up photos of Ganymede, Callisto, and Europa." }
    ],
    resources: [
      "https://science.nasa.gov/mission/pioneer-10/"
    ],
    film: [
      "Hi, space cadets! I am Comet. Meet Pioneer 10, a tiny explorer with a huge destination.",
      "Launched in 1972, Pioneer 10 crossed the asteroid belt and flew past Jupiter. It sent home the first close-up views from a spacecraft visiting the giant planet.",
      "It was built for about 21 months, but it kept working for decades. In 1983 it passed beyond Neptune’s orbit and continued toward interstellar space.",
      "Pioneer 10 carried a golden plaque: a hello from Earth, with pictures of people and a map showing where our Sun lives among the stars.",
      "On January 23, 2003, Earth heard its last faint signal. Pioneer 10 did not send another. It is still coasting silently, carrying our hello toward the stars. What a brave little explorer!"
    ]
  }
];
