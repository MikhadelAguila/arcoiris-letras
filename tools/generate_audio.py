#!/usr/bin/env python3
"""
Genera los audios de letras, sílabas y palabras con Piper (TTS neuronal local)
y escribe audio/manifest.js. Así la voz va incluida en la app y suena igual
en cualquier dispositivo, sin depender de las voces del sistema.

Sílabas: Piper pronuncia mal las sílabas sueltas (una «pa» aislada sale sin
explosión y suena a «ta» o «ba»). Por eso cada sílaba se dice dentro de una
frase portadora («la pa.»), se recorta con la alineación de fonemas de Piper y
se comprueba con un reconocedor de voz (Whisper): se generan varias versiones
y se queda la primera que se entiende como la sílaba correcta.
Los «sonidos» de cada letra («pa, pe, pi, po, pu») se montan juntando esas
mismas sílabas con pausas, en vez de pedirle a Piper la lista de corrido.

Preparación (una vez, fuera del proyecto):
    python3 -m venv ~/.cache/arcoiris-tts/venv
    ~/.cache/arcoiris-tts/venv/bin/pip install piper-tts onnx faster-whisper
    ~/.cache/arcoiris-tts/venv/bin/python -m piper.download_voices \\
        --data-dir ~/.cache/arcoiris-tts/voices es_ES-sharvard-medium
La primera ejecución crea una copia de la voz con alineación de fonemas
(~/.cache/arcoiris-tts/aligned) y descarga el modelo de Whisper.

Uso (desde la raíz del proyecto; requiere node y ffmpeg):
    ~/.cache/arcoiris-tts/venv/bin/python tools/generate_audio.py \\
        --voice es_ES-sharvard-medium --speaker 0

Vuelve a ejecutarlo cuando cambies letras, sílabas o palabras en js/data/.
"""
import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import unicodedata
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
AUDIO = ROOT / 'audio'
CACHE = Path(os.path.expanduser('~/.cache/arcoiris-tts'))
FOLDERS = {'letter': 'letras', 'sound': 'sonidos', 'syl': 'silabas', 'word': 'palabras'}
VOWELS = 'aeiouáéíóú'

# Recorta silencios al principio y al final (deja un pequeño margen)
TRIM = ('silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.04,'
        'areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.06,areverse')

# Frases portadoras (texto previo, length_scale) en orden de preferencia
CARRIERS = [('la', 1.6), ('una', 1.6), ('la', 1.85), ('una', 1.35)]


def filename(rest):
    """'má' → 'ma_', 'ñu' → 'nyu', 'tón' → 'to_n' (ASCII, sin colisiones)."""
    out = []
    for ch in rest.replace('ñ', 'ny'):
        base = unicodedata.normalize('NFD', ch)
        out.append(base[0] + ('_' if len(base) > 1 else ''))
    return ''.join(out)


def speakable(text):
    """Un punto final da una entonación de enunciado (no de pregunta ni cortada)."""
    text = text.strip()
    return text if text[-1:] in '.!?' else text + '.'


def phon(text):
    """Forma fonética aproximada para comparar lo que oye Whisper con la sílaba."""
    s = text.lower().replace('ñ', '\0')
    s = ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn')
    s = re.sub(r'[^a-z\0]', '', s).replace('\0', 'ñ')
    for a, b in [('ch', 'C'), ('ll', 'y'), ('qu', 'k'), ('k', 'k')]:
        s = s.replace(a, b)
    s = re.sub(r'gu([ei])', r'g\1', s)
    s = re.sub(r'g([ei])', r'j\1', s)
    s = re.sub(r'c([ei])', r's\1', s)
    s = s.replace('c', 'k').replace('z', 's').replace('v', 'b').replace('h', '')
    return re.sub(r'(.)\1+', r'\1', s)


