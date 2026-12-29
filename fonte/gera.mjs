// Gera as imagens do perfil (img/*.svg). Uso: node fonte/gera.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'img');
const BG = '#0b0c0e', RED = '#ff3d1f', WHITE = '#efeee8', MUD = '#8b9096', GR = '#22262c', LINE = '#30353c';
const MONO = `font-family="ui-monospace,SFMono-Regular,'Cascadia Mono',Consolas,Menlo,'DejaVu Sans Mono',monospace"`;
const f = n => +n.toFixed(1);
const hx = n => n.toString(16).toUpperCase().padStart(2, '0');
// A parede de bytes do topo é ASCII de verdade
const MSG = 'se voce decodificou isto, a gente fala a mesma lingua. hian moreira // engenharia reversa // todo binario conta uma historia // ';

// ---------- letreiro próprio: traço 16 numa caixa de 100 de altura
const O = 'M24 8H60Q76 8 76 24V76Q76 92 60 92H24Q8 92 8 76V24Q8 8 24 8Z', P = 'M8 100V8H60Q76 8 76 24V44Q76 60 60 60H8';
const G = {
  A: [84, 'M8 100V24Q8 8 24 8H60Q76 8 76 24V100M8 62H76'], B: [84, 'M8 50H60Q76 50 76 66V76Q76 92 60 92H8V8H56Q70 8 70 22V36Q70 50 56 50'],
  C: [82, 'M82 8H24Q8 8 8 24V76Q8 92 24 92H82'], D: [84, 'M8 8H60Q76 8 76 24V76Q76 92 60 92H8Z'],
  E: [80, 'M80 8H24Q8 8 8 24V76Q8 92 24 92H80M8 50H74'], F: [78, 'M8 100V24Q8 8 24 8H78M8 50H70'], G: [84, 'M80 8H24Q8 8 8 24V76Q8 92 24 92H76V52H46'],
  H: [84, 'M8 0V100M76 0V100M8 50H76'], I: [16, 'M8 0V100'], J: [84, 'M76 0V76Q76 92 60 92H24Q8 92 8 76V62'],
  K: [84, 'M8 0V100M8 50H36M34 52L77 3M34 48L77 97'], L: [78, 'M8 0V76Q8 92 24 92H78'], M: [104, 'M8 100V9L52 58L96 9V100'], N: [84, 'M8 100V9L76 91V0'],
  O: [84, O], P: [84, P], Q: [86, O + 'M48 66L80 104'], R: [84, P + 'M42 60L76 98'],
  S: [84, 'M78 8H24Q8 8 8 24V34Q8 50 24 50H60Q76 50 76 66V76Q76 92 60 92H6'], T: [84, 'M0 8H84M42 8V100'],
  U: [84, 'M8 0V76Q8 92 24 92H60Q76 92 76 76V0'], V: [88, 'M7 0L44 88L81 0'], W: [116, 'M7 0L32 90L58 22L84 90L109 0'], X: [84, 'M6 2L78 98M78 2L6 98'], Y: [84, 'M6 0L42 48L78 0M42 44V100'],
  0: [84, O], 4: [84, 'M8 0V48Q8 64 24 64H76M76 0V100'], 5: [84, 'M80 8H8V50H60Q76 50 76 66V76Q76 92 60 92H6'], 6: [84, 'M76 8H24Q8 8 8 24V76Q8 92 24 92H60Q76 92 76 76V62Q76 46 60 46H8'],
  2: [84, 'M6 8H60Q76 8 76 24V34Q76 50 60 50H24Q8 50 8 66V92H80'], '#': [92, 'M32 4L24 96M68 4L60 96M4 34H90M2 66H88'],
};
const larg = (t, h) => ([...t].reduce((a, c) => a + (c === ' ' ? 46 : G[c][0] + 17), 0) - 17) * h / 100;
function letras(txt, x, y, h, cor, fim) {
  if (fim) x -= larg(txt, h); let cx = 0, d = '';
  for (const ch of txt) { if (ch === ' ') { cx += 46; continue; } if (!G[ch]) throw new Error('sem glifo: ' + ch); d += `<path transform="translate(${cx} 0)" d="${G[ch][1]}"/>`; cx += G[ch][0] + 17; }
  return `<g transform="translate(${f(x)} ${y}) scale(${h / 100})" fill="none" stroke="${cor}" stroke-width="16" stroke-miterlimit="1.5">${d}</g>`;
}
const doc = (w, h, titulo, corpo, css = '', defs = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${titulo}"><title>${titulo}</title><defs><clipPath id="c"><rect width="${w}" height="${h}" rx="14"/></clipPath>${defs}</defs><style>${css}</style><g clip-path="url(#c)"><rect width="${w}" height="${h}" fill="${BG}"/>${corpo}</g></svg>\n`;
const salva = (a, s) => writeFileSync(join(OUT, a), s);

// ---------- TOPO: mapa 3D vivo sobre parede de bytes (superfície ilustrativa, não é de nenhum arquivo)
const NX = 22, NY = 15;
const alt = (u, v) => { const c = 1 / (1 + Math.exp(-7 * (v - .42))), r = Math.exp(-(((u - .52) / .36) ** 2)); return .1 + .16 * v + c * (.18 + .62 * r); };
const pr = (u, v, z = alt(u, v)) => [868 + (u - .5) * 560 - (v - .5) * 236, 420 + (u - .5) * 74 - (v - .5) * 226 - z * 262];
const pt = p => p.map(f).join(' ');
function topo() {
  const W = 1280, H = 560; let hexa = '';
  for (let r = 0; r < 22; r++) { let t = '', xs = ''; for (let c = 0; c < 41; c++) { t += hx(MSG.charCodeAt((r * 41 + c) % MSG.length)); xs += `${18 + c * 31} ${27 + c * 31} `; } hexa += `<text x="${xs.trim()}" y="${26 + r * 25}">${t}</text>`; }
  let q = '';
  for (let j = NY - 1; j >= 0; j--) for (let i = 0; i < NX; i++) {
    const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => pt(pr(a / NX, b / NY))), k = Math.min(1, Math.max(0, (alt((i + .5) / NX, (j + .5) / NY) - .1) / .85));
    const mix = (a, b) => Math.round(a + (b - a) * k), d = `M${c.join('L')}Z`;
    q += `<path d="${d}" fill="rgb(${mix(18, 232)},${mix(20, 50)},${mix(24, 22)})" stroke="${k > .5 ? '#ffb09c' : '#7a4438'}" stroke-opacity="${f(.35 + k * .5)}"/><path class="o o${i}" d="${d}" fill="#fff"/>`;
  }
  // paredes de grade atrás do mapa
  let gr = ''; for (let i = 0; i <= 11; i++) gr += `M${pt(pr(i / 11, 1, 0))}L${pt(pr(i / 11, 1, 1.02))}`; for (let k = 0; k <= 5; k++) gr += `M${pt(pr(0, 1, k * .204))}L${pt(pr(1, 1, k * .204))}M${pt(pr(0, 1, k * .204))}L${pt(pr(0, 0, k * .204))}`; for (let j = 0; j <= 7; j++) gr += `M${pt(pr(0, j / 7, 0))}L${pt(pr(0, j / 7, 1.02))}`;
  const cam = []; for (let t = 0; t <= 90; t++) { const a = t / 90 * Math.PI * 2; cam.push(pr(.5 - .37 * Math.cos(a), .5 + .36 * Math.sin(a - .5))); }
  const d = 'M' + cam.map(pt).join('L') + 'Z';
  const css = `.p{offset-path:path("${d}");offset-rotate:0deg;animation:a 14s linear infinite}@keyframes a{from{offset-distance:38%}to{offset-distance:138%}}.o{opacity:0;animation:o 5.5s linear infinite}@keyframes o{0%,14%,100%{opacity:0}7%{opacity:.3}}${Array.from({ length: NX }, (_, i) => `.o${i}{animation-delay:${f(i * .11)}s}`).join('')}.t{stroke-dasharray:900;animation:t 2.2s ease-out both}@keyframes t{from{stroke-dashoffset:900}}`;
  const defs = `<radialGradient id="g" cx="70%" cy="50%" r="55%"><stop offset="0" stop-color="${RED}" stop-opacity=".3"/><stop offset="1" stop-color="${RED}" stop-opacity="0"/></radialGradient><linearGradient id="s"><stop offset="0" stop-color="${BG}" stop-opacity=".94"/><stop offset=".5" stop-color="${BG}" stop-opacity=".6"/><stop offset="1" stop-color="${BG}" stop-opacity=".2"/></linearGradient>`;
  salva('topo.svg', doc(W, H, 'Hian Moreira', `<g ${MONO} font-size="15" font-weight="600" fill="#3a2320">${hexa}</g><rect width="${W}" height="${H}" fill="url(#s)"/><rect width="${W}" height="${H}" fill="url(#g)"/><path d="${gr}" fill="none" stroke="#5a3a34" stroke-opacity=".55"/>${q}<path d="${d}" fill="none" stroke="${WHITE}" stroke-opacity=".6" stroke-width="2" stroke-dasharray="3 7"/><g class="p"><circle r="22" fill="${WHITE}" fill-opacity=".2"/><circle r="8" fill="${WHITE}"/></g><g class="t">${letras('HIAN', 56, 192, 86, WHITE)}${letras('MOREIRA', 56, 302, 86, RED)}</g>`, css, defs));
}

// ---------- FAIXAS DOS PROJETOS (1280 x 250, cada uma com o motivo do que a ferramenta faz)
function faixa(arq, titulo, a, b, motivo, css, defs = '') {
  const brilho = `<radialGradient id="g" cx="78%" cy="50%" r="45%"><stop offset="0" stop-color="${RED}" stop-opacity=".17"/><stop offset="1" stop-color="${RED}" stop-opacity="0"/></radialGradient>`;
  salva(arq, doc(1280, 250, titulo, `<rect width="1280" height="250" fill="url(#g)"/>${motivo}${letras(a, 56, 95, 60, WHITE)}${letras(b, 56 + larg(a, 60) + 30, 95, 60, RED)}`, css, brilho + defs));
}
function chassi() { // procura linha a linha e acende o achado
  let s = '', r = 7, hit = ''; const ch = [...'CHASSI'].map(c => c.charCodeAt(0)), cw = 38, lh = 31;
  for (let l = 0; l < 7; l++) for (let c = 0; c < 15; c++) { r = (r * 73 + 41) % 251; const x = 690 + c * cw, y = 18 + l * lh, ok = l === 4 && c > 4 && c < 11, t = hx(ok ? ch[c - 5] : r);
    s += `<text x="${x}" y="${y + 22}">${t}</text>`; if (ok) hit += `<rect x="${x - 5}" y="${y}" width="${cw}" height="29" fill="${RED}"/><text x="${x}" y="${y + 22}" fill="#fff">${t}</text>`; }
  faixa('acha-chassi.svg', 'Acha Chassi', 'ACHA', 'CHASSI', `<g ${MONO} font-size="23" font-weight="600"><g fill="#5f646b">${s}</g><rect class="l" x="680" y="17" width="574" height="31" fill="${WHITE}" fill-opacity=".1"/><g class="h">${hit}</g></g>`,
    `.l{animation:l 6s steps(1) infinite}@keyframes l{0%{transform:translateY(0)}6%{transform:translateY(31px)}12%{transform:translateY(62px)}18%{transform:translateY(93px)}24%,100%{transform:translateY(124px)}}.h{animation:h 6s steps(1) infinite}@keyframes h{0%{opacity:.0}26%,100%{opacity:1}}`);
}
function vin() { // as 17 casas fecham uma a uma e o cadeado trava
  let s = '', css = '.x{animation:x 7s steps(1) infinite}@keyframes x{0%{opacity:0}4%,100%{opacity:1}}.y{animation:y 7s infinite}@keyframes y{0%,32%{transform:translateY(-15px)}36%,100%{transform:none}}';
  for (let i = 0; i < 17; i++) { const x = 660 + i * 27; s += `<rect x="${x}" y="96" width="21" height="58" rx="3" fill="${GR}" stroke="${LINE}"/><rect class="x" style="animation-delay:${f(i * .12)}s" x="${x}" y="96" width="21" height="58" rx="3" fill="${i % 4 === 3 ? WHITE : RED}"/>`; }
  faixa('vin-lock.svg', 'VIN Lock', 'VIN', 'LOCK', s + `<g transform="translate(1146 70)"><path class="y" d="M17 46V30a27 27 0 0 1 54 0V46" fill="none" stroke="${WHITE}" stroke-width="12"/><rect y="44" width="88" height="68" rx="9" fill="${RED}"/><path d="M44 66v24" stroke="${BG}" stroke-width="11" stroke-linecap="round"/></g>`, css);
}
function xdf() { // bytes entram, mapa sai
  let s = '', r = 11, css = '.z{transform-box:fill-box;transform-origin:50% 100%;animation:z 6s ease-in-out infinite}@keyframes z{0%,100%{transform:scaleY(.25)}35%,75%{transform:none}}'; 
  for (let l = 0; l < 6; l++) for (let c = 0; c < 5; c++) { r = (r * 73 + 41) % 251; s += `<text x="${640 + c * 37}" y="${58 + l * 31}">${hx(r)}</text>`; }
  let b = ''; for (let j = 4; j >= 0; j--) for (let i = 0; i < 9; i++) { const u = (i + .5) / 9, v = (j + .5) / 5, h = 18 + alt(u, v) * 118, x = 930 + i * 31 - j * -8, y = 206 - j * 15, k = alt(u, v);
    b += `<g class="z" style="animation-delay:${f(i * .09 + (4 - j) * .06)}s"><path d="M${x} ${f(y - h)}h21v${f(h)}h-21z" fill="${`rgb(${Math.round(50 + 205 * k)},${Math.round(26 + 38 * k)},${Math.round(24 + 8 * k)})`}"/><path d="M${x} ${f(y - h)}l6 -7h21l-6 7z" fill="${k > .6 ? '#ffc4b5' : '#8d4a3c'}"/><path d="M${x + 21} ${f(y - h)}l6 -7v${f(h)}l-6 7z" fill="#3a1712"/></g>`; }
  faixa('bin2xdf.svg', 'BIN2XDF', 'BIN2', 'XDF', `<g ${MONO} font-size="23" font-weight="600" fill="#6b7077">${s}</g>` + `<path d="M842 100l26 25-26 25M868 100l26 25-26 25" fill="none" stroke="${RED}" stroke-width="9"/>` + b, css);
}
function sumi() { // a divisória corre: de um lado blocos, do outro o traço limpo
  const y = x => 125 - Math.sin((x - 660) / 74) * 62, B = 26; let px = '', d = '';
  for (let x = 660; x < 1246; x += B) { const c = Math.round((y(x + B / 2) - 125) / B) * B + 125; for (const [k, cor] of [[-2, '#33373d'], [-1, '#6a6f76'], [0, '#9a9fa5'], [1, '#33373d']]) px += `<rect x="${x}" y="${c + k * B}" width="${B - 1}" height="${B - 1}" fill="${cor}"/>`; }
  for (let x = 650; x <= 1254; x += 5) d += (d ? 'L' : 'M') + x + ' ' + f(y(x));
  faixa('sumi-player.svg', 'Sumi Player', 'SUMI', 'PLAYER', `${px}<g clip-path="url(#w)"><rect x="640" width="640" height="250" fill="${BG}"/><path d="${d}" fill="none" stroke="${RED}" stroke-width="62" stroke-opacity=".28"/><path d="${d}" fill="none" stroke="${WHITE}" stroke-width="40"/></g><rect class="w" x="640" y="0" width="5" height="250" fill="${RED}"/>`,
    `.w{animation:w 9s ease-in-out infinite alternate}@keyframes w{from{transform:translateX(90px)}to{transform:translateX(520px)}}`, `<clipPath id="w"><rect class="w" x="640" width="700" height="250"/></clipPath>`);
}
function cofre() { // arquivos entrando em partes
  let s = '', css = '.u{transform-box:fill-box;transform-origin:0 50%;animation:u 6s ease-out infinite}@keyframes u{0%{transform:scaleX(.04)}55%,100%{transform:none}}';
  [420, 300, 470, 360, 250].forEach((w, i) => { const y = 38 + i * 37; s += `<rect x="722" y="${y}" width="22" height="22" rx="3" fill="${i === 2 ? WHITE : RED}"/>` + `<rect x="764" y="${y + 5}" width="480" height="12" rx="2" fill="${GR}"/><rect class="u" style="animation-delay:${f(i * .35)}s" x="764" y="${y + 5}" width="${w}" height="12" rx="2" fill="${i === 2 ? WHITE : RED}"/>`; });
  faixa('cofre.svg', 'Cofre de arquivos', 'COFRE', '', s, css);
}

// ---------- TECNOLOGIAS: um chip com cada linguagem ligada em um pino
function tecnologias() {
  const W = 1280, H = 860, E = [['JAVASCRIPT', 'editor de binário no browser'], ['TYPESCRIPT', 'React, Vite, Tailwind'], ['REACT NATIVE', 'app com Expo'], ['PHP', 'API, login, upload em partes'], ['FIREBASE', 'gerenciador de orçamento']];
  const D = [['PYTHON', 'firmware, checksum, dados'], ['GLSL', '10 shaders próprios de vídeo'], ['LUA', 'interface e motor do player'], ['POWERSHELL', 'automação e build'], ['C#', 'launcher para Windows']];
  for (const [n] of [...E, ...D]) if (larg(n, 29) > 340) throw new Error('rotulo largo: ' + n);
  const y0 = 92, dy = 158, cy = 430; let tr = '', pul = '', tx = '', pinos = '';
  for (const [lado, L] of [[-1, E], [1, D]]) L.forEach(([n, uso], i) => {
    const y = y0 + i * dy, py = cy + (i - 2) * 42, x0 = 640 + lado * 142, xa = 640 + lado * (172 + (2 - Math.abs(i - 2)) * 14), dif = y - py, xb = xa + lado * Math.min(Math.abs(dif), 60), xf = 640 + lado * 248;
    const inc = Math.sign(dif) * Math.min(Math.abs(dif), 60), d = `M${x0} ${py}H${xa}${dif ? `V${y - inc}L${xb} ${y}` : ''}H${xf}`;
    tr += `<path d="${d}"/>`; pul += `<path d="${d}" pathLength="100" style="animation-delay:${f(-(i * 1.3 + (lado > 0 ? .7 : 0)))}s"/>`;
    pinos += `<circle cx="${xf}" cy="${y}" r="9" fill="${BG}" stroke="${RED}" stroke-width="5"/>`;
    const xt = lado < 0 ? 370 : 910; tx += letras(n, xt, y - 30, 29, WHITE, lado < 0) + `<text x="${xt}" y="${y + 34}" text-anchor="${lado < 0 ? 'end' : 'start'}">${uso}</text>`; });
  for (let i = 0; i < 9; i++) for (const v of [-1, 1]) pinos += `<rect x="${640 + v * 142 - (v < 0 ? 18 : 0)}" y="${cy - 107 + i * 25 + 4}" width="18" height="10" fill="#8b9096"/><rect x="${640 - 105 + i * 25}" y="${v < 0 ? cy - 160 : cy + 142}" width="10" height="18" fill="#8b9096"/>`;
  let die = ''; for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) die += `<rect class="d" style="animation-delay:${f(((r * 5 + c * 3) % 11) * .37)}s" x="${640 - 88 + c * 26}" y="${cy - 88 + r * 26}" width="20" height="20" fill="${RED}"/>`;
  const nucleo = `<rect x="498" y="${cy - 142}" width="284" height="284" rx="12" fill="#15181c" stroke="${LINE}" stroke-width="2"/><rect x="536" y="${cy - 104}" width="208" height="208" rx="4" fill="#100b0a" stroke="${RED}" stroke-width="2"/>${die}<rect x="552" y="${cy - 46}" width="176" height="92" fill="#100b0a"/>${letras('HM', 640 - larg('HM', 68) / 2, cy - 34, 68, WHITE)}`;
  let pontos = ''; for (let y = 20; y < H; y += 40) for (let x = 20; x < W; x += 40) pontos += `M${x} ${y}h2`;
  salva('tecnologias.svg', doc(W, H, 'Tecnologias', `<path d="${pontos}" stroke="${GR}" stroke-width="2"/><rect width="${W}" height="${H}" fill="url(#g)"/><g fill="none" stroke="#5b2a20" stroke-width="5" stroke-linejoin="round">${tr}</g><g class="f" fill="none" stroke="#ff8a70" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${pul}</g>${pinos}${nucleo}<g ${MONO} font-size="21" fill="${MUD}">${tx}</g>`,
    `.f path{stroke-dasharray:9 200;animation:f 5.2s linear infinite}@keyframes f{from{stroke-dashoffset:9}to{stroke-dashoffset:-110}}.d{opacity:.1;animation:d 4s ease-in-out infinite}@keyframes d{0%,100%{opacity:.08}50%{opacity:.5}}`,
    `<radialGradient id="g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${RED}" stop-opacity=".24"/><stop offset="1" stop-color="${RED}" stop-opacity="0"/></radialGradient>`));
}

