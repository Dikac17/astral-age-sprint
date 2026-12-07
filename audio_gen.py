#!/usr/bin/env python3
"""Generate the original ambient soundtrack for Astral Age (60 s, stereo 44.1 kHz).

Everything is synthesized here from sine partials — no samples, no borrowed
music, no external files. Deterministic: same input gives byte-identical WAV.
Uses numpy only for vectorized synthesis at build time (the entry's runtime
program, main.py, is stdlib-only; this generator is a build tool, not the entry).

Structure: four 15-second chords (Cmaj9 -> Am9 -> Fmaj9 -> G6/9), each a slow
pad of layered sine partials with long attack/release, a low sub drone, and a
sparse pentatonic chime arpeggio with exponential decay.
"""
import math
import struct
import wave

import numpy as np

SR = 44100
DURATION = 60.0
OUT = "audio.wav"

# Chords as MIDI note numbers (root position, warm New Age voicings).
CHORDS = [
    [48, 55, 59, 62, 64, 71],  # Cmaj9:  C2 G2 B2 D3 E3 B3
    [45, 52, 57, 60, 64, 67],  # Am9:    A2 E3 A3 C4 E4 G4
    [41, 48, 53, 57, 60, 65],  # Fmaj9:  F2 C3 F3 A3 C4 F4
    [43, 50, 55, 59, 62, 66],  # G6/9:   G2 D3 G3 B3 D4 F#4
]

# Pentatonic chime melody (MIDI, time in seconds) — gentle, sparse, deterministic.
CHIMES = [
    (2.0, 76), (5.5, 79), (9.0, 81), (12.5, 84), (16.0, 79), (19.5, 76),
    (23.0, 81), (27.0, 84), (31.0, 88), (34.5, 84), (38.0, 81), (41.5, 79),
    (45.0, 84), (48.5, 81), (52.0, 79), (55.5, 76), (58.0, 72),
]

PARTIALS = [(1.0, 1.0), (2.0, 0.42), (3.0, 0.18), (4.0, 0.08), (5.0, 0.04)]


def midi_to_freq(m):
    return 440.0 * (2.0 ** ((m - 69) / 12.0))


def pad_envelope(t, start, length):
    """Slow attack (4 s), sustain, slow release (4 s) for one chord window."""
    x = t - start
    attack = np.minimum(1.0, x / 4.0)
    release = np.minimum(1.0, (length - x) / 4.0)
    env = np.minimum(attack, release)
    return np.where((x < 0) | (x > length), 0.0, env)


def main():
    n = int(SR * DURATION)
    t = np.arange(n, dtype=np.float64) / SR
    mix = np.zeros(n, dtype=np.float64)
    chord_len = DURATION / len(CHORDS)

    # --- Pad + sub drone -------------------------------------------------
    for ci, chord in enumerate(CHORDS):
        start = ci * chord_len
        env = pad_envelope(t, start, chord_len)
        for note in chord:
            f = midi_to_freq(note)
            amp = 0.055 if note < 55 else 0.038
            for mult, pamp in PARTIALS:
                mix += amp * pamp * env * np.sin(2.0 * math.pi * f * mult * t)
        # Sub drone one octave below the chord root, very soft.
        f = midi_to_freq(chord[0] - 12)
        mix += 0.05 * env * np.sin(2.0 * math.pi * f * t)

    # --- Chime arpeggio --------------------------------------------------
    for start, note in CHIMES:
        f = midi_to_freq(note)
        i0 = int(start * SR)
        length = int(3.2 * SR)
        j = np.arange(length, dtype=np.float64) / SR
        env = np.exp(-j * 1.6) * np.minimum(1.0, j / 0.02)
        tone = 0.16 * env * np.sin(2.0 * math.pi * f * j)
        tone += 0.05 * env * np.sin(2.0 * math.pi * f * 2.0 * j)
        end = min(n, i0 + length)
        mix[i0:end] += tone[: end - i0]

    # --- Gentle master fade in/out + normalize ---------------------------
    peak = float(np.max(np.abs(mix))) or 1.0
    gain = 0.85 / peak
    fade = np.minimum(1.0, t / 1.5) * np.minimum(1.0, (DURATION - t) / 2.5)
    pcm = np.clip(mix * gain * fade, -1.0, 1.0)
    stereo = np.repeat((pcm * 32767).astype("<i2")[:, None], 2, axis=1)

    with wave.open(OUT, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(stereo.tobytes())
    print(f"wrote {OUT} ({DURATION:.1f}s, peak normalized)")


if __name__ == "__main__":
    main()
