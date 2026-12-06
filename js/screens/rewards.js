/* Álbum de premios: un dibujo nuevo cada STARS_PER_STICKER estrellas. */
(function (App) {
  'use strict';

  const { el, button, flash } = App.util;

  /** Palabra para cada ilustración (para decirla al tocar el premio). */
  function wordFor(art) {
    const l = App.data.letters.find((x) => x.art === art);
    if (l) return l.word;
    const w = App.data.words.find((x) => x.art === art);
    return w ? w.word : art;
  }

  App.router.register('premios', (ctx) => {
    ctx.world = 'premios';
    ctx.back = 'inicio';
    const names = App.art.names;
    const unlocked = Math.min(App.storage.stickersUnlocked(), names.length);
    const stars = App.storage.stars();
    const per = App.storage.STARS_PER_STICKER;
    const toNext = per - (stars % per);

    const album = el('div', { class: 'album' });
    names.forEach((n, i) => {
      const got = i < unlocked;
      const b = button(got ? wordFor(n) : 'Premio escondido', {
        class: 'sticker' + (got ? ' got' : ''),
        style: { '--i': i, '--r': ((i * 37) % 11) - 5 + 'deg' },
        on: {
          click: () => {
            flash(b, got ? 'pop' : 'wiggle', 500);
            if (got) App.audio.say({ text: wordFor(n), key: 'word-' + n });
            else App.elly.say(`Gana ${toNext === 1 ? 'una estrella más' : toNext + ' estrellas más'} para descubrir el próximo premio.`, { mood: 'encourage' });
          },
        },
      }, el('span', { html: App.art.svg(n) }));
      album.append(b);
    });

    ctx.root.append(el('section', { class: 'screen prizes' },
      el('div', { class: 'prize-head' },
        el('span', { class: 'prize-star', html: App.icon('star') }),
        el('b', {}, String(stars))),
      album));

    const guide = () => App.elly.say(
      stars === 0
        ? 'Este es tu álbum de premios. ¡Juega y gana estrellas para descubrir dibujos!'
        : `¡Tienes ${stars} ${stars === 1 ? 'estrella' : 'estrellas'}! Cada dos estrellas aparece un dibujo nuevo en tu álbum.`,
      { mood: 'celebrate' });
    ctx.setGuide(guide);
    guide();
  });
})(window.App);