// ---------- LINHA DO TEMPO: data dos commits; nos projetos sem repositório, data dos arquivos. Duas trilhas, como um git log --graph
const TEMPO = [
  ['2024'], ['06 abr', 'Sistema de tarefas', 'JavaScript', 0], ['09 abr', 'Folha de pagamento', 'Java, em equipe', 0], ['08 mai', 'Painel de guias', 'HTML, CSS', 0],
  ['27 ago', 'Lista de tarefas', 'React, em equipe', 0], ['20 set', 'Site responsivo', 'React, TypeScript', 0], ['23 set', 'Gerenciador de orçamento', 'React, Firebase', 0], ['06 nov', 'Estoque Fácil', 'React, Tailwind', 0], ['21 nov', 'Site institucional', 'React, Vite', 0],
  ['2025'], ['19 mar', 'App mobile', 'React Native, em equipe', 0], ['25 abr', 'Protótipo de jogo', 'Godot 4', 0],
  ['30 out', 'Análise da Netflix', 'Java, Hadoop, em equipe', 0], ['10 nov', 'WhipApp', 'React Native, Django, em equipe', 0], ['24 nov', 'Automação por Wi-Fi', 'Arduino, em equipe', 0],
  ['2026'], ['09 set', 'Acha Chassi', 'Python, JavaScript', 1], ['15 set', 'Cofre de arquivos', 'PHP, JavaScript', 1], ['19 set', 'Sumi Player', 'GLSL, Lua, C#', 1], ['02 out', 'VIN Lock', 'Python, JavaScript', 1], ['08 out', 'BIN2XDF', 'JavaScript', 1],
];
function tempo() {
  const W = 1280, X0 = 84, X1 = 132; let y = 64, s = '', nos = '', ini = 0, desvio = 0, fim0 = 0, fim1 = 0;
  const L = TEMPO;
  for (const l of L) {
    if (l.length === 1) { if (l[0] === '2026') desvio = y - 8; s += letras(l[0], 196, y, 46, RED) + `<path d="M${196 + larg(l[0], 46) + 28} ${y + 23}H1230" stroke="${LINE}" stroke-width="2"/>`; y += 104; continue; }
    const x = l[3] ? X1 : X0, cor = l[3] ? RED : WHITE; if (!ini) ini = y; if (l[3]) fim1 = y; else fim0 = y;
    nos += `<circle cx="${x}" cy="${y - 10}" r="10" fill="${BG}" stroke="${cor}" stroke-width="6"/>`;
    s += `<text x="196" y="${y}" fill="${MUD}" font-size="25">${l[0]}</text><text x="330" y="${y}" fill="${WHITE}" font-size="31" font-weight="700">${l[1]}</text><text x="1230" y="${y}" text-anchor="end" fill="${MUD}" font-size="25">${l[2]}</text>`; y += 62;
    if (L[L.indexOf(l) + 1]?.length === 1) y += 4;
  }
  const H = y + 2, t0 = `M${X0} ${ini - 10}V${desvio + 20}C${X0} ${desvio + 62} ${X1} ${desvio + 40} ${X1} ${desvio + 86}V${fim1 - 10}`;
  salva('linha-do-tempo.svg', doc(W, H, 'Linha do tempo dos projetos, de 2024 a 2026', `<rect width="${W}" height="${H}" fill="url(#g)"/><path d="${t0}" fill="none" stroke="url(#t)" stroke-width="6"/><path class="u" d="${t0}" pathLength="100" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${nos}<circle class="h" cx="${X1}" cy="${fim1 - 10}" r="20" fill="none" stroke="${RED}" stroke-width="3"/><g ${MONO}>${s}</g>`,
    `.u{stroke-dasharray:4 200;animation:u 7s linear infinite}@keyframes u{from{stroke-dashoffset:4}to{stroke-dashoffset:-101}}.h{animation:h 1.8s ease-out infinite}@keyframes h{from{opacity:1}to{opacity:0}}`,
    `<radialGradient id="g" cx="12%" cy="88%" r="60%"><stop offset="0" stop-color="${RED}" stop-opacity=".2"/><stop offset="1" stop-color="${RED}" stop-opacity="0"/></radialGradient><linearGradient id="t" gradientUnits="userSpaceOnUse" x1="0" y1="${ini}" x2="0" y2="${fim1}"><stop offset="0" stop-color="#8b9096"/><stop offset="${f((desvio - ini) / (fim1 - ini) * 100)}%" stop-color="${WHITE}"/><stop offset="${f((desvio + 86 - ini) / (fim1 - ini) * 100)}%" stop-color="${RED}"/></linearGradient>`));
}
tempo(); topo(); chassi(); vin(); xdf(); sumi(); cofre(); tecnologias();
