/* Iconos de interfaz (SVG propios, trazo grueso y redondeado). */
(function (App) {
  'use strict';

  const wrap = (inner, extra) =>
    `<svg class="icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"${extra || ''}>${inner}</svg>`;

  const icons = {
    home: wrap('<path d="M7 23 24 8l17 15"/><path d="M12 20v19h9V29h6v10h9V20" fill="currentColor" fill-opacity=".18"/>'),
    back: wrap('<path d="M29 9 14 24l15 15"/>'),
    next: wrap('<path d="M19 9l15 15-15 15"/>'),
    soundOn: wrap('<path d="M7 18h8l11-9v30l-11-9H7z" fill="currentColor" fill-opacity=".18"/><path d="M32 17c3 4 3 10 0 14"/><path d="M37 12c6 7 6 17 0 24"/>'),
    soundOff: wrap('<path d="M7 18h8l11-9v30l-11-9H7z" fill="currentColor" fill-opacity=".18"/><path d="M33 19l10 10M43 19 33 29"/>'),
    speaker: wrap('<path d="M7 18h8l11-9v30l-11-9H7z" fill="currentColor" fill-opacity=".18"/><path d="M32 17c3 4 3 10 0 14"/><path d="M37 12c6 7 6 17 0 24"/>'),
    repeat: wrap('<path d="M38 20a15 15 0 1 0 1 9"/><path d="M39 9v11H28"/>'),
    star: '<svg class="icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4.5l5.9 12 13.2 1.9-9.6 9.3 2.3 13.1L24 34.6l-11.8 6.2 2.3-13.1-9.6-9.3 13.2-1.9z" fill="#ffd34d" stroke="#e2a400" stroke-width="2.5" stroke-linejoin="round"/><circle cx="19" cy="20" r="2.4" fill="#fff" opacity=".8"/></svg>',
    starEmpty: '<svg class="icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4.5l5.9 12 13.2 1.9-9.6 9.3 2.3 13.1L24 34.6l-11.8 6.2 2.3-13.1-9.6-9.3 13.2-1.9z" fill="#fff" fill-opacity=".6" stroke="#cdbfe0" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    play: '<svg class="icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M16 9.5v29a2 2 0 0 0 3 1.7l23-14.5a2 2 0 0 0 0-3.4L19 7.8a2 2 0 0 0-3 1.7z" fill="currentColor"/></svg>',
    gear: wrap('<circle cx="24" cy="24" r="6"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.6 10.6l4.2 4.2M33.2 33.2l4.2 4.2M10.6 37.4l4.2-4.2M33.2 14.8l4.2-4.2"/>'),
    lock: wrap('<rect x="11" y="21" width="26" height="20" rx="5" fill="currentColor" fill-opacity=".18"/><path d="M16 21v-5a8 8 0 0 1 16 0v5"/>'),
    check: wrap('<path d="M10 25l9 9 19-20"/>'),
    ear: wrap('<path d="M15 20a10 10 0 1 1 18 6c-3 3-5 4-5 8a6 6 0 0 1-11 3"/><path d="M20 21a4 4 0 1 1 7 2"/>'),
    mouth: wrap('<path d="M8 22c5-6 11-6 16-3 5-3 11-3 16 3-5 9-27 9-32 0z" fill="currentColor" fill-opacity=".18"/><path d="M10 22.5h28"/>'),
    book: wrap('<path d="M24 12c-5-4-11-4-17-2v27c6-2 12-2 17 2 5-4 11-4 17-2V10c-6-2-12-2-17 2z" fill="currentColor" fill-opacity=".14"/><path d="M24 12v27"/>'),
    hand: wrap('<path d="M18 26V10a3 3 0 0 1 6 0v12-3a3 3 0 0 1 6 0v4-2a3 3 0 0 1 6 0v9c0 8-5 13-12 13-5 0-8-2-11-7l-5-8a3 3 0 0 1 5-3l5 5"/>'),
    cards: wrap('<rect x="6" y="12" width="18" height="26" rx="4" fill="currentColor" fill-opacity=".14" transform="rotate(-8 15 25)"/><rect x="24" y="10" width="18" height="26" rx="4" fill="currentColor" fill-opacity=".14" transform="rotate(8 33 23)"/>'),
    puzzle: wrap('<path d="M10 16h8a4 4 0 1 1 8 0h8v8a4 4 0 1 1 0 8v8H26a4 4 0 1 0-8 0h-8v-8a4 4 0 1 0 0-8z" fill="currentColor" fill-opacity=".16"/>'),
    trophy: wrap('<path d="M15 8h18v10a9 9 0 0 1-18 0z" fill="currentColor" fill-opacity=".18"/><path d="M15 12H8c0 7 3 10 8 10M33 12h7c0 7-3 10-8 10M24 27v7M16 41h16M19 34h10"/>'),
    plus: wrap('<path d="M24 10v28M10 24h28"/>'),
    equals: wrap('<path d="M11 18h26M11 30h26"/>'),
  };

  App.icons = icons;
  App.icon = (name) => icons[name] || '';
})(window.App);
