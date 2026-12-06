/* Arranque de la aplicación. */
(function (App) {
  'use strict';

  function boot() {
    App.elly.mount(document.getElementById('elly-dock'));
    App.ui.topbar.update({ name: 'start' });

    App.startScreen(() => {
      App.storage.countVisit();
      App.router.start();
    });

    // Instalación y uso sin conexión (solo por http/https; no con file://)
    if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => { /* sin conexión no es imprescindible */ });
      });
    }
  }

  // Los scripts son «defer»: el DOM ya está listo.
  try {
    boot();
  } catch (e) {
    console.error(e);
    document.body.insertAdjacentHTML('beforeend', '<p class="noscript">Algo no ha ido bien al cargar. Recarga la página.</p>');
  }
})(window.App);
