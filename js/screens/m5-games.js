/*
 * Mundo 5 — Vamos a jugar.
 *  #/m5/escucha   escucha y toca la letra
 *  #/m5/vocal     ¿qué vocal falta?
 *  #/m5/silaba    completa la sílaba
 *  #/m5/une       une las sílabas para formar la palabra
 *  #/m5/imagen    palabra e imagen
 *  #/m5/memoria   memoria letra ↔ dibujo
 */
(function (App) {
  'use strict';

  const { el, button, pick, sample, shuffle, wait, plain } = App.util;
  const LP = App.letterPanel;
  const W = 'm5';

  const GAMES = [
    { id: 'escucha', label: 'Escucha la letra', icon: () => App.icon('ear') },
    { id: 'vocal', label: '¿Qué vocal falta?', icon: () => '<span class="icon-text">p_to</span>' },
    { id: 'silaba', label: 'Completa la sílaba', icon: () => '<span class="icon-text">m+?</span>' },
    { id: 'une', label: 'Une las sílabas', icon: () => App.icon('puzzle') },
    { id: 'imagen', label: 'Palabra y dibujo', icon: () => App.art.svg('sol') },
    { id: 'memoria', label: 'Memoria', icon: () => App.icon('cards') },
  ];
  const gameKey = (id) => 'm5.' + id;

  App.progress.m5 = () => ({ done: App.storage.countDone(GAMES.map((g) => gameKey(g.id))), total: GAMES.length });

  const wordItem = (w) => ({ text: w.word, key: 'word-' + w.id });
  const letterChoice = (o) => ({
    id: o.id,
    aria: 'letra ' + o.name,
    node: el('span', { class: 'choice-letter' }, o.upper, el('small', {}, o.lower)),
    say: ['Esa es la', LP.nameItem(o)],
  });

  /* ---------- 1. Escucha y toca la letra ---------- */
  function listenLetter(ctx) {
    App.ui.choiceGame(ctx, {
      world: W, gameId: gameKey('escucha'), back: 'm5',
      intro: 'Escucha bien y toca la letra que digo.',
      make() {
        const l = pick(App.data.letters);
        return {
          prompt: ['Toca la', LP.nameItem(l)],
          options: shuffle(sample(App.data.letters, 3, [l]).concat(l)).map(letterChoice),
          answer: l.id,
          onCorrect: [`${l.name}, de ${l.word}`],
        };
      },
    });
  }

  /* ---------- 2. ¿Qué vocal falta? ---------- */
  function missingVowel(ctx) {
    App.ui.choiceGame(ctx, {
      world: W, gameId: gameKey('vocal'), back: 'm5',
      intro: 'A esta palabra se le escapó una vocal.',
      make() {
        const w = pick(App.data.words);
        const chars = [...w.word];
        const spots = chars.map((c, k) => ('aeiou'.includes(plain(c)) ? k : -1)).filter((k) => k >= 0);
        const at = pick(spots);
        const answer = plain(chars[at]);
        const gap = el('span', { class: 'gap' }, '?');
        const word = el('div', { class: 'gap-word' }, chars.slice(0, at).join(''), gap, chars.slice(at + 1).join(''));
        return {
          display: el('div', { class: 'cg-row' }, App.ui.artCard(w.art), word),
          prompt: ['Escucha:', wordItem(w), '¿Qué vocal falta?'],
          options: App.data.vowels.map((o, k) => ({
            id: o.id, aria: 'vocal ' + o.name, cls: 'c' + (k + 1),
            node: el('span', { class: 'choice-letter single' }, o.lower),
            say: ['Esa es la', LP.nameItem(o)],
          })),
          answer,
          onSolved() { gap.textContent = chars[at]; gap.classList.add('filled'); },
          onCorrect: [wordItem(w)],
        };
      },
    });
  }

  /* ---------- 3. Completa la sílaba ---------- */
  function completeSyllable(ctx) {
    const pool = App.data.families.filter((f) => f.cons.length === 1 && !f.insert && Object.keys(f.syl).length === 5 && f.id !== 'h');
    App.ui.choiceGame(ctx, {
      world: W, gameId: gameKey('silaba'), back: 'm5',
      intro: 'Escucha la sílaba y busca la letra que falta.',
      make() {
        const f = pick(pool);
        const v = pick(['a', 'e', 'i', 'o', 'u']);
        const s = f.syl[v];
        const missingVowelMode = Math.random() < 0.5;
        const slot = el('span', { class: 'tile sb-vslot' }, '?');
        const left = missingVowelMode ? el('span', { class: 'tile tile-cons' }, f.cons) : slot;
        const right = missingVowelMode ? slot : el('span', { class: 'tile tile-vowel' }, v.toUpperCase());
        const eq = el('div', { class: 'sb-eq small' }, left, el('span', { class: 'sb-op', html: App.icon('plus') }), right,
          el('span', { class: 'sb-op', html: App.icon('equals') }), el('span', { class: 'sb-result filled' }, el('span', {}, s.toUpperCase()), el('small', {}, s)));

        let options;
        let answer;
        if (missingVowelMode) {
          answer = v;
          options = App.data.vowels.map((o, k) => ({
            id: o.id, aria: 'vocal ' + o.name, cls: 'c' + (k + 1),
            node: el('span', { class: 'choice-letter single' }, o.upper),
            say: ['Esa es la', LP.nameItem(o)],
          }));
        } else {
          answer = f.id;
          options = shuffle(sample(pool, 3, [f]).concat(f)).map((o) => ({
            id: o.id, aria: 'letra ' + o.name,
            node: el('span', { class: 'choice-letter single' }, o.cons),
            say: [o.syl[v]],
          }));
        }
        return {
          display: eq,
          prompt: ['Escucha:', { text: s, key: 'syl-' + s }, '¿Qué letra falta?'],
          options,
          answer,
          onSolved() { slot.textContent = missingVowelMode ? v.toUpperCase() : f.cons; slot.classList.add('filled'); },
          onCorrect: [`${f.name} con ${v}:`, { text: s, key: 'syl-' + s }],
        };
      },
    });
  }

  /* ---------- 4. Une las sílabas ---------- */
  function joinSyllables(ctx) {
    ctx.world = W;
    ctx.back = 'm5';
    const ROUNDS = App.ui.ROUNDS;
    const dots = App.ui.progressDots(ROUNDS);
    const host = el('div', { class: 'join-host' });
    ctx.root.append(el('section', { class: 'screen word-build is-game' }, dots.node, host));
    let round = 0, current = null;
    let words = shuffle(App.data.words).slice(0, ROUNDS);
    ctx.onLeave(() => current && current.stop());

    function next() {
      if (current) current.stop();
      host.replaceChildren();
      const w = words[round];
      const allSyl = [...new Set(App.data.words.flatMap((x) => x.syl))].filter((s) => !w.syl.includes(s));
      current = App.ui.wordBuilder(host, {
        word: w,
        mode: 'game',
        distractors: sample(allSyl, 1),
        async onDone() {
          round += 1;
          dots.set(round);
          if (round >= ROUNDS) {
            App.storage.awardRound(W, gameKey('une'));
            App.feedback.reward({
              earned: true,
              onAgain: () => { round = 0; dots.set(0); words = shuffle(App.data.words).slice(0, ROUNDS); next(); },
              onNext: () => App.router.go('m5'),
            });
          } else {
            await wait(400);
            next();
          }
        },
      });
      ctx.setGuide(current.intro);
      current.intro();
    }
    next();
  }

  /* ---------- 5. Palabra y dibujo ---------- */
  function wordPicture(ctx) {
    App.ui.choiceGame(ctx, {
      world: W, gameId: gameKey('imagen'), back: 'm5', cls: 'pictures',
      intro: '¡A leer! Mira la palabra y toca su dibujo.',
      make() {
        const w = pick(App.data.words);
        const others = sample(App.data.words, 2, [w]);
        return {
          display: el('div', { class: 'read-word' }, w.syl.map((s) => el('span', {}, s))),
          prompt: ['¿Qué dice aquí?'],
          layout: 'pictures',
          options: shuffle(others.concat(w)).map((o) => ({
            id: o.id, aria: o.word,
            node: el('span', { class: 'choice-art', html: App.art.svg(o.art) }),
            say: ['Ese dibujo es', wordItem(o)],
          })),
          answer: w.id,
          onCorrect: ['Dice', wordItem(w)],
        };
      },
    });
  }

  /* ---------- 6. Memoria ---------- */
  function memory(ctx) {
    ctx.world = W;
    ctx.back = 'm5';
    const PAIRS = 6;
    const board = el('div', { class: 'memory-board' });
    ctx.root.append(el('section', { class: 'screen memory' }, board));
    let alive = true;
    ctx.onLeave(() => { alive = false; });

    function deal() {
      board.replaceChildren();
      const letters = sample(App.data.letters, PAIRS);
      const cards = shuffle(letters.flatMap((l) => [{ l, kind: 'letter' }, { l, kind: 'art' }]));
      let open = [], matched = 0, busy = false;

      cards.forEach((c, k) => {
        const face = c.kind === 'letter'
          ? el('span', { class: 'mem-letter' }, c.l.upper, el('small', {}, c.l.lower))
          : el('span', { class: 'mem-art', html: App.art.svg(c.l.art) });
        const card = button('carta', { class: 'mem-card', style: { '--i': k }, 'data-letter': c.l.id },
          el('span', { class: 'mem-inner' },
            el('span', { class: 'mem-back', html: App.icon('star') }),
            el('span', { class: 'mem-front' }, face)));
        card.addEventListener('click', () => flip(c, card));
        board.append(card);
      });

      async function flip(c, card) {
        if (busy || !alive || card.classList.contains('flipped')) return;
        card.classList.add('flipped');
        App.audio.say(c.kind === 'letter' ? LP.nameItem(c.l) : LP.wordItem(c.l));
        open.push({ c, card });
        if (open.length < 2) return;
        busy = true;
        const [a, b] = open;
        open = [];
        await wait(700);
        if (!alive) return;
        if (a.c.l.id === b.c.l.id) {
          a.card.classList.add('matched');
          b.card.classList.add('matched');
          App.feedback.sparkle(b.card);
          matched += 1;
          await App.elly.say(['¡Pareja!', `${a.c.l.name}, de ${a.c.l.word}.`], { mood: 'celebrate' });
          if (!alive) return;
          if (matched === PAIRS) {
            App.storage.awardRound(W, gameKey('memoria'));
            App.feedback.reward({ earned: true, onAgain: deal, onNext: () => App.router.go('m5') });
          }
        } else {
          App.elly.say('¡Sigue buscando!', { mood: 'encourage' });
          await wait(600);
          a.card.classList.remove('flipped');
          b.card.classList.remove('flipped');
        }
        busy = false;
      }
    }

    const guide = () => App.elly.say('Da la vuelta a dos cartas. Busca la letra y el dibujo que empieza con ella.', { mood: 'wave' });
    ctx.setGuide(guide);
    deal();
    guide();
  }

  const HANDLERS = {
    escucha: listenLetter, vocal: missingVowel, silaba: completeSyllable,
    une: joinSyllables, imagen: wordPicture, memoria: memory,
  };

  App.router.register(W, (ctx) => {
    const h = HANDLERS[ctx.params[0]];
    if (h) return h(ctx);
    App.ui.hub(ctx, {
      world: W,
      intro: '¡Vamos a jugar! Elige un juego. Hay juegos de escuchar, de vocales, de sílabas, de palabras y de memoria.',
      activities: GAMES.map((g) => ({
        label: g.label, icon: g.icon(), href: 'm5/' + g.id, stars: App.storage.plays(gameKey(g.id)),
      })),
    });
  });
})(window.App);
