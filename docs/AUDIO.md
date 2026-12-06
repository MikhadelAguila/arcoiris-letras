# Audio: síntesis de voz, limitaciones y grabaciones

## Cómo funciona

Todo el sonido pasa por `App.audio` (`js/core/audio.js`):

- **Un solo canal.** Cada locución nueva cancela la anterior; nunca se solapan dos audios.
- **Nada suena antes del primer toque.** La portada «Toca para empezar» llama a `App.audio.unlock()`
  dentro del gesto del usuario (requisito de iOS/Safari y de las políticas de autoplay).
- **Proveedores en cascada.** Cada elemento que se pronuncia puede llevar una `key`:
  1. si `audio/manifest.js` tiene un archivo para esa clave → se reproduce la grabación;
  2. si no existe o falla → se usa la síntesis de voz (Web Speech API).
- **Selección de voz.** Se filtran las voces `es-*` y se puntúan: «Natural», «Neural», «Online»,
  «Premium», «Enhanced», «Google» y «Siri» suben; «eSpeak»/«Compact» bajan. Los adultos pueden
  forzar una voz y la velocidad en la zona de adultos (engranaje, pulsación larga de 2 s).
- **Velocidad infantil.** 0,85 por defecto (ajustable entre 0,6 y 1,1), tono 1,1.
- **Sonido apagado.** Las actividades siguen funcionando: el bocadillo de Elly muestra el texto
  y las pausas se calculan según su longitud.
- **Robustez.** Hay un temporizador de seguridad por si el navegador no dispara `onend`, se
  reanuda la síntesis si quedó en pausa (Android) y cualquier excepción de audio se ignora para
  que la actividad nunca se bloquee.

## «No suena»: diagnóstico

La Web Speech API **no da ningún error visible** cuando el sistema no tiene voces: simplemente
no suena. Por eso la app vigila lo que pasa y, si hay un problema, muestra un **«!» naranja en el
botón de sonido** y el detalle en la zona de adultos (engranaje ⚙, pulsación larga), con el número
de voces detectadas y la voz en uso. En la consola: `App.audio.diagnostics()`.

| Diagnóstico | Causa habitual | Solución |
|---|---|---|
| 0 voces del sistema | **Chromium/Chrome en Linux** sin `speech-dispatcher` (no traen voces propias) | `sudo pacman -S speech-dispatcher espeak-ng` (Arch/Omarchy) o `sudo apt install speech-dispatcher espeak-ng` (Debian/Ubuntu) y reiniciar el navegador. Si siguen sin aparecer, lanzar el navegador con `--enable-speech-dispatcher`. eSpeak suena robótico: para valorar la experiencia real, usa una tablet o un móvil. |
| Voces, pero ninguna en español | Falta el paquete de idioma | Instalar una voz española en los ajustes de texto a voz del sistema. |
| La voz no llega a sonar | Volumen, interruptor de silencio (iPhone/iPad), salida de audio | Revisar el volumen y recargar la página. |

## Limitaciones de la síntesis de voz

| Limitación | Efecto | Cómo se ha mitigado |
|---|---|---|
| **No pronuncia fonemas aislados** (/m/, /s/, /f/, /r/…). Si se le pide «m» dice «eme». | No se puede enseñar el «sonido puro» de una consonante. | El botón **Sonido** de cada letra usa sus sílabas (`ma, me, mi, mo, mu`), como el método silábico. El botón **Nombre** dice el nombre («eme»). Así se diferencian nombre y sonido. |
| **Sílabas sueltas leídas como palabras o letras**: «ce» = nombre de la C, «pi» = π, «que» con entonación de pregunta, «a/e/o/u/y» son palabras (preposición o conjunciones) y pueden sonar átonas o muy cortas. | Pronunciación a veces poco natural en sílabas sueltas. | Se envían en minúscula y sin signos. En el constructor primero se nombran las piezas y luego la sílaba, lo que da contexto. Se recomienda grabar las sílabas (ver abajo). |
| **H muda**: la voz podría leer «ha» como «ja» (risa). | Error fonético. | La familia H tiene `say: { ha: 'a', … }`: se pronuncia solo la vocal, que es lo correcto. |
| **Dialecto de la voz**: una voz `es-ES` distingue /θ/ en «ce, ci, za»; una `es-MX`/`es-US` sesea. | Puede no coincidir con el acento de la familia. | En la zona de adultos se puede elegir la voz. |
| **Calidad y disponibilidad según el dispositivo**: iOS/macOS (Mónica, Paulina; versiones «mejoradas» descargables), Android (voces de Google), Windows/Edge (voces «Natural» en línea, requieren conexión), Linux/Chromium (a veces solo eSpeak, robótica, o ninguna voz en español). | Experiencia desigual. | Puntuación automática de voces; aviso en la zona de adultos si no hay voces en español. |
| **Voces «online»** (Edge Natural, algunas de Google) necesitan conexión. | Sin red pueden fallar o cambiar a otra voz. | Fallback automático a la voz local que ofrezca el navegador. |
| **Chrome de escritorio corta locuciones largas** (~15 s). | Frases largas truncadas. | Todas las frases son cortas. |
| **Las voces se cargan de forma asíncrona** (`voiceschanged`). | La primera frase podría usar la voz por defecto. | Se recargan al recibir el evento y al desbloquear el audio. |
| **iPhone/iPad en modo silencio** puede silenciar la voz web. | «No se oye nada». | Indicarlo a los adultos: desactivar el interruptor de silencio o subir el volumen. |
| **`rate`/`pitch`** no se respetan igual en todos los motores. | Velocidad algo distinta entre dispositivos. | Control de velocidad en la zona de adultos. |