class Synth:
    def __init__(self, voice, speaker, aligned_dir):
        from piper import PiperVoice, SynthesisConfig
        self.Cfg = SynthesisConfig
        self.speaker = speaker
        src = CACHE / 'voices' / f'{voice}.onnx'
        if not src.exists():
            sys.exit(f'No encuentro la voz {src}. Descárgala con piper.download_voices (ver --help).')
        aligned = Path(aligned_dir) / f'{voice}.onnx'
        if not aligned.exists():
            aligned.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy(str(src) + '.json', str(aligned) + '.json')
            subprocess.run([sys.executable, '-m', 'piper_tts.patch_voice_with_alignment', str(src),
                            '--output', str(aligned)], check=True)
        self.voice = PiperVoice.load(str(aligned))
        self.rate = self.voice.config.sample_rate

    def run(self, text, scale, align=False):
        cfg = self.Cfg(speaker_id=self.speaker, length_scale=scale)
        chunks = list(self.voice.synthesize(text, cfg, include_alignments=align))
        audio = np.concatenate([c.audio_int16_array for c in chunks]).astype(np.float32) / 32768
        return audio, (chunks[0].phoneme_alignments if align else None)

    def carrier(self, syl, pre, scale):
        """Dice «<pre> <syl>.» y devuelve solo la sílaba final, cortada en el punto
        de menos energía cerca del límite de palabra (el cierre de la consonante)."""
        x, al = self.run(f'{pre} {syl}.', scale, align=True)
        pos, starts = 0, []
        for a in al:
            starts.append((a.phoneme, pos))
            pos += int(a.num_samples)
        spaces = [i for i, (p, _) in enumerate(starts) if p == ' ']
        b = starts[spaces[-1] + 1][1]
        win, step = int(0.005 * self.rate), int(0.001 * self.rate)
        best, best_e = b, None
        for t in range(max(0, b - 600), min(len(x) - win, b + 600), step):
            e = float(np.mean(x[t:t + win] ** 2))
            if best_e is None or e < best_e:
                best, best_e = t, e
        y = x[best:].copy()
        fade = int(0.008 * self.rate)
        y[:fade] *= np.linspace(0, 1, fade)
        return y


class Checker:
    """Transcribe con Whisper para comprobar que una sílaba se entiende."""

    def __init__(self, model):
        from faster_whisper import WhisperModel
        self.model = WhisperModel(model, device='cpu', compute_type='int8',
                                  download_root=str(CACHE / 'whisper'))

    def hear(self, audio, rate):
        x = to_rate(audio, rate, 16000)
        x = np.concatenate([np.zeros(4800, np.float32), x, np.zeros(8000, np.float32)])
        segs, _ = self.model.transcribe(x, language='es', beam_size=5, temperature=0,
                                        without_timestamps=True)
        return ' '.join(s.text.strip() for s in segs)


def ffmpeg(audio, rate, out_args, af=TRIM):
    cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(rate), '-ac', '1', '-i', '-']
    if af:
        cmd += ['-af', af]
    return subprocess.run(cmd + out_args, input=audio.astype(np.float32).tobytes(),
                          capture_output=True, check=True).stdout


def to_rate(audio, rate, new_rate):
    raw = ffmpeg(audio, rate, ['-f', 'f32le', '-ar', str(new_rate), '-'], af=None)
    return np.frombuffer(raw, np.float32)


def trimmed(audio, rate):
    return np.frombuffer(ffmpeg(audio, rate, ['-f', 'f32le', '-']), np.float32)


