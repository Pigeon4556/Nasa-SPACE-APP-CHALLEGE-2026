# Story videos

Each story can have one video. Adding one takes two steps: drop the files in this folder, then add one line to `data/videos.js`.

## 1. Name the files after the story id

| File | What it is |
| --- | --- |
| `videos/<story-id>.mp4` | the video |
| `videos/<story-id>.jpg` | the poster frame, shown before play (keep it under about 50 KB) |
| `videos/<story-id>.vtt` | captions, optional ([WebVTT](https://developer.mozilla.org/en-US/docs/Web/API/WebVTT_API)) |

The story ids are:

```
apollo-lunar-modules    lunar-roving-vehicles   alsep-science-packages  surveyor-landers
sojourner-rover         spirit-opportunity      viking-landers          phoenix-insight
ingenuity-helicopter    dawn-spacecraft         near-shoemaker          kepler-telescope
pioneer-10
```

## 2. Encode for the web

Target: 1280×720 (or 720×1280 for vertical), H.264 video, AAC audio, `+faststart`, **12 MB at most**.

```sh
ffmpeg -i in.mp4 -vf scale=1280:-2 -c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart videos/<id>.mp4
```

For a vertical video, use `-vf scale=720:-2` instead. If the file is over 12 MB, raise `-crf` (28, 29…) and encode again.

Make the poster from a frame of the video:

```sh
ffmpeg -ss 3 -i videos/<id>.mp4 -frames:v 1 -vf scale=1280:-2 -q:v 5 videos/<id>.jpg
```

## 3. Add one line to `data/videos.js`

```js
'viking-landers': { src:'videos/viking-landers.mp4', poster:'videos/viking-landers.jpg', captions:null, aspect:'16:9', description:'One short sentence about the video.' },
```

- `aspect` is `'16:9'` for landscape or `'9:16'` for vertical. Vertical videos are shown centred at a comfortable height.
- `captions` is `'videos/<id>.vtt'` when you have captions, otherwise `null`.
- `description` appears as a short paragraph under the player.

That's it: reload the story page and the "Video coming soon" placeholder is replaced by the player. Videos use `preload="none"`, so nothing downloads until someone presses play.

## Interactive cinematics

A story can show an HTML animation instead of a video. Put the page in `cinematics/` and register it with:

```js
'lunar-roving-vehicles': { cinematic:'cinematics/apollo-15-falcon.html' },
```

## Making a film with the Chatterbox voice

Nine of the videos are short films made by `tools/make_videos.py`. Each one uses the story's own 3D model and fact cards, is narrated by Chatterbox (the same voice as Comet and the YouTube channels), and gets a captions file. The Apollo and Sojourner videos were re-narrated with the same voice, over their original music.

1. Edit the lines in `tools/video_scripts.py`. Each line is a fact card plus what the narrator says.
2. Record the narration (GPU; every take is checked by Whisper and retaken if words come out wrong): `python tools/make_videos.py record <story-id>`
3. Preview the frames: `python tools/make_videos.py sheet <story-id>` (writes a contact sheet to `tools/.video-cache/`)
4. Render: `python tools/make_videos.py render <story-id>`. This writes `videos/<story-id>.mp4`, `.jpg` and `.vtt`. Then add its line to `data/videos.js`.

To re-narrate an original video: `python tools/make_videos.py revoice <story-id>`. It separates the old voice from the music (Demucs), fits each new line into the original line's timing, and keeps the original music.

Setup is described at the top of `tools/narration.py` and `tools/make_videos.py`.
