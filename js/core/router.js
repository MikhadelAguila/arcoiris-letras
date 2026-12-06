/*
 * Router por hash: #/m3/f/m → pantalla 'm3', params ['f', 'm'].
 * Cada pantalla recibe un contexto con utilidades de ciclo de vida.
 */
(function (App) {
  'use strict';

  const screens = {};
  let current = null; // { leave: [fn], guide: fn }
  let ready = false;

  function parse() {
    const hash = decodeURIComponent(window.location.hash.replace(/^#\/?/, ''));
    const parts = hash.split('/').filter(Boolean);
    return { name: parts[0] || 'inicio', params: parts.slice(1) };
  }

  function render() {
    if (!ready) return;
    const { name, params } = parse();
    const handler = screens[name] || screens.inicio;

    if (current) current.leave.forEach((fn) => { try { fn(); } catch (e) { console.error(e); } });
    App.audio.stop();
    App.feedback && App.feedback.clearOverlay();

    const root = document.getElementById('app');
    root.replaceChildren();
    root.scrollTop = 0;
    window.scrollTo(0, 0);

    const ctx = {
      root,
      name,
      params,
      leave: [],
      guide: null,
      back: null,
      world: null,
      onLeave(fn) { this.leave.push(fn); },
      setGuide(fn) { this.guide = fn; },
    };
    current = ctx;
    document.body.dataset.screen = name;
    handler(ctx);
    App.ui.topbar.update(ctx);
    root.focus({ preventScroll: true });
  }

  App.router = {
    register(name, handler) { screens[name] = handler; },
    go(path) {
      const target = '#/' + path.replace(/^#?\/?/, '');
      if (window.location.hash === target) render();
      else window.location.hash = target;
    },
    start() {
      ready = true;
      window.addEventListener('hashchange', render);
      render();
    },
    /** Repite las instrucciones de la pantalla actual. */
    repeatGuide() {
      if (current && current.guide) current.guide();
    },
    current: () => current,
  };
})(window.App);
