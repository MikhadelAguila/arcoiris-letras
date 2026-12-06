/* Progreso y ajustes en localStorage. Nunca guarda datos personales. */
(function (App) {
  'use strict';

  const KEY = 'arcoiris-letras:v1';
  const STARS_PER_STICKER = 2;

  const defaults = () => ({
    v: 1,
    stars: 0,
    worldStars: {},      // { m1: 3, ... }
    done: {},            // { 'm1.vowel.a': true, ... }
    plays: {},           // { 'm5.listen': 4 } rondas completadas
    seenStickers: 0,     // premios ya mostrados
    visits: 0,
    settings: { sound: true, voiceURI: null, rate: 0.85, unlockAll: false },
  });

  let available = true;
  let state = load();
  const listeners = new Set();

  function load() {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (!raw) return defaults();
      const saved = JSON.parse(raw);
      const base = defaults();
      return Object.assign(base, saved, { settings: Object.assign(base.settings, saved.settings || {}) });
    } catch (e) {
      available = false;
      return defaults();
    }
  }

  function save() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      available = false; // modo privado o almacenamiento lleno: seguimos sin guardar
    }
    listeners.forEach((fn) => fn(state));
  }

  function addStar(world) {
    state.stars += 1;
    state.worldStars[world] = (state.worldStars[world] || 0) + 1;
  }

  const api = {
    STARS_PER_STICKER,
    get available() { return available; },

    isDone: (id) => !!state.done[id],
    countDone: (ids) => ids.filter((id) => state.done[id]).length,

    /** Marca sin estrella (p. ej. una sílaba suelta). Devuelve true si es nuevo. */
    mark(id) {
      if (state.done[id]) return false;
      state.done[id] = true;
      save();
      return true;
    },

    /** Primera vez que se completa: estrella. Devuelve true si se ganó. */
    complete(id, world) {
      if (state.done[id]) return false;
      state.done[id] = true;
      addStar(world);
      save();
      return true;
    },

    /** Ronda de juego terminada: estrella siempre (se puede repetir). */
    awardRound(world, gameId) {
      state.plays[gameId] = (state.plays[gameId] || 0) + 1;
      state.done[gameId] = true;
      addStar(world);
      save();
      return true;
    },

    plays: (gameId) => state.plays[gameId] || 0,
    stars: () => state.stars,
    worldStars: (w) => state.worldStars[w] || 0,

    stickersUnlocked: () => Math.floor(state.stars / STARS_PER_STICKER),
    /** Devuelve cuántos premios nuevos hay sin enseñar y los marca como vistos. */
    takeNewStickers(max) {
      const now = Math.min(api.stickersUnlocked(), max);
      const fresh = Math.max(0, now - state.seenStickers);
      if (fresh) { state.seenStickers = now; save(); }
      return fresh;
    },

    countVisit() { state.visits += 1; save(); return state.visits; },
    visits: () => state.visits,

    getSetting: (k) => state.settings[k],
    setSetting(k, v) { state.settings[k] = v; save(); },

    reset() {
      const settings = state.settings;
      state = defaults();
      state.settings = settings;
      save();
    },

    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };

  App.storage = api;
})(window.App);
