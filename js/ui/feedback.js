/*
 * Refuerzo positivo: elogios, ánimo, confeti, destellos y la pantalla de premio.
 * Nunca hay mensajes negativos.
 */
(function (App) {
  'use strict';

  const { el, button, pickFresh, reducedMotion } = App.util;
  const P = () => App.data.phrases;
  const CONFETTI_COLORS = ['#ff9aa2', '#ffc78a', '#ffe680', '#a8e6a1', '#9fd3ff', '#c9b6ff'];

  function overlayRoot() { return document.getElementById('overlay'); }

  function confetti(count) {
    if (reducedMotion()) return;
    const layer = el('div', { class: 'confetti', 'aria-hidden': 'true' });
    for (let i = 0; i < (count || 40); i++) {
      const piece = el('i', {
        style: {
          left: Math.random() * 100 + '%',
          background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
          animationDelay: Math.random() * 0.5 + 's',
          animationDuration: 1.6 + Math.random() * 1.2 + 's',
          transform: `rotate(${Math.random() * 360}deg)`,
          borderRadius: i % 3 === 0 ? '50%' : '3px',
        },
      });
      layer.append(piece);
    }
    document.body.append(layer);
    setTimeout(() => layer.remove(), 3400);
  }

  /** Estrellitas que salen de un elemento. */
  function sparkle(node) {
    if (!node || reducedMotion()) return;
    const r = node.getBoundingClientRect();
    const layer = el('div', { class: 'sparkles', 'aria-hidden': 'true', style: { left: r.left + r.width / 2 + 'px', top: r.top + r.height / 2 + 'px' } });
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      layer.append(el('i', { html: App.icon('star'), style: { '--dx': Math.cos(a) * 70 + 'px', '--dy': Math.sin(a) * 70 + 'px' } }));
    }
    document.body.append(layer);
    setTimeout(() => layer.remove(), 900);
  }

  /** Elogio: Elly celebra y dice una frase positiva (+ texto extra opcional). */
  function praise(extra, node) {
    sparkle(node);
    const items = [pickFresh('correct', P().correct)].concat(extra || []);
    return App.elly.say(items, { mood: 'celebrate' });
  }

  /** Ánimo tras un fallo: nunca negativo. */
  function encourage(extra) {
    const items = [pickFresh('retry', P().retry)].concat(extra || []);
    return App.elly.say(items, { mood: 'encourage' });
  }

  function clearOverlay() {
    const root = overlayRoot();
    if (root) root.replaceChildren();
    document.body.classList.remove('has-overlay');
  }

  /**
   * Pantalla de premio al terminar una actividad.
   * opts: { earned: bool, message, onAgain, onNext, nextIcon }
   */
  async function reward(opts) {
    const root = overlayRoot();
    clearOverlay();
    const freshStickers = App.storage.takeNewStickers(App.art.names.length);

    const stars = el('div', { class: 'reward-star', html: App.icon('star') });
    const again = opts.onAgain && button('Otra vez', { class: 'btn-round btn-big btn-soft', html: App.icon('repeat'), on: { click: () => { clearOverlay(); opts.onAgain(); } } });
    const next = button('Seguir', { class: 'btn-round btn-big btn-go', html: App.icon(opts.nextIcon || 'next'), on: { click: () => { clearOverlay(); opts.onNext && opts.onNext(); } } });
    const card = el('div', { class: 'reward-card', role: 'dialog', 'aria-label': 'Premio' },
      opts.earned !== false ? stars : null,
      freshStickers ? el('div', { class: 'reward-sticker', html: App.art.svg(App.art.names[(App.storage.stickersUnlocked() - 1) % App.art.names.length]) }) : null,
      el('div', { class: 'reward-actions' }, again, next));
    root.append(el('div', { class: 'reward-backdrop' }, card));
    document.body.classList.add('has-overlay');
    confetti(60);

    const lines = [opts.message || (opts.earned !== false ? pickFresh('round', P().roundDone) : P().roundDoneNoStar)];
    if (freshStickers) lines.push(P().newSticker);
    App.elly.showBubble('');
    await App.audio.sequence(lines);
  }

  App.feedback = { confetti, sparkle, praise, encourage, reward, clearOverlay };
})(window.App);
