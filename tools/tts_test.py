import soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("../assets/models/kokoro-v1.0.onnx", "../assets/models/voices-v1.0.bin")
print([v for v in k.get_voices() if v.startswith('p')])
t = "Imagine lutar pela liberdade do seu povo, acreditando que conquistará a independência, enquanto grandes potências negociam secretamente o futuro do seu território. Sykes-Picot, Faisal, Lawrence da Arábia."
for v in ['pm_alex','pm_santa']:
    s, sr = k.create(t, voice=v, speed=1.0, lang="pt-br")
    sf.write(f"/tmp/claude-0/s/888930837474/scratchpad/{v}.wav", s, sr); print(v, len(s)/sr)
