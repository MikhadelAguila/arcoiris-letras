/*
 * Ilustraciones: comida y cocina, juguetes y música, frutas y verduras.
 */
(function (App) {
  'use strict';

  const { O, eyes, cheek, smile, shine, thick } = App.art.kit;
  const face = (x1, x2, y, sy, r) => eyes(x1, x2, y, r) + smile((x1 + x2) / 2, sy, 3.5) + cheek(x1 - 5, sy - 2, 3) + cheek(x2 + 5, sy - 2, 3);
  const steam = (xs, y) => xs.map((x) => `<path d="M${x} ${y}q-4-5 0-10t0-10" fill="none" stroke="#cdbfe0" stroke-width="3"/>`).join('');

  App.art.add({
    /* ---------- Comida y cocina ---------- */
    galleta: `
      <circle cx="50" cy="52" r="34" fill="#e8b27c"/>
      <g fill="#7a4a35" stroke="none"><circle cx="34" cy="38" r="4"/><circle cx="66" cy="36" r="3.5"/><circle cx="72" cy="58" r="4"/><circle cx="30" cy="64" r="3.5"/><circle cx="50" cy="78" r="3.5"/></g>
      <path d="M78 30Q86 22 92 28Q86 34 80 34Z" fill="#fdf8ff" stroke="none"/>
      ${face(42, 58, 50, 58, 2.8)}`,

    pastel: `
      <path d="M50 6q-4 6 0 10q4-4 0-10Z" fill="#ffa94d" stroke-width="1.8"/>
      <rect x="47" y="16" width="6" height="14" rx="2" fill="#9fd3ff"/>
      <rect x="16" y="54" width="68" height="30" rx="6" fill="#ffd2a1"/>
      <rect x="24" y="30" width="52" height="26" rx="6" fill="#ffd2a1"/>
      <path d="M24 38Q30 46 36 38T48 38 60 38 72 38 76 38V36Q76 30 70 30H30Q24 30 24 36Z" fill="#ffb3c7"/>
      <path d="M16 62Q22 70 28 62T40 62 52 62 64 62 76 62 84 62V60Q84 54 78 54H22Q16 54 16 60Z" fill="#ffb3c7"/>
      <ellipse cx="50" cy="88" rx="40" ry="5" fill="#fff"/>
      <g fill="#ff7b7b" stroke="none"><circle cx="34" cy="74" r="2.4"/><circle cx="50" cy="76" r="2.4"/><circle cx="66" cy="74" r="2.4"/></g>`,

    tarta: `
      <path d="M14 46 80 24 86 46Z" fill="#ffb3c7"/>
      <path d="M14 46H86V78H14Z" fill="#ffe3b0"/>
      <path d="M14 58H86" fill="none" stroke="#ff9aa2" stroke-width="5"/>
      <path d="M14 46H86" fill="none"/>
      <path d="M14 46Q20 54 26 46T38 46 50 46 62 46 74 46 86 46" fill="#fff" stroke-width="2"/>
      <circle cx="70" cy="22" r="7" fill="#ff5a6e"/><path d="M70 15q2-6 8-6" fill="none" stroke="#7fcf86" stroke-width="2.4"/>
      ${face(42, 58, 66, 72, 2.4)}`,

    arroz: `
      ${steam([38, 50, 62], 26)}
      <path d="M18 46Q18 26 50 26Q82 26 82 46Z" fill="#fff"/>
      <g fill="none" stroke="#e6e1ee" stroke-width="2"><path d="M30 38l4-2M42 32l4 1M56 34l3-2M66 40l4 1M38 44l3-1M52 42l4 1"/></g>
      <path d="M12 46H88Q86 80 50 82Q14 80 12 46Z" fill="#ff9aa2"/>
      <path d="M20 58H80" fill="none" stroke="#fff" stroke-width="3"/>
      <path d="M70 20 96 4M74 24 98 10" fill="none" stroke="#c98f55" stroke-width="3.5"/>
      ${face(42, 58, 64, 72, 2.6)}`,

    pollo: `
      <path d="M66 58 84 76" fill="none" stroke-width="10"/>
      <path d="M66 58 84 76" fill="none" stroke="#fff8ec" stroke-width="5"/>
      <circle cx="88" cy="74" r="6" fill="#fff8ec"/><circle cx="82" cy="82" r="6" fill="#fff8ec"/>
      <path d="M30 22Q60 16 70 46Q74 66 54 70Q30 74 20 56Q10 34 30 22Z" fill="#e8a25a"/>
      <path d="M30 32Q40 28 46 34" fill="none" stroke="#fff3d6" stroke-width="3"/>
      ${face(36, 52, 46, 54, 2.6)}`,

    pescado: `
      <ellipse cx="50" cy="82" rx="42" ry="8" fill="#fff"/>
      <path d="M76 52 94 36V70Z" fill="#9fd3ff"/>
      <path d="M8 52Q26 28 54 30Q76 32 80 52Q76 72 54 74Q26 76 8 52Z" fill="#9fd3ff"/>
      <path d="M40 34Q48 52 40 70M54 32Q60 52 54 74" fill="none" stroke="#7dbcf0" stroke-width="2"/>
      <circle cx="24" cy="48" r="5" fill="#fff"/><circle cx="24" cy="48.5" r="2.6" fill="${O}" stroke="none"/>
      <path d="M12 56q4 2 8-1" fill="none"/>
      <path d="M44 20q2-6 8-6M58 22q2-6 8-6" fill="none" stroke="#ffd95a" stroke-width="2.4"/>`,

    salchicha: `
      <path d="M8 66Q6 44 28 48Q50 54 72 48Q94 44 92 66Q90 82 72 80H28Q10 82 8 66Z" fill="#f2c98a"/>
      <path d="M12 56Q14 44 30 48Q50 52 70 48Q88 44 88 56Q86 66 70 64H30Q14 66 12 56Z" fill="#ff8a7a"/>
      <path d="M22 54q6-4 10 0t10 0 10 0 10 0 10 0 10 0" fill="none" stroke="#ffd95a" stroke-width="3"/>
      ${eyes(44, 56, 70, 2.4)}${smile(50, 75, 3)}`,

    jamon: `
      <path d="M70 30 88 12" fill="none" stroke-width="10"/>
      <path d="M70 30 88 12" fill="none" stroke="#fff8ec" stroke-width="5"/>
      <path d="M18 54Q12 30 40 24Q64 20 74 36Q82 60 62 80Q46 92 30 82Q20 74 18 54Z" fill="#ff9aa2"/>
      <path d="M28 50Q30 36 46 34Q60 34 64 46Q66 62 52 70Q38 74 32 66Q26 60 28 50Z" fill="#ffc4d0"/>
      <path d="M34 46q8-6 16 0M36 58q10-4 18 0" fill="none" stroke="#fff" stroke-width="2.5"/>`,

    miel: `
      <path d="M30 28H70V36H30Z" fill="#e2a96e"/>
      <path d="M26 36H74Q84 52 78 80Q76 90 66 90H34Q24 90 22 80Q16 52 26 36Z" fill="#ffc94d"/>
      <path d="M26 36H74L72 44Q66 50 62 44Q56 54 50 44Q44 52 38 44Q32 50 28 44Z" fill="#ffe08a"/>
      <rect x="34" y="56" width="32" height="18" rx="4" fill="#fff8ec"/>
      <path d="M40 65h20" fill="none" stroke="#e2a96e" stroke-width="3"/>
      <path d="M40 10 30 22M50 8v14" fill="none" stroke="#c98f55" stroke-width="3"/>
      <ellipse cx="44" cy="10" rx="9" ry="5" fill="#ffd95a"/>`,

    agua: `
      <path d="M50 8C38 26 22 44 22 62C22 80 36 92 50 92C64 92 78 80 78 62C78 44 62 26 50 8Z" fill="#9fd3ff"/>
      ${shine(36, 58, 5, 10)}
      ${face(42, 58, 64, 72, 2.8)}`,

    zumo: `
      ${thick('M58 22 70 4', '#ff7b9a', 3)}
      <path d="M26 22H74L68 88H32Z" fill="#fff"/>
      <path d="M28 36H72L68 88H32Z" fill="#ffb84d"/>
      <circle cx="74" cy="24" r="12" fill="#ffb84d"/><circle cx="74" cy="24" r="7" fill="#ffe0a0" stroke="none"/>
      <path d="M74 14v20M64 24h20" fill="none" stroke="#ffb84d" stroke-width="1.6"/>
      ${face(42, 58, 58, 66, 2.6)}`,

    yogur: `
      <path d="M22 30H78L72 86H28Z" fill="#fff"/>
      <path d="M24 46H76L74 62H26Z" fill="#ffb3c7" stroke="none"/>
      <path d="M22 30H78L72 86H28Z" fill="none"/>
      <rect x="16" y="22" width="68" height="10" rx="4" fill="#ffb3c7"/>
      <g fill="#ff5a6e" stroke="none"><circle cx="40" cy="54" r="3"/><circle cx="52" cy="52" r="3"/><circle cx="62" cy="55" r="3"/></g>
      ${eyes(42, 58, 70, 2.4)}${smile(50, 76, 3)}`,

    botella: `
      <rect x="42" y="6" width="16" height="10" rx="3" fill="#7fcf86"/>
      <path d="M42 16H58V26Q70 32 70 46V86Q70 92 64 92H36Q30 92 30 86V46Q30 32 42 26Z" fill="#dff4ff"/>
      <path d="M31 54H69V86Q69 91 64 91H36Q31 91 31 86Z" fill="#9fd3ff" stroke="none"/>
      <path d="M42 16H58V26Q70 32 70 46V86Q70 92 64 92H36Q30 92 30 86V46Q30 32 42 26Z" fill="none"/>
      <path d="M38 42v38" fill="none" stroke="#fff" stroke-width="4"/>`,

    cuchillo: `
      <path d="M18 82 62 38Q78 22 90 12Q86 34 70 50L30 90Z" fill="#e1e6f2"/>
      <path d="M68 30 82 18" fill="none" stroke="#fff" stroke-width="3"/>
      <path d="M8 92 26 74 34 82 16 100Z" fill="#c98f55"/>
      <circle cx="20" cy="86" r="1.6" fill="${O}" stroke="none"/><circle cx="26" cy="80" r="1.6" fill="${O}" stroke="none"/>`,

    sarten: `
      <path d="M68 56 96 70" fill="none" stroke-width="11"/>
      <path d="M68 56 96 70" fill="none" stroke="#5a4e66" stroke-width="6"/>
      <ellipse cx="40" cy="54" rx="36" ry="24" fill="#5a4e66"/>
      <ellipse cx="40" cy="52" rx="29" ry="18" fill="#7d7290" stroke="none"/>
      <path d="M24 50Q22 38 34 40Q42 32 52 40Q62 42 58 52Q60 64 46 62Q34 66 28 60Q18 58 24 50Z" fill="#fff"/>
      <circle cx="40" cy="51" r="8" fill="#ffd23f"/>
      ${shine(37, 48, 2.4, 1.6)}`,

    tetera: `
      ${steam([24], 30)}
      <path d="M70 46Q90 40 88 56Q86 66 72 66" fill="none" stroke-width="8"/>
      <path d="M70 46Q90 40 88 56Q86 66 72 66" fill="none" stroke="#9fe3c4" stroke-width="3.5"/>
      <path d="M26 56 10 40 14 36 32 50Z" fill="#9fe3c4"/>
      <ellipse cx="50" cy="64" rx="26" ry="22" fill="#9fe3c4"/>
      <path d="M30 46Q50 34 70 46" fill="#7fd0ad"/>
      <circle cx="50" cy="38" r="5" fill="#ffd95a"/>
      <ellipse cx="50" cy="86" rx="22" ry="4" fill="#7fd0ad"/>
      ${face(42, 58, 64, 72, 2.6)}`,

    nevera: `
      <rect x="22" y="6" width="56" height="86" rx="8" fill="#e6f6ff"/>
      <path d="M22 38H78" fill="none"/>
      <path d="M68 16v14M68 46v22" fill="none" stroke-width="5"/>
      <path d="M68 16v14M68 46v22" fill="none" stroke="#c9cdd8" stroke-width="2"/>
      <circle cx="34" cy="20" r="4" fill="#ff7b7b"/><rect x="30" y="48" width="10" height="10" rx="2" fill="#ffd95a" transform="rotate(10 35 53)"/>
      ${face(42, 58, 66, 74, 2.6)}
      <path d="M28 92v4M72 92v4" fill="none" stroke-width="4"/>`,

    horno: `
      <rect x="12" y="14" width="76" height="76" rx="8" fill="#e1e6f2"/>
      <path d="M12 30H88" fill="none"/>
      <g fill="#fff"><circle cx="26" cy="22" r="4"/><circle cx="40" cy="22" r="4"/><circle cx="54" cy="22" r="4"/></g>
      <rect x="72" y="19" width="10" height="6" rx="2" fill="#ff7b7b"/>
      <rect x="22" y="38" width="56" height="42" rx="6" fill="#ffb84d"/>
      <rect x="28" y="44" width="44" height="30" rx="4" fill="#ffe08a"/>
      <path d="M36 66Q38 54 50 54Q62 54 64 66Z" fill="#e8a25a"/>
      <path d="M30 36h40" fill="none" stroke-width="4"/>`,

    caramelo: `
      <path d="M28 50 8 34V66ZM72 50 92 34V66Z" fill="#ff9aa2"/>
      <circle cx="50" cy="50" r="24" fill="#ffb3c7"/>
      <path d="M32 36Q50 50 34 66M50 26Q66 50 50 74M68 36Q50 50 66 66" fill="none" stroke="#fff" stroke-width="4"/>
      <circle cx="50" cy="50" r="24" fill="none"/>
      ${shine(40, 38, 4, 3)}`,

    chocolate: `
      <path d="M18 14H82V54H18Z" fill="#fff"/>
      <path d="M18 14H82V42Q70 50 58 40Q46 50 34 40Q26 48 18 42Z" fill="#9fd3ff" stroke="none"/>
      <rect x="18" y="42" width="64" height="48" rx="4" fill="#8a5a3c"/>
      <path d="M18 58H82M18 74H82M39 42V90M60 42V90" fill="none" stroke="#6b4430" stroke-width="2.5"/>
      <path d="M18 14H82V42" fill="none"/>
      ${eyes(44, 56, 64, 2.4)}<path d="M46 70q4 4 8 0" fill="none" stroke="#fff" stroke-width="2"/>`,

    /* ---------- Juguetes y música ---------- */
    osito: `
      <circle cx="28" cy="26" r="11" fill="#e8b27c"/><circle cx="28" cy="26" r="5.5" fill="#ffd2a1" stroke="none"/>
      <circle cx="72" cy="26" r="11" fill="#e8b27c"/><circle cx="72" cy="26" r="5.5" fill="#ffd2a1" stroke="none"/>
      <ellipse cx="30" cy="70" rx="9" ry="7" fill="#e8b27c"/><ellipse cx="70" cy="70" rx="9" ry="7" fill="#e8b27c"/>
      <ellipse cx="36" cy="88" rx="11" ry="8" fill="#e8b27c"/><ellipse cx="64" cy="88" rx="11" ry="8" fill="#e8b27c"/>
      <ellipse cx="50" cy="74" rx="18" ry="18" fill="#e8b27c"/>
      <ellipse cx="50" cy="76" rx="10" ry="11" fill="#ffd2a1" stroke="none"/>
      <circle cx="50" cy="40" r="22" fill="#e8b27c"/>
      <ellipse cx="50" cy="48" rx="9" ry="7" fill="#ffd2a1"/>
      <ellipse cx="50" cy="45" rx="3.6" ry="2.6" fill="${O}"/>
      ${eyes(42, 58, 36, 2.8)}
      <path d="M38 58 50 62 62 58 62 66 50 62 38 66Z" fill="#ff7b9a" stroke-width="2"/>`,

    peonza: `
      <path d="M50 4V20" fill="none" stroke-width="5"/>
      <path d="M14 40Q50 10 86 40Q72 70 50 94Q28 70 14 40Z" fill="#ff9aa2"/>
      <path d="M14 40Q50 52 86 40Q84 48 80 52Q50 62 20 52Q16 48 14 40Z" fill="#ffd95a"/>
      <path d="M24 64Q50 72 76 64" fill="none" stroke="#9fd3ff" stroke-width="5"/>
      <path d="M8 88q8-4 16 0M76 88q8-4 16 0" fill="none" stroke="#cdbfe0" stroke-width="2.5"/>`,

    canica: `
      <circle cx="50" cy="52" r="34" fill="#bfe3ff"/>
      <path d="M26 40Q42 50 36 70Q54 56 74 66Q66 48 72 32Q54 42 40 26" fill="#7fb5ff" stroke="none"/>
      <path d="M30 64Q46 58 52 44" fill="none" stroke="#ff7b9a" stroke-width="5"/>
      <circle cx="50" cy="52" r="34" fill="none"/>
      ${shine(36, 34, 7, 5)}`,

    cubo: `
      <path d="M26 30Q50 4 74 30" fill="none" stroke-width="3.5"/>
      <path d="M18 30H82L74 88H26Z" fill="#ff9aa2"/>
      <path d="M14 30H86V38H14Z" fill="#ff7b7b"/>
      <path d="M24 50Q34 44 40 50" fill="none" stroke="#fff" stroke-width="3"/>
      <g fill="#ffe3a3"><circle cx="34" cy="26" r="6"/><circle cx="46" cy="22" r="7"/><circle cx="60" cy="24" r="6"/></g>
      <path d="M14 30H86V38H14Z" fill="#ff7b7b"/>
      <path d="M60 64l3 5 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#ffd95a" stroke-width="1.8"/>`,

    pala: `
      ${thick('M76 8 44 52', '#7fd08a', 6)}
      <rect x="70" y="2" width="20" height="9" rx="4" fill="#7fd08a" transform="rotate(-54 80 6)"/>
      <path d="M44 48Q60 58 52 72Q38 94 16 90Q8 72 22 56Q32 44 44 48Z" fill="#ffd95a"/>
      <path d="M26 62Q30 56 36 58" fill="none" stroke="#fff" stroke-width="3"/>`,

    robot: `
      <path d="M50 14V4" fill="none"/><circle cx="50" cy="4" r="4" fill="#ff7b7b"/>
      <rect x="28" y="14" width="44" height="32" rx="8" fill="#c9cdd8"/>
      <rect x="22" y="24" width="6" height="12" rx="2" fill="#9aa3b8"/><rect x="72" y="24" width="6" height="12" rx="2" fill="#9aa3b8"/>
      <circle cx="40" cy="28" r="6" fill="#fff"/><circle cx="60" cy="28" r="6" fill="#fff"/>
      <circle cx="40" cy="28" r="3" fill="#7fb5ff" stroke="none"/><circle cx="60" cy="28" r="3" fill="#7fb5ff" stroke="none"/>
      <rect x="40" y="37" width="20" height="5" rx="2" fill="#fff" stroke-width="1.8"/>
      <rect x="24" y="50" width="52" height="34" rx="8" fill="#9fd3ff"/>
      <rect x="36" y="58" width="28" height="16" rx="4" fill="#fff"/>
      <g fill="#ff7b7b" stroke="none"><circle cx="43" cy="66" r="2.6"/></g><g fill="#ffd95a" stroke="none"><circle cx="50" cy="66" r="2.6"/></g><g fill="#8fdc8a" stroke="none"><circle cx="57" cy="66" r="2.6"/></g>
      <path d="M24 60 12 72M76 60l12 12" fill="none" stroke-width="5"/>
      <path d="M38 84v10M62 84v10" fill="none" stroke-width="6"/>`,

    piano: `
      <path d="M12 22Q12 12 22 12H78Q88 12 88 22V50H12Z" fill="#5a4e66"/>
      <rect x="10" y="48" width="80" height="30" rx="3" fill="#fff"/>
      <path d="M20 48v30M30 48v30M40 48v30M50 48v30M60 48v30M70 48v30M80 48v30" fill="none" stroke-width="2"/>
      <g fill="${O}" stroke="none"><rect x="17" y="48" width="6" height="17"/><rect x="27" y="48" width="6" height="17"/><rect x="47" y="48" width="6" height="17"/><rect x="57" y="48" width="6" height="17"/><rect x="67" y="48" width="6" height="17"/></g>
      <path d="M18 78v14M82 78v14" fill="none" stroke-width="5"/>
      <path d="M34 28q4-8 10-4v10M60 24q4-8 10-4v10" fill="none" stroke="#ffd95a" stroke-width="2.5"/>
      <circle cx="42" cy="34" r="3" fill="#ffd95a" stroke="none"/><circle cx="68" cy="30" r="3" fill="#ffd95a" stroke="none"/>`,

    flauta: `
      <path d="M12 86 82 16" fill="none" stroke-width="14"/>
      <path d="M12 86 82 16" fill="none" stroke="#ffd2a1" stroke-width="9"/>
      <path d="M72 26 82 16" fill="none" stroke="#ff9aa2" stroke-width="9"/>
      <g fill="${O}" stroke="none"><circle cx="58" cy="40" r="2.6"/><circle cx="48" cy="50" r="2.6"/><circle cx="38" cy="60" r="2.6"/><circle cx="28" cy="70" r="2.6"/></g>
      <path d="M70 60q4-8 10-4v10M80 72q4-8 10-4v10" fill="none" stroke="#b8a6ff" stroke-width="2.5"/>
      <circle cx="78" cy="66" r="3" fill="#b8a6ff" stroke="none"/><circle cx="88" cy="78" r="3" fill="#b8a6ff" stroke="none"/>`,

    guitarra: `
      <path d="M58 40 84 14" fill="none" stroke-width="9"/>
      <path d="M58 40 84 14" fill="none" stroke="#a0694a" stroke-width="5"/>
      <rect x="80" y="4" width="14" height="18" rx="4" fill="#a0694a" transform="rotate(45 87 13)"/>
      <path d="M42 34Q58 24 64 40Q70 54 58 60Q64 78 48 88Q32 98 18 84Q4 70 14 56Q20 46 32 48Q30 38 42 34Z" fill="#ffb84d"/>
      <circle cx="44" cy="58" r="8" fill="#7a4a35"/>
      <path d="M30 74 82 16" fill="none" stroke="#fff" stroke-width="1.4"/>
      <path d="M26 72 36 82" fill="none" stroke-width="4"/>`,

    patinete: `
      ${thick('M70 74 62 14', '#7fb5ff', 4)}
      <path d="M50 14H76" fill="none" stroke-width="7"/>
      <path d="M50 14H76" fill="none" stroke="#ff9aa2" stroke-width="3.5"/>
      <path d="M16 72H74" fill="none" stroke-width="9"/>
      <path d="M16 72H74" fill="none" stroke="#7fb5ff" stroke-width="5"/>
      <circle cx="22" cy="82" r="8" fill="#5a4e66"/><circle cx="22" cy="82" r="3" fill="#e1e6f2" stroke="none"/>
      <circle cx="72" cy="82" r="8" fill="#5a4e66"/><circle cx="72" cy="82" r="3" fill="#e1e6f2" stroke="none"/>`,

    columpio: `
      <path d="M8 92 20 10H80L92 92" fill="none" stroke-width="8"/>
      <path d="M8 92 20 10H80L92 92" fill="none" stroke="#ff9aa2" stroke-width="4"/>
      <path d="M38 12V64M62 12V64" fill="none" stroke-width="2"/>
      <rect x="32" y="62" width="36" height="8" rx="3" fill="#ffd95a"/>
      <path d="M4 94h92" fill="none" stroke="#8fdc8a" stroke-width="4"/>`,

    tobogan: `
      <path d="M22 92V24M36 92V24" fill="none" stroke-width="6"/>
      <path d="M22 92V24M36 92V24" fill="none" stroke="#9fd3ff" stroke-width="2"/>
      <path d="M22 40h14M22 56h14M22 72h14" fill="none" stroke-width="3"/>
      <path d="M36 24Q48 22 56 40Q66 66 90 80V92Q62 82 50 56Q44 40 36 38Z" fill="#ffd95a"/>
      <rect x="18" y="18" width="22" height="8" rx="3" fill="#ff9aa2"/>
      <path d="M4 94h92" fill="none" stroke="#8fdc8a" stroke-width="4"/>`,

    trompeta: `
      <path d="M8 46H16V58H8Z" fill="#ffd95a"/>
      <path d="M16 48H58V56H16Z" fill="#ffd95a"/>
      <path d="M58 52 90 30V74Z" fill="#ffd95a"/>
      <ellipse cx="90" cy="52" rx="5" ry="22" fill="#ffe680"/>
      <path d="M28 56Q28 72 42 72Q54 72 54 56" fill="none" stroke-width="6"/>
      <path d="M28 56Q28 72 42 72Q54 72 54 56" fill="none" stroke="#ffd95a" stroke-width="2.5"/>
      <g fill="#fff"><rect x="30" y="38" width="5" height="10" rx="2"/><rect x="38" y="38" width="5" height="10" rx="2"/><rect x="46" y="38" width="5" height="10" rx="2"/></g>
      ${shine(70, 44, 6, 2)}`,

    bicicleta: `
      <circle cx="24" cy="66" r="18" fill="none" stroke-width="5"/>
      <circle cx="76" cy="66" r="18" fill="none" stroke-width="5"/>
      <circle cx="24" cy="66" r="18" fill="none" stroke="#c9cdd8" stroke-width="2"/>
      <circle cx="76" cy="66" r="18" fill="none" stroke="#c9cdd8" stroke-width="2"/>
      <path d="M24 66 40 40H68L76 66M40 40 50 66 68 40M50 66H24M36 30h12M68 40 64 24h10" fill="none" stroke-width="6"/>
      <path d="M24 66 40 40H68L76 66M40 40 50 66 68 40M50 66H24" fill="none" stroke="#ff7b7b" stroke-width="3"/>
      <path d="M36 30h12" fill="none" stroke="#5a4e66" stroke-width="3"/>
      <circle cx="50" cy="66" r="4" fill="#ffd95a"/>`,

    /* ---------- Frutas ---------- */
    melon: `
      <ellipse cx="50" cy="54" rx="40" ry="32" fill="#c8e88a"/>
      <path d="M18 42Q50 30 82 42M12 56Q50 46 88 56M18 70Q50 62 82 70" fill="none" stroke="#a6cf6a" stroke-width="2.4"/>
      <path d="M50 22Q52 14 58 12" fill="none" stroke-width="3"/>
      ${face(42, 58, 56, 64, 2.8)}`,

    kiwi: `
      <circle cx="50" cy="52" r="36" fill="#a0694a"/>
      <circle cx="50" cy="52" r="30" fill="#9fe38a"/>
      <circle cx="50" cy="52" r="12" fill="#f0ffe0" stroke="none"/>
      <g fill="${O}" stroke="none">
        <ellipse cx="50" cy="34" rx="1.4" ry="2.4"/><ellipse cx="50" cy="70" rx="1.4" ry="2.4"/><ellipse cx="32" cy="52" rx="2.4" ry="1.4"/><ellipse cx="68" cy="52" rx="2.4" ry="1.4"/>
        <ellipse cx="37" cy="39" rx="1.4" ry="2.4" transform="rotate(-45 37 39)"/><ellipse cx="63" cy="65" rx="1.4" ry="2.4" transform="rotate(-45 63 65)"/>
        <ellipse cx="63" cy="39" rx="1.4" ry="2.4" transform="rotate(45 63 39)"/><ellipse cx="37" cy="65" rx="1.4" ry="2.4" transform="rotate(45 37 65)"/>
      </g>
      ${eyes(45, 55, 50, 2)}${smile(50, 55, 2.4)}`,

    mango: `
      <path d="M30 24Q60 8 80 34Q94 60 74 80Q52 96 30 82Q10 66 16 44Q20 30 30 24Z" fill="#ffb84d"/>
      <path d="M50 18Q66 22 80 34Q88 48 84 60Q70 34 50 18Z" fill="#ff8a7a" stroke="none"/>
      <path d="M30 24Q60 8 80 34Q94 60 74 80Q52 96 30 82Q10 66 16 44Q20 30 30 24Z" fill="none"/>
      <path d="M38 20Q34 10 40 6" fill="none" stroke-width="3"/>
      <path d="M40 10Q50 0 60 6Q50 14 40 10Z" fill="#8fdc8a"/>
      ${face(42, 58, 54, 62, 2.8)}`,

    coco: `
      <circle cx="50" cy="54" r="36" fill="#a0694a"/>
      <path d="M22 40q6-4 10 0M64 30q6-2 8 4M70 70q4-4 8 0M26 70q4 4 8 2" fill="none" stroke="#7a4a35" stroke-width="2"/>
      <g fill="#5a4033" stroke="none"><circle cx="42" cy="28" r="3.5"/><circle cx="58" cy="28" r="3.5"/><circle cx="50" cy="38" r="3.5"/></g>
      ${face(42, 58, 56, 64, 2.8)}`,

    mora: `
      <path d="M50 24Q46 12 52 6" fill="none" stroke-width="3"/>
      <path d="M36 28Q50 18 64 28Q56 34 50 30Q44 34 36 28Z" fill="#8fdc8a"/>
      <g fill="#5a2e78"><circle cx="41" cy="34" r="6"/><circle cx="50" cy="34" r="6"/><circle cx="59" cy="34" r="6"/><circle cx="36.5" cy="44" r="6"/><circle cx="45.5" cy="44" r="6"/><circle cx="54.5" cy="44" r="6"/><circle cx="63.5" cy="44" r="6"/><circle cx="32" cy="54" r="6"/><circle cx="41" cy="54" r="6"/><circle cx="50" cy="54" r="6"/><circle cx="59" cy="54" r="6"/><circle cx="68" cy="54" r="6"/><circle cx="36.5" cy="64" r="6"/><circle cx="45.5" cy="64" r="6"/><circle cx="54.5" cy="64" r="6"/><circle cx="63.5" cy="64" r="6"/><circle cx="41" cy="74" r="6"/><circle cx="50" cy="74" r="6"/><circle cx="59" cy="74" r="6"/><circle cx="45.5" cy="82" r="6"/><circle cx="54.5" cy="82" r="6"/></g>
      <g fill="#b48ad6" stroke="none"><circle cx="39" cy="32" r="1.6"/><circle cx="57" cy="32" r="1.6"/><circle cx="43.5" cy="42" r="1.6"/><circle cx="61.5" cy="42" r="1.6"/><circle cx="39" cy="52" r="1.6"/><circle cx="57" cy="52" r="1.6"/><circle cx="34.5" cy="62" r="1.6"/><circle cx="52.5" cy="62" r="1.6"/><circle cx="39" cy="72" r="1.6"/><circle cx="57" cy="72" r="1.6"/><circle cx="52.5" cy="80" r="1.6"/></g>`,

    ciruela: `
      <path d="M50 22Q48 12 54 6" fill="none" stroke-width="3"/>
      <path d="M54 12Q66 4 74 12Q64 20 54 12Z" fill="#8fdc8a"/>
      <path d="M50 24C26 20 14 42 18 62C22 82 40 92 52 90C70 88 84 72 82 52C80 32 68 24 50 24Z" fill="#b57ad9"/>
      <path d="M50 26Q44 56 52 90" fill="none" stroke="#9a5fc0" stroke-width="2"/>
      ${shine(30, 44, 4, 8)}
      ${face(40, 62, 56, 64, 2.6)}`,

    aguacate: `
      <path d="M50 8C36 8 30 24 26 40C20 60 22 92 50 92C78 92 80 60 74 40C70 24 64 8 50 8Z" fill="#5fb06a"/>
      <path d="M50 16C40 16 36 30 33 42C28 60 32 84 50 84C68 84 72 60 67 42C64 30 60 16 50 16Z" fill="#d9f0a0" stroke="none"/>
      <circle cx="50" cy="62" r="13" fill="#a0694a"/>
      ${shine(45, 57, 3, 2)}
      ${eyes(44, 56, 34, 2.4)}${smile(50, 40, 3)}`,

    melocoton: `
      <path d="M50 22Q48 12 54 6" fill="none" stroke-width="3"/>
      <path d="M54 12Q66 4 74 12Q64 20 54 12Z" fill="#8fdc8a"/>
      <circle cx="50" cy="56" r="34" fill="#ffc29a"/>
      <path d="M50 22Q40 56 50 90" fill="none" stroke="#f2a07a" stroke-width="2.4"/>
      <path d="M62 30Q82 40 80 64Q76 82 60 88Q74 60 62 30Z" fill="#ff9a8a" stroke="none" opacity=".6"/>
      ${face(36, 58, 56, 64, 2.6)}`,

    /* ---------- Verduras ---------- */
    ajo: `
      <path d="M50 6Q46 14 48 22H52Q54 14 50 6Z" fill="#c8f2b8"/>
      <path d="M48 22C30 30 16 50 22 70C26 84 40 90 50 90C60 90 74 84 78 70C84 50 70 30 52 22Z" fill="#fff8ec"/>
      <path d="M50 24Q36 52 42 88M50 24Q64 52 58 88M50 24V90" fill="none" stroke="#e6dccb" stroke-width="2"/>
      <path d="M42 90l-3 6M50 90v6M58 90l3 6" fill="none" stroke-width="2"/>
      ${eyes(40, 60, 58, 2.6)}${smile(50, 66, 3)}`,

    seta: `
      <path d="M36 56Q34 82 40 90H60Q66 82 64 56Z" fill="#fff8ec"/>
      <path d="M8 56Q8 14 50 14Q92 14 92 56Q72 62 50 60Q28 62 8 56Z" fill="#ff7b7b"/>
      <g fill="#fff" stroke="none"><circle cx="30" cy="34" r="6"/><circle cx="54" cy="26" r="5"/><circle cx="74" cy="40" r="7"/><circle cx="46" cy="46" r="4"/></g>
      ${eyes(44, 56, 70, 2.4)}${smile(50, 76, 3)}`,

    patata: `
      <path d="M20 40Q22 20 48 22Q74 20 82 40Q90 62 70 78Q48 92 26 78Q12 62 20 40Z" fill="#e0b07a"/>
      <g fill="#c98f55" stroke="none"><circle cx="30" cy="40" r="2"/><circle cx="70" cy="34" r="2"/><circle cx="74" cy="62" r="2"/><circle cx="34" cy="70" r="2"/></g>
      ${face(42, 58, 52, 60, 2.8)}`,

    rabano: `
      <path d="M50 30 36 6 46 14 50 2 54 14 64 6Z" fill="#8fdc8a"/>
      <path d="M50 28C30 28 20 44 24 60C28 76 42 82 50 96C58 82 72 76 76 60C80 44 70 28 50 28Z" fill="#ff6b8b"/>
      <path d="M40 74Q50 82 60 74Q56 84 50 96Q44 84 40 74Z" fill="#fff" stroke="none"/>
      <path d="M50 28C30 28 20 44 24 60C28 76 42 82 50 96C58 82 72 76 76 60C80 44 70 28 50 28Z" fill="none"/>
      ${face(42, 58, 50, 58, 2.6)}`,

    brocoli: `
      <path d="M40 54 36 92H64L60 54Z" fill="#a8e6a1"/>
      <g fill="#5fb06a">
        <circle cx="30" cy="44" r="16"/><circle cx="50" cy="30" r="18"/><circle cx="70" cy="44" r="16"/><circle cx="50" cy="52" r="14"/>
      </g>
      <path d="M44 60 50 70 56 60" fill="none" stroke="#7fcf86" stroke-width="2"/>
      ${eyes(44, 56, 78, 2.4)}${smile(50, 84, 3)}`,

    coliflor: `
      <path d="M14 60Q10 80 30 86Q22 70 28 60ZM86 60Q90 80 70 86Q78 70 72 60Z" fill="#8fdc8a"/>
      <path d="M22 62Q18 86 50 88Q82 86 78 62Z" fill="#a8e6a1"/>
      <g fill="#fff8ec">
        <circle cx="30" cy="48" r="14"/><circle cx="50" cy="36" r="16"/><circle cx="70" cy="48" r="14"/><circle cx="40" cy="60" r="12"/><circle cx="60" cy="60" r="12"/>
      </g>
      ${eyes(44, 56, 50, 2.4)}${smile(50, 56, 3)}`,

    pimiento: `
      <path d="M50 20Q48 10 56 6" fill="none" stroke-width="4"/>
      <path d="M40 22Q50 16 60 22L58 28H42Z" fill="#7fcf86"/>
      <path d="M30 26Q50 20 70 26Q86 30 82 52Q78 82 64 90Q56 94 50 86Q44 94 36 90Q22 82 18 52Q14 30 30 26Z" fill="#ff5a6e"/>
      <path d="M50 30V84" fill="none" stroke="#e8445a" stroke-width="2"/>
      ${shine(32, 44, 4, 9)}
      ${face(40, 60, 54, 62, 2.6)}`,

    guisante: `
      <path d="M10 70Q14 34 54 24Q86 18 92 26Q88 34 76 40Q54 70 22 76Q12 78 10 70Z" fill="#7fcf86"/>
      <path d="M92 26 98 18" fill="none" stroke-width="3"/>
      <g fill="#a8e6a1"><circle cx="30" cy="62" r="9"/><circle cx="46" cy="52" r="9"/><circle cx="62" cy="42" r="9"/><circle cx="76" cy="32" r="7"/></g>
      ${eyes(27, 33, 61, 1.6)}${eyes(43, 49, 51, 1.6)}${eyes(59, 65, 41, 1.6)}`,

    berenjena: `
      <path d="M62 22 60 8 66 6 68 20" fill="#7fcf86"/>
      <path d="M54 24Q66 16 76 26L72 34Q64 28 56 32Z" fill="#7fcf86"/>
      <path d="M56 30Q74 28 74 50Q74 66 62 80Q46 96 28 88Q14 80 20 64Q26 52 42 44Q52 38 56 30Z" fill="#8c4fb8"/>
      ${shine(36, 66, 3, 8)}
      ${eyes(50, 62, 56, 2.4)}${smile(56, 64, 3)}`,

    calabaza: `
      <path d="M50 20Q48 10 56 6" fill="none" stroke-width="4"/>
      <path d="M56 12Q66 4 74 12Q64 18 56 12Z" fill="#8fdc8a"/>
      <ellipse cx="30" cy="56" rx="20" ry="30" fill="#ffa94d"/>
      <ellipse cx="70" cy="56" rx="20" ry="30" fill="#ffa94d"/>
      <ellipse cx="50" cy="56" rx="18" ry="34" fill="#ffb84d"/>
      ${face(42, 58, 54, 62, 2.8)}`,
  });
})(window.App);
