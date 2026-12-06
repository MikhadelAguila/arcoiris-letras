/*
 * Elly, la elefanta guía.
 *
 * Expresiones (moods): idle, happy, celebrate, encourage, think, wave.
 * Mientras suena una locución, la boca se anima (salvo en celebrate/happy).
 * Las partes del SVG llevan data-part y se muestran/ocultan según el mood.
 */
(function (App) {
  'use strict';

  const BODY = '#c9bff0';
  const DARK = '#b3a6e6';
  const INK = '#4b3f5c';

  const SVG = `
<svg class="elly-svg" viewBox="0 0 200 222" aria-hidden="true" focusable="false">
  <ellipse cx="100" cy="214" rx="52" ry="6" fill="#4b3f5c" opacity=".12"/>
  <g class="elly-all" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">
    <g class="elly-body">
      <path d="M140 170q20-2 18 14" fill="none" stroke-width="3.5"/>
      <ellipse cx="78" cy="200" rx="16" ry="11" fill="${DARK}"/>
      <ellipse cx="122" cy="200" rx="16" ry="11" fill="${DARK}"/>
      <ellipse cx="100" cy="166" rx="46" ry="40" fill="${BODY}"/>
      <ellipse cx="100" cy="174" rx="27" ry="25" fill="#e6e0fb" stroke="none"/>
      <g data-part="arms-down">
        <ellipse cx="64" cy="172" rx="12" ry="19" fill="${BODY}" transform="rotate(18 64 172)"/>
        <ellipse cx="136" cy="172" rx="12" ry="19" fill="${BODY}" transform="rotate(-18 136 172)"/>
      </g>
      <g data-part="arms-up">
        <ellipse cx="56" cy="138" rx="11" ry="19" fill="${BODY}" transform="rotate(-38 56 138)"/>
        <ellipse cx="144" cy="138" rx="11" ry="19" fill="${BODY}" transform="rotate(38 144 138)"/>
      </g>
      <g data-part="arms-wave">
        <ellipse cx="64" cy="172" rx="12" ry="19" fill="${BODY}" transform="rotate(18 64 172)"/>
        <g class="elly-wave-arm"><ellipse cx="146" cy="136" rx="11" ry="19" fill="${BODY}" transform="rotate(38 146 136)"/></g>
      </g>
    </g>
    <g class="elly-head">
      <g class="elly-ear elly-ear-l">
        <path d="M60 60C26 40 4 74 12 108c6 26 34 34 56 18z" fill="${DARK}"/>
        <path d="M58 72C36 60 22 82 26 104c4 16 22 20 36 10z" fill="#f7c6dc" stroke="none"/>
      </g>
      <g class="elly-ear elly-ear-r">
        <path d="M140 60c34-20 56 14 48 48-6 26-34 34-56 18z" fill="${DARK}"/>
        <path d="M142 72c22-12 36 10 32 32-4 16-22 20-36 10z" fill="#f7c6dc" stroke="none"/>
      </g>
      <circle cx="100" cy="86" r="56" fill="${BODY}"/>
      <path d="M86 32q6-12 14-4q6-10 12 2" fill="none" stroke-width="3"/>
      <g class="elly-flower">
        <g fill="#ffb3c7" stroke-width="2.4">
          <circle cx="134" cy="30" r="8"/><circle cx="146" cy="38" r="8"/><circle cx="142" cy="52" r="8"/>
          <circle cx="127" cy="52" r="8"/><circle cx="123" cy="38" r="8"/>
        </g>
        <circle cx="134.5" cy="42" r="6.5" fill="#ffe680" stroke-width="2.4"/>
      </g>
      <circle cx="70" cy="106" r="10" fill="#ff9fb4" opacity=".55" stroke="none"/>
      <circle cx="130" cy="106" r="10" fill="#ff9fb4" opacity=".55" stroke="none"/>

      <g data-part="eyes-open" class="elly-eyes">
        <ellipse cx="80" cy="82" rx="7.5" ry="9.5" fill="${INK}" stroke="none"/>
        <ellipse cx="120" cy="82" rx="7.5" ry="9.5" fill="${INK}" stroke="none"/>
        <circle cx="82.5" cy="78" r="3" fill="#fff" stroke="none"/><circle cx="122.5" cy="78" r="3" fill="#fff" stroke="none"/>
        <circle cx="78" cy="86" r="1.4" fill="#fff" stroke="none"/><circle cx="118" cy="86" r="1.4" fill="#fff" stroke="none"/>
      </g>
      <g data-part="eyes-happy" fill="none" stroke-width="4.5">
        <path d="M71 85q9-12 18 0"/><path d="M111 85q9-12 18 0"/>
      </g>
      <g data-part="eyes-up">
        <ellipse cx="81" cy="78" rx="7" ry="9" fill="${INK}" stroke="none"/>
        <ellipse cx="121" cy="78" rx="7" ry="9" fill="${INK}" stroke="none"/>
        <circle cx="83" cy="73" r="2.6" fill="#fff" stroke="none"/><circle cx="123" cy="73" r="2.6" fill="#fff" stroke="none"/>
        <path d="M70 66q9-5 18-1M112 65q9-4 18 1" fill="none" stroke-width="3"/>
      </g>

      <g data-part="mouth-smile"><path d="M88 128q10 9 20 0" fill="none" stroke-width="3.5"/></g>
      <g data-part="mouth-open">
        <path d="M86 126q12 18 24 0z" fill="#8a4a6b"/>
        <path d="M92 133q6-4 12 0q-6 6-12 0z" fill="#ff8fa3" stroke="none"/>
      </g>
      <g data-part="mouth-talk" class="elly-talk">
        <ellipse cx="98" cy="131" rx="8" ry="6.5" fill="#8a4a6b"/>
        <ellipse cx="98" cy="134" rx="4.5" ry="2.4" fill="#ff8fa3" stroke="none"/>
      </g>
      <g data-part="mouth-o"><ellipse cx="98" cy="131" rx="4.5" ry="5" fill="#8a4a6b"/></g>

      <g class="elly-trunk">
        <path d="M89 97C89 113 96 123 112 123C123 123 133 118 135 108C136 101 128 98 126 104C124 110 118 112 114 110C109 107 110 103 111 97Z" fill="${BODY}"/>
        <path d="M93 107q8 4 16 0M98 116q6 3 11-1" fill="none" stroke-width="2.2" opacity=".7"/>
      </g>
    </g>
    <g data-part="sparkles" class="elly-sparkles" fill="#ffe680" stroke-width="2">
      <path d="M22 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>
      <path d="M176 20l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z"/>
      <path d="M182 128l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
    </g>
  </g>
</svg>`;

  const MOODS = {
    idle:      ['eyes-open', 'mouth-smile', 'arms-down'],
    happy:     ['eyes-happy', 'mouth-open', 'arms-down'],
    celebrate: ['eyes-happy', 'mouth-open', 'arms-up', 'sparkles'],
    encourage: ['eyes-open', 'mouth-smile', 'arms-wave'],
    think:     ['eyes-up', 'mouth-o', 'arms-down'],
    wave:      ['eyes-happy', 'mouth-open', 'arms-wave'],
  };
  const OPEN_MOUTH_MOODS = new Set(['celebrate', 'happy', 'wave']);

  /** Crea un nodo Elly independiente (para pantallas como la de inicio). */
  function create(mood) {
    const wrap = document.createElement('div');
    wrap.className = 'elly';
    wrap.innerHTML = SVG;
    apply(wrap, mood || 'idle', false);
    return wrap;
  }

  function apply(node, mood, talking) {
    const parts = new Set(MOODS[mood] || MOODS.idle);
    if (talking && !OPEN_MOUTH_MOODS.has(mood)) {
      ['mouth-smile', 'mouth-o'].forEach((p) => parts.delete(p));
      parts.add('mouth-talk');
    }
    node.querySelectorAll('[data-part]').forEach((p) => {
      p.style.display = parts.has(p.dataset.part) ? '' : 'none';
    });
    node.dataset.mood = mood;
    node.classList.toggle('is-talking', !!talking);
  }

  /* ---------- Elly del dock (la compañera permanente, esquina inferior) ---------- */

  let dock, figure, bubble, mood = 'idle', talking = false, bubbleTimer = null, moodTimer = null;

  function mount(dockEl) {
    dock = dockEl;
    const { el, button } = App.util;
    figure = create('idle');
    const ellyBtn = button('Elly: repetir instrucciones', { class: 'elly-btn', on: { click: () => App.router.repeatGuide() } }, figure);
    bubble = el('div', { class: 'elly-bubble', 'aria-live': 'polite', hidden: true });
    const repeat = button('Repetir instrucciones', {
      class: 'btn-round btn-repeat',
      html: App.icon('repeat'),
      on: { click: () => App.router.repeatGuide() },
    });
    dock.append(bubble, ellyBtn, repeat);

    App.audio.on('start', () => { talking = true; render(); });
    App.audio.on('end', () => { talking = false; render(); });
  }

  function render() { if (figure) apply(figure, mood, talking); }

  function setMood(m, ms) {
    clearTimeout(moodTimer);
    mood = MOODS[m] ? m : 'idle';
    render();
    if (dock) {
      App.util.flash(dock, 'mood-' + mood, 900);
    }
    if (ms) moodTimer = setTimeout(() => setMood('idle'), ms);
  }

  /** notice: aviso para adultos que se ve aunque Elly esté oculta. */
  function showBubble(text, notice) {
    if (!bubble) return;
    clearTimeout(bubbleTimer);
    bubble.classList.toggle('is-notice', !!notice);
    bubble.textContent = text;
    bubble.hidden = !text;
    if (text) App.util.flash(bubble, 'pop', 400);
  }

  function hideBubbleSoon(ms) {
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => { if (bubble) bubble.hidden = true; }, ms == null ? 2500 : ms);
  }

  /**
   * Elly habla: muestra el bocadillo, cambia de expresión y pronuncia.
   * items: texto o lista para App.audio.sequence. opts: {mood, bubble, then}
   */
  async function say(items, opts) {
    opts = opts || {};
    const list = Array.isArray(items) ? items : [items];
    const text = opts.bubble != null ? opts.bubble
      : list.map((i) => (typeof i === 'string' ? i : i.show || i.text || '')).filter(Boolean).join(' ');
    showBubble(text);
    setMood(opts.mood || 'idle');
    const finished = await App.audio.sequence(list);
    if (finished) {
      setMood(opts.then || 'idle');
      hideBubbleSoon();
    }
    return finished;
  }

  App.elly = {
    create,
    apply,
    mount,
    say,
    setMood,
    showBubble,
    hideBubble: () => hideBubbleSoon(0),
    get mood() { return mood; },
  };
})(window.App);
