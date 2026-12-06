/*
 * Componentes de interfaz reutilizables:
 *  - topbar        barra superior (inicio, atrás, estrellas, sonido, adultos)
 *  - hub           menú de actividades de un mundo
 *  - choiceGame    motor de juegos de «elige la respuesta» en rondas
 *  - wordBuilder   construir una palabra tocando sílabas en orden
 */
(function (App) {
  'use strict';

  const { el, button, shuffle, wait, flash } = App.util;

  const WORLDS = {
    m1: { color: 'var(--w1)', deep: 'var(--w1-deep)', name: 'Las vocales' },
    m2: { color: 'var(--w2)', deep: 'var(--w2-deep)', name: 'El abecedario' },
    m3: { color: 'var(--w3)', deep: 'var(--w3-deep)', name: 'Las sílabas' },
    m4: { color: 'var(--w4)', deep: 'var(--w4-deep)', name: 'Mis primeras palabras' },
    m5: { color: 'var(--w5)', deep: 'var(--w5-deep)', name: 'Vamos a jugar' },
    premios: { color: 'var(--w6)', deep: 'var(--w6-deep)', name: 'Mis premios' },
  };

  /* ---------------- Barra superior ---------------- */

  const topbar = (() => {
    let bar, homeBtn, backBtn, chip, starCount, soundBtn;

    function build() {
      bar = document.getElementById('topbar');
      homeBtn = button('Inicio', { class: 'btn-round btn-home', html: App.icon('home'), on: { click: () => App.router.go('inicio') } });
      backBtn = button('Volver', { class: 'btn-round btn-back', html: App.icon('back') });
      chip = el('div', { class: 'world-chip', 'aria-hidden': 'true' });
      starCount = el('span', { class: 'star-count' }, '0');
      const stars = button('Mis premios', { class: 'star-pill', on: { click: () => App.router.go('premios') } }, el('span', { html: App.icon('star') }), starCount);
      soundBtn = button('Sonido', { class: 'btn-round btn-sound', on: { click: toggleSound } });
      const gear = buildGear();
      bar.append(
        el('div', { class: 'tb-left' }, homeBtn, backBtn),
        chip,
        el('div', { class: 'tb-right' }, stars, soundBtn, gear));
      App.storage.onChange(refreshStars);
      App.audio.on('status', refreshSound);
      refreshStars();
      refreshSound();
    }

    /** Engranaje de adultos: hay que mantenerlo pulsado 2 segundos. */
    function buildGear() {
      const gear = button('Zona de adultos (mantener pulsado)', { class: 'btn-round btn-gear', html: App.icon('gear') });
      let timer = null;
      const cancel = () => { clearTimeout(timer); gear.classList.remove('holding'); };
      gear.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        gear.classList.add('holding');
        timer = setTimeout(() => { cancel(); App.router.go('adultos'); }, 2000);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => gear.addEventListener(ev, cancel));
      gear.addEventListener('contextmenu', (e) => e.preventDefault());
      gear.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.shiftKey) App.router.go('adultos'); });
      return gear;
    }

    let lastStars = null;
    function refreshStars() {
      const n = App.storage.stars();
      starCount.textContent = n;
      if (lastStars !== null && n > lastStars) flash(starCount.parentElement, 'bump', 700);
      lastStars = n;
    }

    function refreshSound() {
      const on = App.audio.enabled;
      const issue = on && App.audio.problem();
      soundBtn.innerHTML = App.icon(on ? 'soundOn' : 'soundOff');
      soundBtn.setAttribute('aria-pressed', String(on));
      soundBtn.classList.toggle('is-off', !on);
      soundBtn.classList.toggle('has-problem', !!issue);
      soundBtn.title = issue ? 'No hay voz disponible: revisa la zona de adultos' : 'Sonido';
    }

    function toggleSound() {
      // Si el sistema no tiene voz, se explica (texto para adultos) en lugar de alternar.
      if (App.audio.enabled && App.audio.problem()) {
        App.elly.showBubble('No encuentro ninguna voz en este dispositivo. Un adulto puede revisarlo manteniendo pulsado el engranaje ⚙.', true);
        App.elly.setMood('think');
        return;
      }
      App.audio.setEnabled(!App.audio.enabled);
      refreshSound();
      if (App.audio.enabled) App.elly.say('¡Sonido encendido!', { mood: 'happy' });
    }

    function update(ctx) {
      if (!bar) build();
      homeBtn.hidden = ctx.name === 'inicio';
      backBtn.hidden = !ctx.back;
      backBtn.onclick = ctx.back ? () => App.router.go(ctx.back) : null;
      const w = WORLDS[ctx.world];
      chip.hidden = !w;
      if (w) {
        chip.textContent = w.name;
        chip.style.setProperty('--chip', w.color);
        document.body.style.setProperty('--world', w.color);
        document.body.style.setProperty('--world-deep', w.deep);
      } else {
        document.body.style.removeProperty('--world');
        document.body.style.removeProperty('--world-deep');
      }
      refreshSound();
    }

    return { update, refreshSound };
  })();

  /* ---------------- Piezas pequeñas ---------------- */

  function starsRow(n, max) {
    const row = el('div', { class: 'stars-row', 'aria-label': n + ' estrellas' });
    const shown = Math.min(n, max || 5);
    for (let i = 0; i < shown; i++) row.append(el('span', { html: App.icon('star') }));
    if (n > shown) row.append(el('b', {}, '+' + (n - shown)));
    return row;
  }

  function progressDots(total) {
    const node = el('div', { class: 'progress-dots', 'aria-hidden': 'true' });
    const dots = [];
    for (let i = 0; i < total; i++) { const d = el('i'); dots.push(d); node.append(d); }
    return {
      node,
      set(done) { dots.forEach((d, i) => d.classList.toggle('on', i < done)); if (dots[done - 1]) flash(dots[done - 1], 'pop', 500); },
    };
  }

  function artCard(name, cls) {
    return el('div', { class: 'art-card ' + (cls || ''), html: App.art.svg(name) });
  }

  function listenButton(label, onClick, cls) {
    return button(label, { class: 'btn-round btn-listen ' + (cls || ''), html: App.icon('speaker'), on: { click: onClick } });
  }

  /* ---------------- Hub de mundo ---------------- */

  /**
   * cfg: { world, intro, activities: [{ label, icon (html), href, stars, done, total, say }] }
   */
  function hub(ctx, cfg) {
    ctx.world = cfg.world;
    ctx.back = 'inicio';
    const grid = el('div', { class: 'hub-grid' });
    cfg.activities.forEach((a, i) => {
      const card = button(a.label, {
        class: 'hub-card',
        style: { '--i': i },
        on: { click: () => App.router.go(a.href) },
      },
      el('span', { class: 'hub-icon', html: a.icon }),
      el('span', { class: 'hub-label' }, a.label),
      a.total ? el('span', { class: 'hub-progress' }, el('i', { style: { width: Math.round((a.done / a.total) * 100) + '%' } })) : null,
      a.stars ? starsRow(a.stars) : null);
      grid.append(card);
    });
    ctx.root.append(el('section', { class: 'screen hub' }, grid));
    const guide = () => App.elly.say(cfg.intro, { mood: 'wave' });
    ctx.setGuide(guide);
    guide();
  }

  /* ---------------- Motor de juegos de elección ---------------- */

  /** Preguntas por ronda en todos los juegos. */
  const ROUNDS = 10;

  /**
   * cfg: {
   *   world, gameId, rounds = ROUNDS, back, intro,
   *   make(i) → { prompt: items, display?: Node, options: [{id, label|node, cls, say}], answer, onCorrect?: items, layout? }
   * }
   */
  function choiceGame(ctx, cfg) {
    const rounds = cfg.rounds || ROUNDS;
    ctx.world = cfg.world;
    ctx.back = cfg.back;

    const dots = progressDots(rounds);
    const display = el('div', { class: 'cg-display' });
    const options = el('div', { class: 'cg-options' });
    const screen = el('section', { class: 'screen choice-game ' + (cfg.cls || '') }, dots.node, display, options);
    ctx.root.append(screen);

    let i = 0, q = null, locked = false, tries = 0, alive = true;
    ctx.onLeave(() => { alive = false; });

    const promptItems = () => (typeof q.prompt === 'function' ? q.prompt() : q.prompt);

    let lastAnswer = null;
    function ask(first) {
      // Con 10 preguntas y pocas opciones, evita repetir la misma respuesta dos veces seguidas
      for (let t = 0; t < 6; t++) {
        q = cfg.make(i);
        if (q.answer !== lastAnswer) break;
      }
      lastAnswer = q.answer;
      tries = 0;
      locked = false;
      display.replaceChildren();
      if (q.display) display.append(q.display);
      display.append(listenButton('Escuchar otra vez', () => App.elly.say(promptItems(), { mood: 'idle' }), 'cg-listen'));
      options.replaceChildren();
      options.className = 'cg-options cg-' + (q.layout || 'letters') + ' n' + q.options.length;
      q.options.forEach((opt, k) => {
        const b = button(opt.aria || opt.label || 'opción', {
          class: 'choice ' + (opt.cls || ''),
          style: { '--i': k },
          on: { click: () => choose(opt, b) },
        }, opt.node || opt.label);
        b.dataset.id = opt.id;
        options.append(b);
      });
      const items = first && cfg.intro ? [].concat(cfg.intro, promptItems()) : promptItems();
      App.elly.say(items, { mood: first ? 'wave' : 'idle' });
    }

    async function choose(opt, b) {
      if (locked || !alive || b.classList.contains('tried')) return;
      if (opt.id === q.answer) {
        locked = true;
        b.classList.add('correct');
        options.classList.add('solved');
        dots.set(i + 1);
        if (q.onSolved) q.onSolved();
        const done = await App.feedback.praise(q.onCorrect, b);
        if (!alive) return;
        if (!done) await wait(300);
        i += 1;
        if (i >= rounds) finish();
        else ask(false);
      } else {
        tries += 1;
        b.classList.add('tried');
        flash(b, 'wiggle', 600);
        const extra = opt.say ? [opt.say] : [];
        if (tries >= 2) {
          const right = options.querySelector(`[data-id="${CSS.escape(q.answer)}"]`);
          if (right) right.classList.add('hint');
          App.elly.say([].concat(extra, App.data.phrases.hint, promptItems()), { mood: 'encourage' });
        } else {
          App.feedback.encourage(extra.concat(promptItems()));
        }
      }
    }

    function finish() {
      App.storage.awardRound(cfg.world, cfg.gameId);
      App.feedback.reward({
        earned: true,
        onAgain: () => { i = 0; lastAnswer = null; dots.set(0); ask(true); },
        onNext: () => App.router.go(cfg.back),
      });
    }

    ctx.setGuide(() => q && App.elly.say([].concat(cfg.intro || [], promptItems()), { mood: 'wave' }));
    ask(true);
  }

  /* ---------------- Constructor de palabras ---------------- */

  /**
   * opts: { word, mode: 'learn'|'game', distractors: [sílabas], onDone(), host }
   * Devuelve { guide } para repetir instrucciones.
   */
  function wordBuilder(host, opts) {
    const w = opts.word;
    const game = opts.mode === 'game';
    let step = 0, tries = 0, locked = false, alive = true;

    const wordItem = { text: w.word, key: 'word-' + w.id };
    const sylItem = (s) => ({ text: s, key: 'syl-' + s });

    const slots = w.syl.map(() => el('div', { class: 'wb-slot' }));
    const slotRow = el('div', { class: 'wb-slots n' + w.syl.length }, slots);
    const tilesRow = el('div', { class: 'wb-tiles' });
    const pool = shuffle(w.syl.map((s, k) => ({ s, k })).concat((opts.distractors || []).map((s) => ({ s, k: -1 }))));
    // Evita que salgan ya en orden correcto
    if (pool.length > 1 && pool.every((p, k) => p.k === k)) pool.push(pool.shift());

    const tiles = pool.map((p, k) => {
      const t = button('sílaba ' + p.s, { class: 'tile tile-syl', style: { '--i': k }, on: { click: () => tap(p, t) } }, p.s);
      tilesRow.append(t);
      return t;
    });

    const picture = el('div', { class: 'wb-picture' },
      artCard(w.art, 'big'),
      listenButton('Escuchar la palabra', () => App.audio.say(wordItem)));

    host.append(el('div', { class: 'word-builder' + (game ? ' is-game' : ''), 'data-word': w.id }, picture, slotRow, tilesRow));

    function intro() {
      if (game) return App.elly.say(['¿Qué es? Forma su nombre tocando las sílabas en orden.'], { mood: 'wave' });
      return App.elly.say(['¡Vamos a formar la palabra', wordItem, 'Toca las sílabas en orden.'], {
        mood: 'wave', bubble: `¡Vamos a formar la palabra «${w.word}»! Toca las sílabas en orden.`,
      });
    }

    async function tap(p, tile) {
      if (locked || !alive || tile.classList.contains('used')) return;
      const expected = w.syl[step];
      if (p.s === expected) {
        locked = true;
        tile.classList.add('used');
        tile.classList.remove('hint');
        const slot = slots[step];
        slot.textContent = p.s;
        slot.classList.add('filled');
        flash(slot, 'pop', 500);
        step += 1;
        tries = 0;
        await App.audio.say(sylItem(p.s));
        if (!alive) return;
        if (step >= w.syl.length) await complete();
        locked = false;
      } else {
        tries += 1;
        flash(tile, 'wiggle', 600);
        // Sin mensajes negativos: se nombra lo que tocó y se orienta hacia la siguiente
        const items = ['Esa es', sylItem(p.s), game ? '¿Cuál va ahora?' : 'Ahora va', game ? null : sylItem(expected)].filter(Boolean);
        if (tries >= 2) {
          const right = tiles.find((t, k) => pool[k].s === expected && !t.classList.contains('used'));
          if (right) right.classList.add('hint');
          App.elly.say(items.concat(App.data.phrases.hint), { mood: 'encourage' });
        } else {
          App.elly.say(items, { mood: 'encourage' });
        }
      }
    }

    async function complete() {
      tilesRow.classList.add('done');
      // Lectura sílaba a sílaba con resaltado, y luego la palabra completa
      for (let k = 0; k < slots.length; k++) {
        if (!alive) return;
        slots.forEach((s, j) => s.classList.toggle('reading', j === k));
        await App.audio.say(sylItem(w.syl[k]));
        await wait(150);
      }
      if (!alive) return;
      slots.forEach((s) => s.classList.remove('reading'));
      slotRow.classList.add('merged');
      App.feedback.sparkle(slotRow);
      await App.elly.say([wordItem, App.util.pickFresh('correct', App.data.phrases.correct)], { mood: 'celebrate' });
      if (!alive) return;
      opts.onDone && opts.onDone();
    }

    return { intro, stop: () => { alive = false; } };
  }

  App.ui = { WORLDS, ROUNDS, topbar, starsRow, progressDots, artCard, listenButton, hub, choiceGame, wordBuilder };
})(window.App);
