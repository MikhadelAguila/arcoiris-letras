# El arcoíris de las letras — Requisitos

Aplicación web educativa para una niña de 5–6 años que aprende el abecedario,
las sílabas y sus primeras palabras en español.

## 1. Requisitos técnicos

| ID | Requisito |
|----|-----------|
| T1 | Solo HTML5, CSS3 y JavaScript vanilla. Sin frameworks, npm, backend, bases de datos ni dependencias externas (tampoco fuentes ni CDNs). |
| T2 | Rutas **relativas** en todo el proyecto para funcionar en GitHub Pages bajo `/<repo>/`. |
| T3 | Navegación por *hash* (`#/m1`, `#/m3/f/m`…) — compatible con hosting estático y con el botón «atrás» del navegador. |
| T4 | Scripts clásicos (no módulos ES) bajo un único espacio de nombres `window.App`, para que la app también funcione abriendo `index.html` con doble clic (`file://`). |
| T5 | Diseño responsive con prioridad tablet (horizontal y vertical) y móvil. Objetivos táctiles ≥ 64 px. |
| T6 | Progreso y ajustes en `localStorage` (clave `arcoiris-letras:v1`). Si no está disponible, la app funciona sin guardar. |
| T7 | No se recopilan datos personales. No hay analítica, cuentas, red ni cookies. |
| T8 | Código modular: núcleo (audio, almacenamiento, router), datos, componentes de interfaz y pantallas en archivos separados. |
| T9 | Respeta `prefers-reduced-motion`. |
| T10 | Instalable como app (manifest) y utilizable sin conexión tras la primera visita (service worker *network-first*). |

## 2. Identidad visual

- Nombre: **El arcoíris de las letras**.
- Paleta pastel de arcoíris; cada mundo tiene su color:
  1 rosa-coral · 2 naranja · 3 amarillo · 4 verde · 5 azul · premios violeta.
- Cielo luminoso con nubes, estrellas, sol y hierba.
- Botones grandes, redondeados, con relieve «de caramelo» y respuesta al toque.
- Tipografía redondeada del sistema (con hueco para una fuente local tipo Andika).
- Todas las ilustraciones son SVG originales dibujados en código.
- Animaciones suaves y breves.

## 3. Mascota: Elly

- Elefanta pequeña lila, compañera y guía.
- Da la bienvenida tras el primer toque.
- Explica verbalmente cada pantalla y actividad.
- Está visible durante los ejercicios (esquina inferior) con un bocadillo de texto.
- Expresiones/poses: `idle`, `talk`, `happy`, `celebrate`, `encourage`, `think`, `wave`.
- Celebra aciertos (animación + frase) y anima tras un error (sin mensajes negativos).
- Botón 🔁 (icono «repetir») y toque sobre Elly para repetir las instrucciones.

## 4. Módulos (mundos)

### Mundo 1 — Las vocales
- F1.1 Conocer A, E, I, O, U: mayúscula, minúscula, ilustración y palabra (abeja, elefante, isla, oso, uva).
- F1.2 Escuchar la pronunciación de cada vocal.
- F1.3 Juego «Escucha y elige»: Elly dice una vocal; se elige entre las cinco.
- F1.4 Juego «¿Con qué vocal empieza?»: se ve una ilustración y se elige la vocal inicial.

### Mundo 2 — El abecedario
- F2.1 Las 27 letras (incluida la Ñ) en una cuadrícula.
- F2.2 Ficha de cada letra: mayúscula, minúscula, ilustración y palabra.
- F2.3 Tres botones diferenciados: **nombre** de la letra («eme»), **sonido** (cómo suena con las vocales: «ma, me, mi…») y **palabra**.
- F2.4 Notas especiales: C, G, H, K, Q, R, W, X, Y, Z.
- F2.5 Juego «Mayúscula y minúscula».

### Mundo 3 — Las sílabas
- F3.1 Constructor: consonante + vocal con animación de unión (M + A = MA) y pronunciación.
- F3.2 Familias silábicas M, P, L, S, T, N, D, F, R, B, V, C, G, GU, Q, H, J, Z, Ñ, Y, CH, LL.
- F3.3 Introducción progresiva: las tres primeras abiertas; cada familia completada abre la siguiente (los adultos pueden abrirlas todas).
- F3.4 Ortografía: C fuerte/suave, G fuerte/suave, GUE/GUI y QUE/QUI con la U muda que aparece animada, H muda, Z solo con A/O/U, Y sin I.

### Mundo 4 — Mis primeras palabras
- F4.1 250 palabras de 2 a 5 sílabas en 11 categorías (animales, familia y casa, comida y cocina, juguetes y música, frutas, verduras, ropa, el cuerpo, transporte, naturaleza, cole y más cosas). Además, «¡Sorpresa!» (una palabra al azar, priorizando las que aún no ha formado; «Seguir» da otra al azar) y «Todas» (las 250 juntas).
- F4.2 Ilustración asociada a cada palabra.
- F4.3 Construir la palabra tocando sílabas en orden.
- F4.4 Al terminar: lectura sílaba a sílaba con resaltado y después la palabra completa.

### Mundo 5 — Vamos a jugar
- F5.1 Escucha y toca la letra.
- F5.2 ¿Qué vocal falta? (p_to).
- F5.3 Completa la sílaba (M + ? = MA / ? + A = PA).
- F5.4 Une las sílabas (con una sílaba de distracción).
- F5.5 Palabra e imagen (leer una palabra y elegir el dibujo).
- F5.6 Memoria letra ↔ dibujo.

Todos los juegos: rondas de 10 preguntas (`App.ui.ROUNDS`), sin vidas, sin tiempo, sin puntuación negativa.
Tras dos intentos fallidos se resalta la respuesta correcta.

## 5. Audio

- A1 Web Speech API con voz en español; se elige automáticamente la voz más natural
  disponible (Natural/Neural/Online/Premium/Google…) y los adultos pueden cambiarla.
- A2 Velocidad infantil por defecto (0,85) ajustable.
- A3 Nunca se solapan dos audios: cada locución cancela la anterior.
- A4 Botón global de sonido on/off.
- A5 Botones de repetir pronunciación e instrucciones.
- A6 Arquitectura de **proveedores**: si existe una grabación para una clave
  (`audio/manifest.js`), se reproduce el archivo; si no, se usa síntesis.
- A7 Limitaciones documentadas en `docs/AUDIO.md`.
- A8 Ningún audio antes del primer toque (pantalla «Toca para empezar»).

## 6. Progreso y recompensas

- R1 Mundos representados como bandas/colores del arcoíris.
- R2 Estrellas por: descubrir cada vocal/letra (una vez), completar una familia
  silábica (una vez), formar cada palabra (una vez) y cada ronda de juego terminada (repetible).
- R3 Álbum de premios: un dibujo nuevo cada 2 estrellas.
- R4 Progreso guardado en `localStorage`; cualquier actividad se puede repetir.
- R5 Sin vidas, penalizaciones, cronómetros ni mensajes negativos.

## 7. Experiencia de usuario

- U1 Navegable sin saber leer: iconos, colores, ilustraciones y voz.
- U2 Textos breves y solo como apoyo para adultos.
- U3 Pantallas despejadas: máximo una tarea por pantalla.
- U4 Zona de adultos protegida con pulsación larga (2 s) sobre el engranaje.
- U5 Prevención de toques dobles durante animaciones.

## 8. Fuera de alcance (posibles mejoras)

- Grabaciones de voz humana (la arquitectura ya lo soporta).
- Trazado de letras con el dedo.
- Sílabas inversas y trabadas (AL, PLA, TRA…).
- Varios perfiles de niño.
