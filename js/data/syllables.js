/*
 * Familias silábicas, en el orden en que se introducen.
 *  cons:    consonante que se muestra en el constructor
 *  label:   texto de la ficha de familia
 *  syl:     vocal → sílaba (solo las vocales permitidas)
 *  insert:  letra muda que aparece entre consonante y vocal (QUE, GUI)
 *  say:     texto para la voz cuando difiere de la sílaba escrita
 *  tips:    vocal → nota ortográfica tras construir
 *  blocked: explicación al tocar una vocal no permitida
 *  intro:   lo que Elly cuenta al abrir la familia
 */
(function (App) {
  'use strict';
  App.data = App.data || {};

  const all = (c) => ({ a: c + 'a', e: c + 'e', i: c + 'i', o: c + 'o', u: c + 'u' });

  App.data.families = [
    { id: 'm', cons: 'M', name: 'eme', syl: all('m') },
    { id: 'p', cons: 'P', name: 'pe', syl: all('p') },
    { id: 'l', cons: 'L', name: 'ele', syl: all('l') },
    { id: 's', cons: 'S', name: 'ese', syl: all('s') },
    { id: 't', cons: 'T', name: 'te', syl: all('t') },
    { id: 'n', cons: 'N', name: 'ene', syl: all('n') },
    { id: 'd', cons: 'D', name: 'de', syl: all('d') },
    { id: 'f', cons: 'F', name: 'efe', syl: all('f') },
    { id: 'r', cons: 'R', name: 'erre', syl: all('r'),
      intro: 'La erre al principio suena fuerte, como un motor: ra, re, ri, ro, ru.' },
    { id: 'b', cons: 'B', name: 'be', syl: all('b') },
    { id: 'v', cons: 'V', name: 'uve', syl: all('v'),
      intro: 'La uve suena igual que la be.' },
    { id: 'c', cons: 'C', name: 'ce', syl: all('c'),
      intro: 'La ce es un poco traviesa: con unas vocales suena fuerte y con otras suave.',
      tips: {
        e: 'Con la e, la ce suena suave: ce.',
        i: 'Con la i, la ce suena suave: ci.',
      } },
    { id: 'g', cons: 'G', name: 'ge', syl: all('g'),
      intro: 'La ge también es traviesa: con la e y la i suena como la jota.',
      tips: {
        e: 'Con la e, la ge suena como la jota: ge.',
        i: 'Con la i, la ge suena como la jota: gi.',
      } },
    { id: 'gu', cons: 'G', label: 'GU', name: 'ge', insert: 'u', syl: { e: 'gue', i: 'gui' },
      intro: 'Para que la ge suene suave con la e y la i, le ponemos una u que no suena: gue, gui.',
      blocked: 'Esta u muda solo ayuda a la e y a la i.' },
    { id: 'q', cons: 'Q', name: 'cu', insert: 'u', syl: { e: 'que', i: 'qui' },
      intro: 'La cu es muy amiga de la u. Siempre van juntas, y la u no suena: que, qui.',
      blocked: 'La cu solo juega con la e y con la i.' },
    { id: 'h', cons: 'H', name: 'hache', syl: all('h'),
      say: { ha: 'a', he: 'e', hi: 'i', ho: 'o', hu: 'u' },
      intro: 'La hache es silenciosa. ¡No suena nada! Se escucha solo la vocal.' },
    { id: 'j', cons: 'J', name: 'jota', syl: all('j') },
    { id: 'z', cons: 'Z', name: 'zeta', syl: { a: 'za', o: 'zo', u: 'zu' },
      blocked: 'Con la e y la i no usamos la zeta: escribimos ce, ci.' },
    { id: 'ñ', cons: 'Ñ', name: 'eñe', syl: all('ñ') },
    { id: 'y', cons: 'Y', name: 'ye', syl: { a: 'ya', e: 'ye', o: 'yo', u: 'yu' },
      blocked: 'Con la i casi nunca usamos la ye.' },
    { id: 'ch', cons: 'CH', name: 'che', syl: all('ch'),
      intro: 'La ce y la hache juntas hacen un sonido nuevo: cha, che, chi, cho, chu.' },
    { id: 'll', cons: 'LL', name: 'doble ele', syl: all('ll'),
      intro: 'Dos eles juntas suenan así: lla, lle, lli, llo, llu.' },
  ];

  App.data.FAMILIES_OPEN_AT_START = 3;

  App.data.familyById = (id) => App.data.families.find((f) => f.id === id);
  App.data.sylSay = (fam, syl) => (fam.say && fam.say[syl]) || syl;
})(window.App);
