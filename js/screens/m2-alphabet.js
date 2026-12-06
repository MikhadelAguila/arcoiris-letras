/*
 * Mundo 2 — El abecedario.
 *  #/m2              menú
 *  #/m2/letras       las 27 letras
 *  #/m2/letra/ñ      ficha de una letra (nombre, sonido, palabra)
 *  #/m2/parejas      juego mayúscula ↔ minúscula
 */
(function (App) {
  'use strict';

  const { el, button, pick, sample, shuffle } = App.util;
  const LP = App.letterPanel;
  const W = 'm2';
  const letters = () => App.data.letters;
  const letterId = (l) => 'm2.letter.' + l.id;

  App.progress.m2 = () => {
    const ids = letters().map(letterId).concat('m2.case');
    return { done: App.storage.countDone(ids), total: ids.length };
  };

  /* ---------- Cuadrícula del abecedario ---------- */
  function grid(ctx) {
    ctx.world = W;
    ctx.back = 'm2';
    const tiles = letters().map((l, i) => button('Letra ' + l.name, {
      class: 'abc-tile' + (App.storage.isDone(letterId(l)) ? ' seen' : ''),
      style: { '--c': `var(--w${(i % 6) + 1})`, '--cd': `var(--w${(i % 6) + 1}-deep)`, '--i': i },
      on: { click: () => App.router.go('m2/letra/' + l.id) },
    }, el('span', { class: 'abc-up' }, l.upper), el('span', { class: 'abc-low' }, l.lower)));

    let singing = false;
    const sing = button('Escuchar todo el abecedario', {
      class: 'btn-round btn-big btn-go sing-btn', html: App.icon('play'),
      on: { click: () => (singing ? stopSinging() : singAll()) },
    });

    async function singAll() {
      singing = true;
      sing.innerHTML = App.icon('soundOff');
      App.elly.showBubble('a, be, ce…');
      App.elly.setMood('happy');
      for (let i = 0; i < tiles.length; i++) {
        tiles.forEach((t) => t.classList.remove('singing'));
        tiles[i].classList.add('singing');
        tiles[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        const ok = await App.audio.say(LP.nameItem(letters()[i]));
        if (!ok || !singing) break;
      }
      stopSinging(true);
    }
    function stopSinging(natural) {
      const was = singing;
      singing = false;
      tiles.forEach((t) => t.classList.remove('singing'));
      sing.innerHTML = App.icon('play');
      if (!natural) App.audio.stop();
      else if (was) App.elly.say('¡Veintisiete letras! ¡Qué bonito!', { mood: 'celebrate' });
    }
    ctx.onLeave(() => { singing = false; });

    ctx.root.append(el('section', { class: 'screen abc' }, el('div', { class: 'abc-grid' }, tiles), sing));
    const guide = () => App.elly.say('Este es el abecedario. ¡Tiene veintisiete letras! Toca una letra para conocerla, o el botón verde para escucharlas todas.', { mood: 'wave' });
    ctx.setGuide(guide);
    guide();
  }

  /* ---------- Ficha de una letra ---------- */
  function detail(ctx, id) {
    const list = letters();
    const idx = Math.max(0, list.findIndex((l) => l.id === String(id).toLowerCase()));
    const l = list[idx];
    ctx.world = W;
    ctx.back = 'm2/letras';

    const prev = list[(idx + list.length - 1) % list.length];
    const next = list[(idx + 1) % list.length];
    const nav = (target, icon, label) => button(label, { class: 'btn-round btn-nav', html: App.icon(icon), on: { click: () => App.router.go('m2/letra/' + target.id) } });

    ctx.root.append(el('section', { class: 'screen letter-detail' },
      nav(prev, 'back', 'Letra anterior'),
      LP.panel(l),
      nav(next, 'next', 'Letra siguiente')));

    const isNew = App.storage.complete(letterId(l), W);
    const guide = () => App.elly.say(LP.introItems(l).concat(l.vowel ? [] : ['Toca la boca para oír su nombre, y la oreja para oír cómo suena.']), { mood: 'happy' });
    ctx.setGuide(guide);
    guide().then((done) => {
      const all = list.every((x) => App.storage.isDone(letterId(x)));
      if (done && isNew && all) {
        App.feedback.confetti(70);
        App.elly.say('¡Conoces las veintisiete letras del abecedario! ¡Bravo!', { mood: 'celebrate' });
      }
    });
  }

  /* ---------- Mayúscula y minúscula ---------- */
  function cases(ctx) {
    App.ui.choiceGame(ctx, {
      world: W, gameId: 'm2.case', back: 'm2',
      intro: 'Cada letra tiene una mayúscula grande y una minúscula pequeña. ¡Busca su pareja!',
      make() {
        const l = pick(letters());
        const showUpper = Math.random() < 0.6;
        const others = sample(letters(), 3, [l]);
        return {
          display: el('div', { class: 'case-target' }, showUpper ? l.upper : l.lower),
          prompt: [showUpper ? 'Busca la minúscula de la' : 'Busca la mayúscula de la', LP.nameItem(l)],
          options: shuffle(others.concat(l)).map((o) => ({
            id: o.id,
            aria: 'letra ' + o.name,
            node: el('span', { class: 'choice-letter single' }, showUpper ? o.lower : o.upper),
            say: ['Esa es la', LP.nameItem(o)],
          })),
          answer: l.id,
          onCorrect: [`${l.name} mayúscula y ${l.name} minúscula. ¡Son pareja!`],
        };
      },
    });
  }

  App.router.register(W, (ctx) => {
    const sub = ctx.params[0];
    if (sub === 'letras') return grid(ctx);
    if (sub === 'letra') return detail(ctx, ctx.params[1] || 'a');
    if (sub === 'parejas') return cases(ctx);

    App.ui.hub(ctx, {
      world: W,
      intro: '¡Este es el mundo del abecedario! En el libro están todas las letras. Y en las cartas, jugamos a buscar mayúsculas y minúsculas.',
      activities: [
        { label: 'El abecedario', icon: App.icon('book'), href: 'm2/letras', done: App.storage.countDone(letters().map(letterId)), total: letters().length },
        { label: 'Mayúscula y minúscula', icon: '<span class="icon-text">Aa</span>', href: 'm2/parejas', stars: App.storage.plays('m2.case') },
      ],
    });
  });
})(window.App);
