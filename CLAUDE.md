# CLAUDE.md — Convenciones del proyecto

App educativa infantil «El arcoíris de las letras». Lee `REQUIREMENTS.md` antes de cambiar funcionalidad.

## Reglas duras

- **Vanilla puro**: HTML + CSS + JS. Nada de npm, bundlers, frameworks, CDNs ni fuentes remotas.
- **Rutas relativas siempre** (`css/…`, `js/…`, nunca `/css/…`). La app se sirve desde `/<repo>/` en GitHub Pages.
- **Scripts clásicos, no módulos ES**: cada archivo es una IIFE que cuelga su API de `window.App`.
  Así funciona también con `file://`. El orden de carga está en `index.html` y en `sw.js` (`ASSETS`): si añades un archivo, añádelo en ambos.
- **Sin datos personales**, sin red, sin analítica.
- **Sin mensajes negativos** para la niña: nada de «mal», «error», «incorrecto», vidas o tiempo. Los fallos se tratan con `App.feedback.encourage()`.
- **Nada de audio antes del primer toque**: todo pasa por `App.audio`, que no suena hasta `App.audio.unlock()`.

## Estructura

```
index.html            Shell: capas sky / topbar / app / elly-dock / overlay + scripts
css/base.css          Variables, reset, tipografía, cielo
css/components.css    Botones, fichas, tarjetas, barra superior, Elly, overlays
css/screens.css       Estilos específicos por pantalla
css/animations.css    @keyframes y reduced-motion
js/core/              util, storage (localStorage), audio (TTS + grabaciones), router (hash)
js/data/              letters, syllables (familias), words (250 palabras en 11 categorías), phrases (todas las frases de Elly)
js/ui/                icons, illustrations*.js (SVG; los archivos extra usan App.art.add), elly, feedback (confeti/premios), components (topbar, hub, motor de juegos de elección, constructor de palabras), letter-panel (ficha nombre/sonido/palabra)
js/screens/           start, home, m1…m5, rewards, parents
audio/manifest.js     Mapa clave → archivo (GENERADO por tools/generate_audio.py, no editar a mano)
audio/<carpetas>/     MP3 de letras, sonidos, sílabas y palabras (voz Piper es_ES-sharvard-medium, hablante 0)
tools/                audio-keys.mjs (lista de textos) · generate_audio.py (Piper + ffmpeg + comprobación con Whisper)
docs/AUDIO.md         Limitaciones de la síntesis y cómo grabar audio
tests/e2e.mjs         Prueba E2E con Chromium headless (sin npm)
```

## Convenciones de código

- Español para textos de la interfaz y para frases; identificadores en inglés.
- Construye DOM con `App.util.el(tag, attrs, ...children)`; no concatenes HTML con datos.
  Los SVG estáticos propios (iconos, ilustraciones, Elly) sí se insertan como cadenas.
- Pantallas: `App.router.register('m1', (ctx) => {...})`. Usa `ctx.root`, `ctx.params`,
  `ctx.setGuide(fn)` (instrucciones repetibles), `ctx.onLeave(fn)` y `ctx.back`.
- Habla siempre con `App.elly.say(texto, {mood})` (bocadillo + voz + expresión) o
  `App.audio.say/sequence` para pronunciar letras/sílabas/palabras con su `key` de grabación.
- Claves de audio: `letter-<l>`, `sound-<l>`, `syl-<sílaba>`, `word-<id>` (minúsculas, con tildes/ñ tal cual).
  Las define `js/data/audio-keys.js`. **Si cambias letras, sílabas o palabras, regenera los audios**
  (comando en docs/AUDIO.md) y sube `VERSION` en `sw.js`.
- Estrellas: `App.storage.complete(id, world)` (solo la primera vez) o `App.storage.awardRound(world, game)` (cada ronda).
- Colores y tamaños desde variables CSS (`--w1`…`--w6`, `--ink`, `--radius`…).
- Toda animación debe poder desactivarse con `prefers-reduced-motion`.
- Efectos puntuales (pop, wiggle, bump) con `App.util.flash` (Web Animations API), **no** con clases:
  quitar una clase reinicia la animación CSS de entrada y el elemento parpadea.
- Variables CSS en línea: `el(..., { style: { '--c': ... } })` (util.el usa `setProperty`).
- Nada de `padding` en porcentaje: se calcula sobre el ancho del padre, no del elemento.

## Probar

```
python3 -m http.server 8000   # y abrir http://localhost:8000
```
Prueba en ancho de móvil (375 px), tablet vertical (768 px) y horizontal (1024 px).
`node --check js/**/*.js` valida la sintaxis.
`node tests/e2e.mjs` (con el servidor en el puerto 8765) recorre toda la app; debe terminar con 0 FAIL y 0 errores de consola.
