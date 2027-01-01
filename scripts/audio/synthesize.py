"""Metinleri Piper ile seslendirir ve ünite paketlerine yazar.

Kullanım: python synthesize.py <clips.json> <model klasörü> <çıktı klasörü> <voice-manifest.json> [atlanacaklar.json]
  skip.json: konuşma tanımanın anlamadığı, bozuk çıkan kısa cümleler; bunları cihazın sesi okur.
Gerekenler: pip install piper-tts==1.9.3 lameenc numpy
Modeller (ikisi de CC0 veriyle eğitilmiş): de_DE-kerstin-medium (kadın), de_DE-thorsten-high (erkek)
Paket: 4 bayt dizin uzunluğu (little endian), JSON dizin {anahtar: [başlangıç, uzunluk]}, ardından MP3 parçaları.
"""
import hashlib
import json
import struct
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

MODELS = {"f": "de_DE-kerstin-medium", "m": "de_DE-thorsten-high"}
BIT_RATE = 24
# Aynı cinsiyetten ikinci konuşmacı: kadında biraz kalın, erkekte biraz ince ton
PITCH = {"f": 0.92, "m": 1.09}
PAUSE_SECONDS = 0.12
WORKERS = 8
_voices = {}


def voice_for(models, gender):
    if gender not in _voices:
        import onnxruntime
        from piper_tts import PiperVoice

        path = str(Path(models) / f"{MODELS[gender]}.onnx")
        voice = PiperVoice.load(path)
        # Süreç başına tek iş parçacığı: süreçler çekirdekler için yarışmasın.
        options = onnxruntime.SessionOptions()
        options.intra_op_num_threads = options.inter_op_num_threads = 1
        voice.session = onnxruntime.InferenceSession(path, sess_options=options, providers=["CPUExecutionProvider"])
        _voices[gender] = voice
    return _voices[gender]


def render(models, clip):
    import lameenc
    import numpy as np
    from piper_tts import SynthesisConfig

    voice = voice_for(models, clip["gender"])
    factor = PITCH[clip["gender"]] if clip["variant"] else 1.0
    text = clip["text"] if clip["text"][-1] in ".?!" else clip["text"] + "."
    config = SynthesisConfig(length_scale=1.08 * factor)
    pcm = b"".join(c.audio_int16_bytes for c in voice.synthesize(text, syn_config=config))
    samples = np.frombuffer(pcm, dtype=np.int16).astype(np.float32)
    if factor != 1.0:
        positions = np.arange(0, len(samples) - 1, factor)
        samples = np.interp(positions, np.arange(len(samples)), samples)
    peak = float(np.abs(samples).max()) or 1.0
    rate = voice.config.sample_rate
    silence = np.zeros(int(rate * PAUSE_SECONDS), dtype=np.float32)
    data = np.concatenate([silence, samples * (29000 / peak), silence]).astype(np.int16)
    encoder = lameenc.Encoder()
    encoder.set_bit_rate(BIT_RATE)
    encoder.set_in_sample_rate(rate)
    encoder.set_channels(1)
    encoder.set_quality(2)
    encoder.silence()
    return bytes(encoder.encode(data.tobytes()) + encoder.flush())


def build(job):
    models, out, pack, clips = job
    index, body = {}, b""
    for clip in clips:
        audio = render(models, clip)
        index[clip["key"]] = [len(body), len(audio)]
        body += audio
    head = json.dumps(index, ensure_ascii=False, separators=(",", ":")).encode()
    Path(out, f"{pack}.bin").write_bytes(struct.pack("<I", len(head)) + head + body)
    return pack, len(clips), len(body)


def write_manifest(out, manifest):
    hashes = {p.stem: hashlib.sha256(p.read_bytes()).hexdigest()[:10] for p in sorted(Path(out).glob("*.bin"))}
    Path(manifest).write_text(json.dumps(hashes, indent=2) + "\n", "utf-8", newline="\n")


def main():
    clips_file, models, out, manifest = sys.argv[1:5]
    skip = set(json.loads(Path(sys.argv[5]).read_text("utf-8"))) if len(sys.argv) > 5 else set()
    packs = {}
    for clip in json.loads(Path(clips_file).read_text("utf-8")):
        if f"{clip['pack']}/{clip['key']}" not in skip:
            packs.setdefault(clip["pack"], []).append(clip)
    Path(out).mkdir(parents=True, exist_ok=True)
    jobs = sorted(((models, out, p, c) for p, c in packs.items()), key=lambda j: -len(j[3]))
    with ProcessPoolExecutor(max_workers=WORKERS) as pool:
        total = sum(size for _, _, size in pool.map(build, jobs))
    write_manifest(out, manifest)
    print(f"{len(jobs)} paket, {total / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
