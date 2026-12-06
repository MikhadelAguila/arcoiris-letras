/* Inicio: el arcoíris con los cinco mundos y el álbum de premios. */
(function (App) {
  'use strict';

  const { el, button, pickFresh } = App.util;
  App.progress = App.progress || {};
  App.session = App.session || { greeted: false };

  const WORLD_LIST = [
    { id: 'm1', label: 'Vocales', say: 'Las vocales', face: () => '<span class="face-text"><i>a</i><i>e</i><i>i</i></span>' },
    { id: 'm2', label: 'Abecedario', say: 'El abecedario', face: () => '<span class="face-text"><i>A</i><i>b</i><i>c</i></span>' },
    { id: 'm3', label: 'Sílabas', say: 'Las sílabas', face: () => '<span class="face-text"><i>m</i><i>a</i></span>' },
    { id: 'm4', label: 'Palabras', say: 'Mis primeras palabras', face: () => App.art.svg('pato') },
    { id: 'm5', label: 'Juegos', say: 'Vamos a jugar', face: () => App.icon('puzzle') },
  ];

  App.router.register('inicio', (ctx) => {
    const stage = el('div', { class: 'rainbow-stage' }, el('div', { class: 'rainbow-bg', html: App.ui.rainbow() }));

    WORLD_LIST.forEach((w, i) => {
      const prog = App.progress[w.id] ? App.progress[w.id]() : { done: 0, total: 1 };
      const pct = Math.round((prog.done / Math.max(1, prog.total)) * 100);
      const stars = App.storage.worldStars(w.id);
      stage.append(button(w.say, {
        class: `world-btn ${w.id}`,
        style: { '--c': `var(--w${i + 1})`, '--cd': `var(--w${i + 1}-deep)`, '--p': pct + '%', '--i': i },
        on: { click: () => App.router.go(w.id) },
      },
      el('span', { class: 'world-face', html: w.face() }),
      el('span', { class: 'world-name' }, w.label),
      el('span', { class: 'world-meta' },
        el('span', { class: 'world-bar' }, el('i')),
        stars ? el('span', { class: 'world-stars', html: App.icon('star') + '<b>' + stars + '</b>' }) : null)));
    });

    stage.append(button('Mis premios', {
      class: 'world-btn prizes',
      style: { '--c': 'var(--w6)', '--cd': 'var(--w6-deep)', '--i': 5 },
      on: { click: () => App.router.go('premios') },
    }, el('span', { class: 'world-face', html: App.icon('trophy') }), el('span', { class: 'world-name' }, 'Premios')));

    ctx.root.append(el('section', { class: 'screen home' }, stage));

    const P = App.data.phrases;
    ctx.setGuide(() => App.elly.say(P.homeGuide, { mood: 'wave' }));
    if (!App.session.greeted) {
      App.session.greeted = true;
      const first = App.storage.visits() <= 1 && App.storage.stars() === 0;
      App.elly.say(first ? P.welcomeFirst : pickFresh('welcome', P.welcomeBack), { mood: 'wave' });
    } else {
      App.elly.say('¿A qué mundo vamos ahora?', { mood: 'happy' });
    }
  });
})(window.App);
