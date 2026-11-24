"""Text-to-speech worker for tools/narration.py and tools/make_videos.py.

Runs inside a Python environment that has the engine installed and keeps the model loaded.
Protocol: one JSON request per stdin line, one JSON reply per stdout line.
    {"text": "...", "out": "/abs/path.wav", "seed": 0}  ->  {"duration": 2.41}

Engines
  chatterbox  Chatterbox (Resemble AI, MIT), built-in voice, the same settings as the YouTube channels:
              exaggeration 0.5, cfg_weight 0.3, slowed to 0.85x with ffmpeg atempo, trimmed and levelled.
  kokoro      Kokoro-82M (Apache-2.0), voice af_heart.

    <env>/bin/python tools/tts_worker.py chatterbox
"""
import json, os, subprocess, sys, tempfile

import numpy as np
import soundfile as sf
import torch

SR = 24000
TARGET_RMS = 0.08
TAIL = 0.25          # pause kept after each phrase, so consecutive clips sound like natural sentences
DEVICE = 'cuda' if torch.cuda.is_available() else 'cpu'


def trim(a, thresh=0.01, pad=0.04):
    idx = np.where(np.abs(a) > thresh)[0]
    if not len(idx):
        return a
    return a[max(0, idx[0] - int(pad * SR)):min(len(a), idx[-1] + int(pad * SR))]


def level(a):
    a = a * (TARGET_RMS / (np.sqrt(np.mean(a ** 2)) + 1e-9))
    peak = np.max(np.abs(a))
    return a / peak * 0.95 if peak > 0.95 else a


def atempo(a, speed):
    with tempfile.TemporaryDirectory() as d:
        sf.write(f'{d}/in.wav', a, SR)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{d}/in.wav', '-filter:a', f'atempo={speed}', f'{d}/out.wav'], check=True)
        return sf.read(f'{d}/out.wav', dtype='float32')[0]


class Chatterbox:
    def __init__(self):
        from chatterbox.tts import ChatterboxTTS
        self.model = ChatterboxTTS.from_pretrained(device=DEVICE)

    def say(self, text):
        wav = self.model.generate(text, exaggeration=0.5, cfg_weight=0.3)
        return atempo(wav.squeeze(0).cpu().numpy(), 0.85)


class Kokoro:
    def __init__(self):
        from kokoro import KPipeline
        self.pipe = KPipeline(lang_code='a', device=DEVICE, repo_id='hexgrad/Kokoro-82M')

    def say(self, text):
        return np.concatenate([r.audio.numpy() for r in self.pipe(text, voice='af_heart')])


def main():
    reply = sys.stdout
    sys.stdout = sys.stderr          # libraries print progress to stdout; keep that channel for our replies only
    engine = {'chatterbox': Chatterbox, 'kokoro': Kokoro}[sys.argv[1]]()
    print(json.dumps({'ready': True}), file=reply, flush=True)
    for line in sys.stdin:
        req = json.loads(line)
        torch.manual_seed(req.get('seed', 0))
        a = level(trim(engine.say(req['text']).astype(np.float32)))
        a = np.concatenate([a, np.zeros(int(TAIL * SR), np.float32)])
        sf.write(req['out'], a, SR)
        print(json.dumps({'duration': round(len(a) / SR, 3)}), file=reply, flush=True)


if __name__ == '__main__':
    main()
