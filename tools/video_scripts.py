"""Scripts for the story videos made by tools/make_videos.py.

NEW: one film per story without a video. Each line is (kicker, card title, narration). The first line is the
title scene and the last is the "Today" scene. Facts come only from the story pages (data/stories.js).

REVOICE: the two original videos, re-narrated in the same voice. Each line starts where the original narrator
started it (seconds), so the pictures and Apollo's burned-in captions stay in step.
"""

H, W = 'How it worked', 'What it taught us'

NEW = {
    'alsep-science-packages': {
        'description': 'How Apollo 12’s Intrepid and its ALSEP science station worked, and the first artificial moonquake.',
        'lines': [
            ('The Moon · 1969', '', 'This is Intrepid, the Apollo 12 lunar module, and the science station its crew left on the Moon.'),
            (H, 'Two-Stage Design', 'Intrepid had two stages. Its four-legged base doubled as a launchpad for the upper cabin’s trip back to orbit.'),
            (H, 'Six ALSEP Sensors', 'A short walk away, the crew set up ALSEP. Cables linked a seismometer, a magnetometer, a dust detector and three solar-wind and gas instruments.'),
            (H, 'Nuclear Power', 'A SNAP-27 generator gave the station 70 watts of steady power through the freezing lunar nights.'),
            (W, 'First Artificial Moonquake', 'Then NASA steered Intrepid’s empty upper cabin back into the Moon, 60 km (37 mi) away.'),
            (W, 'A Moon That Rings', 'The seismometer felt the ground ring for nearly an hour. The Moon’s dry, fractured inside rings like a stone bell.'),
            (W, 'Moonquakes, Meteoroids & Solar Wind', 'Until September 30, 1977, ALSEP tracked deep moonquakes, meteoroid impacts and invisible solar winds.'),
            ('Today', '', 'Today, Intrepid rests in the Ocean of Storms, in the Moon’s museum with no walls.'),
        ]},
    'spirit-opportunity': {
        'description': 'How the twin rovers Spirit and Opportunity explored Mars, and the driving record that still stands.',
        'lines': [
            ('Mars · 2004', '', 'Meet Spirit and Opportunity, twin robot geologists sent to Mars to find out if water ever flowed there.'),
            (H, 'Airbag & Petal Lander', 'Each rover fell behind a heat shield and parachute, then bounced down inside giant airbags that opened like flower petals.'),
            (H, 'Six-Wheel Rocker-Bogie Drive', 'Six wheels on a rocker-bogie suspension let them climb crater walls and roll over rocks bigger than their wheels.'),
            (H, 'Solar Wings & Night Heaters', 'Solar panels powered their drives, and small heaters kept their electronics warm through freezing nights.'),
            (H, 'Robot Head & Rock Tools', 'A tall camera mast scouted the land in 3D, while a robotic arm ground into rocks to read what they were made of.'),
            (W, 'Ancient Standing Water', 'They proved that liquid water once flowed and pooled on both sides of ancient Mars.'),
            (W, 'Martian “Blueberries”', 'Opportunity found tiny iron-rich spheres nicknamed blueberries, and the first iron-nickel meteorite found on another planet.'),
            (W, 'A Record That Still Stands', 'Built for 90 days, Opportunity drove 45.16 km (28.06 mi), an off-world driving record that still stands.'),
            ('Today', '', 'Today, both rovers rest silent under a butterscotch sky, in Mars’ museum with no walls.'),
        ]},
    'viking-landers': {
        'description': 'How the Viking landers and orbiters worked, and what they revealed about the red planet.',
        'lines': [
            ('Mars · 1976', '', 'These are Viking 1 and Viking 2, the twin landers that first opened human eyes on the surface of Mars.'),
            (H, 'Orbiter & Lander Team', 'Each mission paired an orbiter that mapped Mars from space with a three-legged lander that touched down using a heat shield, a parachute and rockets.'),
            (H, 'Nuclear Batteries', 'Two nuclear generators gave each lander steady power for years, even through dark, freezing winters.'),
            (H, 'Robot Scoop & Mini-Labs', 'A mechanical arm dug up soil and dropped it into built-in labs to test its chemicals.'),
            (H, 'Color Cameras & Weather Boom', 'Twin cameras photographed the desert, while weather sensors tracked wind, temperature and air pressure.'),
            (W, 'Salmon Sky & Rusty Soil', 'Viking showed that Mars has a dusty, salmon-pink sky and iron-rich soil that gives the planet its red color.'),
            (W, 'Freezing, Windy Weather', 'The landers recorded nights below −86 °C (−123 °F), tracked planet-wide dust storms, and ran the first soil tests for tiny life.'),
            (W, 'Signs of Ancient Floods', 'Photos showed deep valleys and river-like channels carved by rushing water long ago.'),
            ('Today', '', 'Built for 90 days, Viking 1 worked for more than six years. Today both landers stand where they touched down, in Mars’ museum with no walls.'),
        ]},
    'phoenix-insight': {
        'description': 'How the Phoenix and InSight landers dug for ice and listened to marsquakes.',
        'lines': [
            ('Mars · 2008 & 2018', '', 'Phoenix and InSight were built from the same three-legged design, ten years apart, to explore beneath the Martian surface.'),
            (H, 'Rocket-Powered Soft Landings', 'Both slowed down with a heat shield and parachute, then fired pulsing rockets to touch down gently on three sturdy legs.'),
            (H, 'Solar Wings & Robotic Arms', 'Fan-shaped solar panels made their power, and Phoenix used its arm to scoop icy soil into tiny ovens.'),
            (H, 'Listening to Mars’ Pulse', 'InSight’s 1.8 m (5.9 ft) arm set a dome-shielded seismometer on the ground to feel the tiniest tremors.'),
            (W, 'Water Ice & Martian Snow', 'Phoenix dug up solid water ice just a few centimeters (inches) below the surface, and watched snow fall from Martian clouds.'),
            (W, 'Over 1,300 Marsquakes', 'InSight recorded more than 1,300 marsquakes, proving Mars is still geologically active.'),
            (W, 'Inside Mars’ Hidden Layers', 'Those seismic waves gave scientists their first clear measurements of Mars’ crust, rocky mantle and liquid metal core.'),
            ('Today', '', 'Today, both landers stand still on the plains of Mars, in the museum with no walls.'),
        ]},
    'ingenuity-helicopter': {
        'description': 'How the Ingenuity helicopter flew in Mars’ thin air, from its first 39-second flight to 72 flights.',
        'lines': [
            ('Mars · 2021', '', 'Ingenuity was a tiny helicopter that rode to Mars under the Perseverance rover, and made the first powered, controlled flight on another planet.'),
            (H, 'Ultra-Light Body & Fast Blades', 'It weighed just 1.8 kg (4 lb), and its two counter-rotating blades spun far faster than a helicopter’s on Earth, to grip Mars’ ultra-thin air.'),
            (H, 'Solar Crown & Night Heaters', 'A small solar panel above the rotors charged six batteries by day, keeping its electronics warm through freezing nights.'),
            (H, 'Self-Flying Brain', 'Radio signals take minutes to reach Mars, so Ingenuity flew on its own, using cameras, motion sensors and a laser altimeter.'),
            (W, 'Powered Flight Works on Other Worlds', 'On April 19, 2021, it rose about 3 m (10 ft) and hovered, in a flight that lasted 39.1 seconds.'),
            (W, 'Aerial Scouting Multiplies Rover Science', 'Built for five test flights, it flew 72 times, scouting safe routes and interesting rocks for the rover.'),
            (W, 'Blueprint for Future Space Flyers', 'It paved the way for future flying explorers, like NASA’s Dragonfly rotorcraft bound for Saturn’s moon Titan.'),
            ('Today', '', 'Today, Ingenuity rests upright on the dunes of Jezero Crater, in Mars’ museum with no walls.'),
        ]},
    'dawn-spacecraft': {
        'description': 'How Dawn’s ion engines carried it to orbit two worlds, Vesta and Ceres.',
        'lines': [
            ('Deep space · 2007', '', 'Dawn was the first spacecraft to orbit two worlds beyond Earth: the asteroid Vesta and the dwarf planet Ceres.'),
            (H, 'Blue-Glow Ion Engines', 'Instead of heavy chemical fuel, Dawn used solar-powered ion engines that pushed gently, for years, with a glowing blue beam.'),
            (H, 'Giant Solar Wings & Mars Slingshot', 'Huge solar arrays, spanning 20 m (65 ft), turned faint sunlight into power, and a 2009 flyby of Mars gave it a free speed boost.'),
            (H, '3D Cameras & Element Scanners', 'Twin cameras, a spectrometer and a gamma-ray and neutron detector mapped each world and read what it was made of.'),
            (W, 'Vesta Is a Mini Rocky Planet', 'At Vesta, Dawn found an iron-nickel core, a rocky mantle and a giant crater at the south pole.'),
            (W, 'Dazzling Salt Spots on Ceres', 'At Ceres, it spotted more than 300 bright patches, left where salty liquid bubbled up and dried.'),
            (W, 'An Active, Icy Dwarf Planet', 'It even found a lonely ice volcano, Ahuna Mons, showing that dwarf planets can stay geologically alive.'),
            ('Today', '', 'Its steering fuel ran out in 2018. Today, Dawn still circles Ceres, in the solar system’s museum with no walls.'),
        ]},
    'near-shoemaker': {
        'description': 'How NEAR Shoemaker orbited the asteroid Eros, then landed on it without any landing gear.',
        'lines': [
            ('Deep space · 2000', '', 'NEAR Shoemaker was the first spacecraft to orbit an asteroid, and then it landed on one.'),
            (H, 'Solar Power Beyond Mars', 'Four large solar panels made it the first solar-powered probe to work beyond the orbit of Mars.'),
            (H, 'Asteroid Mapping Suite', 'An imager and three spectrometers photographed the asteroid Eros and read the elements on its surface.'),
            (H, 'Gravity & Magnetic Sensors', 'Tiny shifts in its radio signal, and a magnetometer, measured Eros’ mass, its inside and its magnetic field.'),
            (H, 'Precision Thruster Descent', 'It had no landing legs, so thrusters and a laser rangefinder slowed its fall to a gentle 6.4 km/h (4 mph).'),
            (W, 'Eros Is a Solid Ancient Relic', 'NEAR showed that Eros is a single, solid body about 4.5 billion years old, not a loose pile of rubble.'),
            (W, 'No Magnetic Field & Primitive Makeup', 'Eros has no magnetic field, and it is made of the same ancient building blocks as primitive meteorites found on Earth.'),
            (W, 'Up-Close Surface Chemistry', 'After landing, its gamma-ray spectrometer took readings ten times more sensitive than from orbit.'),
            ('Today', '', 'Today, NEAR Shoemaker rests on the edge of Himeros crater, in the solar system’s museum with no walls.'),
        ]},
    'kepler-telescope': {
        'description': 'How the Kepler Space Telescope found planets by spotting tiny shadows in starlight.',
        'lines': [
            ('Deep space · 2009', '', 'The Kepler Space Telescope was built to answer one big question: are there other worlds like Earth?'),
            (H, 'Star-Watching Telescope', 'From space, Kepler watched thousands of distant stars at once.'),
            (H, 'Transit Method', 'When a planet passes in front of its star, the starlight dims slightly. Kepler searched for these tiny shadows.'),
            (H, 'Light Detector', 'Its sensitive light detector measured changes in brightness small enough to reveal a passing planet.'),
            (H, 'Reaction Wheels', 'Spinning reaction wheels kept it pointed steadily. When two stopped working in 2013, engineers found a clever fix and began a new mission called K2.'),
            (W, 'Thousands of Worlds', 'Kepler helped confirm more than 2,600 planets beyond our solar system, from giant planets to rocky ones.'),
            (W, 'Kepler-22b', 'One of them, Kepler-22b, orbits in the zone around its star where liquid water might exist.'),
            (W, 'Planets Are Common', 'Kepler showed that planets are common, and our galaxy may be full of them.'),
            ('Today', '', 'Its mission ended in October 2018. Today, Kepler drifts silently around the Sun, in the solar system’s museum with no walls.'),
        ]},
    'pioneer-10': {
        'description': 'How Pioneer 10 crossed the asteroid belt, flew past Jupiter and headed for the stars.',
        'lines': [
            ('Deep space · 1972', '', 'Pioneer 10 sent home the first close-up views of Jupiter, then headed out of the planetary region toward interstellar space.'),
            (H, 'All-Nuclear Power', 'Far from the Sun, solar panels lose power, so two SNAP-19 plutonium generators kept it running for decades.'),
            (H, 'Spin-Stabilized Dish', 'It spun like a top to keep its 2.7 m (9 ft) dish antenna pointed straight at Earth.'),
            (H, 'Deep-Space Sensors & Camera', 'Eleven instruments mapped Jupiter’s clouds, its magnetic field and its deadly radiation belts.'),
            (W, 'The Asteroid Belt Is Safe to Cross', 'It proved that spacecraft can safely cross the asteroid belt, opening the way to the outer solar system.'),
            (W, 'Jupiter’s Fierce Radiation', 'Its readings of Jupiter’s radiation helped engineers protect later missions like Voyager, Galileo and Juno.'),
            (H, 'Interstellar Message Plaque', 'It carries a golden plaque showing a man and a woman, our solar system, and Earth’s place among 14 pulsars.'),
            ('Today', '', 'Its last signal reached Earth on January 23, 2003. Pioneer 10 is still travelling, through the cosmos’ museum with no walls.'),
        ]},
}

