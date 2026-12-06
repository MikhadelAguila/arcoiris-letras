/*
 * Ilustraciones: animales, familia y casa, y el cuerpo (mismo estilo pegatina).
 * Las partes del cuerpo se dibujan sobre una cara o un niño entero, con la parte
 * resaltada en un círculo amarillo, para que no haya dudas de qué se nombra.
 */
(function (App) {
  'use strict';

  const { O, eye, eyes, cheek, smile, shine, thick } = App.art.kit;
  const SKIN = '#ffdcc4';
  // Resaltado encima del dibujo: relleno amarillo translúcido y borde discontinuo
  const glow = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry || rx}" fill="#ffe14d" fill-opacity=".35" stroke="#f5b800" stroke-width="3" stroke-dasharray="6 4"/>`;

  /** Cara grande con una parte resaltada. */
  function bigFace(focus) {
    const g = {
      ojo: glow(38, 50, 13), nariz: glow(50, 60, 10), boca: glow(50, 72, 15, 10), oreja: glow(17, 56, 12, 15),
      pelo: glow(50, 24, 38, 18), diente: glow(50, 72, 15, 11), lengua: glow(50, 76, 13, 12), cara: glow(50, 56, 44),
    }[focus] || '';
    const mouth = {
      diente: `<path d="M38 68Q50 84 62 68Z" fill="#8a4a6b"/><rect x="45" y="68" width="10" height="8" rx="2" fill="#fff" stroke-width="2"/>`,
      lengua: `<path d="M38 68Q50 78 62 68Z" fill="#8a4a6b"/><path d="M44 71Q44 86 50 86Q56 86 56 71Z" fill="#ff8fa3"/><path d="M50 74v7" fill="none" stroke-width="1.6"/>`,
      boca: `<path d="M37 68Q50 82 63 68Q50 72 37 68Z" fill="#ff7b9a"/>`,
    }[focus] || `<path d="M42 70q8 7 16 0" fill="none"/>`;
    return `
      <ellipse cx="20" cy="56" rx="7" ry="10" fill="${SKIN}"/><ellipse cx="80" cy="56" rx="7" ry="10" fill="${SKIN}"/>
      <circle cx="50" cy="56" r="30" fill="${SKIN}"/>
      <path d="M20 50Q18 20 50 20Q82 20 80 50Q72 34 60 32Q48 40 30 36Q24 40 20 50Z" fill="#a0694a"/>
      ${focus === 'ojo' ? `<ellipse cx="38" cy="50" rx="6.5" ry="7.5" fill="#fff"/><circle cx="38" cy="51" r="4" fill="${O}"/><circle cx="39.5" cy="49.5" r="1.3" fill="#fff" stroke="none"/><path d="M31 44l-3-3M35 42l-1-4M40 42l1-4" fill="none" stroke-width="2"/>${eye(62, 50)}` : eyes(38, 62, 50)}
      <path d="M50 54q-4 6 0 8" fill="none"/>
      ${mouth}${cheek(32, 63)}${cheek(68, 63)}${g}`;
  }

  /** Niño de cuerpo entero con una parte resaltada. */
  function kid(focus) {
    const g = {
      brazo: glow(70, 46, 12, 15), mano: glow(76, 58, 10), pierna: glow(58, 76, 10, 18),
      rodilla: glow(58, 76, 9), barriga: glow(50, 50, 15, 13),
    }[focus] || '';
    return `
      ${thick('M42 62 41 90', SKIN, 6)}${thick('M58 62 59 90', SKIN, 6)}
      <path d="M35 92h10M55 92h10" fill="none" stroke="#ff7b7b" stroke-width="6"/>
      <path d="M38 58H62L64 70H54L50 64 46 70H36Z" fill="#7dbcf0"/>
      ${thick('M40 38 26 56', SKIN, 6)}${thick('M60 38 74 56', SKIN, 6)}
      <circle cx="25" cy="58" r="4.5" fill="${SKIN}"/><circle cx="75" cy="58" r="4.5" fill="${SKIN}"/>
      <rect x="37" y="33" width="26" height="28" rx="9" fill="${focus === 'barriga' ? SKIN : '#ffd95a'}"/>
      ${focus === 'barriga' ? '<circle cx="50" cy="52" r="1.6" fill="#4b3f5c" stroke="none"/><path d="M37 42h26" fill="none" stroke="#ffd95a" stroke-width="8"/>' : ''}
      ${focus === 'rodilla' ? '<rect x="54" y="73" width="10" height="6" rx="2" fill="#ffc4d0" stroke-width="1.6" transform="rotate(-8 59 76)"/>' : ''}
      <circle cx="50" cy="20" r="13" fill="${SKIN}"/>
      <path d="M37 18Q38 6 50 6Q62 6 63 18Q56 12 50 13Q43 12 37 18Z" fill="#a0694a"/>
      ${eyes(45, 55, 20, 2.2)}${smile(50, 25, 3)}${g}`;
  }

  /** Persona: cabeza y hombros. hair: path de pelo; extra: gafas, etc. */
  const bust = (opts) => `
      <path d="M22 98Q24 72 50 72Q76 72 78 98Z" fill="${opts.shirt}"/>
      ${opts.back || ''}
      <circle cx="50" cy="46" r="${opts.r || 22}" fill="${SKIN}"/>
      ${opts.hair}
      ${eyes(42, 58, 47)}${smile(50, 56, 4)}${cheek(37, 54)}${cheek(63, 54)}
      ${opts.extra || ''}`;

  App.art.add({
    /* ---------- Animales ---------- */
    lobo: `
      <path d="M26 30 30 8 44 24ZM74 30 70 8 56 24Z" fill="#9aa3b8"/>
      <path d="M30 26 32 14 40 23ZM70 26 68 14 60 23Z" fill="#ffc4d0" stroke="none"/>
      <path d="M50 20Q78 20 78 46Q78 62 64 70L50 84 36 70Q22 62 22 46Q22 20 50 20Z" fill="#9aa3b8"/>
      <path d="M50 46Q62 50 62 64L50 80 38 64Q38 50 50 46Z" fill="#e6e9f2"/>
      <ellipse cx="50" cy="66" rx="5.5" ry="4" fill="${O}"/>
      ${eyes(39, 61, 44)}${cheek(34, 56)}${cheek(66, 56)}`,

    pavo: `
      <g fill="#ff9a6b"><ellipse cx="22" cy="40" rx="10" ry="22" transform="rotate(-40 22 40)"/><ellipse cx="34" cy="26" rx="10" ry="22" transform="rotate(-18 34 26)"/></g>
      <g fill="#ffd95a"><ellipse cx="50" cy="22" rx="10" ry="22"/></g>
      <g fill="#8fdc8a"><ellipse cx="66" cy="26" rx="10" ry="22" transform="rotate(18 66 26)"/><ellipse cx="78" cy="40" rx="10" ry="22" transform="rotate(40 78 40)"/></g>
      <ellipse cx="50" cy="66" rx="22" ry="22" fill="#a0694a"/>
      <circle cx="50" cy="46" r="12" fill="#c98f55"/>
      <path d="M46 50h8l-4 6Z" fill="#ffa94d"/>
      <path d="M50 56q-4 6 0 10q4-4 0-10" fill="#ff5a6e" stroke-width="1.8"/>
      ${eyes(45, 55, 44, 2.2)}
      <path d="M42 88v6M58 88v6" fill="none" stroke="#ffa94d" stroke-width="3"/>`,

    toro: `
      <path d="M26 30Q8 28 10 10Q20 24 32 22ZM74 30Q92 28 90 10Q80 24 68 22Z" fill="#fff8ec"/>
      <ellipse cx="18" cy="40" rx="10" ry="6" fill="#8a5a3c"/><ellipse cx="82" cy="40" rx="10" ry="6" fill="#8a5a3c"/>
      <path d="M26 30Q26 16 50 16Q74 16 74 30L72 56H28Z" fill="#8a5a3c"/>
      <ellipse cx="50" cy="66" rx="24" ry="18" fill="#f3b9a0"/>
      <ellipse cx="41" cy="66" rx="3" ry="4.5" fill="${O}"/><ellipse cx="59" cy="66" rx="3" ry="4.5" fill="${O}"/>
      <circle cx="50" cy="82" r="6" fill="none" stroke="#ffd95a" stroke-width="3"/>
      ${eyes(39, 61, 40)}`,

    mosca: `
      <ellipse cx="34" cy="34" rx="16" ry="11" fill="#e6f6ff" transform="rotate(-30 34 34)"/>
      <ellipse cx="66" cy="34" rx="16" ry="11" fill="#e6f6ff" transform="rotate(30 66 34)"/>
      <path d="M38 70 28 84M44 74l-4 14M62 70l10 14M56 74l4 14" fill="none"/>
      <ellipse cx="50" cy="60" rx="18" ry="16" fill="#6b7a9a"/>
      <path d="M36 62h28M38 70h24" fill="none" stroke="#8a97b5" stroke-width="2"/>
      <circle cx="50" cy="40" r="12" fill="#6b7a9a"/>
      <circle cx="42" cy="38" r="6" fill="#ff7b7b"/><circle cx="58" cy="38" r="6" fill="#ff7b7b"/>
      <circle cx="43" cy="36" r="2" fill="#fff" stroke="none"/><circle cx="59" cy="36" r="2" fill="#fff" stroke="none"/>
      ${smile(50, 46, 3)}`,

    burro: `
      <ellipse cx="32" cy="18" rx="6" ry="16" fill="#a9a3b8" transform="rotate(-14 32 18)"/>
      <ellipse cx="60" cy="18" rx="6" ry="16" fill="#a9a3b8" transform="rotate(14 60 18)"/>
      <ellipse cx="32" cy="18" rx="2.5" ry="10" fill="#ffc4d0" stroke="none" transform="rotate(-14 32 18)"/>
      <ellipse cx="60" cy="18" rx="2.5" ry="10" fill="#ffc4d0" stroke="none" transform="rotate(14 60 18)"/>
      <path d="M28 30Q46 22 64 30L66 60Q46 66 26 60Z" fill="#a9a3b8"/>
      <path d="M40 30Q46 24 52 30" fill="#5a4e66"/>
      <ellipse cx="46" cy="68" rx="22" ry="16" fill="#e6e1ee"/>
      <ellipse cx="38" cy="68" rx="2.6" ry="3.6" fill="${O}"/><ellipse cx="54" cy="68" rx="2.6" ry="3.6" fill="${O}"/>
      <path d="M38 77q8 5 16 0" fill="none"/>
      ${eyes(36, 56, 44)}`,

    zorro: `
      <path d="M22 40 18 8 44 28ZM78 40 82 8 56 28Z" fill="#ff9a4d"/>
      <path d="M24 32 23 16 36 27ZM76 32 77 16 64 27Z" fill="#5a4033" stroke="none"/>
      <path d="M18 40Q20 22 50 22Q80 22 82 40Q84 56 50 84Q16 56 18 40Z" fill="#ff9a4d"/>
      <path d="M18 40Q34 46 50 60Q66 46 82 40Q84 56 50 84Q16 56 18 40Z" fill="#fff8ec"/>
      <ellipse cx="50" cy="76" rx="5" ry="3.6" fill="${O}"/>
      ${eyes(38, 62, 44)}${cheek(34, 56)}${cheek(66, 56)}`,

    cabra: `
      <path d="M38 22Q30 4 20 10Q30 12 34 26ZM62 22Q70 4 80 10Q70 12 66 26Z" fill="#c9a6e8"/>
      <ellipse cx="22" cy="38" rx="11" ry="5" fill="#f3eefc" transform="rotate(20 22 38)"/>
      <ellipse cx="78" cy="38" rx="11" ry="5" fill="#f3eefc" transform="rotate(-20 78 38)"/>
      <path d="M30 34Q30 20 50 20Q70 20 70 34L64 66Q50 74 36 66Z" fill="#f3eefc"/>
      <path d="M44 72Q50 92 56 72Z" fill="#f3eefc"/>
      <ellipse cx="50" cy="62" rx="8" ry="5" fill="#ffc4d0"/>
      <path d="M46 62h.1M54 62h.1" fill="none" stroke-width="3"/>
      ${eyes(41, 59, 40)}${cheek(36, 50)}${cheek(64, 50)}`,

    cebra: `
      <ellipse cx="30" cy="18" rx="6" ry="12" fill="#fff" transform="rotate(-20 30 18)"/>
      <ellipse cx="62" cy="16" rx="6" ry="12" fill="#fff" transform="rotate(20 62 16)"/>
      <path d="M34 14Q44 4 54 12" fill="none" stroke-width="7"/>
      <path d="M26 30Q30 18 46 18Q64 18 66 32L68 66Q62 86 46 86Q30 86 26 70Z" fill="#fff"/>
      <path d="M28 36q10 4 14-2M27 48q10 6 16 0M66 36q-10 4-12-2M67 48q-10 6-14 0" fill="none" stroke-width="5"/>
      <ellipse cx="47" cy="74" rx="18" ry="12" fill="#c9cdd8"/>
      <ellipse cx="40" cy="73" rx="2.4" ry="3.4" fill="${O}"/><ellipse cx="54" cy="73" rx="2.4" ry="3.4" fill="${O}"/>
      ${eyes(37, 57, 56)}`,

    tigre: `
      <circle cx="26" cy="28" r="10" fill="#ffa94d"/><circle cx="74" cy="28" r="10" fill="#ffa94d"/>
      <circle cx="26" cy="28" r="5" fill="#fff8ec" stroke="none"/><circle cx="74" cy="28" r="5" fill="#fff8ec" stroke="none"/>
      <circle cx="50" cy="52" r="32" fill="#ffa94d"/>
      <path d="M40 22l4 10M50 20v12M60 22l-4 10M18 48h10M20 60l9-3M82 48H72M80 60l-9-3" fill="none" stroke-width="3.5"/>
      <ellipse cx="50" cy="66" rx="16" ry="12" fill="#fff8ec"/>
      <path d="M46 60h8l-4 4Z" fill="#ff8fa3"/>
      <path d="M50 64q-4 5-8 2M50 64q4 5 8 2" fill="none"/>
      ${eyes(39, 61, 48)}`,

    panda: `
      <circle cx="26" cy="28" r="11" fill="${O}"/><circle cx="74" cy="28" r="11" fill="${O}"/>
      <circle cx="50" cy="54" r="30" fill="#fff"/>
      <ellipse cx="38" cy="50" rx="8" ry="10" fill="${O}" transform="rotate(-25 38 50)"/>
      <ellipse cx="62" cy="50" rx="8" ry="10" fill="${O}" transform="rotate(25 62 50)"/>
      <circle cx="39" cy="49" r="3" fill="#fff" stroke="none"/><circle cx="61" cy="49" r="3" fill="#fff" stroke="none"/>
      <ellipse cx="50" cy="62" rx="5" ry="3.5" fill="${O}"/>
      <path d="M44 68q6 5 12 0" fill="none"/>
      ${cheek(32, 64)}${cheek(68, 64)}
      ${thick('M80 92 92 64', '#8fdc8a', 4)}<path d="M88 72q6-4 8 2q-6 2-8-2Z" fill="#8fdc8a" stroke-width="1.8"/>`,

    pulpo: `
      <g fill="#ffb3c7">
        <path d="M24 58Q10 70 14 86Q22 84 20 74Q26 66 32 62Z"/><path d="M36 62Q30 80 36 92Q42 86 40 78Q42 70 44 64Z"/>
        <path d="M56 64Q58 70 60 78Q58 86 64 92Q70 80 64 62Z"/><path d="M68 62Q74 66 80 74Q78 84 86 86Q90 70 76 58Z"/>
      </g>
      <path d="M50 12Q80 12 80 42Q80 64 50 66Q20 64 20 42Q20 12 50 12Z" fill="#ffb3c7"/>
      <g fill="#ff8fab" stroke="none"><circle cx="34" cy="28" r="3"/><circle cx="66" cy="24" r="4"/><circle cx="58" cy="16" r="2.4"/></g>
      ${eyes(40, 60, 42)}${smile(50, 52, 5)}${cheek(32, 52)}${cheek(68, 52)}`,

    buho: `
      ${thick('M8 92H92', '#c98f55', 5)}
      <path d="M26 24 30 10 40 20ZM74 24 70 10 60 20Z" fill="#b58a63"/>
      <ellipse cx="50" cy="54" rx="28" ry="34" fill="#b58a63"/>
      <ellipse cx="50" cy="66" rx="17" ry="20" fill="#f3dcc0"/>
      <path d="M42 62l4 3 4-3 4 3 4-3M42 72l4 3 4-3 4 3 4-3" fill="none" stroke="#c9a27c" stroke-width="2"/>
      <circle cx="38" cy="38" r="11" fill="#fff"/><circle cx="62" cy="38" r="11" fill="#fff"/>
      ${eyes(38, 62, 39, 5)}
      <path d="M46 46h8l-4 7Z" fill="#ffa94d"/>
      <path d="M40 88v4M46 88v4M54 88v4M60 88v4" fill="none" stroke="#ffa94d" stroke-width="3"/>`,

    delfin: `
      <path d="M4 86q11-6 22 0t22 0 22 0 22 0" fill="none" stroke="#9fd3ff" stroke-width="4"/>
      <path d="M50 28 58 12 64 30Z" fill="#7fb5ff"/>
      <path d="M78 66 94 60 90 76ZM78 66 88 82 74 78Z" fill="#7fb5ff"/>
      <path d="M12 52Q14 30 46 28Q76 28 82 66Q70 64 60 66Q40 70 26 62L12 60Q4 58 12 52Z" fill="#7fb5ff"/>
      <path d="M14 58Q30 64 50 64Q66 64 78 66Q60 72 40 70Q22 68 14 58Z" fill="#dff0ff"/>
      <path d="M42 60 46 72 52 62Z" fill="#7fb5ff"/>
      ${eye(28, 44)}${smile(18, 55, 3)}${cheek(32, 52)}`,

    paloma: `
      <path d="M74 52 94 44 90 58Z" fill="#c9cdd8"/>
      <ellipse cx="54" cy="58" rx="28" ry="18" fill="#dfe3ee"/>
      <path d="M44 52Q62 40 80 54Q64 66 46 62Z" fill="#c9cdd8"/>
      <circle cx="30" cy="40" r="13" fill="#dfe3ee"/>
      <path d="M26 50Q30 60 40 58" fill="none" stroke="#9fe3c4" stroke-width="4"/>
      <path d="M17 40 8 43 17 46Z" fill="#ffa94d"/>
      ${eye(27, 37)}
      <path d="M48 76v10M58 76v10" fill="none" stroke="#ff8fa3" stroke-width="3"/>
      <path d="M18 28q-6-2-6-8M18 28" fill="none" stroke="#8fdc8a" stroke-width="2.5"/>
      <path d="M12 20q4 0 6 4q-4 1-6-4Z" fill="#8fdc8a" stroke-width="1.6"/>`,

    gusano: `
      <path d="M8 84H92" fill="none" stroke="#8fdc8a" stroke-width="4"/>
      <g fill="#c8f2b8"><circle cx="20" cy="72" r="10"/><circle cx="34" cy="66" r="11"/><circle cx="48" cy="70" r="11"/><circle cx="60" cy="62" r="12"/></g>
      <circle cx="74" cy="48" r="16" fill="#c8f2b8"/>
      <path d="M70 34q-2-10-8-12M78 34q2-10 8-12" fill="none"/>
      <circle cx="62" cy="22" r="3" fill="#ff8fa3"/><circle cx="86" cy="22" r="3" fill="#ff8fa3"/>
      ${eyes(68, 80, 46, 2.6)}${smile(74, 54, 3.5)}`,

    arana: `
      ${thick('M50 4V30', '#e1e6f2', 1)}
      <path d="M38 50 18 36 10 46M36 58 14 58 8 70M38 66 20 78 18 90M62 50l20-14 8 10M64 58h22l6 12M62 66l18 12 2 12" fill="none" stroke-width="3.5"/>
      <circle cx="50" cy="58" r="16" fill="#8c6fb8"/>
      <circle cx="50" cy="38" r="11" fill="#8c6fb8"/>
      <circle cx="46" cy="37" r="3.5" fill="#fff"/><circle cx="54" cy="37" r="3.5" fill="#fff"/>
      <circle cx="46" cy="37.5" r="1.8" fill="${O}" stroke="none"/><circle cx="54" cy="37.5" r="1.8" fill="${O}" stroke="none"/>
      ${smile(50, 43, 2.5)}${shine(44, 54, 3, 5)}`,

    camello: `
      <path d="M34 66v26M44 68v24M64 68v24M74 66v26" fill="none" stroke="#e0b07a" stroke-width="6"/>
      <path d="M24 66Q24 52 32 50Q38 28 50 48Q60 28 68 50Q80 52 80 66Z" fill="#e8c39e"/>
      <path d="M80 62Q92 64 90 76" fill="none" stroke-width="2.4"/>
      ${thick('M28 56Q20 40 20 26', '#e8c39e', 8)}
      <ellipse cx="16" cy="22" rx="11" ry="8" fill="#e8c39e"/>
      <ellipse cx="22" cy="16" rx="3" ry="4" fill="#e8c39e"/>
      ${eye(14, 20, 2.4)}<path d="M6 25q3 2 6 0" fill="none" stroke-width="2"/>`,

    ardilla: `
      <path d="M60 86Q96 84 90 48Q86 20 64 26Q78 40 70 60Q66 76 56 80Z" fill="#c98f55"/>
      <path d="M66 34Q80 40 76 60" fill="none" stroke="#e8b27c" stroke-width="4"/>
      <ellipse cx="42" cy="70" rx="18" ry="18" fill="#d9a06a"/>
      <ellipse cx="42" cy="74" rx="10" ry="12" fill="#fff0dc" stroke="none"/>
      <path d="M26 28 28 16 36 26ZM48 26 50 14 56 26Z" fill="#d9a06a"/>
      <circle cx="40" cy="42" r="16" fill="#d9a06a"/>
      <ellipse cx="38" cy="66" rx="7" ry="6" fill="#a0694a"/><path d="M34 62q4-4 8 0" fill="none" stroke-width="2"/>
      ${eyes(34, 46, 40, 2.4)}<circle cx="40" cy="47" r="1.8" fill="${O}" stroke="none"/>${cheek(30, 48)}${cheek(50, 48)}`,

    hormiga: `
      <path d="M8 86H92" fill="none" stroke="#8fdc8a" stroke-width="4"/>
      <path d="M36 66 28 84M44 68l2 16M56 66l8 18M30 64 18 80M60 62l14 16M48 66l-8 18" fill="none" stroke-width="3"/>
      <ellipse cx="22" cy="58" rx="13" ry="11" fill="#c9604a"/>
      <circle cx="44" cy="60" r="8" fill="#c9604a"/>
      <circle cx="64" cy="50" r="13" fill="#c9604a"/>
      <path d="M68 38q0-14 8-18M72 40q6-12 14-12" fill="none"/>
      <circle cx="76" cy="20" r="2.6" fill="${O}"/><circle cx="86" cy="28" r="2.6" fill="${O}"/>
      ${eye(68, 48, 2.6)}${smile(68, 55, 3)}`,

    canguro: `
      <path d="M30 80Q4 86 4 96Q24 92 40 84Z" fill="#d9a06a"/>
      <path d="M30 86Q26 50 48 46Q66 44 68 70Q70 88 54 92H34Z" fill="#d9a06a"/>
      <path d="M46 62Q60 60 62 76Q56 84 46 80Z" fill="#f3d6b0"/>
      <circle cx="52" cy="66" r="6" fill="#d9a06a"/>${eyes(50, 55, 65, 1.4)}
      <path d="M54 88h16" fill="none" stroke-width="5"/>
      ${thick('M60 50 70 58', '#d9a06a', 4)}
      <ellipse cx="62" cy="10" rx="4" ry="9" fill="#d9a06a" transform="rotate(-10 62 10)"/>
      <ellipse cx="72" cy="12" rx="4" ry="9" fill="#d9a06a" transform="rotate(14 72 12)"/>
      <path d="M54 28Q54 16 66 16Q78 18 86 28Q88 34 80 36Q70 40 60 40Q54 38 54 28Z" fill="#d9a06a"/>
      <circle cx="86" cy="29" r="2.4" fill="${O}"/>
      ${eye(68, 26, 2.6)}${cheek(72, 34, 3)}`,

    cangrejo: `
      <path d="M8 90H92" fill="none" stroke="#ffe3a3" stroke-width="5"/>
      <path d="M28 64 12 78M30 70 18 86M72 64l16 14M70 70l12 16" fill="none" stroke-width="3.5"/>
      <path d="M26 44 14 30M74 44l12-14" fill="none" stroke-width="4"/>
      <path d="M8 26Q6 14 16 14L20 22 14 24 22 28Q18 34 8 26Z" fill="#ff7b7b"/>
      <path d="M92 26Q94 14 84 14L80 22 86 24 78 28Q82 34 92 26Z" fill="#ff7b7b"/>
      <ellipse cx="50" cy="62" rx="28" ry="20" fill="#ff7b7b"/>
      <path d="M42 44V32M58 44V32" fill="none"/>
      <circle cx="42" cy="30" r="5" fill="#fff"/><circle cx="58" cy="30" r="5" fill="#fff"/>
      <circle cx="42" cy="31" r="2.4" fill="${O}" stroke="none"/><circle cx="58" cy="31" r="2.4" fill="${O}" stroke="none"/>
      ${smile(50, 64, 6)}${cheek(36, 62)}${cheek(64, 62)}`,

    tiburon: `
      <path d="M4 82q11-6 22 0t22 0 22 0 22 0" fill="none" stroke="#9fd3ff" stroke-width="4"/>
      <path d="M44 34 54 10 62 34Z" fill="#a3b1dc"/>
      <path d="M82 50 96 36 94 66Z" fill="#a3b1dc"/>
      <path d="M6 54Q16 32 50 32Q76 32 86 52Q70 70 40 70Q14 68 6 54Z" fill="#a3b1dc"/>
      <path d="M8 56Q30 66 60 62Q74 60 84 54Q70 70 40 70Q16 68 8 56Z" fill="#fff"/>
      <path d="M50 60 56 72 62 58Z" fill="#a3b1dc"/>
      <path d="M12 58l3-3 3 3 3-3 3 3 3-3" fill="#fff" stroke-width="1.8"/>
      ${eye(24, 46)}${cheek(30, 52)}
      <path d="M38 44v8M42 44v8M46 44v8" fill="none" stroke-width="1.8"/>`,

    pinguino: `
      <ellipse cx="38" cy="90" rx="9" ry="4" fill="#ffa94d"/><ellipse cx="62" cy="90" rx="9" ry="4" fill="#ffa94d"/>
      <path d="M26 56Q14 66 18 76Q26 70 30 64ZM74 56Q86 66 82 76Q74 70 70 64Z" fill="#4f5a78"/>
      <ellipse cx="50" cy="56" rx="26" ry="34" fill="#4f5a78"/>
      <path d="M50 30Q72 34 70 62Q68 86 50 86Q32 86 30 62Q28 34 50 30Z" fill="#fff"/>
      <path d="M36 30Q50 22 64 30Q60 40 50 36Q40 40 36 30Z" fill="#4f5a78" stroke="none"/>
      ${eyes(42, 58, 40, 2.6)}
      <path d="M45 46h10l-5 6Z" fill="#ffa94d"/>${cheek(37, 48)}${cheek(63, 48)}`,

    pajaro: `
      ${thick('M8 84Q50 78 92 84', '#c98f55', 4)}
      <path d="M22 54 6 46 10 60Z" fill="#7fb5ff"/>
      <ellipse cx="44" cy="56" rx="26" ry="20" fill="#7fb5ff"/>
      <path d="M30 52Q44 42 56 54Q46 66 32 62Z" fill="#5a95e6"/>
      <ellipse cx="54" cy="64" rx="12" ry="9" fill="#ffd95a" stroke="none"/>
      <circle cx="62" cy="40" r="15" fill="#7fb5ff"/>
      <path d="M75 38 88 42 75 46Z" fill="#ffa94d"/>
      ${eye(65, 36)}${cheek(62, 46, 3)}
      <path d="M38 76v6M48 76v6" fill="none" stroke="#ffa94d" stroke-width="3"/>`,

    serpiente: `
      <path d="M14 82Q14 66 32 66H64Q80 66 80 52Q80 40 66 40H42" fill="none" stroke-width="17"/>
      <path d="M14 82Q14 66 32 66H64Q80 66 80 52Q80 40 66 40H42" fill="none" stroke="#9fe38a" stroke-width="11"/>
      <path d="M26 70l4 6M40 66v8M54 66v8M68 64l4 6M76 48l6-2M62 40v-6M50 40v-6" fill="none" stroke="#ffd95a" stroke-width="3"/>
      <ellipse cx="34" cy="38" rx="16" ry="13" fill="#9fe38a"/>
      <path d="M18 40H10M10 40l-4-3M10 40l-4 3" fill="none" stroke="#ff5a6e" stroke-width="2.4"/>
      ${eyes(30, 40, 33, 2.6)}${cheek(38, 44, 3)}`,

    cocodrilo: `
      <path d="M4 84q11-6 22 0t22 0 22 0 22 0" fill="none" stroke="#9fd3ff" stroke-width="4"/>
      <path d="M74 66Q90 70 96 60Q92 76 74 76Z" fill="#7fcf86"/>
      <path d="M30 76v6M60 76v6" fill="none" stroke-width="6"/>
      <ellipse cx="54" cy="66" rx="24" ry="12" fill="#7fcf86"/>
      <path d="M40 56l4-6 4 6 4-6 4 6 4-6 4 6" fill="#5fb06a" stroke-width="2"/>
      <path d="M36 58Q8 58 6 66Q8 72 36 72Z" fill="#7fcf86"/>
      <path d="M8 66H32" fill="none" stroke-width="2"/>
      <path d="M12 66l3 3 3-3 3 3 3-3 3 3" fill="#fff" stroke-width="1.6"/>
      <circle cx="30" cy="54" r="6" fill="#7fcf86"/><circle cx="40" cy="54" r="6" fill="#7fcf86"/>
      ${eyes(30, 40, 54, 2.4)}<circle cx="10" cy="62" r="1.4" fill="${O}" stroke="none"/>`,

    /* ---------- Familia y casa ---------- */
    bebe: `
      <path d="M20 96Q22 70 50 70Q78 70 80 96Z" fill="#ffd6e4"/>
      <circle cx="50" cy="44" r="26" fill="${SKIN}"/>
      <path d="M48 18q-4 6 4 8" fill="none" stroke="#c98f55" stroke-width="3"/>
      ${eyes(41, 59, 44)}${cheek(36, 54, 4)}${cheek(64, 54, 4)}
      <circle cx="50" cy="60" r="7" fill="#9fd3ff"/><rect x="47" y="64" width="6" height="8" rx="2" fill="#9fd3ff"/>
      <circle cx="50" cy="60" r="2.6" fill="#fff" stroke="none"/>`,

    nino: bust({
      shirt: '#7dbcf0',
      hair: '<path d="M28 44Q26 20 50 20Q74 20 72 44Q66 32 56 32L50 26 44 32Q34 32 28 44Z" fill="#5a4033"/>',
    }),

    nina: bust({
      shirt: '#ff9aa2',
      back: '<path d="M24 40Q12 56 18 70Q26 66 28 52ZM76 40Q88 56 82 70Q74 66 72 52Z" fill="#e3a05a"/><circle cx="22" cy="40" r="5" fill="#ff7b9a"/><circle cx="78" cy="40" r="5" fill="#ff7b9a"/>',
      hair: '<path d="M28 46Q26 20 50 20Q74 20 72 46Q68 30 50 32Q32 30 28 46Z" fill="#e3a05a"/>',
    }),

    abuelo: bust({
      shirt: '#9fe3c4',
      hair: '<path d="M28 44Q26 32 30 30Q32 38 30 46ZM72 44Q74 32 70 30Q68 38 70 46Z" fill="#e1e6f2"/><path d="M40 61Q45 57 50 60Q55 57 60 61Q55 64 50 62Q45 64 40 61Z" fill="#e1e6f2"/>',
      extra: '<circle cx="42" cy="47" r="7" fill="none"/><circle cx="58" cy="47" r="7" fill="none"/><path d="M49 47h2" fill="none"/>',
    }),

    abuela: bust({
      shirt: '#c9a6e8',
      hair: '<path d="M28 46Q26 22 50 22Q74 22 72 46Q70 32 50 32Q30 32 28 46Z" fill="#e1e6f2"/><circle cx="50" cy="18" r="9" fill="#e1e6f2"/>',
      extra: '<circle cx="42" cy="47" r="7" fill="none"/><circle cx="58" cy="47" r="7" fill="none"/><path d="M49 47h2" fill="none"/><g fill="#fff"><circle cx="38" cy="76" r="2.6"/><circle cx="46" cy="79" r="2.6"/><circle cx="54" cy="79" r="2.6"/><circle cx="62" cy="76" r="2.6"/></g>',
    }),

    ducha: `
      ${thick('M20 92V16H50V24', '#c9cdd8', 4)}
      <path d="M36 24H64L60 34H40Z" fill="#c9cdd8"/>
      <path d="M42 42l-4 10M50 42v12M58 42l4 10M40 60l-3 8M50 62v8M60 60l3 8M45 76l-2 6M55 76l2 6" fill="none" stroke="#7dbcf0" stroke-width="3"/>
      <ellipse cx="54" cy="92" rx="34" ry="5" fill="#bfe3ff"/>`,

    peine: `
      <rect x="10" y="30" width="80" height="20" rx="8" fill="#ffb3c7"/>
      <path d="M18 50v32M26 50v32M34 50v32M42 50v32M50 50v32M58 50v32M66 50v32M74 50v32M82 50v32" fill="none" stroke-width="6"/>
      <path d="M18 50v32M26 50v32M34 50v32M42 50v32M50 50v32M58 50v32M66 50v32M74 50v32M82 50v32" fill="none" stroke="#ffb3c7" stroke-width="2"/>
      ${shine(30, 36, 10, 2.4)}`,

    cuadro: `
      <path d="M50 6 30 22M50 6 70 22" fill="none" stroke-width="2"/><circle cx="50" cy="6" r="3" fill="${O}"/>
      <rect x="12" y="22" width="76" height="62" rx="4" fill="#e2a96e"/>
      <rect x="20" y="30" width="60" height="46" fill="#bfe3ff"/>
      <path d="M20 76 40 50 54 66 64 56 80 76Z" fill="#8fdc8a"/>
      <circle cx="66" cy="42" r="6" fill="#ffd95a"/>`,

    espejo: `
      <rect x="42" y="78" width="16" height="8" fill="#c98f55"/>
      <ellipse cx="50" cy="90" rx="22" ry="5" fill="#c98f55"/>
      <ellipse cx="50" cy="44" rx="30" ry="36" fill="#ffb3c7"/>
      <ellipse cx="50" cy="44" rx="23" ry="29" fill="#dff4ff"/>
      <path d="M36 30 46 20M36 42 56 22" fill="none" stroke="#fff" stroke-width="4"/>`,

    escoba: `
      ${thick('M70 6 46 60', '#e2a96e', 5)}
      <path d="M40 54 56 62 50 70 26 58Z" fill="#ff9aa2"/>
      <path d="M26 58 50 70 40 94 6 80Z" fill="#ffe08a"/>
      <path d="M16 70 10 82M24 74l-6 13M32 78l-6 13M40 82l-4 10" fill="none" stroke="#e8b45a" stroke-width="2"/>`,

    toalla: `
      ${thick('M10 18H90', '#c9cdd8', 4)}
      <path d="M22 18H78V84Q78 90 72 90H28Q22 90 22 84Z" fill="#9fe3c4"/>
      <path d="M22 70H78M22 76H78" fill="none" stroke="#fff" stroke-width="3"/>
      <path d="M22 18Q50 30 78 18" fill="none"/>
      <path d="M28 92v4M36 92v4M44 92v4M52 92v4M60 92v4M68 92v4" fill="none" stroke-width="2"/>`,

    cepillo: `
      <path d="M10 78 62 40" fill="none" stroke-width="11"/>
      <path d="M10 78 62 40" fill="none" stroke="#7dbcf0" stroke-width="6"/>
      <rect x="56" y="30" width="34" height="14" rx="6" fill="#7dbcf0" transform="rotate(-36 73 37)"/>
      <path d="M58 26 54 18M64 22 60 14M70 18 66 10M76 14 72 6M82 10 78 2" fill="none" stroke-width="5.5"/>
      <path d="M58 26 54 18M64 22 60 14M70 18 66 10M76 14 72 6M82 10 78 2" fill="none" stroke="#fff" stroke-width="2.5"/>
      <g fill="#fff" stroke="#bfe3ff" stroke-width="1.6"><circle cx="34" cy="28" r="6"/><circle cx="22" cy="40" r="3.5"/><circle cx="40" cy="14" r="3"/></g>`,

    banera: `
      <g fill="#fff" stroke="#bfe3ff" stroke-width="2"><circle cx="36" cy="30" r="8"/><circle cx="52" cy="22" r="6"/><circle cx="64" cy="32" r="9"/><circle cx="26" cy="40" r="6"/></g>
      ${thick('M82 44V22Q82 14 74 16', '#c9cdd8', 3)}
      <path d="M10 46H90V60Q90 80 66 80H34Q10 80 10 60Z" fill="#fff"/>
      <path d="M14 52Q50 46 86 52" fill="none" stroke="#9fd3ff" stroke-width="5"/>
      <path d="M24 80l-4 10M76 80l4 10" fill="none" stroke-width="4"/>
      <path d="M40 44q-2-8 6-8q6 0 4 8Z" fill="#ffe066"/><path d="M38 40l-4 1" fill="none" stroke="#ffa94d" stroke-width="3"/>`,

    armario: `
      <rect x="16" y="8" width="68" height="80" rx="5" fill="#e2a96e"/>
      <path d="M50 8v80" fill="none"/>
      <rect x="22" y="14" width="22" height="66" rx="3" fill="#ffd2a1" stroke-width="2"/>
      <rect x="56" y="14" width="22" height="66" rx="3" fill="#ffd2a1" stroke-width="2"/>
      <circle cx="45" cy="48" r="2.6" fill="${O}"/><circle cx="55" cy="48" r="2.6" fill="${O}"/>
      <path d="M22 88v6M78 88v6" fill="none" stroke-width="4"/>`,

    alfombra: `
      <path d="M8 62 26 38H92L74 62Z" fill="#ff9aa2"/>
      <path d="M8 62 74 62 74 70 8 70Z" fill="#f48aa6"/>
      <path d="M74 62 92 38V46L74 70Z" fill="#f48aa6"/>
      <path d="M22 54 32 44H78L68 54Z" fill="#ffd95a" stroke-width="2"/>
      <path d="M40 49h20" fill="none" stroke="#ff9aa2" stroke-width="3"/>
      <path d="M10 70v6M18 70v6M26 70v6M34 70v6M42 70v6M50 70v6M58 70v6M66 70v6M74 70v6" fill="none" stroke-width="2"/>`,

    almohada: `
      <path d="M12 30Q10 20 22 22Q50 28 78 22Q90 20 88 30Q84 50 88 70Q90 80 78 78Q50 72 22 78Q10 80 12 70Q16 50 12 30Z" fill="#fff"/>
      <path d="M20 26q-6-4-8-8M80 26q6-4 8-8M20 74q-6 4-8 8M80 74q6 4 8 8" fill="none" stroke-width="2"/>
      <path d="M40 52q4 3 8 0M52 52q4 3 8 0" fill="none"/>${smile(50, 60, 3)}
      <path d="M70 34l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z" fill="#ffe680" stroke-width="1.6"/>`,

    telefono: `
      <rect x="26" y="8" width="48" height="84" rx="10" fill="#b8a6ff"/>
      <rect x="31" y="18" width="38" height="60" rx="4" fill="#dff4ff"/>
      <circle cx="50" cy="85" r="3.5" fill="#fff"/>
      <path d="M44 13h12" fill="none" stroke-width="2"/>
      <g fill="#fff" stroke-width="1.6"><rect x="35" y="24" width="12" height="12" rx="3"/><rect x="53" y="24" width="12" height="12" rx="3"/><rect x="35" y="42" width="12" height="12" rx="3"/><rect x="53" y="42" width="12" height="12" rx="3"/></g>
      <rect x="35" y="60" width="30" height="12" rx="4" fill="#8fdc8a" stroke-width="1.6"/>`,

    /* ---------- El cuerpo ---------- */
    ojo: bigFace('ojo'),
    nariz: bigFace('nariz'),
    boca: bigFace('boca'),
    oreja: bigFace('oreja'),
    pelo: bigFace('pelo'),
    cara: bigFace('cara'),
    diente: bigFace('diente'),
    lengua: bigFace('lengua'),
    brazo: kid('brazo'),
    pierna: kid('pierna'),
    rodilla: kid('rodilla'),
    barriga: kid('barriga'),

    mano: `
      <path d="M30 92V60L18 44Q14 36 22 34Q28 34 34 44V20Q34 12 41 12Q48 12 48 20V12Q48 4 55 4Q62 4 62 12V20Q62 14 68 14Q75 14 75 22V30Q76 24 82 26Q88 28 86 36L78 70Q74 86 66 92Z" fill="${SKIN}"/>
      <path d="M48 20V46M62 20V46M75 30V48" fill="none" stroke-width="2"/>
      ${eyes(46, 62, 66, 2.6)}${smile(54, 74, 4)}${cheek(40, 74, 3)}${cheek(68, 74, 3)}`,

    dedo: `
      <path d="M34 92V64Q30 54 36 50Q42 48 44 52V20Q44 12 50 12Q56 12 56 20V48Q60 44 66 46Q70 48 70 54Q74 50 78 54Q82 58 80 64L74 84Q70 92 62 92Z" fill="${SKIN}"/>
      <path d="M47 16Q50 14 53 16Q53 22 50 22Q47 22 47 16Z" fill="#fff" stroke-width="1.6"/>
      <path d="M56 50v12M70 54v10" fill="none" stroke-width="2"/>${glow(50, 22, 14)}`,
  });
})(window.App);
