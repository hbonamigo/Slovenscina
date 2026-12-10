/* PALESTRA DI GRAMMATICA – esercizi generati da regole.
   Ogni generatore restituisce: { tag, prompt, hint, opts, ans, expl } */
window.SLO_DRILLS = (() => {
const rnd = a => a[Math.random() * a.length | 0];
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = a => [...new Set(a)];

/* ---- nomi: [parola, italiano, classe, eccezioni]
   classe: f = femminile in -a · m = maschile inanimato · ma = maschile animato · n = neutro
   luogo: 'v' o 'na' = preposizione usata per "essere in / andare a" */
const NOUNS = [
 ['hiša','casa','f',{},'v'],['kava','caffè','f'],['miza','tavolo','f'],['soba','stanza','f',{},'v'],['šola','scuola','f',{},'v'],
 ['knjiga','libro','f'],['trgovina','negozio','f',{},'v'],['postaja','stazione','f',{},'na'],['ulica','via','f',{},'na'],['mama','mamma','f'],
 ['sestra','sorella','f',{gpl:'sester'}],['banka','banca','f',{},'v'],['pošta','posta','f',{},'na'],['torta','torta','f'],['voda','acqua','f'],
 ['avto','auto','m'],['hotel','albergo','m',{},'v'],['avtobus','autobus','m'],['vlak','treno','m'],['telefon','telefono','m'],
 ['računalnik','computer','m'],['stol','sedia','m'],['sir','formaggio','m'],['čaj','tè','m'],['ključ','chiave','m'],['park','parco','m',{},'v'],
 ['brat','fratello','ma',{pl:'bratje'}],['študent','studente','ma'],['prijatelj','amico','ma'],['učitelj','insegnante','ma'],['zdravnik','medico','ma'],
 ['mesto','città','n',{},'v'],['okno','finestra','n',{gpl:'oken'}],['pivo','birra','n'],['vino','vino','n'],['jabolko','mela','n'],
 ['morje','mare','n',{gpl:'morij'},'na'],['jajce','uovo','n'],['kosilo','pranzo','n'],['letališče','aeroporto','n',{gpl:'letališč'},'na']
];
const soft = w => /[cčšžj]$/.test(w);
function decl(n) {
  const [w, it, c, o = {}, place] = n; let f;
  if (c === 'f') { const s = w.slice(0, -1); f = { sg: [w, s+'e', s+'i', s+'o', s+'i', s+'o'], du: s+'i', pl: s+'e', gpl: s }; }
  else if (c === 'n') { const s = w.slice(0, -1), e = soft(s) ? 'em' : 'om'; f = { sg: [w, s+'a', s+'u', w, s+'u', s+e], du: s+'i', pl: s+'a', gpl: s }; }
  else { const s = w.endsWith('o') ? w.slice(0, -1) : w, sf = soft(s); f = { sg: [w, s+'a', s+'u', c === 'ma' ? s+'a' : w, s+'u', s+(sf ? 'em' : 'om')], du: s+'a', pl: s+'i', gpl: s+(sf ? 'ev' : 'ov') }; }
  return { w, it, c, g: c === 'f' ? 'f' : c === 'n' ? 'n' : 'm', place, ...f, ...o };
}
const N = NOUNS.map(decl);
const zs = x => /^[ptkcčsšfh]/i.test(x) ? 's' : 'z';
const kh = x => /^[kg]/i.test(x) ? 'h' : 'k';
const CASE = ['nominativo','genitivo','dativo','accusativo','locativo','strumentale'];
const FRAMES = [
  { sl: f => `To je ${f}.`, it: 'Questo è …' },
  { sl: f => `Nimam ${f}.`, it: 'Non ho … (negazione → genitivo)' },
  { sl: f => `Grem ${kh(f)} ${f}.`, it: 'Vado da / verso … (k + dativo)' },
  { sl: f => `Vidim ${f}.`, it: 'Vedo … (oggetto → accusativo)' },
  { sl: f => `Govorimo o ${f}.`, it: 'Parliamo di … (o + locativo)' },
  { sl: f => `Pridem ${zs(f)} ${f}.`, it: 'Arrivo con … (z/s + strumentale)' }
];
const blank = (s, f) => s.replace(new RegExp('(^|\\s)' + f + '(?=[.\\s]|$)'), '$1___');
function optsFrom(ans, pool, n = 4) { return shuf([ans, ...shuf(uniq(pool).filter(x => x !== ans)).slice(0, n - 1)]); }

function casi() {
  const n = rnd(N), k = Math.random() * 6 | 0, f = n.sg[k], sent = FRAMES[k].sl(f);
  return { tag: 'Caso: ' + CASE[k], prompt: blank(sent, f), hint: `${n.w} (${n.it}) · ${FRAMES[k].it}`, opts: optsFrom(f, [...n.sg, n.pl, n.du]), ans: f,
    expl: `${sent} — ${CASE[k]}${k === 3 && n.c === 'ma' ? ': per i maschili animati l’accusativo è uguale al genitivo' : ''}.` };
}

/* ---- preposizioni ---- */
const PREPS = [
  { p: 'brez', k: 1, it: 'senza' }, { p: 'do', k: 1, it: 'fino a' }, { p: 'od', k: 1, it: 'da (partenza)' }, { p: 'blizu', k: 1, it: 'vicino a' }, { p: 'zaradi', k: 1, it: 'a causa di' },
  { p: 'k', k: 2, it: 'verso / da' }, { p: 'proti', k: 2, it: 'verso / contro' },
  { p: 'za', k: 3, it: 'per' }, { p: 'čez', k: 3, it: 'attraverso / oltre' },
  { p: 'pri', k: 4, it: 'presso / da' }, { p: 'o', k: 4, it: 'di (argomento)' }, { p: 'po', k: 4, it: 'dopo / per' },
  { p: 'z', k: 5, it: 'con' }, { p: 'pred', k: 5, it: 'davanti a' }, { p: 'pod', k: 5, it: 'sotto' }, { p: 'nad', k: 5, it: 'sopra' }
];
function prepo() {
  if (Math.random() < .4) { // v / na: stato o moto
    const n = rnd(N.filter(x => x.place)), moto = Math.random() < .5, f = n.sg[moto ? 3 : 4];
    const sent = moto ? `Grem ${n.place} ${f}.` : `Sem ${n.place} ${f}.`;
    return { tag: `${n.place} + ${moto ? 'accusativo (moto)' : 'locativo (stato)'}`, prompt: blank(sent, f), hint: `${n.w} (${n.it}) · ${moto ? 'vado a/in …' : 'sono a/in …'}`, opts: optsFrom(f, [...n.sg, n.pl]), ans: f,
      expl: `${sent} — ${n.place} vuole il ${moto ? 'l’accusativo quando c’è movimento' : 'locativo quando si sta fermi'}.` };
  }
  const P = rnd(PREPS), n = rnd(N), f = n.sg[P.k];
  const p = P.p === 'z' ? zs(f) : P.p === 'k' ? kh(f) : P.p;
  return { tag: `${P.p === 'z' ? 'z/s' : P.p === 'k' ? 'k/h' : P.p} + ${CASE[P.k]}`, prompt: `${p} ___`, hint: `${P.it} … ${n.w} (${n.it})`, opts: optsFrom(f, [...n.sg, n.pl]), ans: f,
    expl: `${p} ${f} — "${P.p === 'z' ? 'z/s' : P.p === 'k' ? 'k/h' : P.p}" vuole sempre il ${CASE[P.k]}.` };
}

/* ---- verbi al presente ---- */
const PERS = ['jaz', 'ti', 'on / ona', 'midva', 'vidva', 'onadva', 'mi', 'vi', 'oni'];
const PERS_IT = ['io', 'tu', 'lui / lei', 'noi due', 'voi due', 'loro due', 'noi', 'voi', 'loro'];
const VERBS = [
 ['delati','lavorare','delam'],['govoriti','parlare','govorim'],['pisati','scrivere','pišem'],['imeti','avere','imam'],['piti','bere','pijem'],
 ['brati','leggere','berem'],['spati','dormire','spim'],['videti','vedere','vidim'],['živeti','vivere','živim'],['kupiti','comprare','kupim'],
 ['plačati','pagare','plačam'],['čakati','aspettare','čakam'],['igrati','giocare','igram'],['kuhati','cucinare','kuham'],['potovati','viaggiare','potujem'],
 ['razumeti','capire','razumem'],['misliti','pensare','mislim'],['poznati','conoscere','poznam'],['morati','dovere','moram'],['znati','saper fare','znam'],
 ['priti','venire','pridem'],['odpreti','aprire','odprem'],['slišati','sentire','slišim'],['hoteti','volere','hočem'],['plavati','nuotare','plavam'],
 ['iti','andare','grem',['grem','greš','gre','greva','gresta','gresta','gremo','greste','gredo']],
 ['jesti','mangiare','jem',['jem','ješ','je','jeva','jesta','jesta','jemo','jeste','jedo']],
 ['vedeti','sapere','vem',['vem','veš','ve','veva','vesta','vesta','vemo','veste','vedo']],
 ['dati','dare','dam',['dam','daš','da','dava','dasta','dasta','damo','daste','dajo']],
 ['biti','essere','sem',['sem','si','je','sva','sta','sta','smo','ste','so']]
];
function conj(v) { if (v[3]) return v[3]; const s = v[2].slice(0, -1); return [s+'m', s+'š', s, s+'va', s+'ta', s+'ta', s+'mo', s+'te', s+'jo']; }
function coniuga(persons) {
  const v = rnd(VERBS), F = conj(v), p = persons ? rnd(persons) : Math.random() * 9 | 0;
  return { tag: 'Presente', prompt: `${PERS[p]} ___`, hint: `${v[0]} (${v[1]}) · ${PERS_IT[p]}`, opts: optsFrom(F[p], F), ans: F[p],
    expl: `${PERS[p]} ${F[p]}. Tutto il verbo: ${F.slice(0, 3).join(', ')} · ${F.slice(3, 6).join(', ')} · ${F.slice(6).join(', ')}.` };
}

/* ---- numeri + nomi ---- */
const NUM = { 1: ['en','ena','eno'], 2: ['dva','dve','dve'], 3: ['trije','tri','tri'], 4: ['štirje','štiri','štiri'], 5: 'pet', 6: 'šest', 8: 'osem', 10: 'deset', 20: 'dvajset', 100: 'sto' };
const NUMTXT = { 1: 'uno', 2: 'due', 3: 'tre', 4: 'quattro', 5: 'cinque', 6: 'sei', 8: 'otto', 10: 'dieci', 20: 'venti', 100: 'cento' };
function numWord(k, g) { const x = NUM[k]; return Array.isArray(x) ? x[{ m: 0, f: 1, n: 2 }[g]] : x; }
function numFor(n, k) { return k == 1 ? n.w : k == 2 ? n.du : k <= 4 ? n.pl : n.gpl; }
function numeri(only2) {
  const n = rnd(N.filter(x => x.w !== 'voda')), k = only2 ? 2 : +rnd(Object.keys(NUM)), nw = numWord(k, n.g), f = numFor(n, k);
  const rule = k == 1 ? 'con 1: singolare' : k == 2 ? 'con 2: duale' : k <= 4 ? 'con 3 e 4: plurale' : 'da 5 in su: genitivo plurale';
  return { tag: only2 ? 'Duale dei nomi' : 'Numero + nome', prompt: `${nw} ___`, hint: `${NUMTXT[k]} · ${n.w} (${n.it})`, opts: optsFrom(f, [n.w, n.du, n.pl, n.gpl, n.sg[1]]), ans: f,
    expl: `${nw} ${f} — ${rule}.` };
}
function duale() { return Math.random() < .55 ? coniuga([3, 4, 5]) : numeri(true); }

/* ---- passato e futuro ---- */
const PART = { iti: ['šel','šla','šli','šle'], priti: ['prišel','prišla','prišli','prišle'], jesti: ['jedel','jedla','jedli','jedle'], odpreti: ['odprl','odprla','odprli','odprle'] };
function part(inf) { if (PART[inf]) return PART[inf]; const b = inf.replace(/ti$/, 'l'); return [b, b+'a', b+'i', b+'e']; }
const SUBJ = [ ['jaz','io (uomo)',0,'sem','bom'], ['jaz','io (donna)',1,'sem','bom'], ['ti','tu (uomo)',0,'si','boš'], ['ti','tu (donna)',1,'si','boš'],
  ['on','lui',0,'je','bo'], ['ona','lei',1,'je','bo'], ['mi','noi (uomini o misto)',2,'smo','bomo'], ['me','noi (donne)',3,'smo','bomo'],
  ['vi','voi',2,'ste','boste'], ['oni','loro (uomini o misto)',2,'so','bodo'], ['one','loro (donne)',3,'so','bodo'] ];
const TV = VERBS.filter(v => !['biti','hoteti','morati','znati','vedeti','dati'].includes(v[0]));
function tempi() {
  const v = rnd(TV), P = part(v[0]), s = rnd(SUBJ), fut = Math.random() < .4, aux = fut ? s[4] : s[3], ans = `${aux} ${P[s[2]]}`;
  const wrong = [`${aux} ${P[(s[2] + 1) % 4]}`, `${aux} ${P[s[2] ^ 1]}`, `${fut ? s[3] : s[4]} ${P[s[2]]}`, `${rnd(SUBJ.filter(x => x[3] !== s[3]))[fut ? 4 : 3]} ${P[s[2]]}`];
  return { tag: fut ? 'Futuro: bom + participio' : 'Passato: sem + participio', prompt: `${s[0]} ___`, hint: `${v[0]} (${v[1]}) · ${s[1]} · ${fut ? 'futuro' : 'passato'}`, opts: uniq([ans, ...wrong]).slice(0, 4), ans,
    expl: `${s[0]} ${ans}. Il participio si accorda: ${P.join(' / ')} (m / f / m pl / f pl).` };
}
function fixAns(q) { if (!q.opts.includes(q.ans)) q.opts[q.opts.length - 1] = q.ans; q.opts = shuf(q.opts); return q; }

const LIST = [
  { id: 'casi', name: 'I sei casi', desc: 'Metti il nome nella forma giusta', gen: casi },
  { id: 'prepo', name: 'Preposizioni', desc: 'v, na, z, brez… e il loro caso', gen: prepo },
  { id: 'coniuga', name: 'Coniugazione', desc: 'Il presente, persona per persona', gen: () => coniuga() },
  { id: 'duale', name: 'Il duale', desc: 'midva, vidva, dva avta, dve hiši', gen: duale },
  { id: 'numeri', name: 'Numeri e nomi', desc: 'en avto, dva avta, trije avti, pet avtov', gen: () => numeri() },
  { id: 'tempi', name: 'Passato e futuro', desc: 'delal sem, bom delala', gen: tempi },
  { id: 'misto', name: 'Tutto misto', desc: 'Un po’ di tutto, per ripassare', gen: () => rnd([casi, prepo, () => coniuga(), duale, () => numeri(), tempi])() }
];
LIST.forEach(d => { const g = d.gen; d.gen = () => fixAns(g()); });
return { LIST, N, VERBS, conj, part };
})();