STATUS = {'resting': 'Resting', 'orbiting': 'Orbiting', 'travelling': 'Still travelling'}

REVOICE = {
    'apollo-lunar-modules': {
        'captions': False,          # the video already has captions burned in
        'lines': [
            (0.00, 'On July 20, 1969, the Eagle spaceship dodged massive boulders with under 30 seconds of fuel left, landing on the Sea of Tranquility.'),
            (10.12, 'Then, Neil Armstrong and Buzz Aldrin climbed down a nine-rung ladder to take humanity’s first steps.'),
            (16.56, 'When the astronauts headed home, Eagle’s upper cabin blasted into orbit, leaving her golden four-legged base behind forever.'),
            (23.04, 'They also abandoned two science gifts.'),
            (26.08, 'First, a solar-powered EASEP station that easily survived temperatures thirty degrees hotter than predicted.'),
            (32.80, 'Second, a zero-power panel of 100 tiny quartz mirrors.'),
            (37.50, 'Over 57 years later, astronomers on Earth still fire laser beams to bounce off those exact mirrors.'),
            (44.16, 'Those laser pulses prove an astonishing fact.'),
            (47.24, 'The Moon is slowly drifting away at 3.8 centimeters every year.'),
            (53.04, 'Today, Eagle’s golden base stands frozen in the Moon’s museum with no walls, resting perfectly untouched by wind or time.'),
        ]},
    'sojourner-rover': {
        'captions': True,
        'lines': [
            (0.00, 'Imagine dropping a fragile robot onto Mars at 50 km/h, wrapped inside a giant cluster of airbags.'),
            (7.06, 'On July 4, 1997, NASA’s Mars Pathfinder bounced 15 m into the Martian sky, again and again, before rolling to a stop in Ares Vallis.'),
            (15.22, 'Renamed the Carl Sagan Memorial Station, the lander unfolded its solar petals and lowered a ramp.'),
            (20.58, 'Out rolled Sojourner, a microwave-sized explorer of just 10.4 kg, and the very first rover to drive on another world.'),
            (30.00, 'Built to last just seven days, Sojourner kept exploring for nearly three months.'),
            (34.80, 'Using onboard cameras and laser eyes to steer around boulders, it snapped over 550 photos and pressed its rock-sniffing sensor against smooth pebbles shaped by ancient rushing water.'),
            (49.88, 'After beaming home over two billion bits of discovery, Pathfinder went silent.'),
            (54.94, 'Today, little Sojourner sits parked beside its lander under a butterscotch sky.'),
            (59.08, 'The fearless pioneer that cleared the road for every Mars rover after it.'),
        ]},
}
