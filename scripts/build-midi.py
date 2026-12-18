"""Generate Science Arcade's original short MIDI arrangements and embedded bank.
Run from the repository root with Python 3; no dependencies.
Format 0, PPQ 480, constant tempo, two MIDI channels.
"""
from pathlib import Path
import base64
import json
import struct

PPQ = 480
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets/music"

def vlq(n):
    b = [n & 127]
    while n >> 7:
        n >>= 7
        b.insert(0, (n & 127) | 128)
    return bytes(b)

def make_track(name, bpm, melody, harmony, articulation):
    events = []
    def note(beat, duration, pitch, velocity, channel):
        start = round(beat * PPQ)
        end = start + max(1, round(duration * PPQ))
        events.extend([(start, 1, bytes([0x90 | channel, pitch, velocity])), (end, 0, bytes([0x80 | channel, pitch, 0]))])
    pos = 0
    for pitch, duration in melody:
        note(pos, duration * articulation, pitch, 83 if pos % 4 == 0 else 72, 0)
        pos += duration
    assert pos == len(harmony) * 4
    for i, (root, fifth) in enumerate(harmony):
        for beat, pitch in enumerate((root, fifth, root, fifth)):
            note(i * 4 + beat, .43, pitch, 52 if beat % 2 == 0 else 42, 1)
    tempo = round(60_000_000 / bpm)
    metadata = name.encode("ascii")
    track = bytearray(b"\x00\xff\x03" + vlq(len(metadata)) + metadata + b"\x00\xff\x51\x03" + tempo.to_bytes(3, "big"))
    # General MIDI programs: lead 81 and synth bass 39 (zero-indexed).
    track += b"\x00\xc0\x50\x00\xc1\x26"
    previous = 0
    for tick, _, event in sorted(events):
        track.extend(vlq(tick - previous) + event)
        previous = tick
    track.extend(vlq(round(pos * PPQ) - previous) + b"\xff\x2f\x00")
    return b"MThd" + struct.pack(">IHHH", 6, 0, 1, PPQ) + b"MTrk" + struct.pack(">I", len(track)) + track

# Ludwig van Beethoven: Symphony No. 9, fourth movement, public-domain theme.
# Transposed to C. Original simplified arcade accompaniment.
def bar(*pitches):
    return [(p, 1) for p in pitches]
a = bar(64,64,65,67) + bar(67,65,64,62) + bar(60,60,62,64)
beethoven = a + [(64,1.5),(62,.5),(62,2)] + a + [(62,1.5),(60,.5),(60,2)]
beethoven += bar(62,62,64,60) + [(62,1),(64,.5),(65,.5),(64,1),(60,1)]
beethoven += [(62,1),(64,.5),(65,.5),(64,1),(62,1)] + [(60,1),(62,1),(55,2)]
beethoven += a + [(62,1.5),(60,.5),(60,2)]
beethoven_bass = [(48,55),(55,50),(48,55),(55,50),(48,55),(55,50),(48,55),(48,55),
                  (55,50),(48,55),(55,50),(55,50),(48,55),(55,50),(48,55),(48,55)]

# Edvard Grieg: Peer Gynt, Op. 46 No. 4, opening theme (B minor).
# Source: Mutopia 1888, CC0 score (University Society, 1918), Coyau.
# Original short arrangement, transposed into a comfortable synth register.
def eighths(*pitches):
    return [(p,.5) for p in pitches]
g1 = eighths(59,61,62,64,66,62) + [(66,1)]
g2 = eighths(65,61) + [(65,1)] + eighths(64,60) + [(64,1)]
g3 = eighths(59,61,62,64,66,62,66,71)
g4 = eighths(69,66,62,66) + [(69,2)]
g5 = eighths(54,56,58,59,61,58) + [(61,1)]
g6 = eighths(62,58) + [(62,1)] + eighths(61,58) + [(61,1)]
g8 = eighths(62,58) + [(62,1),(61,2)]
# Return to the first theme and use Grieg's final B-minor cadence within the loop.
g9 = eighths(66,62,66,59) + [(59,2)]
grieg = g1+g2+g3+g4 + g5+g6+g5+g8 + g1+g2+g3+g9
grieg_bass = [(47,54),(47,54),(47,54),(50,57),(42,49),(50,49),(42,49),(42,49),(47,54),(47,54),(47,54),(47,54)]

tracks = {
    "ode": ("ode-to-joy.mid", "Himne a l’alegria", "Ludwig van Beethoven", "Ode to Joy", 116, beethoven, beethoven_bass, .82),
    "mountain": ("mountain-king.mid", "A la sala del rei de la muntanya", "Edvard Grieg", "In the Hall of the Mountain King", 132, grieg, grieg_bass, .58),
}
OUT.mkdir(parents=True, exist_ok=True)
bank = {}
for key, (filename, title, author, midi_name, bpm, melody, bass, articulation) in tracks.items():
    data = make_track(midi_name, bpm, melody, bass, articulation)
    (OUT / filename).write_bytes(data)
    bank[key] = {"title": title, "composer": author, "filename": filename, "midi": base64.b64encode(data).decode("ascii")}
(ROOT / "shared/music-tracks.js").write_text(
    "// Generat amb python3 scripts/build-midi.py. MIDI incrustats per funcionar també amb file://.\n"
    + "window.FQMusicTracks = " + json.dumps(bank, ensure_ascii=False, indent=2) + ";\n",
    encoding="utf-8"
)
