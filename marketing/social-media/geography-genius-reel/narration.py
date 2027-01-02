"""Reads the script aloud and writes out/voice.mp3.

Voice: am_fenrir from Kokoro-82M (Apache 2.0, free for commercial use), pitched up by a fifth of its frequency and sped up to about 275 words a minute.
Setup: pip install kokoro-onnx, then put these from huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX in model/:
onnx/model.onnx and voices/am_fenrir.bin. Needs ffmpeg.
"""
import os, subprocess, wave
import numpy as np
from kokoro_onnx import Kokoro

os.chdir(os.path.dirname(os.path.abspath(__file__)))
os.makedirs('out', exist_ok=True)
SPEED, HIGHER, FASTER, GAP = 1.12, 1.2, 1.13, 1.0  # HIGHER raises pitch and pace together
# (line, pause after in s, speed multiplier)
L=[('A guy looks at your tikka masala and says: go back to India with that shit!',.10,1),
("So you, being a geography genius, tell him it's from fucking Scotland.",.10,1),
("He doesn't believe you.",.05,1),('So you throw him on a plane.',.08,1),
("It lands so fucking hard, it's the seventies.",.10,1),
("You're in Glasgow. Some guy says his chicken's too fucking dry.",.08,1),
("The chef's eating tomato soup, for his fucking ulcer.",.06,1),('So he dumps it on.',.12,1),
('Boom! Tikka masala.',.12,.95),('Genius.',.22,.85),
('Scotland throws you a parade.',.06,1),('You get a kilt.',.05,.95),('A castle.',.05,.95),('A fucking goose.',.12,.95),
('So you grab the mic, and say India and Pakistan had nothing to do with it.',.28,1),
('Wait. Fuck.',.25,.85),('The bagpipes stop.',.18,.95),
('Where the fuck do you think the chicken tikka came from?',.12,1),
('One point seven billion people stand up at once.',.08,1),
('The whole planet tips over, like a fucking dinner plate.',.08,1),
('Scotland slides across the map, and slams straight into India.',.15,1),
("Now it's from both.",.20,.9),('Fucking genius.',.3,.85)]

voice = np.fromfile('model/am_fenrir.bin', np.float32).reshape(-1, 1, 256)
np.savez('model/voices.npz', am_fenrir=voice)
k, out, lines, n = Kokoro('model/model.onnx', 'model/voices.npz'), [], [], 0
for text, pause, rate in L:
    a, sr = k.create(text, voice=voice, speed=SPEED * rate, lang='en-us')
    i = np.where(np.abs(a) > .012)[0]
    a = a[max(0, i[0] - 240):i[-1] + 720]; gap = np.zeros(int(pause * sr * GAP)); out += [a, gap]
    lines.append([n / sr / HIGHER / FASTER, (n + len(a)) / sr / HIGHER / FASTER, text]); n += len(a) + len(gap)
with wave.open('out/raw.wav', 'w') as w:
    w.setparams((1, 2, sr, 0, 'NONE', ''))
    w.writeframes((np.clip(np.concatenate(out), -1, 1) * 32767).astype(np.int16).tobytes())
fx = f'asetrate={int(sr * HIGHER)},aresample=48000,atempo={FASTER},aresample=48000,highpass=f=80,equalizer=f=3200:t=q:w=1:g=2.5,acompressor=threshold=-20dB:ratio=4:attack=4:release=60:makeup=3,loudnorm=I=-14:TP=-1.5'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'out/raw.wav', '-af', fx, '-ar', '48000', '-b:a', '192k', 'out/voice.mp3'], check=True)

# word times for the captions: listen back, then line the words up with the script
from difflib import SequenceMatcher
import json, re
from faster_whisper import WhisperModel
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'out/voice.mp3', '-ac', '1', '-ar', '16000', 'out/v16.wav'], check=True)
with wave.open('out/v16.wav') as w: x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
heard = [h for g in WhisperModel('small.en', compute_type='int8').transcribe(x, word_timestamps=True)[0] for h in g.words]
norm = lambda t: re.sub(r"[^a-z0-9']", '', t.lower())
words = [[w, li, None] for li, (_, _, t) in enumerate(lines) for w in t.split()]
for a, b, size in SequenceMatcher(None, [norm(w[0]) for w in words], [norm(h.word) for h in heard], False).get_matching_blocks():
    for j in range(size): words[a + j][2] = heard[b + j].start
for li, (t0, t1, _) in enumerate(lines):
    ws = [w for w in words if w[1] == li]; last = t0; total = sum(len(w[0]) + 2 for w in ws); acc = 0
    for w in ws:
        guess = t0 + (t1 - t0) * acc / total; acc += len(w[0]) + 2
        w[2] = guess if w[2] is None or abs(w[2] - guess) > .45 else w[2]
        w[2] = last = min(t1 - .05, max(t0, w[2], last + (.05 if w is not ws[0] else 0)))
json.dump({'duration': len(x) / 16000, 'lines': [[round(a, 3), round(b, 3), t] for a, b, t in lines], 'words': [[w, li, round(t, 3)] for w, li, t in words]}, open('timing.json', 'w'), indent=0)
print('words a minute:', round(len(words) / lines[-1][1] * 60))
