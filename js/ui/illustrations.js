/*
 * Ilustraciones originales en SVG (viewBox 100×100), estilo pegatina:
 * contorno lila oscuro, rellenos pastel y caritas amables.
 * App.art.svg(nombre) devuelve la cadena SVG.
 */
(function (App) {
  'use strict';

  const O = '#4b3f5c';
  const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 3}" fill="${O}" stroke="none"/><circle cx="${x + 1}" cy="${y - 1}" r="1" fill="#fff" stroke="none"/>`;
  const eyes = (x1, x2, y, r) => eye(x1, y, r) + eye(x2, y, r);
  const cheek = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 3.5}" fill="#ff9fb4" opacity=".55" stroke="none"/>`;
  const smile = (x, y, w) => `<path d="M${x - w} ${y} q${w} ${w * 0.8} ${w * 2} 0" fill="none"/>`;
  const shine = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".55" stroke="none"/>`;
  const thick = (d, color, w) => `<path d="${d}" fill="none" stroke="${O}" stroke-width="${w + 5}"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`;

  const A = {
    abeja: `
      <path d="M30 40 Q20 16 40 20 Q48 30 40 42Z" fill="#e6f6ff"/>
      <path d="M50 38 Q52 12 70 18 Q74 32 56 42Z" fill="#e6f6ff"/>
      <ellipse cx="52" cy="60" rx="28" ry="20" fill="#ffd95a"/>
      <path d="M48 42v36M62 43v34" stroke-width="7" stroke-linecap="butt"/>
      <ellipse cx="52" cy="60" rx="28" ry="20" fill="none"/>
      <path d="M79 57 90 60 79 63Z" fill="${O}"/>
      <path d="M22 48q-4-10-10-11M30 46q2-9 8-12" fill="none"/>
      <circle cx="12" cy="37" r="2.6" fill="${O}"/><circle cx="38" cy="34" r="2.6" fill="${O}"/>
      <circle cx="26" cy="60" r="14" fill="#ffd95a"/>
      ${eye(21, 57)}${smile(24, 65, 4)}${cheek(31, 63)}`,

    ballena: `
      <path d="M3 86q8-6 16 0t16 0 16 0 16 0 16 0 16 0" fill="none" stroke="#8ec9ff" stroke-width="3.5"/>
      <path d="M58 30q-1-9-7-14M58 30q1-9 7-14M58 30V14" fill="none" stroke="#8ec9ff" stroke-width="3.5"/>
      <path d="M18 60 6 46q-3 10 4 14-7 4-4 14z" fill="#8ec9ff"/>
      <path d="M14 58Q14 34 46 34Q80 34 84 58Q84 76 54 76H30Q20 76 14 66Z" fill="#8ec9ff"/>
      <path d="M38 76Q60 72 83 63Q82 76 54 76Z" fill="#dff0ff"/>
      ${eye(64, 52)}${smile(74, 61, 4)}${cheek(70, 58)}
      ${shine(38, 44, 8, 4)}`,

    casa: `
      <rect x="62" y="22" width="9" height="16" fill="#ff9aa2"/>
      <rect x="22" y="46" width="56" height="40" rx="3" fill="#ffe9b8"/>
      <path d="M12 50 50 17 88 50Z" fill="#ff9aa2"/>
      <rect x="43" y="62" width="15" height="24" rx="3" fill="#d9a77a"/>
      <circle cx="54" cy="75" r="1.6" fill="${O}" stroke="none"/>
      <rect x="27" y="56" width="12" height="12" rx="2" fill="#bfe3ff"/>
      <rect x="62" y="56" width="12" height="12" rx="2" fill="#bfe3ff"/>
      <path d="M33 56v12M27 62h12M68 56v12M62 62h12" fill="none" stroke-width="1.8"/>
      <circle cx="50" cy="36" r="5" fill="#fff6c8"/>
      <path d="M6 88h88" fill="none" stroke="#8fdc8a" stroke-width="4"/>`,

    dado: `
      <path d="M50 14 82 30 50 46 18 30Z" fill="#fff"/>
      <path d="M18 30 50 46v40L18 70Z" fill="#f1ecff"/>
      <path d="M50 46 82 30v40L50 86Z" fill="#dcd2ff"/>
      <g fill="#ff8fa3" stroke="none">
        <ellipse cx="50" cy="30" rx="5" ry="3"/>
        <circle cx="26" cy="44" r="3.4"/><circle cx="42" cy="72" r="3.4"/>
        <circle cx="58" cy="72" r="3.4"/><circle cx="66" cy="58" r="3.4"/><circle cx="74" cy="44" r="3.4"/>
      </g>`,

    elefante: `
      <ellipse cx="24" cy="48" rx="18" ry="22" fill="#b8c4e8"/>
      <ellipse cx="25" cy="49" rx="11" ry="14" fill="#f8c9d8" stroke="none"/>
      <ellipse cx="76" cy="48" rx="18" ry="22" fill="#b8c4e8"/>
      <ellipse cx="75" cy="49" rx="11" ry="14" fill="#f8c9d8" stroke="none"/>
      <circle cx="50" cy="46" r="24" fill="#c6d0ef"/>
      <path d="M44 58Q42 80 52 86Q61 88 60 80Q54 80 54 70L56 58Z" fill="#c6d0ef"/>
      <path d="M46 70h7M47 77h6" fill="none" stroke-width="1.8"/>
      ${eyes(41, 59, 42)}${cheek(35, 54)}${cheek(65, 54)}`,

    flor: `
      ${thick('M50 56Q47 76 50 94', '#7fcf86', 4)}
      <path d="M49 80Q36 66 28 74Q38 86 49 82Z" fill="#a8e6a1"/>
      <path d="M51 72Q64 60 72 68Q62 80 51 76Z" fill="#a8e6a1"/>
      <g fill="#ffb3c7">
        <circle cx="50" cy="23" r="12"/><circle cx="64" cy="33" r="12"/><circle cx="59" cy="50" r="12"/>
        <circle cx="41" cy="50" r="12"/><circle cx="36" cy="33" r="12"/>
      </g>
      <circle cx="50" cy="38" r="10" fill="#ffd95a"/>
      ${eyes(46, 54, 36, 2)}${smile(50, 41, 3)}`,

    gato: `
      ${thick('M72 78Q92 76 88 56', '#ffc78a', 6)}
      <ellipse cx="52" cy="76" rx="24" ry="16" fill="#ffc78a"/>
      <path d="M31 36 29 13 47 27Z" fill="#ffc78a"/><path d="M69 36 71 13 53 27Z" fill="#ffc78a"/>
      <path d="M33 30 32 19 41 26Z" fill="#ffb3c7" stroke="none"/><path d="M67 30 68 19 59 26Z" fill="#ffb3c7" stroke="none"/>
      <circle cx="50" cy="46" r="22" fill="#ffc78a"/>
      <path d="M46 27v5M50 25v7M54 27v5" fill="none" stroke="#e39a55"/>
      ${eyes(42, 58, 44)}
      <path d="M47.5 51h5L50 54Z" fill="#ff8fa3"/>
      <path d="M50 54q-3 4-7 1M50 54q3 4 7 1" fill="none"/>
      <path d="M36 52 24 50M36 55l-12 2M64 52l12-2M64 55l12 2" fill="none" stroke-width="1.6"/>
      ${cheek(38, 53)}${cheek(62, 53)}`,

    helado: `
      <path d="M34 50 50 92 66 50Z" fill="#f5c88a"/>
      <path d="M42 54 52 80M58 54 48 80" fill="none" stroke-width="1.8"/>
      <circle cx="40" cy="45" r="13" fill="#ffb3c7"/>
      <circle cx="60" cy="45" r="13" fill="#bdf0d3"/>
      <circle cx="50" cy="31" r="14" fill="#fff1a8"/>
      <path d="M50 17q0-6 5-9" fill="none"/>
      <circle cx="50" cy="15" r="5" fill="#ff6b81"/>
      ${eyes(45, 55, 31, 2.4)}${smile(50, 36, 3)}${cheek(42, 35, 2.5)}${cheek(58, 35, 2.5)}`,

    isla: `
      <path d="M0 74Q50 64 100 74V100H0Z" fill="#9fd3ff"/>
      <path d="M18 77Q50 52 82 77Z" fill="#ffe3a3"/>
      ${thick('M52 70Q49 48 58 30', '#c9945f', 5)}
      <path d="M58 30Q44 18 30 28Q46 26 58 30Z" fill="#7fd08a"/>
      <path d="M58 30Q72 16 86 26Q70 26 58 30Z" fill="#7fd08a"/>
      <path d="M58 30Q46 32 38 44Q52 36 58 30Z" fill="#7fd08a"/>
      <path d="M58 30Q72 34 76 46Q66 36 58 30Z" fill="#7fd08a"/>
      <circle cx="56" cy="34" r="3.5" fill="#a0694a"/><circle cx="62" cy="34" r="3.5" fill="#a0694a"/>
      <path d="M10 88q5-3 10 0M70 90q5-3 10 0" fill="none" stroke="#fff" stroke-width="2.5"/>`,

    jirafa: `
      <path d="M44 42 41 92H61L58 42Z" fill="#ffd98a"/>
      <path d="M46 18V9M55 17V8" fill="none" stroke-width="3"/>
      <circle cx="46" cy="9" r="3.2" fill="#c98a4a"/><circle cx="55" cy="8" r="3.2" fill="#c98a4a"/>
      <ellipse cx="37" cy="24" rx="7" ry="4" fill="#ffd98a" transform="rotate(-25 37 24)"/>
      <ellipse cx="52" cy="30" rx="17" ry="13" fill="#ffd98a"/>
      <ellipse cx="63" cy="34" rx="9" ry="8" fill="#ffeec2"/>
      <g fill="#dca25f" stroke="none">
        <circle cx="49" cy="52" r="4"/><circle cx="54" cy="65" r="4.5"/><circle cx="48" cy="77" r="3.6"/><circle cx="55" cy="86" r="3"/><circle cx="43" cy="30" r="3"/>
      </g>
      ${eye(51, 26)}
      <circle cx="66" cy="32" r="1.3" fill="${O}" stroke="none"/>
      ${smile(62, 38, 3)}${cheek(55, 34, 2.6)}`,

    koala: `
      <circle cx="26" cy="34" r="16" fill="#c9cdd8"/><circle cx="26" cy="34" r="9" fill="#f3d6e0" stroke="none"/>
      <circle cx="74" cy="34" r="16" fill="#c9cdd8"/><circle cx="74" cy="34" r="9" fill="#f3d6e0" stroke="none"/>
      <ellipse cx="50" cy="56" rx="28" ry="26" fill="#c9cdd8"/>
      <ellipse cx="50" cy="60" rx="7" ry="10" fill="#5a4e66"/>
      ${shine(48, 56, 2, 3)}
      ${eyes(37, 63, 50)}${cheek(34, 62)}${cheek(66, 62)}
      ${smile(50, 74, 4)}`,

    luna: `
      <path d="M59.6 20A34 34 0 1 0 79.9 63.6A26 26 0 0 1 59.6 20Z" fill="#fff1a8"/>
      <path d="M28 48q4 3 8 0" fill="none"/>${cheek(27, 58)}
      <path d="M33 64q5 4 10 0" fill="none"/>
      <g fill="#ffe680">
        <path d="M80 22l2 5 5 1-4 3 1 5-4-3-5 3 1-5-4-3 5-1z"/>
        <path d="M88 44l1.5 3.5 3.5.5-2.5 2.5.5 3.5-3-2-3 2 .5-3.5-2.5-2.5 3.5-.5z"/>
      </g>`,

    manzana: `
      <path d="M50 30C30 18 12 34 18 58 24 82 40 90 50 84 60 90 76 82 82 58 88 34 70 18 50 30Z" fill="#ff8a8a"/>
      <path d="M50 30Q50 20 56 12" fill="none" stroke-width="4"/>
      <path d="M55 20Q66 9 77 16Q67 27 55 20Z" fill="#8fdc8a"/>
      ${shine(31, 46, 5, 9)}
      ${eyes(42, 58, 56)}${smile(50, 64, 4)}${cheek(36, 64)}${cheek(64, 64)}`,

    nube: `
      <path d="M26 72Q10 72 12 58Q14 46 28 48Q30 30 48 30Q64 30 68 44Q86 42 88 58Q88 72 72 72Z" fill="#fff"/>
      ${eyes(42, 58, 56)}${smile(50, 63, 4)}${cheek(36, 62)}${cheek(64, 62)}`,

    nandu: `
      <path d="M44 72 40 92M56 72l4 20M34 92h9M57 92h9" fill="none" stroke="#e0a64a" stroke-width="3.5"/>
      <path d="M26 58Q12 52 13 66Q19 72 28 66" fill="#cbbba8"/>
      <ellipse cx="50" cy="62" rx="26" ry="16" fill="#cbbba8"/>
      <path d="M38 58Q52 50 64 60Q52 70 38 64Z" fill="#b5a28c"/>
      ${thick('M62 52Q67 32 65 20', '#d9cbb8', 6)}
      <ellipse cx="66" cy="18" rx="8.5" ry="7.5" fill="#d9cbb8"/>
      <path d="M74 16 84 19 74 22Z" fill="#f0b45a"/>
      ${eye(67, 16, 2.4)}`,

    oso: `
      <circle cx="27" cy="30" r="12" fill="#c99b72"/><circle cx="27" cy="30" r="6" fill="#f3c9b0" stroke="none"/>
      <circle cx="73" cy="30" r="12" fill="#c99b72"/><circle cx="73" cy="30" r="6" fill="#f3c9b0" stroke="none"/>
      <circle cx="50" cy="54" r="30" fill="#c99b72"/>
      <ellipse cx="50" cy="65" rx="14" ry="11" fill="#f1d7b8"/>
      <ellipse cx="50" cy="59" rx="5.5" ry="3.8" fill="${O}"/>
      <path d="M50 63v3M45 67q5 4 10 0" fill="none"/>
      ${eyes(39, 61, 47)}${cheek(33, 59)}${cheek(67, 59)}`,

    pato: `
      <path d="M4 86q11-6 22 0t22 0 22 0 22 0" fill="none" stroke="#9fd3ff" stroke-width="4"/>
      <path d="M18 62Q18 82 48 82Q78 82 82 64Q84 54 74 56Q64 60 56 58Q40 50 18 62Z" fill="#ffe066"/>
      <path d="M46 65Q60 58 71 66Q62 75 50 73Z" fill="#ffd23f"/>
      <circle cx="40" cy="38" r="17" fill="#ffe066"/>
      <path d="M40 21q-3-6 2-9M43 21q4-6 9-4" fill="none"/>
      <path d="M25 40Q12 39 14 46Q20 49 27 45Z" fill="#ffa94d"/>
      ${eye(36, 34)}${cheek(43, 43)}`,

    queso: `
      <path d="M12 46 70 25 90 46Z" fill="#fff1a8"/>
      <rect x="12" y="46" width="78" height="32" rx="2" fill="#ffd95a"/>
      <g fill="#f2b93b"><ellipse cx="26" cy="60" rx="6" ry="5"/><circle cx="80" cy="66" r="4.5"/><circle cx="74" cy="54" r="3"/><ellipse cx="62" cy="38" rx="5" ry="2.5"/></g>
      ${eyes(44, 58, 58)}${smile(51, 66, 4)}${cheek(39, 66)}${cheek(63, 66)}`,

    raton: `
      <path d="M78 70Q94 70 91 54Q88 44 80 47" fill="none"/>
      <ellipse cx="56" cy="66" rx="24" ry="17" fill="#d7d3e3"/>
      <ellipse cx="46" cy="83" rx="6" ry="3" fill="#ffc4d0"/><ellipse cx="66" cy="83" rx="6" ry="3" fill="#ffc4d0"/>
      <circle cx="30" cy="34" r="12" fill="#d7d3e3"/><circle cx="30" cy="34" r="6.5" fill="#ffc4d0" stroke="none"/>
      <circle cx="51" cy="31" r="12" fill="#d7d3e3"/><circle cx="51" cy="31" r="6.5" fill="#ffc4d0" stroke="none"/>
      <path d="M52 54Q48 70 30 70Q16 66 17 58Q22 40 38 40Q50 42 52 54Z" fill="#d7d3e3"/>
      <circle cx="17" cy="58" r="3.6" fill="#ff8fa3"/>
      <path d="M22 62 10 66M22 59 9 58" fill="none" stroke-width="1.5"/>
      ${eye(32, 51)}${cheek(38, 60)}`,

    sol: `
      <g stroke="#ffb84d" stroke-width="5">
        <path d="M80 50h12M71.2 71.2l8.5 8.5M50 80v12M28.8 71.2l-8.5 8.5M20 50H8M28.8 28.8l-8.5-8.5M50 20V8M71.2 28.8l8.5-8.5"/>
      </g>
      <circle cx="50" cy="50" r="25" fill="#ffd95a"/>
      ${eyes(42, 58, 46)}${smile(50, 55, 6)}${cheek(36, 54)}${cheek(64, 54)}`,

    tomate: `
      <ellipse cx="50" cy="58" rx="34" ry="28" fill="#ff7b7b"/>
      <path d="M50 32V22" fill="none" stroke-width="4"/>
      <path d="M50 32 41 23 46 34 33 32 46 39 50 36 54 39 67 32 54 34 59 23Z" fill="#8fdc8a"/>
      ${shine(30, 50, 5, 8)}
      ${eyes(41, 59, 58)}${smile(50, 66, 5)}${cheek(34, 66)}${cheek(66, 66)}`,

    uva: `
      <path d="M50 22Q50 12 58 8" fill="none" stroke-width="4"/>
      <path d="M53 17Q66 7 75 17Q65 26 53 17Z" fill="#8fdc8a"/>
      <g fill="#b79cf0">
        <circle cx="38" cy="30" r="9"/><circle cx="50" cy="28" r="9"/><circle cx="62" cy="30" r="9"/>
        <circle cx="32" cy="45" r="9"/><circle cx="44" cy="44" r="9"/><circle cx="56" cy="44" r="9"/><circle cx="68" cy="45" r="9"/>
        <circle cx="38" cy="59" r="9"/><circle cx="62" cy="59" r="9"/>
        <circle cx="44" cy="73" r="9"/><circle cx="56" cy="73" r="9"/><circle cx="50" cy="86" r="9"/>
        <circle cx="50" cy="59" r="10"/>
      </g>
      ${eyes(46, 54, 58, 2)}${smile(50, 62, 2.5)}`,

    vaca: `
      <path d="M33 28Q26 14 34 11Q34 21 39 25Z" fill="#fff1d6"/><path d="M67 28Q74 14 66 11Q66 21 61 25Z" fill="#fff1d6"/>
      <ellipse cx="20" cy="38" rx="12" ry="6" fill="#fff" transform="rotate(-20 20 38)"/>
      <ellipse cx="80" cy="38" rx="12" ry="6" fill="#fff" transform="rotate(20 80 38)"/>
      <path d="M28 30Q50 20 72 30Q78 50 70 64H30Q22 50 28 30Z" fill="#fff"/>
      <path d="M58 27Q71 28 72 41Q63 44 58 35Z" fill="#5a4e66" stroke="none"/>
      <ellipse cx="50" cy="70" rx="22" ry="15" fill="#ffc4d0"/>
      <ellipse cx="43" cy="69" rx="2.5" ry="3.5" fill="${O}" stroke="none"/><ellipse cx="57" cy="69" rx="2.5" ry="3.5" fill="${O}" stroke="none"/>
      ${smile(50, 77, 5)}${eyes(40, 60, 46)}`,

    wafle: `
      <rect x="18" y="18" width="64" height="64" rx="14" fill="#f5c271"/>
      <path d="M34 20v60M50 18v64M66 20v60M20 34h60M18 50h64M20 66h60" fill="none" stroke="#d89b45" stroke-width="3"/>
      <rect x="18" y="18" width="64" height="64" rx="14" fill="none"/>
      <rect x="40" y="38" width="20" height="14" rx="3" fill="#fff1a8"/>
      ${shine(46, 42, 4, 2)}`,

    xilofono: `
      <path d="M8 40 92 50M8 66 92 56" fill="none" stroke="#c9945f" stroke-width="4"/>
      <rect x="12" y="28" width="12" height="46" rx="4" fill="#ff9aa2"/>
      <rect x="28" y="32" width="12" height="38" rx="4" fill="#ffc78a"/>
      <rect x="44" y="36" width="12" height="30" rx="4" fill="#ffe680"/>
      <rect x="60" y="40" width="12" height="22" rx="4" fill="#a8e6a1"/>
      <rect x="76" y="44" width="12" height="14" rx="4" fill="#9fd3ff"/>
      <path d="M56 90 82 72" fill="none" stroke-width="3"/>
      <circle cx="85" cy="70" r="5.5" fill="#ff9aa2"/>`,

    yoyo: `
      <circle cx="50" cy="60" r="28" fill="#c9b6ff"/>
      <circle cx="50" cy="60" r="18" fill="#e5dbff"/>
      <path d="M50 42a18 18 0 0 1 18 18M50 78a18 18 0 0 1-18-18" fill="none" stroke="#c9b6ff" stroke-width="3"/>
      <circle cx="50" cy="60" r="5" fill="#fff"/>
      <path d="M50 12Q43 34 50 60" fill="none" stroke-width="2"/>
      <circle cx="50" cy="9" r="4" fill="none" stroke-width="2"/>
      <path d="M14 48q-4 12 0 24M86 48q4 12 0 24" fill="none" stroke="#c9b6ff" stroke-width="3"/>`,

    zapato: `
      <path d="M10 74H90Q93 82 84 85H14Q7 82 10 74Z" fill="#fff"/>
      <path d="M12 74Q10 52 20 46Q30 44 38 50L52 38Q60 36 64 42Q70 56 88 60Q92 66 90 74Z" fill="#ff9aa2"/>
      <path d="M30 66Q44 58 64 62" fill="none" stroke="#fff" stroke-width="3"/>
      <path d="M41 49l8 6M46 45l8 6M51 41l7 6" fill="none"/>`,

    mama: `
      <path d="M22 50Q20 18 50 16Q80 18 78 50L80 82Q66 86 62 74H38Q34 86 20 82Z" fill="#a0694a"/>
      <path d="M28 98Q30 76 50 76Q70 76 72 98Z" fill="#ff9aa2"/>
      <ellipse cx="50" cy="51" rx="20" ry="23" fill="#ffdcc4"/>
      <path d="M30 44Q33 25 50 25Q68 25 70 44Q60 34 48 36Q38 37 30 44Z" fill="#a0694a"/>
      <circle cx="31" cy="60" r="2.5" fill="#ffd95a"/><circle cx="69" cy="60" r="2.5" fill="#ffd95a"/>
      ${eyes(42, 58, 52)}
      <path d="M44 62q6 6 12 0Z" fill="#ff8fa3"/>
      ${cheek(38, 60)}${cheek(62, 60)}
      <path d="M62 22l3-3 3 3-3 3zM65 19l3-3" fill="#ffb3c7" stroke-width="1.8"/>`,

    papa: `
      <path d="M24 98Q26 74 50 74Q74 74 76 98Z" fill="#9fd3ff"/>
      <path d="M44 74 50 84 56 74" fill="#fff"/>
      <circle cx="28" cy="52" r="6" fill="#f3c9a8"/><circle cx="72" cy="52" r="6" fill="#f3c9a8"/>
      <ellipse cx="50" cy="50" rx="22" ry="24" fill="#f3c9a8"/>
      <path d="M28 46Q26 22 50 22Q74 22 72 46Q68 33 56 32Q44 36 34 34Q30 38 28 46Z" fill="#5a4033"/>
      <path d="M37 43q5-3 9 0M54 43q5-3 9 0" fill="none" stroke-width="2"/>
      ${eyes(42, 58, 50)}
      <path d="M40 62Q45 57 50 60Q55 57 60 62Q55 65 50 63Q45 65 40 62Z" fill="#5a4033"/>
      ${smile(50, 67, 5)}${cheek(36, 58)}${cheek(64, 58)}`,

    mesa: `
      <path d="M44 38 46 22H54L56 38Z" fill="#9fd3ff"/>
      ${thick('M50 22V12', '#7fcf86', 2)}
      <circle cx="50" cy="10" r="5" fill="#ffb3c7"/>
      <rect x="8" y="38" width="84" height="10" rx="3" fill="#e2a96e"/>
      <rect x="24" y="48" width="52" height="8" fill="#c98f55"/>
      <rect x="16" y="48" width="9" height="40" rx="2" fill="#c98f55"/>
      <rect x="75" y="48" width="9" height="40" rx="2" fill="#c98f55"/>
      <path d="M4 90h92" fill="none" stroke="#cdbfe0" stroke-width="3"/>`,

    sopa: `
      <path d="M38 30q-4-6 0-12t0-12M50 30q-4-6 0-12t0-12M62 30q-4-6 0-12t0-12" fill="none" stroke="#cdbfe0" stroke-width="3"/>
      <ellipse cx="50" cy="46" rx="36" ry="8" fill="#ffb84d"/>
      <circle cx="38" cy="45" r="3" fill="#8fdc8a" stroke="none"/><circle cx="58" cy="46" r="3" fill="#ff7b7b" stroke="none"/><circle cx="66" cy="44" r="2.4" fill="#8fdc8a" stroke="none"/>
      <path d="M14 46Q14 82 50 82Q86 82 86 46Z" fill="#9fd3ff"/>
      <rect x="35" y="80" width="30" height="7" rx="3" fill="#7dbcf0"/>
      ${eyes(42, 58, 62)}${smile(50, 69, 4)}${cheek(36, 68)}${cheek(64, 68)}`,

    mono: `
      <circle cx="20" cy="50" r="11" fill="#b07d56"/><circle cx="20" cy="50" r="6" fill="#f1d0a8" stroke="none"/>
      <circle cx="80" cy="50" r="11" fill="#b07d56"/><circle cx="80" cy="50" r="6" fill="#f1d0a8" stroke="none"/>
      <circle cx="50" cy="48" r="28" fill="#b07d56"/>
      <path d="M50 40Q40 28 32 38Q26 48 32 56Q30 74 50 75Q70 74 68 56Q74 48 68 38Q60 28 50 40Z" fill="#f1d0a8"/>
      <path d="M46 20q4-7 8 0" fill="none"/>
      ${eyes(41, 59, 46)}
      <path d="M47 56h.1M53 56h.1" fill="none" stroke-width="3"/>
      <path d="M40 62q10 9 20 0" fill="none"/>${cheek(35, 60)}${cheek(65, 60)}`,

    sapo: `
      <ellipse cx="26" cy="84" rx="11" ry="5" fill="#8fdc8a"/><ellipse cx="74" cy="84" rx="11" ry="5" fill="#8fdc8a"/>
      <ellipse cx="50" cy="64" rx="34" ry="22" fill="#8fdc8a"/>
      <ellipse cx="50" cy="73" rx="20" ry="11" fill="#d7f5cf" stroke="none"/>
      <circle cx="32" cy="40" r="12" fill="#8fdc8a"/><circle cx="68" cy="40" r="12" fill="#8fdc8a"/>
      <circle cx="32" cy="40" r="7" fill="#fff"/><circle cx="68" cy="40" r="7" fill="#fff"/>
      ${eyes(33, 69, 41, 3.5)}
      <path d="M30 58Q50 70 70 58" fill="none"/>${cheek(26, 62, 4)}${cheek(74, 62, 4)}`,

    pelota: `
      <circle cx="50" cy="52" r="34" fill="#ff9aa2"/>
      <path d="M16.5 46Q50 60 83.5 46V58Q50 72 16.5 58Z" fill="#fff" stroke="none"/>
      <path d="M16.5 46Q50 60 83.5 46M16.5 58Q50 72 83.5 58" fill="none"/>
      <path d="M50 22l3 6.5 7 1-5 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-5 7-1z" fill="#ffe680" stroke-width="2"/>
      <circle cx="50" cy="52" r="34" fill="none"/>
      ${shine(33, 34, 4, 7)}`,
  };

  function svg(name, extraClass) {
    const inner = A[name];
    if (!inner) return '';
    return `<svg class="art ${extraClass || ''}" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g stroke="${O}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${inner}</g></svg>`;
  }

  App.art = {
    svg,
    get names() { return Object.keys(A); },
    has: (n) => !!A[n],
    /** Añade ilustraciones desde otro archivo (js/ui/illustrations-*.js). */
    add: (more) => Object.assign(A, more),
    /** Piezas comunes para dibujar en el mismo estilo. */
    kit: { O, eye, eyes, cheek, smile, shine, thick },
  };
})(window.App);
