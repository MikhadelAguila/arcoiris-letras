/*
 * Mundo 3 — Las sílabas.
 *  #/m3          familias silábicas (se abren de forma progresiva)
 *  #/m3/f/<id>   constructor: consonante + vocal = sílaba
 */
(function (App) {
  'use strict';

  const { el, button, wait, flash, reducedMotion } = App.util;
  const W = 'm3';
  const VOWELS = ['a', 'e', 'i', 'o', 'u'];
  const fams = () => App.data.families;
  const famId = (f) => 'm3.fam.' + f.id;
  const sylId = (s) => 'm3.syl.' + s;
  const up = (s) => s.toUpperCase();

  App.progress.m3 = () => ({ done: App.storage.countDone(fams().map(famId)), total: fams().length });

  function openCount() {
    if (App.storage.getSetting('unlockAll')) return fams().length;
    return Math.min(fams().length, App.data.FAMILIES_OPEN_AT_START + App.storage.countDone(fams().map(famId)));
  }

  const famVowels = (f) => VOWELS.filter((v) => f.syl[v]);
  const consItem = (f) => ({ text: f.name, key: App.data.letterById(f.id) ? 'letter-' + f.id : undefined });
  const sylItem = (f, s) => ({ text: App.data.sylSay(f, s), key: 'syl-' + s });

  /* ---------- Familias ---------- */
  function familyGrid(ctx) {
    ctx.world = W;
    ctx.back = 'inicio';
    const open = openCount();
    const grid = el('div', { class: 'fam-grid' });
    fams().forEach((f, i) => {
      const isOpen = i < open;
      const done = App.storage.isDone(famId(f));
      const sample = famVowels(f).slice(0, 3).map((v) => f.syl[v]).join(' · ');
      const b = button(isOpen ? 'Familia de la ' + f.name : 'Familia cerrada', {
        class: 'fam-tile' + (isOpen ? '' : ' locked') + (done ? ' done' : ''),
        style: { '--c': `var(--w${(i % 6) + 1})`, '--cd': `var(--w${(i % 6) + 1}-deep)`, '--i': i },
        on: {
          click: () => {
            if (isOpen) return App.router.go('m3/f/' + f.id);
            flash(b, 'wiggle', 600);
            App.elly.say('Esta familia está dormida. Completa otra familia y se despertará.', { mood: 'encourage' });
          },
        },
      },
      el('span', { class: 'fam-letter' }, f.label || f.cons),
      isOpen ? el('span', { class: 'fam-sample' }, sample) : el('span', { class: 'fam-lock', html: App.icon('lock') }),
      done ? el('span', { class: 'fam-star', html: App.icon('star') }) : null);
      grid.append(b);
    });
    ctx.root.append(el('section', { class: 'screen families' }, grid));
    const guide = () => App.elly.say('Aquí juntamos una consonante con una vocal para hacer sílabas. ¡Elige una letra! Cada familia que completes despierta una nueva.', { mood: 'wave' });
    ctx.setGuide(guide);
    guide();
  }

  /* ---------- Constructor ---------- */
  function flyClone(node, target) {
    if (reducedMotion()) return;
    const a = node.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const c = node.cloneNode(true);
    c.classList.add('fly-clone');
    Object.assign(c.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
    document.body.append(c);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      c.style.transform = `translate(${b.left + b.width / 2 - (a.left + a.width / 2)}px, ${b.top + b.height / 2 - (a.top + a.height / 2)}px) scale(.75)`;
      c.style.opacity = '0.2';
    }));
    setTimeout(() => c.remove(), 700);
  }

  function builder(ctx, id) {
    const list = fams();
    const idx = list.findIndex((f) => f.id === id);
    if (idx < 0 || idx >= openCount()) return App.router.go('m3');
    const f = list[idx];
    ctx.world = W;
    ctx.back = 'm3';

    let busy = false, alive = true;
    ctx.onLeave(() => { alive = false; });

    const cons = el('div', { class: 'tile tile-cons' }, f.cons);
    const mute = f.insert ? el('div', { class: 'tile tile-mute', hidden: true }, f.insert, el('small', {}, 'muda')) : null;
    const vslot = el('div', { class: 'tile sb-vslot' }, '?');
    const result = button('Escuchar la sílaba', { class: 'sb-result' });
    const op = (s) => el('span', { class: 'sb-op', html: App.icon(s) });
    const eq = el('div', { class: 'sb-eq' }, cons, op('plus'), mute, vslot, op('equals'), result);

    const allowed = famVowels(f);
    const keys = el('div', { class: 'sb-vowels' });
    VOWELS.forEach((v, i) => {
      const ok = allowed.includes(v);
      const b = button(ok ? 'vocal ' + v : 'vocal ' + v + ' no se junta', {
        class: 'vowel-key' + (ok ? '' : ' blocked'),
        style: { '--c': `var(--w${i + 1})`, '--cd': `var(--w${i + 1}-deep)`, '--i': i },
        on: { click: () => build(v, b) },
      }, up(v));
      keys.append(b);
    });

    const strip = el('div', { class: 'sb-family' });
    const stripTiles = {};
    allowed.forEach((v) => {
      const s = f.syl[v];
      const t = button('sílaba ' + s, {
        class: 'fs-tile' + (App.storage.isDone(sylId(s)) ? ' filled' : ''),
        on: { click: () => { if (t.classList.contains('filled')) { flash(t, 'pop', 400); App.audio.say(sylItem(f, s)); } } },
      }, s);
      stripTiles[v] = t;
      strip.append(t);
    });
    const next = list[idx + 1];
    const nextBtn = next && idx + 1 < openCount()
      ? button('Siguiente familia', { class: 'btn-round btn-nav', html: App.icon('next'), on: { click: () => App.router.go('m3/f/' + next.id) } })
      : null;

    ctx.root.append(el('section', { class: 'screen syl-builder' }, eq, keys, el('div', { class: 'sb-bottom' }, strip, nextBtn)));

    async function build(v, key) {
      if (busy || !alive) return;
      if (!allowed.includes(v)) {
        flash(key, 'wiggle', 600);
        App.elly.say(f.blocked || 'Esa vocal no juega con esta letra.', { mood: 'think' });
        return;
      }
      busy = true;
      const s = f.syl[v];
      flash(key, 'pop', 400);
      result.textContent = '';
      result.classList.remove('filled');
      vslot.textContent = up(v);
      vslot.classList.add('filled');
      flash(vslot, 'pop', 500);
      if (mute) { mute.hidden = false; flash(mute, 'pop', 500); }

      App.elly.showBubble(`${f.cons} + ${mute ? 'U + ' : ''}${up(v)} = ${up(s)}`);
      App.elly.setMood('happy');
      // 1) Se nombran las piezas
      const ok = await App.audio.sequence([consItem(f), mute ? 'con la u muda,' : null, { text: v, key: 'letter-' + v }].filter(Boolean));
      if (!alive || !ok) { busy = false; return; }
      // 2) Se juntan
      flyClone(cons, result);
      if (mute) flyClone(mute, result);
      flyClone(vslot, result);
      await wait(reducedMotion() ? 50 : 600);
      if (!alive) return;
      result.replaceChildren(el('span', {}, up(s)), el('small', {}, s));
      result.classList.add('filled');
      flash(result, 'pop', 600);
      App.feedback.sparkle(result);
      // 3) Se pronuncia la sílaba
      App.elly.setMood('celebrate');
      await App.audio.say(sylItem(f, s));
      if (!alive) return;
      if (f.tips && f.tips[v]) await App.elly.say(f.tips[v], { mood: 'think' });
      if (!alive) return;

      App.storage.mark(sylId(s));
      stripTiles[v].classList.add('filled');
      flash(stripTiles[v], 'pop', 500);

      const complete = allowed.every((x) => App.storage.isDone(sylId(f.syl[x])));
      if (complete && App.storage.complete(famId(f), W)) {
        await celebrateFamily();
        return;
      }
      App.elly.setMood('idle');
      App.elly.hideBubble();
      await wait(500);
      vslot.textContent = '?';
      vslot.classList.remove('filled');
      if (mute) mute.hidden = true;
      busy = false;
    }

    async function celebrateFamily() {
      App.elly.showBubble(allowed.map((v) => f.syl[v]).join(', '));
      App.elly.setMood('celebrate');
      await App.audio.say(`¡Completaste la familia de la ${f.name}!`);
      for (const v of allowed) {
        if (!alive) return;
        Object.values(stripTiles).forEach((t) => t.classList.remove('reading'));
        stripTiles[v].classList.add('reading');
        await App.audio.say(sylItem(f, f.syl[v]));
      }
      Object.values(stripTiles).forEach((t) => t.classList.remove('reading'));
      if (!alive) return;
      const nowOpen = openCount();
      const nextFam = list[idx + 1];
      App.feedback.reward({
        earned: true,
        message: nextFam && idx + 1 < nowOpen ? `¡Ganaste una estrella! Y se despertó la familia de la ${nextFam.name}.` : undefined,
        onAgain: () => App.router.go('m3/f/' + f.id),
        onNext: () => App.router.go(nextFam && idx + 1 < nowOpen ? 'm3/f/' + nextFam.id : 'm3'),
      });
    }

    const guide = () => App.elly.say([
      f.intro || `Esta es la familia de la ${f.name}.`,
      allowed.length < 5 ? 'Toca una vocal para juntarlas.' : `Toca una vocal para juntarla con la ${f.name}.`,
    ], { mood: 'wave' });
    ctx.setGuide(guide);
    guide();
  }

  App.router.register(W, (ctx) => {
    if (ctx.params[0] === 'f' && ctx.params[1]) return builder(ctx, ctx.params[1]);
    familyGrid(ctx);
  });
})(window.App);
