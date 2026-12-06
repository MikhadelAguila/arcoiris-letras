/*
 * Prueba de extremo a extremo con Chromium headless vía CDP. Sin dependencias:
 * solo Node ≥ 22 (WebSocket y fetch nativos) y Chromium/Chrome instalado.
 *
 *   python3 -m http.server 8765            # en otra terminal, en la raíz del proyecto
 *   node tests/e2e.mjs                     # resultado en JSON; capturas en OUT
 *
 * Variables: BASE (URL de la app), OUT (carpeta de capturas), CHROME (ejecutable).
 * La voz se sustituye por una falsa que registra lo que se dice (window.__spoken).
 */
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE = process.env.BASE || 'http://localhost:8765/';
const OUT = process.env.OUT || join(tmpdir(), 'arcoiris-e2e');
const PORT = 9333 + Math.floor(Math.random() * 500);
mkdirSync(OUT, { recursive: true });

const chrome = spawn(process.env.CHROME || 'chromium', ['--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars', '--autoplay-policy=no-user-gesture-required',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${OUT}/profile-${PORT}`, 'about:blank'], { stdio: 'ignore' });

process.on('exit', () => chrome.kill());
process.on('uncaughtException', (e) => { console.error(e); chrome.kill(); process.exit(1); });
process.on('unhandledRejection', (e) => { console.error(e); chrome.kill(); process.exit(1); });
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 50; i++) {
  try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (targets.length) break; } catch { /* aún no */ }
  await delay(200);
}
const page = targets.find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0;
const pending = new Map();
const errors = [];
ws.addEventListener('message', (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errors.push('EXC ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) errors.push('CONSOLE ' + m.params.args.map((a) => a.value || a.description).join(' '));
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push('LOG ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
});
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.result?.exceptionDetails) throw new Error(expr + ' → ' + r.result.exceptionDetails.exception?.description);
  return r.result?.result?.value;
};
const shot = async (name) => {
  const r = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(`${OUT}/${name}.png`, Buffer.from(r.result.data, 'base64'));
};

await send('Runtime.enable');
await send('Log.enable');
await send('Page.enable');
// Voz falsa: registra lo que se dice y termina enseguida
await send('Page.addScriptToEvaluateOnNewDocument', { source: `
  window.__spoken = [];
  window.__played = [];
  const realPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (!this.src.startsWith('data:')) window.__played.push(decodeURIComponent(this.src)); return realPlay.call(this); };
  const fake = { speaking:false, paused:false, pending:false,
    getVoices(){ return [{name:'Prueba Natural', lang:'es-ES', voiceURI:'prueba', localService:true, default:true}, {name:'English', lang:'en-US', voiceURI:'en'}]; },
    speak(u){ window.__spoken.push(u.text); setTimeout(()=>{ u.onstart && u.onstart(); u.onend && u.onend(); }, 15); },
    cancel(){}, resume(){}, addEventListener(){} };
  Object.defineProperty(window, 'speechSynthesis', { value: fake, configurable: true });
` });

async function viewport(w, h, mobile) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: !!mobile });
  await send('Emulation.setTouchEmulationEnabled', { enabled: !!mobile });
}
/** Espera a que una expresión sea verdadera (los audios reales tardan lo que dura la voz). */
async function waitFor(expr, timeout = 15000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) { if (await ev(expr)) return true; await delay(150); }
  return false;
}
const go = async (hash, wait = 700) => { await ev(`location.hash = '#/${hash}'`); await delay(wait); };
const click = (sel) => ev(`(() => { const n = document.querySelector(${JSON.stringify(sel)}); if (!n) throw new Error('no ${sel}'); n.click(); return true; })()`);

/** Resuelve un juego de elección completo probando opciones hasta acertar. */
async function solveChoiceGame() {
  const rounds = await ev('App.ui.ROUNDS');
  for (let r = 0; r < rounds; r++) {
    // espera a que la pregunta r esté lista (opciones nuevas, sin resolver)
    await waitFor(`document.querySelectorAll('.progress-dots i.on').length === ${r} && !document.querySelector('.cg-options.solved')`);
    for (let k = 0; k < 6; k++) {
      const res = await ev(`(() => {
        const opts = [...document.querySelectorAll('.cg-options .choice:not(.tried)')];
        if (!opts.length) return 'none';
        opts[0].click();
        return document.querySelector('.cg-options .choice.correct') ? 'ok' : 'retry';
      })()`);
      await delay(250);
      if (res === 'ok') break;
    }
  }
  return waitFor(`!!document.querySelector('.reward-card')`);
}

const report = {};
const results = [];
const check = (name, cond) => { results.push((cond ? 'PASS ' : 'FAIL ') + name); };

// ---------- Tablet horizontal ----------
await viewport(1024, 768, true);
await send('Page.navigate', { url: BASE });
await delay(1500);
check('sin audio antes del primer toque', (await ev('window.__spoken.length')) === 0);
await shot('t-00-start');
await click('.start-screen');
await delay(900);
await delay(1500);
check('con voz disponible no hay aviso en el botón de sonido', !(await ev(`document.querySelector('.btn-sound').classList.contains('has-problem')`)));
check('bienvenida de Elly tras tocar', (await ev('window.__spoken.join(" ")')).includes('Elly'));
await shot('t-01-home');

const routes = ['m1', 'm1/vocales', 'm2', 'm2/letras', 'm2/letra/ñ', 'm2/letra/h', 'm3', 'm3/f/m', 'm4', 'm4/c/animales', 'm4/c/todas', 'm4/azar', 'm4/c/cocina', 'm4/p/pelota', 'm5', 'premios', 'adultos'];
for (const r of routes) { await go(r, 900); await shot('t-' + r.replace(/\//g, '_')); }
await go('m1', 600);
check('Elly se ve en la esquina', await ev(`getComputedStyle(document.querySelector('.elly-btn')).display !== 'none' && document.querySelector('.elly-btn').getBoundingClientRect().width > 50`));
check('el botón de repetir sigue visible', await ev(`(() => { const b = document.querySelector('.btn-repeat'); return !!b && b.getBoundingClientRect().width > 0; })()`));
check('categorías de palabras (+ sorpresa y todas)', (await ev(`(location.hash = '#/m4', new Promise(r => setTimeout(() => r(document.querySelectorAll('.hub-card').length), 600)))`)) === 2 + (await ev('App.data.wordCats.length')));
check('sorpresa abre una palabra', await ev(`(location.hash = '#/m4/azar', new Promise(r => setTimeout(() => r(/^#\\/m4\\/p\\/[a-z]+\\/azar$/.test(location.hash) && !!document.querySelector('.word-builder')), 800)))`));
check('todas muestra las 250', (await ev(`(location.hash = '#/m4/c/todas', new Promise(r => setTimeout(() => r(document.querySelectorAll('.word-card').length), 800)))`)) === (await ev('App.data.words.length')));
check('cada palabra tiene dibujo', await ev(`App.data.words.every(w => App.art.has(w.art))`));
check('cada palabra tiene audio', await ev(`App.data.words.every(w => !!App.audioManifest['word-' + w.id] && w.syl.every(s => !!App.audioManifest['syl-' + s]))`));

// Mundo 1: conocer vocales → estrellas
await go('m1/vocales');
for (let i = 0; i < 5; i++) { await ev(`document.querySelectorAll('.vowel-btn')[${i}].click()`); await delay(250); }
await delay(500);
await shot('t-m1-vocal-u');
check('5 estrellas por conocer las vocales', (await ev('App.storage.worldStars("m1")')) === 5);

// Juegos de elección
for (const g of ['m1/escucha', 'm1/imagen', 'm2/parejas', 'm5/escucha', 'm5/vocal', 'm5/silaba', 'm5/imagen']) {
  await go(g, 800);
  await shot('t-' + g.replace(/\//g, '_'));
  const ok = await solveChoiceGame();
  check('juego ' + g + ' llega al premio', ok);
  if (g === 'm5/vocal') await shot('t-reward');
}

// Mundo 3: familia M completa
await go('m3/f/m', 800);
for (let i = 0; i < 5; i++) {
  await ev(`document.querySelectorAll('.vowel-key')[${i}].click()`);
  if (i === 0) { await delay(300); await shot('t-m3-joining'); }
  // listo para la siguiente vocal cuando el hueco vuelve a «?» (o aparece el premio)
  await waitFor(`document.querySelector('.reward-card') || document.querySelector('.sb-vslot').textContent === '?'`);
}
await waitFor(`!!document.querySelector('.reward-card')`);
await delay(500);
await shot('t-m3-family-done');
check('familia M completada', await ev(`App.storage.isDone('m3.fam.m')`));
const played = await ev('window.__played.join(" ")');
check('la sílaba MA suena desde su archivo', played.includes('audio/silabas/ma.mp3'));
check('el nombre de la letra (eme) suena desde su archivo', played.includes('audio/letras/m.mp3'));
check('las frases de Elly siguen usando la voz del dispositivo', (await ev('window.__spoken.join(" ")')).includes('familia'));
check('cuarta familia abierta', await ev(`App.progress.m3().done === 1`));
await ev(`App.feedback.clearOverlay()`);

// Q con U muda
await ev(`App.storage.setSetting('unlockAll', true)`);
await go('m3/f/q', 800);
await ev(`document.querySelectorAll('.vowel-key')[0].click()`); await delay(300);
await ev(`document.querySelectorAll('.vowel-key')[1].click()`); await delay(400);
await shot('t-m3-q');
await delay(1500);
await go('m3/f/h', 800);
await ev(`document.querySelectorAll('.vowel-key')[0].click()`);
await waitFor(`document.querySelector('.sb-vslot').textContent === '?'`);
check('la H dice solo la vocal', (await ev(`App.data.audioKeys()['syl-ha'] === 'a'`)) && (await ev('window.__played.join(" ")')).includes('audio/silabas/ha.mp3'));

// Mundo 4: construir pato
await go('m4/p/pato', 800);
await shot('t-m4-pato');
const sylOrder = ['pa', 'to'];
await ev(`[...document.querySelectorAll('.tile-syl')].find(t => t.textContent === 'to').click()`); await delay(300);
await shot('t-m4-wrong');
for (const s of sylOrder) {
  await waitFor(`!!document.querySelector('.tile-syl:not(.used)')`);
  await delay(200);
  await ev(`[...document.querySelectorAll('.tile-syl')].find(t => t.textContent === '${s}').click()`);
  await waitFor(`[...document.querySelectorAll('.wb-slot.filled')].some(x => x.textContent === '${s}')`);
  await delay(900);
}
await waitFor(`!!document.querySelector('.reward-card')`);
await shot('t-m4-done');
check('palabra pato completada', await ev(`App.storage.isDone('m4.word.pato')`));
check('la palabra pato suena desde su archivo', (await ev('window.__played.join(" ")')).includes('audio/palabras/pato.mp3'));

// Mundo 5: une sílabas (una ronda completa)
await go('m5/une', 800);
await shot('t-m5_une');
for (let step = 0; step < 250; step++) {
  const st = await ev(`(() => {
    if (document.querySelector('.reward-card')) return 'reward';
    const wb = document.querySelector('.word-builder'); if (!wb) return 'none';
    const w = App.data.wordById(wb.dataset.word);
    const filled = wb.querySelectorAll('.wb-slot.filled').length;
    if (filled >= w.syl.length) return 'busy';
    const t = [...wb.querySelectorAll('.tile-syl:not(.used)')].find(t => t.textContent === w.syl[filled]);
    if (!t) return 'missing ' + w.id + ' ' + w.syl[filled];
    t.click(); return 'click';
  })()`);
  if (st === 'reward') break;
  if (st.startsWith('missing')) { console.error(st); break; }
  await delay(300);
}
await delay(500);
check('une las sílabas llega al premio', await ev(`!!document.querySelector('.reward-card')`));

// Memoria
await go('m5/memoria', 900);
await shot('t-m5_memoria');
await ev(`(async () => {
  const cards = [...document.querySelectorAll('.mem-card')];
  const key = (c) => { const l = c.querySelector('.mem-letter'); if (l) return l.firstChild.textContent.toLowerCase(); return c.dataset.letter; };
  const groups = {};
  cards.forEach(c => (groups[key(c)] = groups[key(c)] || []).push(c));
  // primero una pareja fallida
  const ks = Object.keys(groups);
  groups[ks[0]][0].click(); await new Promise(r => setTimeout(r, 100)); groups[ks[1]][0].click();
  await new Promise(r => setTimeout(r, 1600));
  for (const k of ks) { groups[k][0].click(); await new Promise(r => setTimeout(r, 100)); groups[k][1].click(); await new Promise(r => setTimeout(r, 1200)); }
})()`);
await delay(1000);
check('memoria llega al premio', await ev(`!!document.querySelector('.reward-card')`));
await ev(`App.feedback.clearOverlay()`);

await go('premios', 900); await shot('t-premios-con-estrellas');
await go('inicio', 900); await shot('t-home-progreso');
report.stars = await ev('App.storage.stars()');

// Abecedario completo cantado (corto: sólo comprobar que arranca)
await go('m2/letras', 600);
await click('.sing-btn'); await delay(400);
check('el abecedario se canta', (await ev('document.querySelectorAll(".abc-tile.singing").length')) === 1);
await click('.sing-btn');

// ---------- Otros tamaños ----------
const sizes = [['p', 390, 844], ['tp', 768, 1024], ['pl', 844, 390]];
const keyRoutes = ['inicio', 'm1/vocales', 'm2/letra/m', 'm3/f/p', 'm4', 'm4/c/frutas', 'm4/p/tomate', 'm4/p/mariposa', 'm5/escucha', 'm5/vocal', 'm5/memoria', 'm5/imagen', 'premios'];
for (const [tag, w, h] of sizes) {
  await viewport(w, h, true);
  for (const r of keyRoutes) {
    await go(r, 900);
    if (r === 'm1/vocales') { await ev(`document.querySelectorAll('.vowel-btn')[2].click()`); await delay(300); }
    const overflow = await ev(`(() => { const a = document.getElementById('app'); return a.scrollWidth > a.clientWidth + 2; })()`);
    check(`${tag} ${r} sin desbordamiento horizontal`, !overflow);
    await shot(`${tag}-${r.replace(/\//g, '_')}`);
  }
}

report.results = results;
report.errors = errors;
report.screenshots = OUT;
console.log(JSON.stringify(report, null, 2));
const failed = results.filter((r) => r.startsWith('FAIL')).length + errors.length;
ws.close();
chrome.kill();
process.exit(failed ? 1 : 0);
