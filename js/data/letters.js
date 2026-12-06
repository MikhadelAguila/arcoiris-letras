/*
 * Las 27 letras del abecedario español.
 *  name:  nombre de la letra (texto que se pronuncia)
 *  sound: cómo «suena» la letra. La síntesis de voz no puede pronunciar fonemas
 *         aislados de forma fiable (/m/, /s/…), así que el sonido se enseña con
 *         sílabas, como en el método silábico. Ver docs/AUDIO.md.
 *  word/art: palabra que empieza por la letra e ilustración asociada.
 *  tip:   nota ortográfica que Elly explica.
 */
(function (App) {
  'use strict';
  App.data = App.data || {};

  const L = (upper, lower, name, word, art, sound, tip) => ({
    upper, lower, name, word, art: art || word, sound, tip: tip || null,
    vowel: 'aeiou'.includes(lower),
    id: lower,
  });

  App.data.letters = [
    L('A', 'a', 'a', 'abeja', 'abeja', 'a'),
    L('B', 'b', 'be', 'ballena', 'ballena', 'ba, be, bi, bo, bu'),
    L('C', 'c', 'ce', 'casa', 'casa', 'ca, co, cu. Y suave: ce, ci',
      'La ce suena fuerte con la a, la o y la u: ca, co, cu. Con la e y la i suena suave: ce, ci.'),
    L('D', 'd', 'de', 'dado', 'dado', 'da, de, di, do, du'),
    L('E', 'e', 'e', 'elefante', 'elefante', 'e'),
    L('F', 'f', 'efe', 'flor', 'flor', 'fa, fe, fi, fo, fu'),
    L('G', 'g', 'ge', 'gato', 'gato', 'ga, go, gu. Y como jota: ge, gi',
      'La ge suena suave con la a, la o y la u: ga, go, gu. Con la e y la i suena como la jota: ge, gi.'),
    L('H', 'h', 'hache', 'helado', 'helado', 'La hache no suena. Es muda',
      'La hache es silenciosa: no suena nada. Helado se dice elado.'),
    L('I', 'i', 'i', 'isla', 'isla', 'i'),
    L('J', 'j', 'jota', 'jirafa', 'jirafa', 'ja, je, ji, jo, ju'),
    L('K', 'k', 'ka', 'koala', 'koala', 'ka, ke, ki, ko, ku',
      'La ka se usa en pocas palabras, como koala y kiwi.'),
    L('L', 'l', 'ele', 'luna', 'luna', 'la, le, li, lo, lu'),
    L('M', 'm', 'eme', 'manzana', 'manzana', 'ma, me, mi, mo, mu'),
    L('N', 'n', 'ene', 'nube', 'nube', 'na, ne, ni, no, nu'),
    L('Ñ', 'ñ', 'eñe', 'ñandú', 'nandu', 'ña, ñe, ñi, ño, ñu',
      'La eñe es muy especial: ¡solo existe en español! Lleva un sombrerito.'),
    L('O', 'o', 'o', 'oso', 'oso', 'o'),
    L('P', 'p', 'pe', 'pato', 'pato', 'pa, pe, pi, po, pu'),
    L('Q', 'q', 'cu', 'queso', 'queso', 'que, qui',
      'La cu siempre va con la u, y esa u no suena: que, qui.'),
    L('R', 'r', 'erre', 'ratón', 'raton', 'ra, re, ri, ro, ru',
      'Al principio de la palabra, la erre suena fuerte: ratón.'),
    L('S', 's', 'ese', 'sol', 'sol', 'sa, se, si, so, su'),
    L('T', 't', 'te', 'tomate', 'tomate', 'ta, te, ti, to, tu'),
    L('U', 'u', 'u', 'uva', 'uva', 'u'),
    L('V', 'v', 'uve', 'vaca', 'vaca', 'va, ve, vi, vo, vu',
      'La uve suena igual que la be: vaca y barco empiezan con el mismo sonido.'),
    L('W', 'w', 'uve doble', 'wafle', 'wafle', 'Suena como u: wafle, kiwi',
      'La uve doble se usa en palabras que vienen de otros idiomas.'),
    L('X', 'x', 'equis', 'xilófono', 'xilofono', 'Suena como en taxi y en xilófono',
      'La equis casi siempre suena como ca y ese juntas: taxi.'),
    L('Y', 'y', 'ye', 'yoyó', 'yoyo', 'ya, ye, yo, yu',
      'A la ye también la llaman i griega. Cuando va sola suena como la i.'),
    L('Z', 'z', 'zeta', 'zapato', 'zapato', 'za, zo, zu',
      'La zeta va con la a, la o y la u: za, zo, zu. Con la e y la i usamos la ce: ce, ci.'),
  ];

  App.data.vowels = App.data.letters.filter((l) => l.vowel);
  App.data.letterById = (id) => App.data.letters.find((l) => l.id === String(id).toLowerCase());
})(window.App);
