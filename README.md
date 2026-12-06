# 🌈 El arcoíris de las letras

Aplicación web educativa para niñas y niños de 5–6 años que empiezan a leer en español.
Con **Elly**, una elefanta lila que habla, se aprenden las vocales, el abecedario, las sílabas
y las primeras palabras, sin necesidad de saber leer para navegar.

HTML + CSS + JavaScript vanilla. Sin dependencias, sin servidor, sin datos personales.

| Portada | Inicio | Sílabas (QUE con U muda) |
|---|---|---|
| ![Portada](docs/capturas/portada.png) | ![Inicio](docs/capturas/inicio.png) | ![Sílabas](docs/capturas/silabas-que.png) |

| Ficha de letra | Álbum de premios | Móvil |
|---|---|---|
| ![Letra Ñ](docs/capturas/letra-ene.png) | ![Premios](docs/capturas/premios.png) | ![Móvil](docs/capturas/movil-inicio.png) |

## Qué incluye

| Mundo | Actividades |
|---|---|
| 🩷 **1 · Las vocales** | Conocer A E I O U (mayúscula, minúscula, dibujo, voz) · Escucha y elige · ¿Con qué vocal empieza? |
| 🧡 **2 · El abecedario** | Las 27 letras con Ñ · Ficha con botones de **nombre**, **sonido** y **palabra** · Notas de C, G, H, K, Q, R, V, W, X, Y, Z · Abecedario cantado · Mayúscula y minúscula |
| 💛 **3 · Las sílabas** | Constructor M + A = MA con animación de unión · 22 familias (M, P, L, S, T, N, D, F, R, B, V, C, G, GU, Q, H, J, Z, Ñ, Y, CH, LL) que se abren de forma progresiva · C y G fuertes/suaves, GUE/GUI y QUE/QUI con U muda, H muda, Z solo con A/O/U |
| 💚 **4 · Mis primeras palabras** | 250 palabras en 11 categorías, más «¡Sorpresa!» (al azar) y «Todas», que se forman tocando sílabas; luego se leen sílaba a sílaba y enteras |
| 💙 **5 · Vamos a jugar** | Escucha la letra · ¿Qué vocal falta? · Completa la sílaba · Une las sílabas · Palabra y dibujo · Memoria |
| 💜 **Premios** | Álbum con 256 dibujos: se descubre uno cada 2 estrellas |

- Elly da la bienvenida, explica cada actividad en voz alta, celebra los aciertos y anima tras un
  fallo. Vive en la esquina inferior, tiene 6 expresiones y mueve la boca al hablar.
- Botón 🔁 y toque sobre Elly para **repetir las instrucciones**.
- Los juegos tienen rondas de **10 preguntas**.
- Sin vidas, sin tiempo, sin mensajes negativos. Tras dos intentos, la respuesta correcta brilla.
- **Zona de adultos**: mantener pulsado el engranaje ⚙ 2 segundos. Voz, velocidad, sonido,
  abrir todas las familias silábicas, ver progreso y borrarlo.
- Progreso en `localStorage`; funciona sin conexión tras la primera visita (service worker).

## Ejecutar en local

**Opción rápida:** abre `index.html` con doble clic. Funciona todo salvo la instalación como app
y el modo sin conexión (los navegadores no los permiten en `file://`).

**Opción recomendada** (servidor local, igual que en producción):

```bash
cd ruta/al/proyecto
python3 -m http.server 8000
# abre http://localhost:8000
```

Para probar en una tablet o móvil de la misma red Wi-Fi: `python3 -m http.server 8000 --bind 0.0.0.0`
y abre `http://IP-DEL-ORDENADOR:8000` en el dispositivo.

> **Voz incluida:** letras, sílabas y palabras van grabadas en la app (`audio/`, voz neuronal Piper)
> y suenan igual en cualquier dispositivo. Las frases de Elly usan la voz del dispositivo.
>
> **¿No hablan las frases de Elly?** Esa voz la pone el sistema operativo. En **Linux**, Chromium/Chrome no traen voces:
> instala `speech-dispatcher` y `espeak-ng` y reinicia el navegador (ver [docs/AUDIO.md](docs/AUDIO.md)).
> Si falta la voz, el botón de sonido muestra un «!» y la zona de adultos explica la causa.
> La mejor experiencia está en iPad/iPhone, Android, Chrome/Edge en Windows y Safari en macOS.

## Desplegar en GitHub Pages

1. Crea un repositorio y sube el contenido de esta carpeta (con `index.html` en la raíz):
   ```bash
   git init
   git add .
   git commit -m "El arcoíris de las letras"
   git branch -M main
   git remote add origin https://github.com/USUARIO/arcoiris-letras.git
   git push -u origin main
   ```
2. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   rama `main`, carpeta `/ (root)`. Guarda.
3. En un par de minutos estará en `https://USUARIO.github.io/arcoiris-letras/`.

