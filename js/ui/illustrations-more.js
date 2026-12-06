/*
 * Más ilustraciones para «Mis primeras palabras» (mismo estilo pegatina que
 * illustrations.js: viewBox 100×100, contorno lila oscuro, rellenos pastel).
 * Agrupadas como las categorías de js/data/words.js.
 */
(function (App) {
  'use strict';

  const { O, eye, eyes, cheek, smile, shine, thick } = App.art.kit;
  const face = (x1, x2, y, sy, r) => eyes(x1, x2, y, r) + smile((x1 + x2) / 2, sy, 3.5) + cheek(x1 - 5, sy - 2, 3) + cheek(x2 + 5, sy - 2, 3);

  App.art.add({
    /* ---------- Animales ---------- */
    perro: `
      ${thick('M76 70Q90 64 88 50', '#e8c39e', 5)}
      <ellipse cx="56" cy="72" rx="24" ry="15" fill="#e8c39e"/>
      <path d="M40 80v10M54 82v8M66 82v8" fill="none" stroke-width="4"/>
      <path d="M24 30Q12 34 14 56Q22 60 28 48Z" fill="#a0694a"/>
      <path d="M68 30Q80 34 78 56Q70 60 64 48Z" fill="#a0694a"/>
      <ellipse cx="46" cy="46" rx="22" ry="20" fill="#e8c39e"/>
      <ellipse cx="46" cy="56" rx="11" ry="8" fill="#fff3e2"/>
      <ellipse cx="46" cy="51" rx="4.5" ry="3.2" fill="${O}"/>
      <path d="M46 54v3M41 58q5 4 10 0" fill="none"/>
      <path d="M46 61q0 7 4 7q3 0 2-6" fill="#ff8fa3" stroke-width="2"/>
      ${eyes(37, 55, 42)}${cheek(32, 54)}${cheek(60, 54)}`,

    oveja: `
      <path d="M34 80v10M48 82v8M62 82v8M74 80v10" fill="none" stroke-width="4.5"/>
      <g fill="#fff">
        <circle cx="34" cy="58" r="12"/><circle cx="50" cy="52" r="13"/><circle cx="66" cy="56" r="12"/>
        <circle cx="76" cy="68" r="10"/><circle cx="58" cy="74" r="12"/><circle cx="40" cy="74" r="12"/>
      </g>
      <ellipse cx="54" cy="64" rx="22" ry="13" fill="#fff" stroke="none"/>
      <ellipse cx="14" cy="44" rx="8" ry="4" fill="#5a4e66" transform="rotate(25 14 44)"/>
      <ellipse cx="42" cy="44" rx="8" ry="4" fill="#5a4e66" transform="rotate(-25 42 44)"/>
      <ellipse cx="28" cy="50" rx="13" ry="15" fill="#5a4e66"/>
      <g fill="#fff"><circle cx="22" cy="36" r="6"/><circle cx="30" cy="33" r="6"/><circle cx="36" cy="38" r="5"/></g>
      <circle cx="23" cy="49" r="3" fill="#fff" stroke="none"/><circle cx="33" cy="49" r="3" fill="#fff" stroke="none"/>
      <circle cx="23.5" cy="49.5" r="1.6" fill="${O}" stroke="none"/><circle cx="33.5" cy="49.5" r="1.6" fill="${O}" stroke="none"/>
      <path d="M25 58q3 3 6 0" fill="none" stroke="#fff" stroke-width="2"/>`,

    conejo: `
      <ellipse cx="38" cy="22" rx="8" ry="20" fill="#f3eefc" transform="rotate(-10 38 22)"/>
      <ellipse cx="38" cy="22" rx="4" ry="14" fill="#ffc4d0" stroke="none" transform="rotate(-10 38 22)"/>
      <ellipse cx="62" cy="22" rx="8" ry="20" fill="#f3eefc" transform="rotate(10 62 22)"/>
      <ellipse cx="62" cy="22" rx="4" ry="14" fill="#ffc4d0" stroke="none" transform="rotate(10 62 22)"/>
      <ellipse cx="50" cy="80" rx="22" ry="14" fill="#f3eefc"/>
      <circle cx="50" cy="54" r="22" fill="#f3eefc"/>
      ${eyes(41, 59, 50)}
      <path d="M47 58h6l-3 3Z" fill="#ff8fa3"/>
      <path d="M50 61q-3 4-6 2M50 61q3 4 6 2" fill="none"/>
      <path d="M46 64h8v5h-8Z" fill="#fff" stroke-width="1.8"/>
      ${cheek(36, 60)}${cheek(64, 60)}`,

    caballo: `
      <path d="M40 78v14M52 80v12M68 80v12M78 76v14" fill="none" stroke="#a0694a" stroke-width="5"/>
      <ellipse cx="60" cy="68" rx="26" ry="15" fill="#c98f55"/>
      ${thick('M86 64Q96 70 92 84', '#5a4033', 4)}
      <path d="M30 64 40 34 52 52Z" fill="#c98f55"/>
      <path d="M22 40Q14 28 24 20Q36 14 44 24L48 34Q46 50 34 52Q24 54 20 46Z" fill="#c98f55"/>
      <ellipse cx="20" cy="46" rx="9" ry="7" fill="#e8c39e"/>
      <circle cx="17" cy="46" r="1.5" fill="${O}" stroke="none"/><circle cx="23" cy="46" r="1.5" fill="${O}" stroke="none"/>
      <path d="M34 20 38 10 42 22Z" fill="#c98f55"/>
      <path d="M42 22Q52 26 50 40Q56 46 52 56Q50 44 44 40Z" fill="#5a4033"/>
      ${eye(32, 32)}${cheek(30, 42)}`,

    tortuga: `
      <ellipse cx="80" cy="64" rx="12" ry="10" fill="#a8e6a1"/>
      <ellipse cx="28" cy="80" rx="7" ry="5" fill="#a8e6a1"/><ellipse cx="66" cy="80" rx="7" ry="5" fill="#a8e6a1"/>
      <path d="M16 74Q16 36 46 36Q76 36 76 74Z" fill="#7fcf86"/>
      <path d="M46 40V74M30 46l8 12-8 16M62 46l-8 12 8 16M38 58h16" fill="none" stroke="#4f9e5a" stroke-width="2"/>
      <path d="M12 74H80" fill="none" stroke-width="3"/>
      ${eye(82, 61, 2.4)}${smile(84, 68, 3)}`,

    foca: `
      <path d="M4 88q11-6 22 0t22 0 22 0 22 0" fill="none" stroke="#9fd3ff" stroke-width="4"/>
      <path d="M78 80 92 72 90 86Z" fill="#b8c4e8"/>
      <path d="M30 40Q20 80 52 82Q80 84 84 78Q60 74 56 48Z" fill="#b8c4e8"/>
      <path d="M38 70Q30 80 40 84Q46 78 44 72Z" fill="#a3b1dc"/>
      <circle cx="42" cy="36" r="17" fill="#b8c4e8"/>
      ${eyes(36, 50, 32, 2.6)}
      <ellipse cx="45" cy="41" rx="6" ry="4.5" fill="#e6ebfa"/>
      <ellipse cx="45" cy="39" rx="2.4" ry="1.8" fill="${O}"/>
      <path d="M38 42h-8M38 45l-7 2M52 42h8M52 45l7 2" fill="none" stroke-width="1.4"/>
      <circle cx="42" cy="14" r="7" fill="#ff9aa2"/>
      <path d="M36 12q6 4 12 0M42 7v14" fill="none" stroke="#fff" stroke-width="1.6"/>`,

    rana: `
      <ellipse cx="50" cy="84" rx="44" ry="11" fill="#7fcf86"/>
      <path d="M50 84 66 74" fill="none" stroke="#4f9e5a" stroke-width="2"/>
      <path d="M80 80q4-10 10-6q-2 8-10 6ZM80 80q8-4 12 2q-6 4-12-2Z" fill="#ffb3c7" stroke-width="1.8"/>
      <path d="M26 78Q16 60 30 52Q22 70 40 76ZM74 78Q84 60 70 52Q78 70 60 76Z" fill="#b6ec8a"/>
      <ellipse cx="50" cy="60" rx="22" ry="20" fill="#b6ec8a"/>
      <ellipse cx="50" cy="66" rx="13" ry="11" fill="#f0ffe0" stroke="none"/>
      <path d="M40 78h-8M60 78h8" fill="none" stroke-width="4"/>
      <circle cx="38" cy="38" r="10" fill="#b6ec8a"/><circle cx="62" cy="38" r="10" fill="#b6ec8a"/>
      <circle cx="38" cy="38" r="6" fill="#fff"/><circle cx="62" cy="38" r="6" fill="#fff"/>
      ${eyes(39, 63, 39, 3)}
      <path d="M40 52Q50 60 60 52" fill="none"/>
      ${cheek(34, 52, 3.5)}${cheek(66, 52, 3.5)}
      <path d="M40 22l3-5 3 5 3-5 3 5 3-5 3 5v6H40Z" fill="#ffd95a" stroke-width="2"/>`,

    loro: `
      ${thick('M10 86H90', '#c98f55', 5)}
      <path d="M50 82 44 98 52 96 56 82Z" fill="#7fb5ff"/>
      <path d="M38 50Q30 82 54 84Q70 80 64 52Z" fill="#7fd08a"/>
      <path d="M40 58Q32 78 46 82Q44 66 52 56Z" fill="#4fae64"/>
      <circle cx="50" cy="36" r="17" fill="#ff7b7b"/>
      <path d="M62 34Q76 34 74 46Q70 52 64 46Q66 40 60 40Z" fill="#ffd95a"/>
      <circle cx="56" cy="32" r="6" fill="#fff"/>
      ${eye(57, 32, 2.8)}
      <path d="M44 84v6M54 84v6" fill="none" stroke-width="3"/>
      ${cheek(46, 42)}`,

    cerdo: `
      <path d="M30 78v10M44 80v8M58 80v8M70 78v10" fill="none" stroke="#f4a7b9" stroke-width="5"/>
      <path d="M82 62q10-4 6 6-6 4-2-4" fill="none" stroke-width="2.4"/>
      <ellipse cx="54" cy="66" rx="30" ry="18" fill="#ffc4d0"/>
      <path d="M22 26 30 40 38 30Z" fill="#ffc4d0"/><path d="M50 24 46 38 56 34Z" fill="#ffc4d0"/>
      <circle cx="38" cy="46" r="19" fill="#ffc4d0"/>
      <ellipse cx="34" cy="54" rx="9" ry="6.5" fill="#f4a7b9"/>
      <ellipse cx="31" cy="54" rx="1.6" ry="2.4" fill="${O}" stroke="none"/><ellipse cx="37" cy="54" rx="1.6" ry="2.4" fill="${O}" stroke="none"/>
      ${eyes(30, 44, 42, 2.6)}${cheek(48, 52)}`,

    pollito: `
      <path d="M40 84v8M56 84v8M36 92h9M52 92h9" fill="none" stroke="#ffa94d" stroke-width="3"/>
      <ellipse cx="48" cy="62" rx="28" ry="24" fill="#ffe066"/>
      <path d="M22 60Q10 58 16 72Q24 70 26 64Z" fill="#ffd23f"/>
      <path d="M74 60Q86 58 80 72Q72 70 70 64Z" fill="#ffd23f"/>
      <path d="M44 38q-2-8 4-10M48 38q4-8 10-6" fill="none"/>
      <path d="M44 56 52 56 48 62Z" fill="#ffa94d"/>
      ${eyes(40, 56, 50)}${cheek(36, 60)}${cheek(60, 60)}`,

    gallina: `
      <path d="M44 84v8M58 84v8M40 92h9M54 92h9" fill="none" stroke="#ffa94d" stroke-width="3"/>
      <path d="M84 44Q92 56 84 64Q90 70 80 76L74 60Z" fill="#c98f55"/>
      <path d="M30 56Q26 86 54 86Q80 86 80 60Q76 48 62 54Q50 58 46 46Z" fill="#fff"/>
      <path d="M50 62Q62 58 70 66Q62 76 52 72Z" fill="#f3eefc"/>
      <circle cx="38" cy="38" r="15" fill="#fff"/>
      <path d="M30 24q2-8 6-4q2-6 6-2q4-4 6 2q-4 4-6 6Z" fill="#ff7b7b"/>
      <path d="M23 38 14 41 23 44Z" fill="#ffa94d"/>
      <path d="M26 46q-2 8 3 9q4-2 0-8" fill="#ff7b7b" stroke-width="2"/>
      ${eye(34, 35)}${cheek(42, 44)}`,

    mariposa: `
      <path d="M48 30Q22 6 12 26Q8 44 46 48Z" fill="#ffb3c7"/>
      <path d="M52 30Q78 6 88 26Q92 44 54 48Z" fill="#b8a6ff"/>
      <path d="M46 52Q20 56 22 74Q32 86 48 60Z" fill="#ffd95a"/>
      <path d="M54 52Q80 56 78 74Q68 86 52 60Z" fill="#9fe3c4"/>
      <circle cx="28" cy="30" r="5" fill="#fff" stroke="none"/><circle cx="72" cy="30" r="5" fill="#fff" stroke="none"/>
      <ellipse cx="50" cy="52" rx="5" ry="24" fill="#8c6fb8"/>
      <circle cx="50" cy="26" r="7" fill="#8c6fb8"/>
      <path d="M47 21q-4-10-10-12M53 21q4-10 10-12" fill="none"/>
      <circle cx="37" cy="9" r="2.4" fill="${O}"/><circle cx="63" cy="9" r="2.4" fill="${O}"/>
      <circle cx="47.5" cy="25" r="1.4" fill="#fff" stroke="none"/><circle cx="52.5" cy="25" r="1.4" fill="#fff" stroke="none"/>`,

    leon: `
      <g fill="#e39a55">
        <circle cx="50" cy="20" r="11"/><circle cx="70" cy="26" r="11"/><circle cx="80" cy="44" r="11"/><circle cx="78" cy="64" r="11"/>
        <circle cx="64" cy="78" r="11"/><circle cx="44" cy="80" r="11"/><circle cx="26" cy="70" r="11"/><circle cx="20" cy="50" r="11"/>
        <circle cx="26" cy="30" r="11"/>
      </g>
      <circle cx="50" cy="50" r="27" fill="#ffd98a" stroke="none"/>
      <circle cx="50" cy="50" r="24" fill="#ffd98a"/>
      <circle cx="30" cy="32" r="6" fill="#ffd98a"/><circle cx="70" cy="32" r="6" fill="#ffd98a"/>
      ${eyes(41, 59, 46)}
      <path d="M46 55h8l-4 4Z" fill="#a0694a"/>
      <path d="M50 59q-4 5-8 2M50 59q4 5 8 2" fill="none"/>
      ${cheek(36, 58)}${cheek(64, 58)}`,

    caracol: `
      <path d="M8 84H92" fill="none" stroke="#8fdc8a" stroke-width="4"/>
      <path d="M14 80Q14 70 30 70H74Q86 70 86 56V40" fill="#ffe3a3" stroke="none"/>
      <path d="M12 80H70Q84 80 86 64Q88 48 84 38" fill="#ffe3a3"/>
      <path d="M80 40 76 26M86 40l4-14" fill="none"/>
      <circle cx="76" cy="25" r="3" fill="${O}"/><circle cx="90" cy="25" r="3" fill="${O}"/>
      <circle cx="44" cy="52" r="26" fill="#ffb3c7"/>
      <path d="M44 52m-4 0a4 4 0 1 1 8 0a9 9 0 1 1-18 0a14 14 0 1 1 28 0a19 19 0 1 1-38 0" fill="none" stroke="#e57f9c" stroke-width="2.4"/>
      ${eye(82, 48, 2.4)}${smile(82, 58, 3)}`,

    /* ---------- En casa ---------- */
    cama: `
      <rect x="10" y="30" width="14" height="56" rx="4" fill="#c98f55"/>
      <rect x="78" y="46" width="12" height="40" rx="4" fill="#c98f55"/>
      <rect x="18" y="56" width="68" height="18" rx="4" fill="#9fd3ff"/>
      <rect x="22" y="44" width="24" height="14" rx="7" fill="#fff"/>
      <path d="M40 56Q60 50 86 56V74H40Z" fill="#ffb3c7"/>
      <path d="M50 60l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z" fill="#ffe680" stroke-width="1.6"/>
      <path d="M6 88h88" fill="none" stroke="#cdbfe0" stroke-width="3"/>`,

    silla: `
      <rect x="28" y="12" width="44" height="40" rx="6" fill="#ffd98a"/>
      <path d="M36 20v26M50 20v26M64 20v26" fill="none" stroke="#e8b45a" stroke-width="3"/>
      <rect x="22" y="52" width="56" height="10" rx="3" fill="#e2a96e"/>
      <rect x="26" y="62" width="8" height="28" rx="2" fill="#c98f55"/>
      <rect x="66" y="62" width="8" height="28" rx="2" fill="#c98f55"/>`,

    puerta: `
      <rect x="24" y="8" width="52" height="84" rx="5" fill="#c98f55"/>
      <rect x="32" y="16" width="36" height="30" rx="3" fill="#e2a96e"/>
      <rect x="32" y="54" width="36" height="30" rx="3" fill="#e2a96e"/>
      <circle cx="64" cy="52" r="4" fill="#ffd95a"/>
      <path d="M6 94h88" fill="none" stroke="#cdbfe0" stroke-width="3"/>`,

    ventana: `
      <rect x="14" y="14" width="72" height="66" rx="4" fill="#bfe3ff"/>
      <circle cx="34" cy="34" r="8" fill="#fff1a8"/>
      <path d="M58 40q0-7 7-7q4-5 10 0q5 1 4 7Z" fill="#fff"/>
      <path d="M50 14v66M14 47h72" fill="none" stroke-width="4"/>
      <path d="M14 14Q24 40 14 70ZM86 14Q76 40 86 70Z" fill="#ffb3c7"/>
      <rect x="8" y="78" width="84" height="8" rx="3" fill="#fff"/>`,

    sofa: `
      <rect x="20" y="30" width="60" height="30" rx="8" fill="#b8a6ff"/>
      <rect x="20" y="54" width="60" height="18" rx="5" fill="#cfc2ff"/>
      <rect x="8" y="46" width="16" height="32" rx="7" fill="#b8a6ff"/>
      <rect x="76" y="46" width="16" height="32" rx="7" fill="#b8a6ff"/>
      <path d="M50 56v16" fill="none" stroke-width="2"/>
      <rect x="28" y="38" width="16" height="14" rx="5" fill="#ffd95a" transform="rotate(-8 36 45)"/>
      <path d="M14 78v8M86 78v8" fill="none" stroke-width="4"/>`,

    llave: `
      <circle cx="30" cy="44" r="18" fill="#ffd95a"/>
      <circle cx="30" cy="44" r="7" fill="#fff"/>
      <path d="M46 40H88V48H82V58H74V48H68V56H60V48H46Z" fill="#ffd95a"/>
      ${shine(24, 34, 3, 5)}`,

    reloj: `
      <path d="M26 20 18 12M74 20l8-8" fill="none" stroke-width="4"/>
      <circle cx="22" cy="20" r="9" fill="#ff9aa2"/><circle cx="78" cy="20" r="9" fill="#ff9aa2"/>
      <path d="M30 84 24 92M70 84l6 8" fill="none" stroke-width="4"/>
      <circle cx="50" cy="54" r="34" fill="#ff9aa2"/>
      <circle cx="50" cy="54" r="27" fill="#fff"/>
      <path d="M50 32v4M50 72v4M28 54h4M68 54h4" fill="none" stroke-width="2.4"/>
      <path d="M50 54V40M50 54l10 6" fill="none" stroke-width="3.5"/>
      <circle cx="50" cy="54" r="2.6" fill="${O}"/>`,

    lampara: `
      <path d="M30 46 38 14H62L70 46Z" fill="#ffe680"/>
      <path d="M40 20h20" fill="none" stroke="#fff" stroke-width="3"/>
      ${thick('M50 46V82', '#c9a6e8', 4)}
      <ellipse cx="50" cy="86" rx="20" ry="6" fill="#c9a6e8"/>
      <path d="M22 52l-6 4M78 52l6 4M50 52v0" fill="none" stroke="#ffd95a" stroke-width="3"/>`,

    jabon: `
      <g fill="#fff" stroke="#bfe3ff" stroke-width="2"><circle cx="72" cy="22" r="9"/><circle cx="84" cy="38" r="5"/><circle cx="60" cy="12" r="4"/></g>
      <rect x="14" y="40" width="64" height="40" rx="16" fill="#9fe3c4"/>
      <path d="M22 48Q34 42 50 44" fill="none" stroke="#fff" stroke-width="3"/>
      ${face(38, 54, 58, 66, 2.8)}`,

    /* ---------- En la cocina ---------- */
    taza: `
      <path d="M40 26q-4-5 0-10t0-10M54 26q-4-5 0-10t0-10" fill="none" stroke="#cdbfe0" stroke-width="3"/>
      <path d="M72 44Q90 44 88 58Q86 72 70 70" fill="none" stroke-width="8"/>
      <path d="M72 44Q90 44 88 58Q86 72 70 70" fill="none" stroke="#ff9aa2" stroke-width="3.5"/>
      <path d="M18 34H76V64Q76 84 47 84Q18 84 18 64Z" fill="#ff9aa2"/>
      <ellipse cx="47" cy="34" rx="29" ry="6" fill="#a0694a"/>
      ${face(39, 55, 56, 64, 2.6)}
      <ellipse cx="47" cy="90" rx="34" ry="5" fill="#fff"/>`,

    vaso: `
      <path d="M26 14H74L68 88H32Z" fill="#e6f6ff"/>
      <path d="M29 40H71L68 88H32Z" fill="#bfe3ff"/>
      <path d="M29 40Q40 44 50 40T71 40" fill="none"/>
      <path d="M36 50l2 26" fill="none" stroke="#fff" stroke-width="4"/>
      <path d="M26 14H74" fill="none"/>`,

    plato: `
      <ellipse cx="50" cy="58" rx="42" ry="24" fill="#fff"/>
      <ellipse cx="50" cy="56" rx="28" ry="14" fill="#f3eefc"/>
      <circle cx="40" cy="52" r="7" fill="#ff7b7b"/>
      <circle cx="56" cy="50" r="6" fill="#8fdc8a"/>
      <ellipse cx="54" cy="60" rx="9" ry="4" fill="#ffd95a"/>`,

    cuchara: `
      <ellipse cx="64" cy="32" rx="16" ry="22" fill="#e1e6f2" transform="rotate(35 64 32)"/>
      <ellipse cx="62" cy="30" rx="8" ry="12" fill="#fff" stroke="none" transform="rotate(35 62 30)"/>
      <path d="M52 48 18 90" fill="none" stroke-width="11"/>
      <path d="M52 48 18 90" fill="none" stroke="#b8a6ff" stroke-width="6"/>`,

    tenedor: `
      <path d="M58 8v22M66 8v22M74 8v22" fill="none" stroke-width="4"/>
      <path d="M56 26Q56 44 66 44Q76 44 76 26" fill="#e1e6f2"/>
      <path d="M56 8v22M66 8v22M76 8v22" fill="none" stroke="#e1e6f2" stroke-width="2"/>
      <path d="M64 44 28 92" fill="none" stroke-width="11"/>
      <path d="M64 44 28 92" fill="none" stroke="#9fe3c4" stroke-width="6"/>`,

    olla: `
      <path d="M36 22q-4-6 0-12M50 22q-4-6 0-12M64 22q-4-6 0-12" fill="none" stroke="#cdbfe0" stroke-width="3"/>
      <rect x="44" y="24" width="12" height="6" rx="3" fill="#7dbcf0"/>
      <path d="M16 32Q50 24 84 32V36H16Z" fill="#9fd3ff"/>
      <path d="M6 44h12M82 44h12" fill="none" stroke-width="6"/>
      <path d="M18 38H82V74Q82 86 70 86H30Q18 86 18 74Z" fill="#9fd3ff"/>
      ${face(42, 58, 58, 66, 2.8)}`,

    leche: `
      <path d="M32 26 40 12H66L74 26Z" fill="#9fd3ff"/>
      <rect x="32" y="26" width="42" height="64" rx="3" fill="#fff"/>
      <path d="M32 50Q44 44 53 50T74 50V60H32Z" fill="#9fd3ff"/>
      <path d="M40 12 46 4H60L66 12" fill="#fff"/>
      ${face(45, 61, 70, 78, 2.6)}`,

    huevo: `
      <path d="M50 10C30 10 18 40 18 58C18 78 32 90 50 90C68 90 82 78 82 58C82 40 70 10 50 10Z" fill="#fff8ec"/>
      ${shine(36, 36, 5, 9)}
      ${face(42, 58, 58, 66, 2.8)}`,

    /* ---------- Juguetes ---------- */
    cuerda: `
      <rect x="6" y="16" width="14" height="28" rx="6" fill="#ff9aa2"/>
      <rect x="80" y="16" width="14" height="28" rx="6" fill="#9fd3ff"/>
      ${thick('M13 44Q10 92 50 88Q90 84 87 44', '#ffd98a', 4)}
      <path d="M22 70l4 3M36 84l4 2M56 86l4-1M74 76l3-3" fill="none" stroke="#e8b45a" stroke-width="2"/>`,

    muneca: `
      <path d="M28 52Q22 24 50 20Q78 24 72 52L74 70H26Z" fill="#ffd95a"/>
      <path d="M30 96 36 64H64L70 96Z" fill="#ff9aa2"/>
      <path d="M36 74h28" fill="none" stroke="#fff" stroke-width="3"/>
      <circle cx="50" cy="46" r="17" fill="#ffdcc4"/>
      <path d="M33 42Q36 26 50 26Q64 26 67 42Q58 32 50 36Q42 32 33 42Z" fill="#ffd95a"/>
      <path d="M62 24l6-6 2 8Z" fill="#ff8fa3"/>
      ${eyes(44, 56, 46, 2.4)}${smile(50, 53, 3)}${cheek(40, 52, 2.6)}${cheek(60, 52, 2.6)}`,

    globo: `
      <path d="M50 66Q44 76 52 84Q58 92 50 98" fill="none" stroke-width="2"/>
      <path d="M46 70h8l-4-6Z" fill="#ff7b7b"/>
      <ellipse cx="50" cy="38" rx="26" ry="30" fill="#ff7b7b"/>
      ${shine(38, 24, 5, 9)}
      ${face(42, 58, 40, 48, 2.6)}`,

    cometa: `
      <path d="M50 6 80 40 50 70 20 40Z" fill="#ffd95a"/>
      <path d="M50 6 50 70M20 40H80" fill="none" stroke-width="2"/>
      <path d="M50 6 80 40H50Z" fill="#ff9aa2" stroke="none"/>
      <path d="M50 40 50 70 20 40Z" fill="#9fd3ff" stroke="none"/>
      <path d="M50 6 80 40 50 70 20 40Z" fill="none"/>
      <path d="M50 70Q40 80 52 86T48 98" fill="none" stroke-width="2"/>
      <path d="M44 80l-6-3v6ZM54 90l6-3v6Z" fill="#b8a6ff" stroke-width="1.6"/>`,

    tambor: `
      <path d="M22 14 44 34M78 14 56 34" fill="none" stroke="#c98f55" stroke-width="4"/>
      <circle cx="22" cy="14" r="4" fill="#ff9aa2"/><circle cx="78" cy="14" r="4" fill="#ff9aa2"/>
      <path d="M16 42V76Q16 88 50 88Q84 88 84 76V42Z" fill="#ff9aa2"/>
      <path d="M16 46 32 84M32 48 50 88M50 50 68 88M68 48 84 76" fill="none" stroke="#fff" stroke-width="3"/>
      <ellipse cx="50" cy="42" rx="34" ry="10" fill="#fff8ec"/>`,

    coche: `
      <path d="M28 46 36 28H64L76 46Z" fill="#bfe3ff"/>
      <path d="M50 28v18" fill="none"/>
      <path d="M10 64Q10 46 24 46H80Q92 46 92 60V70H10Z" fill="#ff7b7b"/>
      <circle cx="88" cy="56" r="3" fill="#fff1a8"/>
      <circle cx="30" cy="72" r="10" fill="#5a4e66"/><circle cx="30" cy="72" r="4" fill="#e1e6f2" stroke="none"/>
      <circle cx="72" cy="72" r="10" fill="#5a4e66"/><circle cx="72" cy="72" r="4" fill="#e1e6f2" stroke="none"/>
      <path d="M4 84h92" fill="none" stroke="#cdbfe0" stroke-width="3"/>`,

    barco: `
      <path d="M4 84q11-6 22 0t22 0 22 0 22 0" fill="none" stroke="#9fd3ff" stroke-width="4"/>
      ${thick('M50 64V10', '#c98f55', 3)}
      <path d="M52 12 80 54H52Z" fill="#fff"/>
      <path d="M48 20 24 54H48Z" fill="#ffd95a"/>
      <path d="M50 8 62 12 50 16Z" fill="#ff7b7b"/>
      <path d="M12 62H88L76 80H24Z" fill="#ff9aa2"/>
      <circle cx="38" cy="70" r="3" fill="#fff"/><circle cx="50" cy="70" r="3" fill="#fff"/><circle cx="62" cy="70" r="3" fill="#fff"/>`,

    /* ---------- En el cole ---------- */
    lapiz: `
      <path d="M22 78 70 30 82 42 34 90Z" fill="#ffd95a"/>
      <path d="M26 82 74 34" fill="none" stroke="#f2b93b" stroke-width="2"/>
      <path d="M22 78 34 90 14 96Z" fill="#ffdcc4"/>
      <path d="M14 96l4-10 6 6Z" fill="${O}"/>
      <path d="M70 30 76 24Q82 20 86 26L88 30Q90 36 82 42Z" fill="#ff9aa2"/>
      <path d="M66 34 78 46" fill="none" stroke="#c9cdd8" stroke-width="6"/>`,

    libro: `
      <path d="M50 26Q30 16 10 22V80Q30 74 50 84Z" fill="#fff"/>
      <path d="M50 26Q70 16 90 22V80Q70 74 50 84Z" fill="#fff"/>
      <path d="M18 34Q30 30 42 36M18 44Q30 40 42 46M18 54Q30 50 42 56M58 36Q70 30 82 34M58 46Q70 40 82 44M58 56Q70 50 82 54" fill="none" stroke="#cdbfe0" stroke-width="2"/>
      <path d="M8 24V86Q30 80 50 88Q70 80 92 86V24" fill="none" stroke="#9fd3ff" stroke-width="4"/>`,

    mochila: `
      <path d="M36 22Q36 10 50 10Q64 10 64 22" fill="none" stroke-width="5"/>
      <rect x="20" y="20" width="60" height="70" rx="16" fill="#9fe3c4"/>
      <path d="M20 44Q50 36 80 44" fill="none"/>
      <rect x="32" y="56" width="36" height="24" rx="7" fill="#ffd95a"/>
      <path d="M32 64h36" fill="none" stroke-width="2"/>
      <circle cx="50" cy="64" r="2.6" fill="${O}"/>`,

    tijeras: `
      <path d="M50 52 86 14" fill="none" stroke="#e1e6f2" stroke-width="7"/>
      <path d="M50 52 86 14" fill="none" stroke-width="1.6"/>
      <path d="M50 52 14 14" fill="none" stroke="#e1e6f2" stroke-width="7"/>
      <path d="M50 52 14 14" fill="none" stroke-width="1.6"/>
      <circle cx="34" cy="76" r="13" fill="none" stroke-width="9"/><circle cx="34" cy="76" r="13" fill="none" stroke="#ff9aa2" stroke-width="5"/>
      <circle cx="66" cy="76" r="13" fill="none" stroke-width="9"/><circle cx="66" cy="76" r="13" fill="none" stroke="#ff9aa2" stroke-width="5"/>
      <path d="M44 66 50 54 56 66" fill="none" stroke-width="6"/>
      <path d="M44 66 50 54 56 66" fill="none" stroke="#ff9aa2" stroke-width="2.5"/>
      <circle cx="50" cy="52" r="3" fill="${O}"/>`,

    goma: `
      <path d="M14 58 52 28 88 50 50 80Z" fill="#ffb3c7"/>
      <path d="M50 80V90L14 68V58Z" fill="#f48aa6"/>
      <path d="M50 80 88 50V60L50 90Z" fill="#9fd3ff"/>
      <path d="M33 43 70 69" fill="none"/>
      <path d="M70 39 88 50 50 80 70 69Z" fill="#9fd3ff" stroke="none"/>
      <path d="M14 58 52 28 88 50 50 80Z" fill="none"/>`,

    /* ---------- Frutas ---------- */
    pera: `
      <path d="M50 18Q50 12 54 8" fill="none" stroke-width="3.5"/>
      <path d="M54 14Q64 6 72 12Q64 20 54 14Z" fill="#8fdc8a"/>
      <path d="M50 18C40 18 38 30 38 40C38 46 22 56 22 70C22 84 36 92 50 92C64 92 78 84 78 70C78 56 62 46 62 40C62 30 60 18 50 18Z" fill="#d4ec82"/>
      ${shine(32, 66, 4, 8)}
      ${face(42, 58, 64, 72, 2.8)}`,

    platano: `
      <path d="M18 30Q20 74 62 82Q84 84 90 74Q70 76 54 66Q30 52 28 26Z" fill="#ffe066"/>
      <path d="M28 26 24 14 18 16 18 30Z" fill="#a0694a"/>
      <path d="M90 74 94 78" fill="none" stroke-width="4"/>
      <path d="M26 40Q36 64 62 74" fill="none" stroke="#f2c53b" stroke-width="2"/>
      ${eyes(44, 56, 60, 2.4)}${smile(54, 68, 3)}`,

    fresa: `
      <path d="M50 28C24 22 14 44 26 64C34 78 44 90 50 90C56 90 66 78 74 64C86 44 76 22 50 28Z" fill="#ff7b7b"/>
      <path d="M50 30 38 18 44 28 30 26 46 34 50 36 54 34 70 26 56 28 62 18Z" fill="#8fdc8a"/>
      <path d="M50 30V16" fill="none" stroke-width="3"/>
      <g fill="#fff1a8" stroke="none"><ellipse cx="34" cy="48" rx="1.6" ry="2.4"/><ellipse cx="66" cy="48" rx="1.6" ry="2.4"/><ellipse cx="40" cy="74" rx="1.6" ry="2.4"/><ellipse cx="60" cy="74" rx="1.6" ry="2.4"/><ellipse cx="50" cy="82" rx="1.6" ry="2.4"/><ellipse cx="30" cy="60" rx="1.6" ry="2.4"/><ellipse cx="70" cy="60" rx="1.6" ry="2.4"/></g>
      ${face(43, 57, 54, 62, 2.6)}`,

    naranja: `
      <circle cx="50" cy="56" r="34" fill="#ffb84d"/>
      <path d="M50 22Q50 14 46 10" fill="none" stroke-width="3"/>
      <path d="M50 18Q62 6 74 14Q62 24 50 18Z" fill="#8fdc8a"/>
      <g fill="#f29a2e" stroke="none"><circle cx="30" cy="44" r="1.4"/><circle cx="70" cy="40" r="1.4"/><circle cx="74" cy="64" r="1.4"/><circle cx="28" cy="68" r="1.4"/></g>
      ${shine(36, 38, 5, 8)}
      ${face(42, 58, 56, 64, 2.8)}`,

    pina: `
      <path d="M50 34 40 6 48 18 50 4 52 18 60 6Z" fill="#8fdc8a"/>
      <path d="M50 34 30 16 46 26ZM50 34 70 16 54 26Z" fill="#7fcf86"/>
      <ellipse cx="50" cy="62" rx="26" ry="30" fill="#ffd95a"/>
      <path d="M30 46 66 86M42 36 74 72M28 62 52 90M70 46 34 86M58 36 26 72M72 62 48 90" fill="none" stroke="#e8b45a" stroke-width="2"/>
      <ellipse cx="50" cy="62" rx="26" ry="30" fill="none"/>
      <rect x="38" y="52" width="24" height="16" rx="8" fill="#ffd95a" stroke="none"/>
      ${eyes(44, 56, 58, 2.4)}${smile(50, 64, 3)}`,

    sandia: `
      <path d="M8 40Q50 104 92 40Z" fill="#8fdc8a"/>
      <path d="M14 40Q50 92 86 40Z" fill="#fff8ec" stroke="none"/>
      <path d="M18 40Q50 86 82 40Z" fill="#ff7b7b"/>
      <path d="M8 40H92" fill="none"/>
      <g fill="${O}" stroke="none"><ellipse cx="34" cy="50" rx="1.8" ry="3"/><ellipse cx="66" cy="50" rx="1.8" ry="3"/><ellipse cx="42" cy="62" rx="1.8" ry="3"/><ellipse cx="58" cy="62" rx="1.8" ry="3"/><ellipse cx="50" cy="72" rx="1.8" ry="3"/></g>
      ${eyes(44, 56, 47, 2.4)}${smile(50, 53, 3)}`,

    limon: `
      <path d="M14 52Q14 28 50 28Q86 28 86 52Q86 76 50 76Q14 76 14 52Z" fill="#fff07a"/>
      <path d="M14 52 6 50 8 56ZM86 52l8-2-2 6Z" fill="#fff07a"/>
      <path d="M60 28Q70 14 84 18Q76 30 60 28Z" fill="#8fdc8a"/>
      ${shine(30, 42, 6, 4)}
      ${face(42, 58, 50, 58, 2.8)}`,

    cereza: `
      <path d="M32 62Q40 30 62 14M68 66Q66 36 62 14" fill="none" stroke="#7fcf86" stroke-width="3.5"/>
      <path d="M62 14Q76 6 86 14Q76 24 62 14Z" fill="#8fdc8a"/>
      <circle cx="30" cy="70" r="16" fill="#ff5a6e"/>
      <circle cx="68" cy="72" r="16" fill="#ff5a6e"/>
      ${shine(24, 64, 3, 5)}${shine(62, 66, 3, 5)}
      ${eyes(26, 35, 72, 2)}${eyes(64, 73, 74, 2)}`,

    /* ---------- Verduras ---------- */
    zanahoria: `
      <path d="M50 26 38 6 48 16 50 4 52 16 62 6Z" fill="#8fdc8a"/>
      <path d="M34 26Q50 20 66 26Q62 70 50 96Q38 70 34 26Z" fill="#ffa94d"/>
      <path d="M38 40h8M54 54h8M42 68h6" fill="none" stroke="#e8862e" stroke-width="2"/>
      ${eyes(44, 56, 36, 2.4)}${smile(50, 42, 3)}`,

    cebolla: `
      <path d="M50 18Q46 10 50 4Q54 10 50 18" fill="#8fdc8a"/>
      <path d="M50 18C36 30 16 44 16 64C16 80 32 90 50 90C68 90 84 80 84 64C84 44 64 30 50 18Z" fill="#e8c6ee"/>
      <path d="M50 22Q30 50 40 88M50 22Q70 50 60 88" fill="none" stroke="#c9a6d8" stroke-width="2"/>
      <path d="M44 90l-4 6M50 90v6M56 90l4 6" fill="none" stroke-width="2"/>
      ${face(40, 60, 60, 68, 2.8)}`,

    lechuga: `
      <circle cx="50" cy="56" r="34" fill="#a8e6a1"/>
      <path d="M50 22Q30 30 26 54Q36 80 50 90Q64 80 74 54Q70 30 50 22Z" fill="#c8f2b8"/>
      <path d="M50 90V46M50 60 38 50M50 70l12-10M50 80 40 72" fill="none" stroke="#7fcf86" stroke-width="2"/>
      <path d="M16 56q4-6 8 0t8 0M68 56q4-6 8 0t8 0" fill="none" stroke="#7fcf86" stroke-width="2"/>`,

    pepino: `
      <path d="M22 76Q8 64 18 48L62 18Q80 8 88 22Q94 36 78 46L34 76Q28 80 22 76Z" fill="#7fcf86"/>
      <g fill="#c8f2b8" stroke="none"><circle cx="36" cy="54" r="2"/><circle cx="56" cy="38" r="2"/><circle cx="70" cy="34" r="2"/><circle cx="46" cy="60" r="2"/></g>
      ${eyes(50, 62, 46, 2.4)}<path d="M52 56q6 2 10-4" fill="none"/>`,

    maiz: `
      <path d="M50 92Q24 80 26 50Q36 70 48 72Z" fill="#8fdc8a"/>
      <path d="M50 92Q76 80 74 50Q64 70 52 72Z" fill="#8fdc8a"/>
      <ellipse cx="50" cy="46" rx="18" ry="36" fill="#ffe066"/>
      <path d="M36 30h28M33 42h34M33 54h34M36 66h28M44 12v68M56 12v68" fill="none" stroke="#f2c53b" stroke-width="2"/>
      <ellipse cx="50" cy="46" rx="18" ry="36" fill="none"/>`,

    /* ---------- Más cosas ---------- */
    camisa: `
      <path d="M36 12 50 22 64 12 90 26 82 44 72 40V90H28V40L18 44 10 26Z" fill="#9fd3ff"/>
      <path d="M36 12 50 30 64 12" fill="#fff"/>
      <path d="M50 30v60" fill="none" stroke-width="2"/>
      <circle cx="56" cy="44" r="2" fill="${O}"/><circle cx="56" cy="58" r="2" fill="${O}"/><circle cx="56" cy="72" r="2" fill="${O}"/>`,

    gorro: `
      <circle cx="50" cy="14" r="9" fill="#fff"/>
      <path d="M18 70Q18 22 50 22Q82 22 82 70Z" fill="#ff9aa2"/>
      <path d="M30 34 30 68M42 26 42 68M58 26 58 68M70 34 70 68" fill="none" stroke="#f48aa6" stroke-width="2"/>
      <rect x="12" y="64" width="76" height="18" rx="9" fill="#ffd95a"/>`,

    arbol: `
      <rect x="42" y="58" width="16" height="34" rx="3" fill="#c98f55"/>
      <path d="M50 66 38 56M50 72l10-8" fill="none" stroke-width="2"/>
      <path d="M26 58Q8 54 14 38Q12 22 30 22Q36 6 52 10Q70 6 74 22Q92 24 88 40Q94 56 74 58Q66 66 50 62Q34 66 26 58Z" fill="#8fdc8a"/>
      <circle cx="34" cy="38" r="4" fill="#ff7b7b"/><circle cx="66" cy="34" r="4" fill="#ff7b7b"/><circle cx="56" cy="50" r="4" fill="#ff7b7b"/>
      <path d="M8 92h84" fill="none" stroke="#8fdc8a" stroke-width="4"/>`,
  });
})(window.App);
