"""Generate per-line narration (Kokoro TTS, pt-BR) and timeline.json."""
import json, re, numpy as np, soundfile as sf, os, sys
from kokoro_onnx import Kokoro
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = json.load(open(f"{ROOT}/script/roteiro.json"))
k = Kokoro(f"{ROOT}/assets/models/kokoro-v1.0.onnx", f"{ROOT}/assets/models/voices-v1.0.bin")
out = f"{ROOT}/public/audio/voz"; os.makedirs(out, exist_ok=True)
GAP = 0.45
def trim(a, sr, thr=0.008):
    idx = np.where(np.abs(a) > thr)[0]
    if len(idx) == 0: return a
    s = max(0, idx[0] - int(0.03*sr)); e = min(len(a), idx[-1] + int(0.12*sr))
    return a[s:e]
t = 0.0; scenes = []; n = 0
for sc in S["scenes"]:
    start = t; t += sc["pre"]; lines = []
    for i, ln in enumerate(sc["lines"]):
        spk, text = ln[0], ln[1]; tts = ln[2] if len(ln) > 2 else text
        cfg = S["speakers"][spk]; n += 1
        fn = f"{n:02d}_{sc['id']}_{spk}.wav"
        a, sr = k.create(tts, voice=cfg["voice"], speed=cfg["speed"], lang="pt-br")
        a = trim(np.asarray(a, dtype=np.float32), sr)
        a = a / (np.max(np.abs(a)) + 1e-9) * 0.89
        sf.write(f"{out}/{fn}", a, sr, subtype="PCM_16")
        d = len(a) / sr
        lines.append({"speaker": spk, "text": text, "file": f"audio/voz/{fn}", "start": round(t, 3), "dur": round(d, 3)})
        print(fn, round(d, 2), flush=True)
        t += d + GAP
    if lines: t -= GAP
    t += sc["post"]
    scenes.append({"id": sc["id"], "title": sc["title"], "start": round(start, 3), "dur": round(t - start, 3), "lines": lines})
json.dump({"fps": 30, "total": round(t, 3), "scenes": scenes}, open(f"{ROOT}/src/timeline.json", "w"), ensure_ascii=False, indent=1)
print("TOTAL", round(t, 2))
