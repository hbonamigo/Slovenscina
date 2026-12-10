// Elenca tutti i testi sloveni dell'app (parole, esempi, frasi, dialoghi, letture) in JSON.
// Uso: node scripts/list_texts.js > texts.json
const path = require('path');
global.window = {};
for (const f of ['vocab.js', 'vocab2.js', 'examples.js', 'data.js', 'extra.js']) {
  try { require(path.join(__dirname, '..', f)); } catch (e) { console.error('manca ' + f); }
}
const W = global.window, out = new Set();
const add = t => { t = (t || '').normalize('NFC').trim(); if (t) out.add(t); };
const EXM = {};
(W.SLO_EXAMPLES || '').trim().split('\n').forEach(l => { const p = l.split('|'); if (p.length >= 3) EXM[p[0] + '|' + p[1]] = p.slice(2).join('|'); });
for (const c of W.SLO_VOCAB || []) for (const l of c.words.trim().split('\n')) {
  const f = l.split('|').map(x => (x || '').trim()); add(f[0]);
  const ex = f[4] || EXM[c.id + '|' + f[0]] || ''; if (ex) add(ex.split(' = ')[0]);
}
const D = W.SLO_DATA || {};
for (const g of [...(D.phraseGroups || []), ...(W.SLO_PHRASES2 || [])]) for (const l of g.phrases.trim().split('\n')) add(l.split('|')[0]);
for (const d of D.dialogues || []) for (const l of d.lines) { if (l.a) add(l.a); if (l.you) l.you.forEach(o => add(o[0])); }
const X = W.SLO_EXTRA || {};
for (const r of X.readings || []) for (const [sl] of r.s) { add(sl); for (const w of sl.split(/\s+/)) { const m = w.match(/[\p{L}\d-]+/u); if (m) add(m[0]); } }
for (const f of X.falsi || []) add(f[0]);
add('Dober dan, kako ste?'); add('Hvala lepa');
console.log(JSON.stringify([...out], null, 0));
