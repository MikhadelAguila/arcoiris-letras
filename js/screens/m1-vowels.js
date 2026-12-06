/*
 * Mundo 1 — Las vocales.
 *  #/m1              menú
 *  #/m1/vocales      conocer A E I O U
 *  #/m1/escucha      escucha la vocal y elígela
 *  #/m1/imagen       ¿con qué vocal empieza el dibujo?
 */
(function (App) {
  'use strict';

  const { el, button, pick, sample } = App.util;
  const LP = App.letterPanel;
  const W = 'm1';
  const vowels = () => App.data.vowels;
  const vowelId = (v) => 'm1.vowel.' + v.id;

  App.progress = App.progress || {};
  App.progress.m1 = () => {
    const ids = vowels().map(vowelId).concat('m1.listen', 'm1.picture');
    return { done: App.storage.countDone(ids), total: ids.length };
  };

  /* ---------- Conocer las vocales ---------- */
  function explore(ctx) {
    ctx.world = W;
    ctx.back = 'm1';
    const strip = el('div', { class: 'vowel-strip' });
    const stage = el('div', { class: 'explore-stage' },
      el('div', { class: 'explore-empty', html: App.icon('hand') }));
    ctx.root.append(el('section', { class: 'screen explore' }, strip, stage));

    let current = null;
    const btns = vowels().map((v, i) => {
      const b = button('Vocal ' + v.name, {
        class: 'vowel-btn' + (App.storage.isDone(vowelId(v)) ? ' seen' : ''),
        style: { '--c': `var(--w${i + 1})`, '--cd': `var(--w${i + 1}-deep)`, '--i': i },
        on: { click: () => show(v, b) },
      }, el('span', {}, v.upper), el('small', {}, v.lower));
      strip.append(b);
      return b;
    });

    async function show(v, b) {
      current = v;
      btns.forEach((x) => x.classList.toggle('active', x === b));
      stage.replaceChildren(LP.panel(v, { cls: 'is-vowel' }));
      const isNew = App.storage.complete(vowelId(v), W);
      b.classList.add('seen');
      if (isNew) App.feedback.sparkle(b);
      const done = await App.elly.say(LP.introItems(v), { mood: 'happy' });
      const all = vowels().every((x) => App.storage.isDone(vowelId(x)));
      if (done && isNew && all) {
        App.feedback.confetti(50);
        App.elly.say('¡Ya conoces todas las vocales! a, e, i, o, u. ¡Eres genial!', { mood: 'celebrate' });
      }
    }

    const guide = () => current
      ? App.elly.say(LP.introItems(current), { mood: 'happy' })
      : App.elly.say('Estas son las vocales: a, e, i, o, u. Toca cada una para conocerla.', { mood: 'wave' });
    ctx.setGuide(guide);
    guide();
  }

  /* ---------- Escucha y elige ---------- */
  function listen(ctx) {
    App.ui.choiceGame(ctx, {
      world: W, gameId: 'm1.listen', back: 'm1',
      intro: 'Escucha la vocal y tócala.',
      make() {
        const v = pick(vowels());
        return {
          prompt: ['Toca la', LP.nameItem(v)],
          options: App.util.shuffle(vowels()).map((o, i) => ({
            id: o.id,
            aria: 'vocal ' + o.name,
            node: el('span', { class: 'choice-letter' }, o.upper, el('small', {}, o.lower)),
            cls: 'c' + ((App.data.vowels.indexOf(o) % 5) + 1),
            say: ['Esa es la', LP.nameItem(o)],
          })),
          answer: v.id,
          onCorrect: [`${v.name}, de ${v.word}`],
        };
      },
    });
  }

  /* ---------- ¿Con qué vocal empieza? ---------- */
  function picture(ctx) {
    App.ui.choiceGame(ctx, {
      world: W, gameId: 'm1.picture', back: 'm1',
      intro: 'Mira el dibujo. ¿Con qué vocal empieza?',
      make() {
        const v = pick(vowels());
        return {
          display: App.ui.artCard(v.art, 'big'),
          prompt: [LP.wordItem(v), '¿Con qué vocal empieza?'],
          options: sample(vowels(), 3, [v]).concat(v).sort((a, b) => a.id.localeCompare(b.id)).map((o) => ({
            id: o.id,
            aria: 'vocal ' + o.name,
            node: el('span', { class: 'choice-letter' }, o.upper, el('small', {}, o.lower)),
            cls: 'c' + (App.data.vowels.indexOf(o) + 1),
            say: ['Esa es la', LP.nameItem(o)],
          })),
          answer: v.id,
          onCorrect: [`${v.word} empieza con ${v.name}`],
        };
      },
    });
  }

  App.router.register(W, (ctx) => {
    const sub = ctx.params[0];
    if (sub === 'vocales') return explore(ctx);
    if (sub === 'escucha') return listen(ctx);
    if (sub === 'imagen') return picture(ctx);

    const seen = App.storage.countDone(vowels().map(vowelId));
    App.ui.hub(ctx, {
      world: W,
      intro: '¡Bienvenida al mundo de las vocales! Toca el libro para conocerlas. La oreja es para escuchar y elegir. Y la abeja, para buscar con qué vocal empieza cada dibujo.',
      activities: [
        { label: 'Conoce las vocales', icon: App.icon('book'), href: 'm1/vocales', done: seen, total: 5 },
        { label: 'Escucha y elige', icon: App.icon('ear'), href: 'm1/escucha', stars: App.storage.plays('m1.listen') },
        { label: '¿Con qué empieza?', icon: App.art.svg('abeja'), href: 'm1/imagen', stars: App.storage.plays('m1.picture') },
      ],
    });
  });
})(window.App);