## Voz incluida en la app (Piper)

Las **letras, sonidos, sílabas y palabras** (194 audios, ~0,9 MB) van incluidas en `audio/`,
generadas con [Piper](https://github.com/OHF-Voice/piper1-gpl), una voz neuronal local, gratuita y
sin conexión. Voz: **`es_ES-sharvard-medium`, hablante 0 (hombre, España)**. Suenan igual en cualquier
dispositivo y en GitHub Pages, y el service worker las guarda para usarlas sin conexión.
Las frases e instrucciones de Elly siguen usando la voz del dispositivo.

**Sílabas.** Piper pronuncia mal las sílabas sueltas: una «pa» aislada sale sin la explosión de la
/p/ y se oye como «ta» o «ba». Por eso el generador:
1. dice cada sílaba dentro de una frase portadora («la pa.», «una pa.»), donde la consonante sale bien;
2. la recorta usando la alineación de fonemas de Piper (copia de la voz en `~/.cache/arcoiris-tts/aligned`);
3. la comprueba con Whisper (`large-v3-turbo`): genera hasta 16 versiones y se queda con la primera que
   se reconoce como la sílaba correcta. Al final lista las que no consiguió verificar.

Los **sonidos** de cada letra («pa, pe, pi, po, pu») se montan juntando esas sílabas con pausas.
Nombres de letras `length_scale 1.9`; palabras `1.45`. Se recortan los silencios y se codifican en MP3 mono.

**Regenerar** (después de cambiar letras, sílabas o palabras en `js/data/`, o para cambiar de voz):

```bash
# una sola vez, fuera del proyecto
python3 -m venv ~/.cache/arcoiris-tts/venv
~/.cache/arcoiris-tts/venv/bin/pip install piper-tts onnx faster-whisper
~/.cache/arcoiris-tts/venv/bin/python -m piper.download_voices --data-dir ~/.cache/arcoiris-tts/voices es_ES-sharvard-medium

# en la raíz del proyecto (requiere node y ffmpeg)
~/.cache/arcoiris-tts/venv/bin/python tools/generate_audio.py --voice es_ES-sharvard-medium --speaker 0
```

El script borra y vuelve a crear `audio/letras|sonidos|silabas|palabras/` y reescribe
`audio/manifest.js`. Opciones: `--length-scale`, `--isolated-scale`, `--check` (modelo de Whisper o `none`),
`--tries`, `--bitrate`.
Otras voces en español: `es_ES-sharvard-medium --speaker 1` (mujer), `es_ES-davefx-medium`,
`es_MX-claude-high`, `es_MX-ald-medium`, `es_AR-daniela-high`.

## Sustituir por grabaciones propias

1. Genera la lista de claves y textos. Abre la app, toca «empezar» y en la consola del navegador:
   ```js
   copy(JSON.stringify(App.audio.listKeys(), null, 2))
   ```
   Obtendrás ~190 entradas como `"syl-ma": "ma"`, `"letter-m": "eme"`, `"word-pato": "pato"`.
2. Graba cada texto (voz adulta cálida, ritmo pausado, sin ruido de fondo). Recomendaciones:
   - formato **.mp3** (o .m4a) mono, 44,1 kHz, 64–96 kbps;
   - recorta silencios al principio y al final (≤ 100 ms) y normaliza el volumen (−16 LUFS aprox.);
   - nombres de archivo en minúscula, por ejemplo `audio/silabas/ma.mp3`.
3. Añade las rutas **relativas** a `audio/manifest.js`:
   ```js
   window.App.audioManifest = {
     'syl-ma': 'audio/silabas/ma.mp3',
     'letter-m': 'audio/letras/m.mp3',
     'word-pato': 'audio/palabras/pato.mp3',
   };
   ```
4. Sube `VERSION` en `sw.js`: el service worker guarda automáticamente todo lo que aparezca en
   el manifest para usarlo sin conexión.

No hace falta grabarlo todo: lo que no esté en el manifest seguirá usando la síntesis.
Lo más rentable es grabar primero las **sílabas** (`syl-*`) y el **sonido** de las letras (`sound-*`),
que es donde la síntesis es más débil. Las frases de Elly (instrucciones y elogios) no llevan clave
y siempre usan síntesis; para grabarlas habría que darles una `key` en `js/data/phrases.js` y
en las llamadas a `App.elly.say`.
