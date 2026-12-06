/*
 * Todo lo que se puede pronunciar con audio pregrabado: clave → texto.
 * Lo usan App.audio.listKeys() y tools/generate_audio.py (vía tools/audio-keys.mjs).
 *   letter-<l>   nombre de la letra       sound-<l>   sonido (sílabas)
 *   syl-<sílaba> sílaba                   word-<id>   palabra
 */
(function (App) {
  'use strict';
  App.data = App.data || {};

  App.data.audioKeys = function () {
    const d = App.data;
    const out = {};
    d.letters.forEach((l) => {
      out['letter-' + l.id] = l.name;
      out['sound-' + l.id] = l.sound;
      out['word-' + l.art] = l.word;
    });
    d.families.forEach((f) => Object.values(f.syl).forEach((s) => { out['syl-' + s] = d.sylSay(f, s); }));
    d.words.forEach((w) => {
      out['word-' + w.id] = w.word;
      w.syl.forEach((s) => { if (!out['syl-' + s]) out['syl-' + s] = s; });
    });
    return out;
  };
})(window.App);
