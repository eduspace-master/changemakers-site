// The story player is written once, for /open. This makes the version the other pages use:
//   story.css   the same rules, scoped under "#cmx .kx .stw"
//   story.js    the same behaviour, for every .stw on a page
//   stories.mjs the 7-week markup (커리어서프클럽) and the 6-week markup (프라임클럽)
// Run again after changing the weeks on /open:  node site/build-story.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), open = path.join(here, '../open');
const rd = f => fs.readFileSync(path.join(open, f), 'utf8');

/* ---------- css ---------- */
const css = rd('open.css').replace(/\/\*[\s\S]*?\*\//g, '');
const want = /\.w-(st|tabs?|stage|wks?|wk__\w+|wk--\w+|ctl|resume|arrow|big|tbars|radar|radar__v|words|doc|doc--new|bub|drape|drape__\w|tone|rec|recq|recbox|wave|tst|tst__\w|book|ba__k|hl|tagk)(?![\w-])/;
const skip = /\.w-(scene|phones?|story|app|weeks|take|src|out|guide|mk\w*)(?![\w-])|^\.op[ >]/;
const parse = t => { const out = []; let i = 0; while (i < t.length) { const o = t.indexOf('{', i); if (o < 0) break; const sel = t.slice(i, o).trim(); let d = 1, k = o + 1; while (d && k < t.length) { if (t[k] === '{') d++; if (t[k] === '}') d--; k++; } out.push([sel, t.slice(o + 1, k - 1)]); i = k; } return out; };
const P = '#cmx .kx .stw';
const scope = s => { s = s.trim(); const m = s.match(/^(\.op-js|html:not\(\.op-js\))\s+(.*)$/); return m ? `${m[1]} ${P} ${m[2]}` : `${P} ${s}`; };
const split = s => { const r = []; let d = 0, b = ''; for (const c of s) { if (c === '(') d++; if (c === ')') d--; if (c === ',' && !d) { r.push(b); b = ''; } else b += c; } r.push(b); return r; };
const frames = {}; let used = '';
const walk = rules => rules.map(([sel, body]) => {
  if (sel.startsWith('@keyframes')) { frames[sel.split(/\s+/)[1]] = `${sel} {${body}}`; return ''; }
  if (sel.startsWith('@media')) { const inner = walk(parse(body)); return inner.trim() ? `${sel} {\n${inner}}\n` : ''; }
  if (sel.startsWith('@')) return '';
  const keep = split(sel).filter(s => want.test(s) && !skip.test(s.trim())); if (!keep.length) return '';
  used += body; return `${keep.map(scope).join(', ')} {${body}}\n`;
}).join('');
const body = walk(parse(css));
const kf = Object.entries(frames).filter(([n]) => new RegExp(`\\b${n}\\b`).test(used)).map(([, v]) => v).join('\n');
fs.writeFileSync(path.join(here, 'story.css'), `/* made by build-story.mjs from open/open.css: change it there */
${P} { --paper: #F6F5F1; --ink: #111318; --ink-2: #3A3F48; --muted: #6A707C; --line: #E6E3DA; --blue: #1745FF; --ice: #DCE5FF; --grad: linear-gradient(100deg, #1745FF, #2A9BFF); --ease: cubic-bezier(.22, 1, .36, 1); font-size: 16px; line-height: 1.6; letter-spacing: -0.02em; text-align: left; }
${P} *, ${P} *::before, ${P} *::after { box-sizing: border-box; }
#cmx .kx .stw :is(h3, p, ul, ol, li, b, i, em, small, span, u) { margin: 0; padding: 0; } ${P} ul, ${P} ol { list-style: none; } ${P} button { font: inherit; letter-spacing: inherit; }
${P} li::marker { content: none; }
${body}
${P} .w-st { margin-top: 32px; }
@media (max-width: 400px) { ${P} .w-wk :is(.w-doc, .w-bub) { font-size: 12.8px; line-height: 1.35; padding: 6px 11px; margin-bottom: 6px; } ${P} .w-wk :is(.w-doc, .w-bub) :is(b, em, u) { line-height: 1.35; } }
${P} .w-ap { display: grid; gap: 9px; } ${P} .w-ap li { display: flex; justify-content: space-between; align-items: center; padding: 13px 15px; border-radius: 14px; background: #F5F6F9; font-size: 15.5px; font-weight: 800; } ${P} .w-ap em { font-style: normal; font-size: 13px; padding: 5px 10px; border-radius: 99px; background: var(--ice); color: var(--blue); } ${P} .w-ap em.ok { background: var(--blue); color: #fff; }
.op-js ${P} .w-wk.on .w-ap li { animation: w-rise .6s var(--ease) both; } .op-js ${P} .w-wk.on .w-ap li:nth-child(2) { animation-delay: .12s; } .op-js ${P} .w-wk.on .w-ap li:nth-child(3) { animation-delay: .24s; } .op-js ${P} .w-wk.on .w-ap li:nth-child(4) { animation-delay: .36s; }
${P} .w-wk--ink .w-wk__vis:not(:has(.w-hl)) { grid-template: minmax(0, 1fr) / minmax(0, 1fr); }
${P}.is-6 .w-tabs { grid-template-columns: repeat(6, 1fr); } @media (min-width: 1024px) { ${P} .w-st { margin-top: 48px; grid-template-columns: 280px 1fr; gap: 36px; } ${P}.is-6 .w-tabs { grid-template-columns: 1fr; } ${P} .w-ap li { font-size: 18px; padding: 18px 20px; } }
@media (prefers-reduced-motion: reduce) { ${P} *, ${P} *::before, ${P} *::after { animation: none !important; transition: none !important; } .op-js ${P} .w-wk :is(.w-bub, .w-doc--new, .w-book li) { opacity: 1 !important; } }
${kf}
`);

/* ---------- behaviour ---------- */
const js = rd('open.js'), cut = (a, b) => { const i = js.indexOf(a), j = js.indexOf(b, i); if (i < 0 || j < 0) throw new Error(a); return js.slice(i, j); };
const help = cut('  /* count a figure up', '  /* entrance motion');
const block = cut('  var wk = $(\'#op-weeks\');', '  /* results band: pause button */').replace("var wk = $('#op-weeks');", '').replace(/\n  if \(wk\) \{/, '').replace(/\n  \}\s*$/, '\n');
fs.writeFileSync(path.join(here, 'story.js'), `/* made by build-story.mjs from open/open.js: change it there */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('op-js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
${help}
  $$('.stw').forEach(function (wk) {
${block}  });
})();
`);

/* ---------- markup ---------- */
const w = rd('open.widget.html'), i = w.indexOf('<div class="w-st">'), j = w.indexOf('<p class="w-ex">', i), seven = w.slice(i, j).trim();
const vis = n => { const a = seven.indexOf(`id="op-wk${n}"`), b = seven.indexOf('<div class="w-wk__vis" aria-hidden="true">', a) + 42; return seven.slice(b, seven.indexOf('<div class="w-wk__txt">', b)).trim().replace(/<\/div>$/, ''); };
const ctl = seven.slice(seven.indexOf('<div class="w-ctl">'), seven.indexOf('</div>', seven.indexOf('<div class="w-ctl">')) + 6);
const rec = '<div class="w-recbox"><p class="w-rec"><i></i>모의면접 녹화 <span class="w-timer">00:00</span></p><p class="w-recq">지원한 이유를 1분 안에 말해 주세요.</p><div class="w-wave">' + '<i></i>'.repeat(22) + '</div></div>';
const apply = '<ul class="w-ap"><li>C사 영업기획<em>지원 완료</em></li><li>D사 MD<em class="ok">서류 통과</em></li><li>E사 CRM<em>작성 중</em></li><li>F사 영업관리<em class="ok">면접</em></li></ul>';
const six = [['진단', '현재 위치부터<br>정확하게 진단합니다.', '목표 직무와 기업을 정합니다.', vis(3), 'blue'], ['전략', '나만의 지원 전략을<br>세웁니다.', '경험을 핵심 스토리로 정리합니다.', vis(1), 'ice'], ['서류', '1:1 첨삭으로<br>서류를 완성합니다.', '이력서, 자기소개서, 경력기술서', vis(4), 'blue'], ['지원', '목표 기업에<br>실제로 지원합니다.', '지원 일정과 결과를 함께 관리합니다.', apply, 'ice'], ['이미지', '면접 이미지와 답변을<br>다듬습니다.', '전문 이미지 컨설팅과 구술 코칭', vis(5), 'blue'], ['면접', '실무진부터 임원까지<br>모의면접.', '면접 전날까지 함께합니다.', rec, 'ink']];
const sixHtml = `<div class="w-st"><div class="w-tabs" role="group" aria-label="주차 고르기">${six.map((s, n) => `<button type="button" class="w-tab" aria-controls="pr-wk${n + 1}"><b>${n + 1}<small>주</small></b><span>${s[0]}</span><i aria-hidden="true"></i></button>`).join('')}</div><div class="w-stage"><ol class="w-wks">${six.map((s, n) => `<li class="w-wk w-wk--${s[4]}" id="pr-wk${n + 1}" aria-label="${n + 1}주 ${s[0]}"><div class="w-wk__vis" aria-hidden="true">${s[3]}</div><div class="w-wk__txt"><p class="w-wk__n">WEEK 0${n + 1} · ${s[0]}</p><h3>${s[1]}</h3><p class="w-wk__d">${s[2]}</p></div></li>`).join('')}</ol>${ctl}</div></div>`;
const wrap = (h, c) => `<script>document.documentElement.classList.add('op-js')</script><div class="stw${c}">${h}</div>`;
fs.writeFileSync(path.join(here, 'stories.mjs'), `// made by build-story.mjs\nexport const SEVEN = ${JSON.stringify(wrap(seven, ''))};\nexport const SIX = ${JSON.stringify(wrap(sixHtml, ' is-6'))};\n`);
console.log('story.css', fs.statSync(path.join(here, 'story.css')).size, 'story.js', fs.statSync(path.join(here, 'story.js')).size, 'frames', Object.keys(frames).filter(n => kf.includes(n + ' ')).length);
