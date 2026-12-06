/*
 * Ficha de una letra: mayúscula, minúscula, ilustración y palabra,
 * con botones separados para el NOMBRE de la letra, su SONIDO y la PALABRA.
 */
(function (App) {
  'use strict';

  const { el, button } = App.util;

  const nameItem = (l) => ({ text: l.name, key: 'letter-' + l.id });
  const soundItem = (l) => ({ text: l.sound, key: 'sound-' + l.id });
  const wordItem = (l) => ({ text: l.word, key: 'word-' + l.art });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /** Texto que Elly dice al presentar la letra. */
  function introItems(l) {
    const items = [`Esta es la ${l.name}. ${cap(l.name)}, de ${l.word}.`];
    if (l.tip) items.push(l.tip);
    return items;
  }

  function panel(l, opts) {
    opts = opts || {};
    const first = l.word.charAt(0);
    const rest = l.word.slice(1);

    const actions = el('div', { class: 'lp-actions' });
    const act = (label, icon, cls, items, mood) => button(label, {
      class: 'lp-btn ' + cls,
      on: { click: (e) => { App.util.flash(e.currentTarget, 'pop', 400); App.elly.say(items, { mood: mood || 'happy' }); } },
    }, el('span', { class: 'lp-btn-icon', html: App.icon(icon) }), el('span', { class: 'lp-btn-text' }, label));

    actions.append(act('Nombre', 'mouth', 'is-name', [`Se llama`, nameItem(l)]));
    if (!l.vowel) actions.append(act('Sonido', 'ear', 'is-sound', ['Suena así:', soundItem(l)], 'think'));
    actions.append(act('Palabra', 'speaker', 'is-word', [wordItem(l)]));

    const letters = button('Letra ' + l.name, {
      class: 'lp-letters',
      on: { click: (e) => { App.util.flash(e.currentTarget, 'pop', 400); App.audio.say(nameItem(l)); } },
    }, el('span', { class: 'lp-upper' }, l.upper), el('span', { class: 'lp-lower' }, l.lower));

    const picture = button(l.word, {
      class: 'lp-picture',
      on: { click: (e) => { App.util.flash(e.currentTarget, 'wiggle', 500); App.audio.say(wordItem(l)); } },
    }, el('span', { class: 'lp-art', html: App.art.svg(l.art) }),
    el('span', { class: 'lp-word' }, el('b', {}, first), rest));

    return el('div', { class: 'letter-panel ' + (opts.cls || '') }, letters, picture, actions);
  }

  App.letterPanel = { panel, introItems, nameItem, soundItem, wordItem };
})(window.App);
