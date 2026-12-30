"""Per-frame (30 fps) loudness envelope of each narration line -> src/envelopes.json (drives avatar motion)."""
import json, os, numpy as np, soundfile as sf
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TL = json.load(open(f"{R}/src/timeline.json")); E = {}
for sc in TL["scenes"]:
    for ln in sc["lines"]:
        a, sr = sf.read(f"{R}/public/{ln['file']}"); hop = sr // 30
        rms = np.array([np.sqrt(np.mean(a[i:i+hop]**2)) for i in range(0, len(a), hop)])
        rms = rms / (np.percentile(rms, 95) + 1e-9)
        E[ln["file"]] = [round(float(min(1, v)), 2) for v in rms]
json.dump(E, open(f"{R}/src/envelopes.json", "w"), separators=(",", ":")); print(len(E))