def best_syllable(tts, checker, text, tries):
    """Genera versiones de la sílaba hasta que Whisper la reconoce."""
    if all(c in VOWELS for c in text):           # vocal sola: no hay consonante que proteger
        return trimmed(tts.run(speakable(text), 1.9)[0], tts.rate), 'vocal'
    target, first, near = phon(text), None, None
    for attempt in range(tries):
        for pre, scale in CARRIERS:
            clip = trimmed(tts.carrier(text, pre, scale), tts.rate)
            if first is None:
                first = clip
            if not checker:
                return clip, 'sin comprobar'
            heard = checker.hear(clip, tts.rate)
            if phon(heard) == target:
                return clip, f'«{heard}»'
            if near is None and phon(heard)[:1] == target[:1]:
                near = (clip, f'≈ «{heard}»')
    return near or (first, '⚠ no reconocida')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--voice', required=True, help='modelo de Piper, p. ej. es_ES-sharvard-medium')
    ap.add_argument('--speaker', type=int, default=None, help='id de hablante en modelos multi-voz')
    ap.add_argument('--aligned-dir', default=str(CACHE / 'aligned'))
    ap.add_argument('--length-scale', type=float, default=1.45, help='palabras: >1 más lento')
    ap.add_argument('--isolated-scale', type=float, default=1.9, help='nombres de letras')
    ap.add_argument('--check', default='large-v3-turbo',
                    help='modelo de Whisper para comprobar las sílabas, o "none"')
    ap.add_argument('--tries', type=int, default=4, help='rondas de intentos por sílaba')
    ap.add_argument('--bitrate', default='48k')
    ap.add_argument('--reuse', action='store_true',
                    help='conserva las sílabas ya generadas en audio/silabas y solo crea las nuevas')
    args = ap.parse_args()

    if not shutil.which('ffmpeg') or not shutil.which('node'):
        sys.exit('Hacen falta ffmpeg y node en el PATH.')

    keys = json.loads(subprocess.check_output(['node', str(ROOT / 'tools/audio-keys.mjs')], text=True))
    tts = Synth(args.voice, args.speaker, args.aligned_dir)
    checker = Checker(args.check) if args.check != 'none' else None

    old_syl = {}
    if args.reuse:
        for key in keys:
            f = AUDIO / FOLDERS['syl'] / f'{filename(key[4:])}.mp3'
            if key.startswith('syl-') and f.exists():
                raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(f), '-f', 'f32le', '-ac', '1',
                                      '-ar', str(tts.rate), '-'], capture_output=True, check=True).stdout
                old_syl[key] = np.frombuffer(raw, np.float32).copy()
        print(f'Se reutilizan {len(old_syl)} sílabas ya generadas.')

    for folder in FOLDERS.values():
        shutil.rmtree(AUDIO / folder, ignore_errors=True)
        (AUDIO / folder).mkdir(parents=True)

    manifest, syl_clips, report = {}, {}, []

    def save(key, audio):
        prefix, rest = key.split('-', 1)
        rel = f'audio/{FOLDERS[prefix]}/{filename(rest)}.mp3'
        ffmpeg(audio, tts.rate, ['-ac', '1', '-b:a', args.bitrate, str(ROOT / rel)], af=None)
        manifest[key] = rel

    # 1. Sílabas (las demás claves las reutilizan)
    syl_keys = sorted(k for k in keys if k.startswith('syl-'))
    for i, key in enumerate(syl_keys, 1):
        if key in old_syl:
            clip, note = old_syl[key], 'reutilizada'
        else:
            clip, note = best_syllable(tts, checker, keys[key], args.tries)
        syl_clips[keys[key]] = clip
        save(key, clip)
        report.append(f'{key:<12} {note}')
        print(f'\rsílabas {i}/{len(syl_keys)} {key:<14}', end='', flush=True)
    print()

    # 2. Letras, sonidos y palabras
    gap = np.zeros(int(0.35 * tts.rate), np.float32)
    rest = sorted(k for k in keys if not k.startswith('syl-'))
    for i, key in enumerate(rest, 1):
        text = keys[key]
        prefix = key.split('-', 1)[0]
        parts = [p.strip() for p in text.split(',')]
        if prefix == 'sound' and len(parts) > 1 and all(p in syl_clips for p in parts):
            audio = np.concatenate([x for p in parts for x in (syl_clips[p], gap)][:-1])
        else:
            scale = args.isolated_scale if prefix == 'letter' else args.length_scale
            audio = trimmed(tts.run(speakable(text), scale)[0], tts.rate)
        save(key, audio)
        print(f'\rresto {i}/{len(rest)} {key:<20}', end='', flush=True)
    print()

    report = [r for r in report if 'reutilizada' not in r]
    unsure = [r for r in report if '⚠' in r or '≈' in r]
    if checker:
        print(f'Sílabas reconocidas a la primera o tras reintentos: {len(report) - len(unsure)}/{len(report)}')
        for r in unsure:
            print('  ', r)

    speaker = f' (hablante {args.speaker})' if args.speaker is not None else ''
    body = ',\n'.join(f'  {json.dumps(k, ensure_ascii=False)}: {json.dumps(v)}' for k, v in sorted(manifest.items()))
    (AUDIO / 'manifest.js').write_text(f"""/*
 * Grabaciones de voz: clave → archivo. Si una clave aparece aquí, App.audio
 * reproduce el archivo; si no (o si falla), usa la síntesis de voz del dispositivo.
 *
 * ARCHIVO GENERADO por tools/generate_audio.py — voz Piper {args.voice}{speaker}.
 * Palabras length_scale {args.length_scale}; sílabas recortadas de frases portadoras y
 * comprobadas con Whisper. No lo edites a mano: vuelve a generarlo.
 * Usa `self` para que también lo cargue el service worker (sw.js).
 */
self.App = self.App || {{}};
self.App.audioManifest = {{
{body},
}};
""", encoding='utf-8')
    size = sum(f.stat().st_size for f in AUDIO.rglob('*.mp3'))
    print(f'{len(manifest)} archivos, {size / 1024:.0f} KB → audio/manifest.js')


if __name__ == '__main__':
    main()
