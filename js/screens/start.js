/*
 * Portada «Toca para empezar». Existe para cumplir la regla de no reproducir
 * audio antes del primer gesto: el toque desbloquea la voz.
 */
(function (App) {
  'use strict';

  const { el, button } = App.util;
  const COLORS = ['var(--w1-deep)', 'var(--w2-deep)', 'var(--w3-deep)', 'var(--w4-deep)', 'var(--w5-deep)', 'var(--w6-deep)'];

  /** Arcoíris SVG reutilizable (portada e inicio). */
  App.ui.rainbow = function (cls) {
    const radii = [95, 82, 69, 56, 43, 30];
    const vars = ['--w1', '--w2', '--w3', '--w4', '--w5', '--w6'];
    const arcs = radii.map((r, i) =>
      `<path d="M${100 - r} 106A${r} ${r} 0 0 1 ${100 + r} 106" fill="none" stroke="var(${vars[i]})" stroke-width="13.5"/>`).join('');
    const cloud = (x) => `<g fill="#fff" stroke="#e3dcf5" stroke-width="1.5"><circle cx="${x - 9}" cy="104" r="9"/><circle cx="${x + 9}" cy="104" r="9"/><circle cx="${x}" cy="97" r="11"/><rect x="${x - 17}" y="101" width="34" height="11" rx="5.5" stroke="none"/></g>`;
    return `<svg class="rainbow ${cls || ''}" viewBox="0 0 200 114" aria-hidden="true" focusable="false">${arcs}${cloud(19)}${cloud(181)}</svg>`;
  };

  function title() {
    const text = 'El arcoíris de las letras';
    const h = el('h1', { class: 'start-title' });
    let k = 0;
    for (const ch of text) {
      if (ch === ' ') { h.append(' '); continue; }
      h.append(el('span', { style: { color: COLORS[k % COLORS.length], '--i': k } }, ch));
      k++;
    }
    return h;
  }

  App.startScreen = function (onStart) {
    const elly = App.elly.create('wave');
    const play = button('Empezar', { class: 'btn-round btn-play', html: App.icon('play') });
    const layer = el('div', { class: 'start-screen' },
      el('div', { class: 'start-rainbow', html: App.ui.rainbow() }),
      title(),
      el('div', { class: 'start-row' }, elly, play),
      el('p', { class: 'start-hint' }, 'Toca para empezar'));
    document.body.append(layer);

    let started = false;
    const go = () => {
      if (started) return;
      started = true;
      App.audio.unlock();          // primer gesto: ya se puede hablar
      layer.classList.add('leaving');
      setTimeout(() => layer.remove(), 600);
      onStart();
    };
    layer.addEventListener('click', go);
    play.focus();
  };
})(window.App);
