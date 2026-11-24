/* Rocket Raccoons: video registry. Adding a video = drop the files into videos/ and add one line here.
 * See videos/README.md for naming and encoding.
 *
 *   src          videos/<story-id>.mp4
 *   poster       videos/<story-id>.jpg  (shown before play; keep it small)
 *   captions     videos/<story-id>.vtt, or null
 *   aspect       '16:9' (landscape) or '9:16' (vertical)
 *   description  one short sentence shown under the player
 *   cinematic    instead of src: an HTML page in cinematics/ shown in an iframe
 *   title        optional: accessible name for a cinematic
 *
 * Stories with no entry show "Video coming soon".
 */
window.RR_VIDEOS = {
  'apollo-lunar-modules': { src:'videos/apollo-lunar-modules.mp4', poster:'videos/apollo-lunar-modules.jpg', captions:null, aspect:'9:16', description:'An animated short about Eagle’s landing at Tranquility Base and the laser mirrors scientists still use today. Captions are built into the video.' },
  'sojourner-rover':      { src:'videos/sojourner-rover.mp4',      poster:'videos/sojourner-rover.jpg',      captions:'videos/sojourner-rover.vtt', aspect:'16:9', description:'A narrated animation of Mars Pathfinder’s airbag landing in Ares Vallis and Sojourner’s first drive among the boulders.' },
  'alsep-science-packages':{ src:'videos/alsep-science-packages.mp4', poster:'videos/alsep-science-packages.jpg', captions:'videos/alsep-science-packages.vtt', aspect:'16:9', description:"How Apollo 12’s Intrepid and its ALSEP science station worked, and the first artificial moonquake." },
  'spirit-opportunity':   { src:'videos/spirit-opportunity.mp4', poster:'videos/spirit-opportunity.jpg', captions:'videos/spirit-opportunity.vtt', aspect:'16:9', description:"How the twin rovers Spirit and Opportunity explored Mars, and the driving record that still stands." },
  'viking-landers':       { src:'videos/viking-landers.mp4', poster:'videos/viking-landers.jpg', captions:'videos/viking-landers.vtt', aspect:'16:9', description:"How the Viking landers and orbiters worked, and what they revealed about the red planet." },
  'phoenix-insight':      { src:'videos/phoenix-insight.mp4', poster:'videos/phoenix-insight.jpg', captions:'videos/phoenix-insight.vtt', aspect:'16:9', description:"How the Phoenix and InSight landers dug for ice and listened to marsquakes." },
  'ingenuity-helicopter': { src:'videos/ingenuity-helicopter.mp4', poster:'videos/ingenuity-helicopter.jpg', captions:'videos/ingenuity-helicopter.vtt', aspect:'16:9', description:"How the Ingenuity helicopter flew in Mars’ thin air, from its first 39-second flight to 72 flights." },
  'dawn-spacecraft':      { src:'videos/dawn-spacecraft.mp4', poster:'videos/dawn-spacecraft.jpg', captions:'videos/dawn-spacecraft.vtt', aspect:'16:9', description:"How Dawn’s ion engines carried it to orbit two worlds, Vesta and Ceres." },
  'near-shoemaker':       { src:'videos/near-shoemaker.mp4', poster:'videos/near-shoemaker.jpg', captions:'videos/near-shoemaker.vtt', aspect:'16:9', description:"How NEAR Shoemaker orbited the asteroid Eros, then landed on it without any landing gear." },
  'kepler-telescope':     { src:'videos/kepler-telescope.mp4', poster:'videos/kepler-telescope.jpg', captions:'videos/kepler-telescope.vtt', aspect:'16:9', description:"How the Kepler Space Telescope found planets by spotting tiny shadows in starlight." },
  'pioneer-10':           { src:'videos/pioneer-10.mp4', poster:'videos/pioneer-10.jpg', captions:'videos/pioneer-10.vtt', aspect:'16:9', description:"How Pioneer 10 crossed the asteroid belt, flew past Jupiter and headed for the stars." },
  'lunar-roving-vehicles':{ cinematic:'cinematics/apollo-15-falcon.html', title:'Apollo 15 Falcon lunar landing and rover cinematic' },
  'surveyor-landers':     { cinematic:'cinematics/surveyor-3.html', title:'Surveyor 3: The Bouncing Robot, an interactive narrated cinematic' }
};
