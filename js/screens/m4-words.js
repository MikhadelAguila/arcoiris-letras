/*
 * Mundo 4 — Mis primeras palabras.
 *  #/m4           categorías (animales, casa, cocina…)
 *  #/m4/c/<cat>   palabras de una categoría (o «todas»)
 *  #/m4/azar      una palabra sorpresa
 *  #/m4/p/<id>/<desde>  construir la palabra; <desde> = categoría, «todas» o «azar»
 *                       (decide a dónde vuelve «atrás» y qué palabra sigue)
 */
(function (App) {
  'use strict';

  const { el, button } = App.util;
  const W = 'm4';
  const words = () => App.data.words;
  const wordId = (w) => 'm4.word.' + w.id;

  App.progress.m4 = () => ({ done: App.storage.countDone(words().map(wordId)), total: words().length });

  const ALL = { id: 'todas', label: 'Todas las palabras' };

  /** Palabra al azar: primero las que aún no ha formado, y nunca la misma que acaba de hacer. */
  function randomWord(except) {
    const pool = words().filter((w) => w.id !== except);
    const fresh = pool.filter((w) => !App.storage.isDone(wordId(w)));
    return App.util.pick(fresh.length ? fresh : pool);
  }

  function categories(ctx) {
    App.ui.hub(ctx, {
      world: W,
      intro: 'Aquí formamos palabras juntando sílabas. Toca el dado para una palabra sorpresa, el arcoíris para verlas todas, o elige animales, comida, juguetes, frutas… ¡lo que quieras!',
      activities: [
        { label: '¡Sorpresa!', icon: App.art.svg('dado'), href: 'm4/azar' },
        { label: 'Todas', icon: App.art.svg('arcoiris'), href: 'm4/c/todas', done: App.storage.countDone(words().map(wordId)), total: words().length },
      ].concat(App.data.wordCats.map((c) => {
        const list = words().filter((w) => w.cat === c.id);
        return { label: c.label, icon: App.art.svg(c.art), href: 'm4/c/' + c.id, done: App.storage.countDone(list.map(wordId)), total: list.length };
      })),
    });
  }

  function gallery(ctx, catId) {
    const cat = catId === ALL.id ? ALL : (App.data.wordCats.find((c) => c.id === catId) || App.data.wordCats[0]);
    ctx.world = W;
    ctx.back = 'm4';
    const grid = el('div', { class: 'word-grid' });
    words().filter((w) => cat === ALL || w.cat === cat.id).forEach((w, i) => {
      const done = App.storage.isDone(wordId(w));
      grid.append(button(w.word, {
        class: 'word-card' + (done ? ' done' : ''),
        style: { '--i': Math.min(i, 30) },
        on: { click: () => App.router.go('m4/p/' + w.id + '/' + cat.id) },
      },
      el('span', { class: 'word-art', html: App.art.svg(w.art) }),
      el('span', { class: 'word-text' }, w.syl.join('·')),
      done ? el('span', { class: 'word-star', html: App.icon('star') }) : null));
    });
    ctx.root.append(el('section', { class: 'screen words' }, grid));
    const guide = () => App.elly.say(cat.label + '. ¡Elige un dibujo y forma su palabra!', { mood: 'wave' });
    ctx.setGuide(guide);
    guide();
  }

  function build(ctx, id, from) {
    const w = App.data.wordById(id) || words()[0];
    from = from || w.cat;
    ctx.world = W;
    ctx.back = from === 'azar' ? 'm4' : 'm4/c/' + from;
    const host = el('section', { class: 'screen word-build' });
    ctx.root.append(host);

    let next;
    if (from === 'azar') next = randomWord(w.id);
    else {
      const list = from === ALL.id ? words() : words().filter((x) => x.cat === w.cat);
      next = list[(list.indexOf(w) + 1) % list.length];
    }
    const wb = App.ui.wordBuilder(host, {
      word: w,
      mode: 'learn',
      onDone() {
        const earned = App.storage.complete(wordId(w), W);
        App.feedback.reward({
          earned,
          onAgain: () => App.router.go('m4/p/' + w.id + '/' + from),
          onNext: () => App.router.go('m4/p/' + next.id + '/' + from),
        });
      },
    });
    ctx.onLeave(wb.stop);
    ctx.setGuide(wb.intro);
    wb.intro();
  }

  App.router.register(W, (ctx) => {
    if (ctx.params[0] === 'p' && ctx.params[1]) return build(ctx, ctx.params[1], ctx.params[2]);
    // replace: así «atrás» en el navegador no vuelve a #/m4/azar (que sortearía otra palabra)
    if (ctx.params[0] === 'azar') return window.location.replace('#/m4/p/' + randomWord().id + '/azar');
    if (ctx.params[0] === 'c' && ctx.params[1]) return gallery(ctx, ctx.params[1]);
    categories(ctx);
  });
})(window.App);
