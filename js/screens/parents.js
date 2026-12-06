/*
 * Zona de adultos (se abre manteniendo pulsado el engranaje 2 s).
 * Ajustes de voz, sonido, progreso y apertura de familias silábicas.
 */
(function (App) {
  'use strict';

  const { el } = App.util;

  App.router.register('adultos', (ctx) => {
    ctx.back = 'inicio';
    const S = App.storage;

    const row = (label, control, help) => el('div', { class: 'p-row' },
      el('label', {}, el('span', { class: 'p-label' }, label), control),
      help ? el('p', { class: 'p-help' }, help) : null);

    // Sonido
    const sound = el('input', { type: 'checkbox', class: 'p-switch' });
    sound.checked = App.audio.enabled;
    sound.addEventListener('change', () => { App.audio.setEnabled(sound.checked); App.ui.topbar.refreshSound(); });

    // Voz
    const voiceSel = el('select', { class: 'p-select' });
    function fillVoices() {
      const current = S.getSetting('voiceURI');
      const vs = App.audio.voices();
      voiceSel.replaceChildren(el('option', { value: '' }, 'Automática (la más natural)'));
      vs.forEach((v) => voiceSel.append(el('option', { value: v.voiceURI }, `${v.name} (${v.lang})`)));
      voiceSel.value = current && vs.some((v) => v.voiceURI === current) ? current : '';
    }
    fillVoices();
    const offVoices = App.audio.on('voices', fillVoices);
    ctx.onLeave(offVoices);
    voiceSel.addEventListener('change', () => { App.audio.setVoice(voiceSel.value); test(); });

    // Velocidad
    const rate = el('input', { type: 'range', min: '0.6', max: '1.1', step: '0.05', class: 'p-range' });
    rate.value = S.getSetting('rate');
    const rateOut = el('output', {}, Number(rate.value).toFixed(2));
    rate.addEventListener('input', () => { rateOut.textContent = Number(rate.value).toFixed(2); });
    rate.addEventListener('change', () => { S.setSetting('rate', Number(rate.value)); test(); });

    const test = () => App.elly.say('Hola, soy Elly. ma, me, mi, mo, mu. Mamá, papá, pelota.', { mood: 'happy' }).then(renderDiag);
    const testBtn = el('button', { type: 'button', class: 'p-btn', on: { click: test } }, '▶ Probar la voz');

    // Familias
    const unlock = el('input', { type: 'checkbox', class: 'p-switch' });
    unlock.checked = !!S.getSetting('unlockAll');
    unlock.addEventListener('change', () => S.setSetting('unlockAll', unlock.checked));

    // Progreso
    const W = App.ui.WORLDS;
    const summary = el('ul', { class: 'p-summary' },
      ['m1', 'm2', 'm3', 'm4', 'm5'].map((id) => {
        const p = App.progress[id]();
        return el('li', {}, el('b', {}, W[id].name), ` — ${p.done}/${p.total} · ${S.worldStars(id)} ★`);
      }),
      el('li', {}, el('b', {}, 'Total'), ` — ${S.stars()} ★ · ${Math.min(S.stickersUnlocked(), App.art.names.length)}/${App.art.names.length} premios`));

    const resetBtn = el('button', {
      type: 'button', class: 'p-btn danger',
      on: {
        click: () => {
          if (window.confirm('¿Borrar todo el progreso (estrellas, premios y actividades)? Los ajustes de voz se conservan.')) {
            S.reset();
            App.router.go('inicio');
          }
        },
      },
    }, 'Borrar progreso');

    const warnings = [];
    if (!S.available) warnings.push(el('p', { class: 'p-warn' }, 'El navegador no permite guardar el progreso (¿modo privado?).'));

    // Diagnóstico de la voz
    const isLinux = /Linux/.test(navigator.userAgent) && !/Android/.test(navigator.userAgent);
    const diagBox = el('div', { class: 'p-diag' });
    function renderDiag() {
      const d = App.audio.diagnostics();
      const help = {
        unsupported: 'Este navegador no tiene síntesis de voz. Prueba con Chrome, Edge o Safari actualizados.',
        'no-voices': isLinux
          ? 'El navegador no encuentra NINGUNA voz. En Linux, Chromium y Chrome necesitan el servicio speech-dispatcher y un motor de voz. En Arch/Omarchy: sudo pacman -S speech-dispatcher espeak-ng y reinicia el navegador. Si aún no aparecen voces, abre el navegador con la opción --enable-speech-dispatcher. Firefox también las usa. Para una voz natural, prueba la app en una tablet o un móvil.'
          : 'El navegador no encuentra ninguna voz. Revisa en los ajustes del sistema: Accesibilidad / Texto a voz (Android), Contenido leído (iPad/iPhone) o Voz (Windows).',
        'no-spanish': 'Hay voces, pero ninguna en español. Instala una voz española en los ajustes de texto a voz del sistema (o el paquete de idioma español en Linux).',
        silent: 'El navegador acepta la voz pero no llega a sonar' + (d.lastError ? ` (error: ${d.lastError})` : '') + '. Comprueba el volumen, el interruptor de silencio (iPhone/iPad) y la salida de audio, y recarga la página.',
      }[d.problem];
      const recorded = Object.keys(App.audioManifest || {}).length;
      const note = help && recorded && d.problem !== 'unsupported'
        ? ` Las letras, sílabas y palabras suenan igualmente (${recorded} audios incluidos en la app); lo que necesita la voz del sistema son las frases de Elly.`
        : '';
      diagBox.replaceChildren(
        help ? el('p', { class: 'p-warn' }, '⚠ ' + help + note) : (d.spoke ? el('p', { class: 'p-ok' }, '✔ La voz funciona.') : null),
        el('p', { class: 'p-help' },
          `Voces del sistema: ${d.totalVoices} · en español: ${d.spanishVoices}` +
          ` · voz en uso: ${d.voice || 'ninguna'}` + (d.enabled ? '' : ' · sonido desactivado')));
    }
    renderDiag();
    const offStatus = App.audio.on('status', renderDiag);
    const offVoicesDiag = App.audio.on('voices', renderDiag);
    ctx.onLeave(() => { offStatus(); offVoicesDiag(); });

    ctx.root.append(el('section', { class: 'screen parents' },
      el('div', { class: 'p-card' },
        el('h2', {}, 'Zona de adultos'),
        warnings,
        el('h3', {}, 'Voz'),
        diagBox,
        row('Sonido activado', sound),
        row('Voz', voiceSel, 'Las voces «Natural», «Neural», «Online», «Google» o «Premium» suenan mejor. Dependen del sistema y del navegador.'),
        row('Velocidad', el('span', { class: 'p-inline' }, rate, rateOut), 'Recomendado entre 0,8 y 0,9 para niños.'),
        testBtn,
        el('h3', {}, 'Sílabas'),
        row('Abrir todas las familias silábicas', unlock, 'Por defecto se abren de forma progresiva: tres al principio y una más por cada familia completada.'),
        el('h3', {}, 'Progreso'),
        summary,
        resetBtn,
        el('h3', {}, 'Privacidad'),
        el('p', { class: 'p-help' }, 'La aplicación no recoge datos personales ni se conecta a ningún servidor. El progreso se guarda solo en este dispositivo (localStorage).'),
        el('h3', {}, 'Sobre la voz sintética'),
        el('p', { class: 'p-help' }, 'La síntesis de voz pronuncia bien palabras y sílabas, pero no sonidos aislados como /m/ o /s/. Por eso el «sonido» de cada consonante se enseña con sus sílabas (ma, me, mi…). Se pueden añadir grabaciones reales: ver docs/AUDIO.md.'))));

    App.elly.showBubble('');
    App.elly.setMood('think');
  });
})(window.App);
