// Imweb puts its own rules on every h2, p and a (".doz_sys h2 { … }"). They only exist on the live site, where they beat
// this page's single-class rules. open.live.css is open.css with ".doz_sys" in front of every selector, so ours win.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), css = fs.readFileSync(path.join(here, 'open.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const split = s => { const r = []; let d = 0, b = ''; for (const c of s) { if (c === '(') d++; if (c === ')') d--; if (c === ',' && !d) { r.push(b); b = ''; } else b += c; } r.push(b); return r; };
const pre = s => { s = s.trim(); let m; if ((m = s.match(/^(html\S*|\.op-js)(\s+)(.*)$/s))) return `${m[1]} ${pre(m[3])}`; if (/^body/.test(s)) return s.replace(/^body/, 'body.doz_sys'); if (/^(html\S*|\.op-js)$/.test(s)) return s; return '.doz_sys ' + s; };
const walk = t => { let out = '', i = 0; while (i < t.length) { const o = t.indexOf('{', i); if (o < 0) break; const sel = t.slice(i, o).trim(); let d = 1, k = o + 1; while (d && k < t.length) { if (t[k] === '{') d++; if (t[k] === '}') d--; k++; } const body = t.slice(o + 1, k - 1); i = k;
  if (/^@(media|supports)/.test(sel)) out += `${sel} {\n${walk(body)}}\n`; else if (sel[0] === '@') out += `${sel} {${body}}\n`; else out += `${split(sel).map(pre).join(', ')} {${body}}\n`; } return out; };
fs.writeFileSync(path.join(here, 'open.live.css'), '/* made by build-live.mjs from open.css: change it there */\n' + walk(css));