Todas las rutas son relativas y la navegación usa `#/…`, así que funciona en cualquier subcarpeta
sin configuración. El archivo `.nojekyll` evita el procesado de Jekyll.

**Instalar en la tablet:** en Safari (iPad) → Compartir → «Añadir a pantalla de inicio»;
en Chrome (Android) → menú → «Instalar aplicación». Se abre a pantalla completa y funciona sin conexión.

**Actualizar:** sube los cambios; el service worker usa «red primero», así que la nueva versión
llega en la siguiente visita con conexión. Si añades archivos, inclúyelos en `ASSETS` de `sw.js`
y sube `VERSION`.

## Estructura

```
index.html              Shell y orden de carga de scripts
manifest.webmanifest    Instalación como app
sw.js                   Modo sin conexión (red primero)
assets/                 Iconos
audio/manifest.js       Grabaciones opcionales (clave → archivo)
css/                    base · components · screens · animations
js/core/                util · storage · audio · router
js/data/                phrases (frases de Elly) · letters · syllables · words
js/ui/                  icons · illustrations*.js (256 SVG) · elly · feedback · components · letter-panel
js/screens/             start · home · m1…m5 · rewards · parents
audio/letras|sonidos|silabas|palabras/  audios generados con Piper (sílabas verificadas con Whisper)
tools/                  audio-keys.mjs (textos a grabar) · generate_audio.py (genera los audios)
tests/e2e.mjs           Prueba de extremo a extremo (Node + Chromium, sin npm)
docs/AUDIO.md           Limitaciones de la voz sintética y cómo usar grabaciones
REQUIREMENTS.md         Requisitos funcionales y técnicos
CLAUDE.md               Convenciones del proyecto
```

## Personalizar

- **Frases de Elly:** `js/data/phrases.js` (y las instrucciones de cada pantalla en `js/screens/`).
- **Palabras del mundo 4:** `js/data/words.js` (`W('id', ['sí','la','bas'], 'ilustración')`).
  La ilustración debe existir en `js/ui/illustrations.js`.
- **Palabra de cada letra:** `js/data/letters.js`.
- **Familias silábicas y su orden:** `js/data/syllables.js` (`FAMILIES_OPEN_AT_START` = cuántas abiertas al inicio).
- **Colores:** variables `--w1`…`--w6` en `css/base.css`.
- **Tipografía:** se usa una pila de fuentes redondeadas del sistema. Para una letra escolar
  (a y g de un piso) descarga [Andika](https://software.sil.org/andika/) (licencia OFL), guarda
  `fonts/Andika-Regular.woff2` y añade `url("../fonts/Andika-Regular.woff2") format("woff2")` al
  `@font-face` de `css/base.css` (y el archivo a `ASSETS` en `sw.js`).
- **Voz de letras, sílabas y palabras:** si cambias datos en `js/data/`, regenera los audios con
  `tools/generate_audio.py` (ver [docs/AUDIO.md](docs/AUDIO.md)); también se puede cambiar de voz o usar grabaciones propias.

## Pruebas

```bash
python3 -m http.server 8765 &      # en la raíz del proyecto
node tests/e2e.mjs                 # requiere chromium (o CHROME=/ruta/al/navegador)
```

Recorre la app en Chromium headless (tablet horizontal, tablet vertical, móvil vertical y móvil
horizontal), resuelve todos los juegos hasta el premio, completa una familia silábica, construye
palabras, juega a la memoria, comprueba que no suena nada antes del primer toque, que no hay
desbordamiento horizontal y que la consola está limpia. Guarda capturas en la carpeta temporal.
Con `BASE=http://localhost:8765/subcarpeta/` se comprueba el despliegue en subruta.

## Privacidad

No se recogen datos personales, no hay analítica, cuentas, cookies ni peticiones a servidores.
Solo se guardan en el propio dispositivo (`localStorage`, clave `arcoiris-letras:v1`) las
estrellas, las actividades completadas y los ajustes de voz.

## Limitaciones conocidas

- **Dos voces:** letras, sílabas y palabras usan la voz incluida (hombre, España); las frases de
  Elly usan la del dispositivo, que será distinta.
- **Voz sintética:** no puede pronunciar fonemas aislados (/m/, /s/); el «sonido» de las consonantes
  se enseña con sílabas. Las sílabas sueltas pueden sonar poco naturales en algunas voces. Calidad y
  acento dependen del dispositivo. Detalles y soluciones en [docs/AUDIO.md](docs/AUDIO.md).
- **Tipografía:** sin fuentes externas, la forma de la «a» y la «g» depende del sistema.
- **`file://`:** sin instalación como app ni modo sin conexión (el navegador bloquea el manifest y el service worker).
- **iPhone/iPad en modo silencio** puede silenciar la voz.
- **Navegadores antiguos:** requiere un navegador de 2022 o posterior (CSS `aspect-ratio`,
  `clamp()`, *container queries* para el inicio en tablet).
- Un solo perfil de progreso por dispositivo/navegador.
