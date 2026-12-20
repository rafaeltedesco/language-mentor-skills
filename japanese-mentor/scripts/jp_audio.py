#!/usr/bin/env python3
"""Offline Japanese audio for class: chunk drills and two-voice dialogues.

Setup (once per session, needs pip and GitHub access):
    pip install --break-system-packages pyopenjtalk
    git clone --depth 1 https://github.com/icn-lab/htsvoice-tohoku-f01 tohoku

Usage:
    python3 -I jp_audio.py chunks  items.json out_dir   # one drill file per chunk
    python3 -I jp_audio.py dialogue talk.json out.mp3   # two-voice conversation

items.json : ["しゅうまつは なにを しますか", ...]            (kana only, no kanji)
talk.json  : [["A", "こんにちは。"], ["B", "はい。"], ...]    (A = man, B = woman)

Chunk drill order: woman normal, woman slow, man normal, then a silent gap the
length of the chunk for the learner to repeat out loud (shadowing).
"""
import json, os, subprocess, sys, wave
import numpy as np
import pyopenjtalk
from pyopenjtalk import HTSEngine

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
VOICE = os.environ.get("TOHOKU_VOICE", "tohoku/tohoku-f01-neutral.htsvoice")
_fem = HTSEngine(os.path.abspath(VOICE).encode())

def _resample(x, sr):
    if sr == SR:
        return x
    return np.interp(np.linspace(0, len(x) - 1, int(len(x) * SR / sr)),
                     np.arange(len(x)), x).astype(np.float32)

def man(text, speed=0.92):
    x, _ = pyopenjtalk.tts(text, speed=speed, half_tone=-1)
    return x.astype(np.float32)

def woman(text, speed=1.0):
    _fem.set_speed(speed) if hasattr(_fem, "set_speed") else None
    x = _fem.synthesize(pyopenjtalk.extract_fullcontext(text))
    return _resample(np.asarray(x, dtype=np.float32), _fem.get_sampling_frequency())

def silence(sec):
    return np.zeros(int(SR * sec), dtype=np.float32)

def save_mp3(parts, path):
    y = np.concatenate(parts)
    y = (y / max(np.abs(y).max(), 1e-6) * 0.85 * 32767).astype(np.int16)
    wav = path + ".tmp.wav"
    with wave.open(wav, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-b:a", "96k", path], check=True)
    os.remove(wav)

def chunks(items, out_dir):
    os.makedirs(out_dir, exist_ok=True)
    for i, t in enumerate(items, 1):
        a = woman(t)
        slow = woman(t, 0.75)
        b = man(t)
        save_mp3([a, silence(1.2), slow, silence(1.2), b, silence(1.5),
                  silence(max(2.0, len(a) / SR * 1.4))], f"{out_dir}/chunk_{i}.mp3")

def dialogue(lines, out):
    parts = []
    for who, t in lines:
        parts += [man(t) if who == "A" else woman(t), silence(0.7)]
    save_mp3(parts, out)

if __name__ == "__main__":
    mode, src, dst = sys.argv[1:4]
    data = json.load(open(src, encoding="utf-8"))
    chunks(data, dst) if mode == "chunks" else dialogue(data, dst)
