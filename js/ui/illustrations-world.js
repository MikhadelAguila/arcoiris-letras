/*
 * Ilustraciones: ropa, transporte, naturaleza y cole (mismo estilo pegatina).
 */
(function (App) {
  'use strict';

  const { O, eyes, cheek, smile, shine, thick } = App.art.kit;
  const face = (x1, x2, y, sy, r) => eyes(x1, x2, y, r) + smile((x1 + x2) / 2, sy, 3.5) + cheek(x1 - 5, sy - 2, 3) + cheek(x2 + 5, sy - 2, 3);
  const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5a4e66"/><circle cx="${x}" cy="${y}" r="${r * 0.4}" fill="#e1e6f2" stroke="none"/>`;
  const road = '<path d="M4 90h92" fill="none" stroke="#cdbfe0" stroke-width="3"/>';
  const sea = (y) => `<path d="M4 ${y}q11-6 22 0t22 0 22 0 22 0" fill="none" stroke="#9fd3ff" stroke-width="4"/>`;

  App.art.add({
    /* ---------- Ropa ---------- */
    bota: `
      <path d="M30 10H62V58Q82 60 88 74V86H18V20Q18 10 30 10Z" fill="#ffd95a"/>
      <path d="M18 86H88" fill="none" stroke-width="8"/>
      <path d="M18 86H88" fill="none" stroke="#e8b45a" stroke-width="4"/>
      <path d="M18 22H62" fill="none" stroke="#fff" stroke-width="4"/>
      ${shine(28, 44, 3, 10)}`,

    gafas: `
      <path d="M10 44 4 30M90 44l6-14" fill="none" stroke-width="4"/>
      <circle cx="28" cy="52" r="18" fill="#dff4ff"/><circle cx="72" cy="52" r="18" fill="#dff4ff"/>
      <circle cx="28" cy="52" r="18" fill="none" stroke-width="5"/><circle cx="72" cy="52" r="18" fill="none" stroke-width="5"/>
      <circle cx="28" cy="52" r="18" fill="none" stroke="#ff7b9a" stroke-width="2"/><circle cx="72" cy="52" r="18" fill="none" stroke="#ff7b9a" stroke-width="2"/>
      <path d="M46 50Q50 44 54 50" fill="none" stroke-width="4"/>
      <path d="M20 46 28 40M64 46l8-6" fill="none" stroke="#fff" stroke-width="3"/>`,

    falda: `
      <rect x="30" y="14" width="40" height="12" rx="4" fill="#ff7b9a"/>
      <path d="M30 26H70L88 82Q50 92 12 82Z" fill="#ffb3c7"/>
      <path d="M40 26 34 86M50 26V88M60 26l6 60" fill="none" stroke="#ff8fab" stroke-width="2"/>
      <g fill="#fff" stroke="none"><circle cx="26" cy="70" r="3"/><circle cx="44" cy="58" r="3"/><circle cx="62" cy="72" r="3"/><circle cx="74" cy="56" r="3"/><circle cx="52" cy="40" r="3"/></g>`,

    guante: `
      <path d="M30 92V78H70V92Z" fill="#7fb5ff"/>
      <path d="M30 80V50L14 40Q8 34 14 28Q20 26 26 32L32 38V18Q32 12 38 12Q44 12 44 18V12Q44 6 50 6Q56 6 56 12V16Q56 10 62 10Q68 10 68 16V22Q68 16 73 17Q78 18 78 24V58Q78 74 70 80Z" fill="#9fd3ff"/>
      <path d="M44 18V40M56 14V40M68 20V42" fill="none" stroke-width="2"/>
      <path d="M32 86H70" fill="none" stroke="#fff" stroke-width="3"/>`,

    abrigo: `
      <path d="M36 10 50 22 64 10 86 20 92 72 80 74 76 46V92H24V46L20 74 8 72 14 20Z" fill="#c98f55"/>
      <path d="M36 10 50 30 64 10" fill="#e2a96e"/>
      <path d="M50 30V92" fill="none" stroke-width="2"/>
      <g fill="#ffd95a"><circle cx="56" cy="44" r="3"/><circle cx="56" cy="60" r="3"/><circle cx="56" cy="76" r="3"/></g>
      <path d="M28 64h12M60 64h12" fill="none" stroke-width="2"/>`,

    pijama: `
      <path d="M36 6 50 14 64 6 84 14 80 32 70 30V52H30V30L20 32 16 14Z" fill="#c9e6ff"/>
      <path d="M30 52H70L72 94H54L50 66 46 94H28Z" fill="#c9e6ff"/>
      <path d="M30 52H70" fill="none"/>
      <g fill="#ffd95a" stroke="none"><path d="M42 28l1.5 3 3 .5-2 2 .5 3-3-1.5-3 1.5.5-3-2-2 3-.5z"/><path d="M58 40l1.5 3 3 .5-2 2 .5 3-3-1.5-3 1.5.5-3-2-2 3-.5z"/><path d="M38 70l1.5 3 3 .5-2 2 .5 3-3-1.5-3 1.5.5-3-2-2 3-.5z"/><path d="M62 78l1.5 3 3 .5-2 2 .5 3-3-1.5-3 1.5.5-3-2-2 3-.5z"/></g>
      <path d="M60 22a6 6 0 1 0 6 8a5 5 0 1 1-6-8Z" fill="#fff1a8" stroke-width="1.6"/>`,

    corona: `
      <path d="M12 76 8 26 30 46 50 16 70 46 92 26 88 76Z" fill="#ffd95a"/>
      <rect x="12" y="72" width="76" height="14" rx="4" fill="#f2c53b"/>
      <circle cx="8" cy="24" r="5" fill="#ff7b9a"/><circle cx="50" cy="14" r="5" fill="#9fd3ff"/><circle cx="92" cy="24" r="5" fill="#ff7b9a"/>
      <circle cx="30" cy="79" r="3.5" fill="#ff5a6e"/><circle cx="50" cy="79" r="3.5" fill="#7fb5ff"/><circle cx="70" cy="79" r="3.5" fill="#8fdc8a"/>
      ${shine(26, 56, 3, 7)}`,

    bufanda: `
      <path d="M14 28Q50 14 86 28V44Q50 32 14 44Z" fill="#ff7b7b"/>
      <path d="M56 38H76V86H56Z" fill="#ff7b7b"/>
      <path d="M26 30v10M40 26v10M70 28v10M56 52H76M56 68H76" fill="none" stroke="#fff" stroke-width="4"/>
      <path d="M58 86v8M64 86v8M70 86v8M76 86v8" fill="none" stroke-width="2.4"/>`,

    vestido: `
      <path d="M38 8 36 24H64L62 8" fill="none" stroke-width="4"/>
      <path d="M36 22H64L62 46H38Z" fill="#b8a6ff"/>
      <path d="M38 46H62L86 90Q50 98 14 90Z" fill="#cfc2ff"/>
      <path d="M38 46H62" fill="none" stroke-width="5"/>
      <path d="M38 46H62" fill="none" stroke="#ffd95a" stroke-width="2.4"/>
      <path d="M18 84Q24 78 30 84T42 84 54 84 66 84 82 84" fill="none" stroke="#fff" stroke-width="3"/>
      <path d="M44 32l6 4 6-4v8l-6-4-6 4Z" fill="#ff7b9a" stroke-width="1.8"/>`,

    calcetin: `
      <path d="M32 8H62V56Q62 62 68 64L82 70Q92 74 88 84Q84 94 72 90L42 80Q30 76 30 64Z" fill="#fff"/>
      <path d="M32 8H62V20H32Z" fill="#ff7b9a"/>
      <path d="M31 34H62M31 46H62" fill="none" stroke="#7fb5ff" stroke-width="5"/>
      <path d="M72 70Q86 72 88 84Q84 94 72 90Z" fill="#ff7b9a"/>`,

    pantalon: `
      <rect x="22" y="8" width="56" height="12" rx="3" fill="#5a95e6"/>
      <path d="M22 20H78L82 92H58L50 40 42 92H18Z" fill="#7fb5ff"/>
      <path d="M50 20V40" fill="none" stroke-width="2"/>
      <path d="M30 26q6 6 12 0M58 26q6 6 12 0" fill="none" stroke-width="2"/>
      <path d="M18 84H42M58 84H82" fill="none" stroke="#5a95e6" stroke-width="4"/>
      <circle cx="50" cy="14" r="2.4" fill="#ffd95a"/>`,

    chaqueta: `
      <path d="M36 10 50 18 64 10 86 20 90 70 78 72 76 46V90H24V46L22 72 10 70 14 20Z" fill="#8fdc8a"/>
      <path d="M38 10Q50 0 62 10L50 18Z" fill="#7fcf86"/>
      <path d="M50 18V90" fill="none" stroke-width="3"/>
      <path d="M50 18V90" fill="none" stroke="#ffd95a" stroke-width="1.4"/>
      <rect x="28" y="58" width="14" height="12" rx="3" fill="#7fcf86"/><rect x="58" y="58" width="14" height="12" rx="3" fill="#7fcf86"/>
      <path d="M10 66l12 2M90 66l-12 2" fill="none" stroke="#fff" stroke-width="3"/>`,

    sombrero: `
      <ellipse cx="50" cy="66" rx="44" ry="14" fill="#ffe08a"/>
      <path d="M28 64Q26 26 50 24Q74 26 72 64Q50 70 28 64Z" fill="#ffe08a"/>
      <path d="M28 54Q50 60 72 54L72 62Q50 68 28 62Z" fill="#ff7b9a"/>
      <circle cx="68" cy="56" r="6" fill="#fff"/><circle cx="68" cy="56" r="2.4" fill="#ffd95a" stroke="none"/>
      <path d="M36 36q6-4 12-4" fill="none" stroke="#fff" stroke-width="3"/>`,

    zapatilla: `
      <path d="M10 76H90Q94 84 86 88H14Q6 84 10 76Z" fill="#fff"/>
      <path d="M12 76Q10 48 28 44L50 40Q60 40 64 50Q74 58 88 62Q94 68 90 76Z" fill="#7fb5ff"/>
      <path d="M38 46l6 8M46 44l6 8M54 44l5 8" fill="none" stroke="#fff" stroke-width="3"/>
      <path d="M14 64Q40 56 72 62" fill="none" stroke="#ffd95a" stroke-width="4"/>
      <path d="M10 80H90" fill="none" stroke-width="2"/>`,

    /* ---------- Transporte ---------- */
    moto: `
      ${road}
      ${wheel(22, 72, 14)}${wheel(78, 72, 14)}
      <path d="M22 72 40 50H62L78 72" fill="none" stroke-width="5"/>
      <path d="M30 56Q40 42 60 44Q70 46 72 56H48Z" fill="#ff7b7b"/>
      <path d="M38 46H54" fill="none" stroke-width="6"/>
      <path d="M62 44 68 28H78" fill="none" stroke-width="4"/>
      <circle cx="80" cy="34" r="4" fill="#fff1a8"/>`,

    taxi: `
      ${road}
      <rect x="40" y="16" width="20" height="8" rx="2" fill="#fff"/>
      <path d="M26 44 34 24H66L76 44Z" fill="#bfe3ff"/>
      <path d="M50 24v20" fill="none"/>
      <path d="M8 62Q8 44 22 44H80Q92 44 92 58V74H8Z" fill="#ffd23f"/>
      <path d="M10 56H90" fill="none" stroke-width="5"/>
      <path d="M10 56H90" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>
      ${wheel(28, 76, 10)}${wheel(72, 76, 10)}`,

    canoa: `
      ${sea(84)}
      <path d="M6 58Q50 70 94 58Q86 80 50 80Q14 80 6 58Z" fill="#ff9a6b"/>
      <path d="M12 62Q50 72 88 62" fill="none" stroke="#fff" stroke-width="3"/>
      <circle cx="44" cy="40" r="8" fill="#ffdcc4"/>
      <path d="M36 62Q36 50 44 50Q52 50 52 62Z" fill="#ffd95a"/>
      <path d="M64 30 28 74" fill="none" stroke-width="4"/>
      <ellipse cx="26" cy="77" rx="4" ry="8" fill="#c98f55" transform="rotate(40 26 77)"/>
      ${eyes(41, 47, 39, 1.6)}`,

    avion: `
      <path d="M44 48 30 18H40L64 46Z" fill="#9fd3ff"/>
      <path d="M44 56 30 86H40L64 58Z" fill="#9fd3ff"/>
      <path d="M10 44 4 30H12L22 44Z" fill="#9fd3ff"/>
      <path d="M8 52Q8 42 22 42H80Q96 42 96 52Q96 62 80 62H22Q8 62 8 52Z" fill="#fff"/>
      <path d="M80 42Q90 44 94 50H82Z" fill="#bfe3ff"/>
      <g fill="#bfe3ff" stroke-width="1.6"><circle cx="34" cy="50" r="3"/><circle cx="46" cy="50" r="3"/><circle cx="58" cy="50" r="3"/><circle cx="70" cy="50" r="3"/></g>
      <path d="M20 58H88" fill="none" stroke="#ff7b9a" stroke-width="3"/>`,

    camion: `
      ${road}
      <rect x="6" y="26" width="56" height="48" rx="4" fill="#ffd95a"/>
      <path d="M62 40H80L92 56V74H62Z" fill="#ff7b7b"/>
      <path d="M66 44H78L86 56H66Z" fill="#bfe3ff"/>
      <path d="M14 36v30M24 36v30M34 36v30M44 36v30M54 36v30" fill="none" stroke="#f2c53b" stroke-width="2"/>
      ${wheel(22, 78, 9)}${wheel(46, 78, 9)}${wheel(78, 78, 9)}`,

    cohete: `
      <path d="M40 76Q50 100 60 76Z" fill="#ffa94d"/><path d="M44 76Q50 90 56 76Z" fill="#ffe066" stroke="none"/>
      <path d="M34 56 20 76 36 72ZM66 56 80 76 64 72Z" fill="#ff7b7b"/>
      <path d="M50 6Q72 22 68 60L64 76H36L32 60Q28 22 50 6Z" fill="#fff"/>
      <path d="M50 6Q60 12 64 22H36Q40 12 50 6Z" fill="#ff7b7b"/>
      <circle cx="50" cy="42" r="9" fill="#9fd3ff"/>
      ${shine(47, 39, 2.4, 3)}
      <path d="M50 64v12" fill="none" stroke="#ff7b7b" stroke-width="3"/>`,

    tractor: `
      <path d="M4 90h92" fill="none" stroke="#8fdc8a" stroke-width="4"/>
      <path d="M42 54V22H72L78 54Z" fill="#7fcf86"/>
      <path d="M48 28H68L72 50H48Z" fill="#bfe3ff"/>
      <rect x="10" y="50" width="76" height="20" rx="4" fill="#7fcf86"/>
      <path d="M20 50V36" fill="none" stroke-width="5"/>
      <circle cx="68" cy="72" r="20" fill="#5a4e66"/><circle cx="68" cy="72" r="8" fill="#ffd95a"/>
      <circle cx="22" cy="78" r="12" fill="#5a4e66"/><circle cx="22" cy="78" r="5" fill="#ffd95a"/>`,

    velero: `
      ${sea(86)}
      ${thick('M50 70V8', '#c98f55', 3)}
      <path d="M53 10 88 62H53Z" fill="#fff"/>
      <path d="M47 18 18 62H47Z" fill="#9fd3ff"/>
      <path d="M53 26 72 52" fill="none" stroke="#ffd95a" stroke-width="4"/>
      <path d="M8 68H92L80 82H20Z" fill="#ffd95a"/>`,

    autobus: `
      ${road}
      <rect x="6" y="20" width="88" height="56" rx="10" fill="#ffb84d"/>
      <g fill="#bfe3ff" stroke-width="2"><rect x="14" y="28" width="16" height="18" rx="3"/><rect x="34" y="28" width="16" height="18" rx="3"/><rect x="54" y="28" width="16" height="18" rx="3"/><rect x="74" y="28" width="14" height="24" rx="3"/></g>
      <path d="M6 56H94" fill="none" stroke="#fff" stroke-width="4"/>
      <circle cx="88" cy="66" r="3" fill="#fff1a8"/>
      ${wheel(26, 78, 9)}${wheel(74, 78, 9)}`,

    semaforo: `
      <rect x="44" y="70" width="12" height="24" fill="#5a4e66"/>
      <rect x="28" y="4" width="44" height="70" rx="10" fill="#5a4e66"/>
      <circle cx="50" cy="20" r="9" fill="#ff5a6e"/><circle cx="50" cy="40" r="9" fill="#ffd23f"/><circle cx="50" cy="60" r="9" fill="#7fd08a"/>
      ${shine(47, 17, 2.4, 2)}${shine(47, 37, 2.4, 2)}${shine(47, 57, 2.4, 2)}`,

    submarino: `
      <path d="M4 20q11-6 22 0t22 0 22 0 22 0" fill="none" stroke="#9fd3ff" stroke-width="4"/>
      <path d="M44 42V30H62V42" fill="#ffd95a"/><path d="M58 30V22H66" fill="none" stroke-width="3"/>
      <path d="M84 60 96 48V72Z" fill="#ffb84d"/>
      <ellipse cx="48" cy="60" rx="40" ry="20" fill="#ffd95a"/>
      <g fill="#bfe3ff"><circle cx="30" cy="60" r="6"/><circle cx="48" cy="60" r="6"/><circle cx="66" cy="60" r="6"/></g>
      <g fill="#fff" stroke="#bfe3ff" stroke-width="1.6"><circle cx="14" cy="38" r="3"/><circle cx="20" cy="30" r="2"/></g>`,

    /* ---------- Naturaleza ---------- */
    ola: `
      <path d="M4 92V60Q20 30 50 26Q80 24 90 44Q92 56 80 58Q72 58 72 50Q72 42 64 44Q54 48 56 62Q58 76 80 78H96V92Z" fill="#7fb5ff"/>
      <path d="M90 44Q92 56 80 58Q72 58 72 50Q72 42 64 44" fill="none" stroke="#fff" stroke-width="4"/>
      <path d="M14 70Q30 46 52 40" fill="none" stroke="#bfe3ff" stroke-width="4"/>
      <g fill="#fff" stroke="none"><circle cx="86" cy="36" r="3"/><circle cx="94" cy="44" r="2.4"/><circle cx="78" cy="32" r="2"/></g>`,

    rio: `
      <rect x="4" y="8" width="92" height="84" rx="10" fill="#a8e6a1"/>
      <path d="M40 8Q20 30 46 48Q72 64 50 92H76Q94 62 66 44Q44 28 62 8Z" fill="#9fd3ff"/>
      <path d="M50 20q-6 8 2 14M58 56q8 8 2 16" fill="none" stroke="#fff" stroke-width="3"/>
      <g fill="#7fcf86"><circle cx="18" cy="26" r="7"/><circle cx="20" cy="70" r="8"/><circle cx="84" cy="26" r="7"/></g>
      <path d="M86 70l2-6 2 6" fill="#ffb3c7" stroke-width="1.6"/>`,

    hoja: `
      <path d="M14 86Q8 40 40 22Q66 8 90 12Q94 42 76 66Q56 90 14 86Z" fill="#8fdc8a"/>
      <path d="M14 86Q46 54 86 16M40 58 34 34M52 46l-4-22M60 38 62 20M30 70 56 66M44 56l24-2" fill="none" stroke="#5fb06a" stroke-width="2.4"/>
      ${shine(56, 28, 6, 3)}`,

    lago: `
      <path d="M4 52 24 26 40 46 58 18 82 50Z" fill="#c9cdd8"/>
      <path d="M58 18 50 30 58 28 64 32Z" fill="#fff"/>
      <path d="M4 50H96V92H4Z" fill="#a8e6a1"/>
      <ellipse cx="50" cy="70" rx="40" ry="16" fill="#7fb5ff"/>
      <path d="M30 66h14M56 74h16" fill="none" stroke="#fff" stroke-width="3"/>
      <path d="M12 84V64M16 84V68M88 84V62M84 84V68" fill="none" stroke="#5fb06a" stroke-width="3"/>
      <ellipse cx="12" cy="62" rx="2.4" ry="5" fill="#a0694a"/><ellipse cx="88" cy="60" rx="2.4" ry="5" fill="#a0694a"/>`,

    rayo: `
      <path d="M58 4 22 54H46L36 96 80 38H54Z" fill="#ffd95a"/>
      ${shine(50, 20, 3, 8)}
      ${eyes(46, 56, 46, 2.4)}`,

    nieve: `
      <path d="M4 92Q20 74 40 80Q60 70 96 84V96H4Z" fill="#fff"/>
      <g fill="none" stroke="#7fb5ff" stroke-width="4">
        <path d="M50 8V64M26 22 74 50M26 50 74 22"/>
        <path d="M44 14 50 20 56 14M44 58 50 52 56 58M24 30l8-2-2-8M76 42l-8 2 2 8M24 42l8 2-2 8M76 30l-8-2 2-8"/>
      </g>
      <circle cx="50" cy="36" r="5" fill="#fff"/>
      <g fill="#fff" stroke="#bfe3ff" stroke-width="1.6"><circle cx="12" cy="20" r="3"/><circle cx="88" cy="14" r="3"/><circle cx="86" cy="66" r="2.6"/><circle cx="14" cy="64" r="2.6"/></g>`,

    playa: `
      <rect x="4" y="4" width="92" height="92" rx="10" fill="#bfe3ff"/>
      <circle cx="78" cy="20" r="9" fill="#ffe066"/>
      <path d="M4 50H96V66H4Z" fill="#7fb5ff" stroke="none"/>
      <path d="M4 62Q50 52 96 66V86Q96 96 86 96H14Q4 96 4 86Z" fill="#ffe3a3"/>
      ${thick('M34 80 44 34', '#fff', 2)}
      <path d="M20 40Q40 16 66 36Q52 30 44 34Q36 30 20 40Z" fill="#ff7b7b"/>
      <path d="M58 84Q62 74 72 78Q78 86 70 88Z" fill="#ff9aa2" stroke-width="2"/>`,

    cueva: `
      <path d="M4 92Q8 40 30 26Q50 10 72 24Q94 40 96 92Z" fill="#b8b0c8"/>
      <path d="M30 92Q30 54 50 52Q70 54 70 92Z" fill="#4b3f5c"/>
      <path d="M18 50q6-6 12-2M70 36q6-4 12 2M80 64q4-4 8 0" fill="none" stroke="#9a92ad" stroke-width="2.4"/>
      <circle cx="44" cy="70" r="3" fill="#fff" stroke="none"/><circle cx="56" cy="70" r="3" fill="#fff" stroke="none"/>
      <path d="M4 92h92" fill="none" stroke="#8fdc8a" stroke-width="4"/>`,

    arena: `
      <path d="M6 84Q14 50 50 46Q86 50 94 84Z" fill="#ffe3a3"/>
      <g fill="#e8c27a" stroke="none"><circle cx="30" cy="70" r="1.8"/><circle cx="44" cy="60" r="1.8"/><circle cx="62" cy="66" r="1.8"/><circle cx="74" cy="76" r="1.8"/><circle cx="52" cy="76" r="1.8"/><circle cx="20" cy="80" r="1.8"/></g>
      <path d="M4 86h92" fill="none" stroke-width="3"/>
      <path d="M58 46Q58 30 66 22" fill="none" stroke-width="3"/>
      <path d="M30 62Q34 54 42 58Q40 66 30 62Z" fill="#ffb3c7" stroke-width="2"/>
      <path d="M64 18 80 14 72 28Z" fill="#ff7b7b"/>`,

    lluvia: `
      <path d="M22 52Q6 52 8 40Q10 28 24 30Q26 12 46 12Q62 12 66 26Q86 24 88 40Q88 52 72 52Z" fill="#c9d6ef"/>
      <g fill="#7fb5ff">
        <path d="M26 58q-7 10-7 14a7 7 0 0 0 14 0q0-4-7-14Z"/><path d="M50 62q-7 10-7 14a7 7 0 0 0 14 0q0-4-7-14Z"/><path d="M74 58q-7 10-7 14a7 7 0 0 0 14 0q0-4-7-14Z"/><path d="M38 78q-7 10-7 14a7 7 0 0 0 14 0q0-4-7-14Z"/><path d="M62 80q-7 10-7 14a7 7 0 0 0 14 0q0-4-7-14Z"/>
      </g>
      ${eyes(42, 58, 36, 2.4)}${smile(50, 42, 3)}`,

    piedra: `
      <path d="M10 80Q6 56 22 44Q36 28 56 32Q80 34 88 56Q94 74 84 82Q50 90 10 80Z" fill="#b8b0c8"/>
      <path d="M26 52q8-6 14-2M66 46q8 0 10 8" fill="none" stroke="#9a92ad" stroke-width="2.4"/>
      ${shine(36, 42, 6, 3)}
      ${face(42, 60, 62, 70, 2.6)}
      <path d="M4 84h92" fill="none" stroke="#8fdc8a" stroke-width="4"/>`,

    cactus: `
      <path d="M30 76H70L66 94H34Z" fill="#ff9a6b"/>
      <path d="M38 76V20Q38 10 50 10Q62 10 62 20V76Z" fill="#7fcf86"/>
      <path d="M38 52H26Q18 52 18 42V32Q18 26 24 26Q30 26 30 32V40H38Z" fill="#7fcf86"/>
      <path d="M62 44H72Q80 44 80 34V26Q80 20 74 20Q68 20 68 26V32H62Z" fill="#7fcf86"/>
      <path d="M44 24h2M54 30h2M44 60h2M56 64h2" fill="none" stroke-width="2"/>
      <circle cx="50" cy="8" r="5" fill="#ff7b9a"/>
      ${eyes(45, 55, 40, 2.4)}${smile(50, 47, 3)}`,

    volcan: `
      <path d="M38 22Q30 8 42 6Q50 0 58 6Q70 6 64 20" fill="#c9cdd8"/>
      <path d="M4 92 36 28H64L96 92Z" fill="#b58a63"/>
      <path d="M36 28H64L58 40 54 34 50 46 46 36 42 42Z" fill="#ff7b5a"/>
      <path d="M50 46Q46 60 52 68M42 42Q36 52 40 58" fill="none" stroke="#ff7b5a" stroke-width="4"/>
      <path d="M4 92h92" fill="none" stroke="#8fdc8a" stroke-width="4"/>`,

    estrella: `
      <path d="M50 6 62 34 92 37 69 57 76 88 50 72 24 88 31 57 8 37 38 34Z" fill="#ffd95a"/>
      ${face(42, 58, 50, 58, 2.8)}`,

    montana: `
      <path d="M2 92 34 30 52 56 66 36 98 92Z" fill="#a8b8d8"/>
      <path d="M34 30 24 50 32 46 38 52 44 44Z" fill="#fff"/>
      <path d="M66 36 58 50 64 48 70 52 74 48Z" fill="#fff"/>
      <path d="M2 92 30 70 46 82 62 68 98 92Z" fill="#8fdc8a"/>
      <circle cx="84" cy="18" r="8" fill="#ffe066"/>`,

    arcoiris: `
      <g fill="none" stroke-width="7">
        <path d="M8 76a42 42 0 0 1 84 0" stroke="#ff7b7b"/><path d="M15 76a35 35 0 0 1 70 0" stroke="#ffb84d"/>
        <path d="M22 76a28 28 0 0 1 56 0" stroke="#ffe066"/><path d="M29 76a21 21 0 0 1 42 0" stroke="#7fd08a"/>
        <path d="M36 76a14 14 0 0 1 28 0" stroke="#7fb5ff"/>
      </g>
      <g fill="#fff"><circle cx="14" cy="78" r="8"/><circle cx="24" cy="80" r="7"/><circle cx="86" cy="78" r="8"/><circle cx="76" cy="80" r="7"/></g>`,

    /* ---------- Cole y más cosas ---------- */
    tiza: `
      <rect x="8" y="64" width="84" height="22" rx="4" fill="#7fcf86"/>
      <rect x="22" y="22" width="14" height="44" rx="4" fill="#fff" transform="rotate(-12 29 44)"/>
      <rect x="44" y="16" width="14" height="50" rx="4" fill="#ffb3c7"/>
      <rect x="64" y="24" width="14" height="42" rx="4" fill="#bfe3ff" transform="rotate(12 71 45)"/>
      <path d="M18 76h20M50 76h10" fill="none" stroke="#fff" stroke-width="3"/>`,

    regla: `
      <rect x="6" y="36" width="88" height="28" rx="4" fill="#ffd95a" transform="rotate(-20 50 50)"/>
      <g transform="rotate(-20 50 50)" fill="none" stroke-width="2"><path d="M14 36v10M22 36v6M30 36v10M38 36v6M46 36v10M54 36v6M62 36v10M70 36v6M78 36v10M86 36v6"/></g>`,

    papel: `
      <path d="M20 8H64L80 24V92H20Z" fill="#fff"/>
      <path d="M64 8V24H80" fill="#e6e1ee"/>
      <circle cx="40" cy="40" r="8" fill="#ffd95a" stroke="none"/>
      <path d="M28 76 42 56 52 68 60 60 72 76Z" fill="#8fdc8a" stroke="none"/>
      <path d="M40 30v-4M40 54v-4M28 40h-4M56 40h-4" fill="none" stroke="#ffd95a" stroke-width="2.4"/>`,

    pincel: `
      <path d="M86 6 50 52" fill="none" stroke-width="10"/>
      <path d="M86 6 50 52" fill="none" stroke="#e2a96e" stroke-width="5"/>
      <path d="M46 46 56 54 50 62 40 54Z" fill="#c9cdd8"/>
      <path d="M40 54Q28 60 22 76Q18 88 10 92Q28 94 40 82Q48 72 50 62Z" fill="#ff7b9a"/>
      <path d="M14 92Q30 88 36 80" fill="none" stroke="#fff" stroke-width="2"/>`,

    regalo: `
      <path d="M50 26Q36 8 28 14Q22 22 50 26Q78 22 72 14Q64 8 50 26Z" fill="#ff7b9a"/>
      <rect x="16" y="26" width="68" height="18" rx="3" fill="#b8a6ff"/>
      <rect x="20" y="44" width="60" height="46" rx="3" fill="#cfc2ff"/>
      <path d="M50 26V90" fill="none" stroke-width="10"/>
      <path d="M50 26V90" fill="none" stroke="#ff7b9a" stroke-width="6"/>
      <g fill="#fff" stroke="none"><circle cx="32" cy="58" r="2.6"/><circle cx="68" cy="74" r="2.6"/><circle cx="34" cy="80" r="2.6"/><circle cx="66" cy="54" r="2.6"/></g>`,

    maleta: `
      <path d="M38 24V14H62V24" fill="none" stroke-width="5"/>
      <rect x="10" y="24" width="80" height="60" rx="8" fill="#ff9a6b"/>
      <path d="M30 24V84M70 24V84" fill="none" stroke-width="6"/>
      <path d="M30 24V84M70 24V84" fill="none" stroke="#c98f55" stroke-width="2.5"/>
      <rect x="40" y="44" width="20" height="14" rx="4" fill="#ffd95a" stroke-width="2"/>
      <circle cx="22" cy="88" r="4" fill="${O}"/><circle cx="78" cy="88" r="4" fill="${O}"/>`,

    puente: `
      ${sea(92)}
      <path d="M4 52H96V62H4Z" fill="#e2a96e"/>
      <path d="M4 62H96V82Q82 82 78 74Q72 64 62 64Q52 64 48 74Q44 82 34 82H30Q28 70 18 66Q10 64 4 70Z" fill="#e2a96e"/>
      <path d="M10 52V36M30 52V36M50 52V36M70 52V36M90 52V36M6 38H94" fill="none" stroke="#c98f55" stroke-width="4"/>
      <path d="M4 52H96" fill="none"/>`,

    pizarra: `
      <rect x="8" y="12" width="84" height="62" rx="4" fill="#c98f55"/>
      <rect x="14" y="18" width="72" height="50" rx="2" fill="#4f8a6a"/>
      <text x="50" y="52" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="#fff" stroke="none">a b c</text>
      <path d="M24 82 14 96M76 82l10 14" fill="none" stroke-width="4"/>
      <rect x="60" y="70" width="12" height="5" rx="2" fill="#fff" stroke-width="1.6"/>`,

    campana: `
      <path d="M50 8V16" fill="none" stroke-width="4"/>
      <circle cx="50" cy="8" r="4" fill="#ffd95a"/>
      <path d="M50 16Q24 16 24 50Q24 66 14 74H86Q76 66 76 50Q76 16 50 16Z" fill="#ffd95a"/>
      <rect x="10" y="72" width="80" height="8" rx="4" fill="#f2c53b"/>
      <circle cx="50" cy="86" r="7" fill="#f2c53b"/>
      ${shine(36, 38, 3, 10)}
      <path d="M10 34Q4 44 8 54M90 34q6 10 2 20" fill="none" stroke="#ffd95a" stroke-width="3"/>`,

    bandera: `
      ${thick('M20 92V8', '#c98f55', 4)}
      <circle cx="20" cy="8" r="4" fill="#ffd95a"/>
      <path d="M22 12Q40 4 56 12Q72 20 90 12V54Q72 62 56 54Q40 46 22 54Z" fill="#7fb5ff"/>
      <path d="M22 26Q40 18 56 26Q72 34 90 26V40Q72 48 56 40Q40 32 22 40Z" fill="#ffd95a" stroke="none"/>
      <path d="M50 22l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#ff7b9a" stroke-width="1.6"/>`,

    castillo: `
      <path d="M50 10V2" fill="none" stroke-width="2"/><path d="M50 2 62 6 50 10Z" fill="#ff7b9a"/>
      <path d="M10 34V26H16V30H22V26H28V34ZM72 34V26H78V30H84V26H90V34Z" fill="#c9cdd8"/>
      <rect x="10" y="34" width="18" height="56" fill="#c9cdd8"/>
      <rect x="72" y="34" width="18" height="56" fill="#c9cdd8"/>
      <path d="M28 44V36H34V40H40V36H46V40H54V36H60V40H66V36H72V44Z" fill="#dfe3ee"/>
      <rect x="28" y="44" width="44" height="46" fill="#dfe3ee"/>
      <path d="M36 44 50 14 64 44Z" fill="#ff9aa2"/>
      <path d="M40 90V72Q40 62 50 62Q60 62 60 72V90Z" fill="#c98f55"/>
      <rect x="16" y="50" width="6" height="10" rx="3" fill="#4b3f5c"/><rect x="78" y="50" width="6" height="10" rx="3" fill="#4b3f5c"/>`,

    cuaderno: `
      <rect x="20" y="8" width="64" height="84" rx="6" fill="#ffb3c7"/>
      <rect x="32" y="22" width="40" height="18" rx="3" fill="#fff"/>
      <path d="M38 31h28" fill="none" stroke="#cdbfe0" stroke-width="2"/>
      <g fill="#fff" stroke-width="2">
        <circle cx="20" cy="20" r="4"/><circle cx="20" cy="34" r="4"/><circle cx="20" cy="48" r="4"/><circle cx="20" cy="62" r="4"/><circle cx="20" cy="76" r="4"/>
      </g>
      <path d="M56 60l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#ffd95a" stroke-width="1.8"/>`,

    paraguas: `
      <path d="M50 8V12" fill="none" stroke-width="3"/>
      <path d="M6 50Q8 12 50 12Q92 12 94 50Q86 44 78 50Q70 44 62 50Q56 44 50 50Q44 44 38 50Q30 44 22 50Q14 44 6 50Z" fill="#ff7b9a"/>
      <path d="M50 12Q36 28 38 50M50 12Q64 28 62 50M50 12Q20 22 22 50M50 12Q80 22 78 50" fill="none" stroke="#ff5a85" stroke-width="2"/>
      <path d="M50 50V84Q50 92 42 92Q34 92 34 84" fill="none" stroke-width="7"/>
      <path d="M50 50V84Q50 92 42 92Q34 92 34 84" fill="none" stroke="#c98f55" stroke-width="3"/>
      <g fill="#7fb5ff"><path d="M20 66q-3 6 0 8q3-2 0-8Z"/><path d="M78 70q-3 6 0 8q3-2 0-8Z"/></g>`,
  });
})(window.App);
