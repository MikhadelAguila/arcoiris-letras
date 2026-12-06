/* Utilidades generales: creación de DOM, aleatoriedad y tiempos. */
window.App = window.App || {};
(function (App) {
  'use strict';

  /**
   * Crea un elemento.
   * attrs: class, text, html (solo para SVG propios), on: {evento: fn}, style, data-*, aria-*, etc.
   */
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === undefined || v === null || v === false) continue;
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = v;
        else if (k === 'html') node.innerHTML = v;
        else if (k === 'on') for (const [ev, fn] of Object.entries(v)) node.addEventListener(ev, fn);
        else if (k === 'style' && typeof v === 'object') {
          // Las variables CSS (--c, --i…) solo se pueden fijar con setProperty
          for (const [prop, val] of Object.entries(v)) {
            if (prop.startsWith('--')) node.style.setProperty(prop, val);
            else node.style[prop] = val;
          }
        }
        else if (v === true) node.setAttribute(k, '');
        else node.setAttribute(k, v);
      }
    }
    for (const c of children.flat()) {
      if (c === null || c === undefined || c === false) continue;
      node.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return node;
  }

  /** Botón accesible: aria-label obligatorio porque casi todos son solo icono. */
  function button(label, attrs, ...children) {
    return el('button', Object.assign({ type: 'button', 'aria-label': label, title: label }, attrs), ...children);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /** n elementos distintos de arr que no estén en exclude. */
  function sample(arr, n, exclude) {
    const ex = new Set(exclude || []);
    return shuffle(arr.filter((x) => !ex.has(x))).slice(0, n);
  }

  /** Elige sin repetir el último valor devuelto para la misma clave. */
  const lastPicks = {};
  function pickFresh(key, arr) {
    if (arr.length < 2) return arr[0];
    let v;
    do { v = pick(arr); } while (v === lastPicks[key]);
    lastPicks[key] = v;
    return v;
  }

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  const reducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /*
   * Efectos puntuales con Web Animations API: no reinician las animaciones CSS
   * de entrada del elemento (con clases, quitar la clase hacía «parpadear» el botón).
   */
  const EFFECTS = {
    pop: [{ transform: 'scale(1)' }, { transform: 'scale(1.18)', offset: 0.4 }, { transform: 'scale(1)' }],
    bump: [{ transform: 'scale(1)' }, { transform: 'scale(1.25) rotate(-6deg)', offset: 0.3 }, { transform: 'scale(.95)', offset: 0.6 }, { transform: 'scale(1)' }],
    wiggle: [{ transform: 'rotate(0)' }, { transform: 'rotate(-8deg)' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(-5deg)' }, { transform: 'rotate(3deg)' }, { transform: 'rotate(0)' }],
  };

  /** Efecto breve sobre un elemento (pop, bump, wiggle) o clase temporal. */
  function flash(node, cls, ms) {
    if (!node) return;
    if (EFFECTS[cls] && typeof node.animate === 'function') {
      if (!reducedMotion()) node.animate(EFFECTS[cls], { duration: ms || 500, easing: 'ease-out', composite: 'add' });
      return;
    }
    node.classList.remove(cls);
    void node.offsetWidth; // reinicia la animación
    node.classList.add(cls);
    setTimeout(() => node.classList.remove(cls), ms || 700);
  }

  /** Quita tildes: para claves y comparaciones. */
  const plain = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ñ/g, 'ñ');

  App.util = { el, button, shuffle, pick, sample, pickFresh, wait, reducedMotion, flash, plain };
})(window.App);
