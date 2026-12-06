/*
 * Sistema de audio.
 *
 * - Un único canal: cada nueva locución cancela la anterior (nunca se solapan).
 * - Proveedores: primero grabación (App.audioManifest[key]), si no, síntesis de voz.
 * - No suena nada hasta unlock(), que se llama desde el primer toque del usuario.
 * - Con el sonido desactivado, las promesas se resuelven tras una pausa
 *   proporcional al texto para que los flujos (y el bocadillo de Elly) sigan igual.
 *
 * API:
 *   say(item)            item = 'texto' | {text, key, rate, pitch}
 *   sequence([items])    también admite {pause: ms}
 *   stop()
 *   on('start'|'end', fn)
 */
(function (App) {
  'use strict';

  const { wait } = App.util;
  const synth = window.speechSynthesis;
  const ttsSupported = !!(synth && window.SpeechSynthesisUtterance);
  const SILENT_WAV = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';

  let unlocked = false;
  let token = 0;          // identifica la locución vigente; incrementar = cancelar
  let voices = [];
  let voice = null;
  let liveUtterance = null; // referencia viva: evita que Chrome recolecte la utterance y no llame a onend
  const player = new Audio();
  player.preload = 'auto';
  const listeners = { start: new Set(), end: new Set(), voices: new Set(), status: new Set() };

  /*
   * Diagnóstico: speechSynthesis falla EN SILENCIO cuando el sistema no tiene voces
   * (típico en Chromium/Linux sin speech-dispatcher). Aquí se registra lo que ocurre
   * para poder avisar a los adultos en lugar de quedarse mudos sin explicación.
   */
  const diag = { totalVoices: 0, spoke: false, silent: 0, lastError: null, checked: false };
  function problem() {
    if (!ttsSupported) return 'unsupported';
    if (!diag.checked) return null;
    if (diag.totalVoices === 0) return 'no-voices';
    if (!voices.length) return 'no-spanish';
    if (!diag.spoke && (diag.silent >= 2 || diag.lastError)) return 'silent';
    return null;
  }
  let lastProblem;
  function updateStatus() {
    const p = problem();
    if (p !== lastProblem) { lastProblem = p; emit('status', p); }
  }

  const emit = (ev, data) => listeners[ev].forEach((fn) => { try { fn(data); } catch (e) { console.error(e); } });

  /* ---------- Voces ---------- */

  function scoreVoice(v) {
    const lang = (v.lang || '').toLowerCase().replace('_', '-');
    if (!lang.startsWith('es')) return -1;
    const name = v.name.toLowerCase();
    let s = 0;
    if (/natural|neural|online|premium|enhanced|mejorada|wavenet|studio/.test(name)) s += 6;
    if (/google/.test(name)) s += 3;
    if (/siri/.test(name)) s += 3;
    if (/m[oó]nica|paulina|helena|elvira|dalia|luc[ií]a|sabina|marisol|laura|elena|ximena|paloma|isabela|soledad|carmen/.test(name)) s += 1;
    if (/espeak|robot|compact/.test(name)) s -= 4;
    if (lang === 'es-es') s += 1;
    else if (lang === 'es-mx' || lang === 'es-us' || lang === 'es-419') s += 0.8;
    if (v.default) s += 0.3;
    return s;
  }

  function loadVoices() {
    if (!ttsSupported) return;
    const all = synth.getVoices() || [];
    diag.totalVoices = all.length;
    voices = all.filter((v) => scoreVoice(v) >= 0).sort((a, b) => scoreVoice(b) - scoreVoice(a));
    const saved = App.storage.getSetting('voiceURI');
    voice = voices.find((v) => v.voiceURI === saved) || voices[0] || null;
    emit('voices', voices);
    updateStatus();
  }

  if (ttsSupported) {
    loadVoices();
    if (typeof synth.addEventListener === 'function') synth.addEventListener('voiceschanged', loadVoices);
    else synth.onvoiceschanged = loadVoices;
  }

  /* ---------- Proveedores ---------- */

  function hardStop() {
    if (ttsSupported) {
      try { synth.cancel(); } catch (e) { /* nada */ }
    }
    try { player.pause(); } catch (e) { /* nada */ }
  }

  function speakTTS(text, opts) {
    return new Promise((resolve) => {
      if (!ttsSupported || !text) return resolve();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = voice ? voice.lang : 'es-ES';
      try { if (voice) u.voice = voice; } catch (e) { /* voz no válida: se usa el idioma */ }
      u.rate = opts.rate || App.storage.getSetting('rate') || 0.85;
      u.pitch = opts.pitch || 1.1;
      u.volume = 1;
      let finished = false;
      // Red de seguridad: algunos navegadores no disparan onend (ni onstart si no hay voz).
      const guard = setTimeout(() => { if (!started) noteSilent(); finish(); }, 2500 + (text.length * 110) / u.rate);
      function finish() {
        if (finished) return;
        finished = true;
        clearTimeout(guard);
        resolve();
      }
      let started = false;
      u.onstart = () => { started = true; diag.spoke = true; diag.silent = 0; diag.lastError = null; updateStatus(); };
      u.onend = () => { if (!started) noteSilent(); finish(); };
      u.onerror = (e) => {
        const code = e && e.error;
        if (code && code !== 'interrupted' && code !== 'canceled') { diag.lastError = code; updateStatus(); }
        finish();
      };
      liveUtterance = u;
      try {
        if (synth.paused) synth.resume(); // Android/Chrome a veces queda en pausa
        synth.speak(u);
      } catch (e) {
        finish(); // nunca bloquear el juego por un fallo de la voz
      }
    });
  }

  function noteSilent() {
    if (diag.spoke) return;
    diag.silent += 1;
    updateStatus();
  }

  function playFile(src) {
    return new Promise((resolve, reject) => {
      const done = () => { cleanup(); resolve(); };
      const fail = () => { cleanup(); reject(new Error('audio')); };
      function cleanup() {
        player.removeEventListener('ended', done);
        player.removeEventListener('error', fail);
        player.removeEventListener('pause', done);
      }
      player.addEventListener('ended', done);
      player.addEventListener('error', fail);
      player.src = src;
      const p = player.play();
      // 'pause' llega cuando otra locución nos cancela
      setTimeout(() => player.addEventListener('pause', done), 0);
      if (p && p.catch) p.catch(fail);
    });
  }

  function normalize(item) {
    return typeof item === 'string' ? { text: item } : item || {};
  }

  /** Reproduce un elemento sin tocar el token. */
  async function playItem(item, myToken) {
    if (item.pause) { await wait(item.pause); return; }
    const text = item.text || '';
    const enabled = App.storage.getSetting('sound') !== false;
    emit('start', { text, item });
    try {
      if (!unlocked || !enabled) {
        await wait(Math.min(3500, 500 + text.length * 45));
        return;
      }
      const file = item.key && App.audioManifest && App.audioManifest[item.key];
      if (file) {
        try { await playFile(file); return; } catch (e) { if (myToken !== token) return; }
      }
      await speakTTS(text, item);
    } catch (e) {
      /* un fallo de audio nunca debe detener la actividad */
    } finally {
      if (myToken === token) emit('end', { text, item });
    }
  }

  /** Reproduce varios elementos en orden. Devuelve false si fue interrumpido. */
  async function sequence(items) {
    const my = ++token;
    // Chrome descarta a veces una locución pedida justo después de cancel():
    // si había algo sonando, se deja un respiro. (Si no, se habla en el mismo tick,
    // necesario para que iOS acepte la primera locución dentro del gesto.)
    const busy = ttsSupported && (synth.speaking || synth.pending);
    hardStop();
    if (busy) await wait(90);
    if (my !== token) return false;
    for (const raw of items) {
      if (my !== token) return false;
      await playItem(normalize(raw), my);
    }
    return my === token;
  }

  const say = (item) => sequence([item]);

  function stop() {
    token++;
    hardStop();
    emit('end', {});
  }

  /** Llamar dentro del primer gesto del usuario (iOS/Safari lo exigen). */
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    try {
      player.src = SILENT_WAV;
      const p = player.play();
      if (p && p.catch) p.catch(() => {});
    } catch (e) { /* nada */ }
    if (ttsSupported) {
      loadVoices();
      // Las voces llegan de forma asíncrona: se evalúa el diagnóstico pasado un momento.
      setTimeout(() => { loadVoices(); diag.checked = true; updateStatus(); }, 2000);
    }
  }

  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

  App.audio = {
    say,
    sequence,
    stop,
    unlock,
    get unlocked() { return unlocked; },
    get ttsSupported() { return ttsSupported; },
    get enabled() { return App.storage.getSetting('sound') !== false; },
    setEnabled(on) {
      App.storage.setSetting('sound', !!on);
      if (!on) stop();
    },
    voices: () => voices.slice(),
    currentVoice: () => voice,
    setVoice(uri) {
      App.storage.setSetting('voiceURI', uri || null);
      loadVoices();
    },
    on(ev, fn) { listeners[ev].add(fn); return () => listeners[ev].delete(fn); },

    /** null si todo va bien; si no: 'unsupported' | 'no-voices' | 'no-spanish' | 'silent'. */
    problem,
    diagnostics: () => ({
      supported: ttsSupported,
      unlocked,
      enabled: App.storage.getSetting('sound') !== false,
      totalVoices: diag.totalVoices,
      spanishVoices: voices.length,
      voice: voice ? `${voice.name} (${voice.lang})` : null,
      spoke: diag.spoke,
      lastError: diag.lastError,
      problem: problem(),
    }),

    /**
     * Lista de todas las claves grabables con su texto, para preparar una sesión
     * de grabación. En la consola del navegador: copy(App.audio.listKeys())
     */
    listKeys: () => App.data.audioKeys(),
  };
})(window.App);
