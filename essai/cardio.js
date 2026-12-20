/* Cardio de l'appli joueur : schémas (les mêmes que dans l'appli muscu), distances avec la VMI du joueur, minuteur d'intervalles. */
const CD_TYPES={inter:['Intermittent','#0E7FA8'],cont:['Continu','#2E9E6E'],frac:['Fractionné','#3148D9'],sprint:['Sprint / RSA','#C0392B'],erg:['Ergomètre','#A62BCC'],circ:['Circuit / HIIT','#C98A00'],spe:['Spécifique basket','#EF7D22']};
function cdSvg(x){
  const c=(CD_TYPES[x.type]||CD_TYPES.inter)[1], code=x.code||'';
  const fl=(d,o)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" ${o||''} marker-end="url(#f)"/>`;
  const pl=l=>l.map(([a,b])=>`<path d="M${a} ${b-3.6}l3.2 6h-6.4z" fill="#EF7D22" stroke="#fff" stroke-width=".6"/>`).join('');
  const tr=(d,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w||3}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const homme=(a,b,s)=>`<g transform="translate(${a} ${b}) scale(${s||1})"><circle cx="3" cy="-21" r="3.4" fill="${c}"/>${tr('M1 -16L-1 -8L4 -3L2 5M-1 -8L-5 -2L-11 -3M1 -15L7 -11L11 -13M1 -15L-5 -12L-7 -7',2.6)}</g>`;
  const terrain='<rect width="100" height="64" fill="#F3E2CC"/><g fill="none" stroke="#B98B5E" stroke-width="1"><rect x="4" y="6" width="92" height="52"/><path d="M50 6V58M4 23H22V41H4M96 23H78V41H96M4 11H11A23 21 0 0 1 11 53H4M96 11H89A23 21 0 0 0 89 53H96"/><circle cx="50" cy="32" r="7"/></g>';
  const piste='<rect width="100" height="64" fill="#EEF0E6"/><rect x="4" y="6" width="92" height="52" rx="26" fill="#D9825B"/><rect x="18" y="20" width="64" height="24" rx="12" fill="#8FC47A"/><g fill="none" stroke="#fff" stroke-width=".7" opacity=".8"><rect x="8.7" y="10.7" width="82.6" height="42.6" rx="21.3"/><rect x="13.3" y="15.3" width="73.4" height="33.4" rx="16.7"/></g><path d="M50 44V58" stroke="#fff" stroke-width="1.2"/>';
  const fond=`<rect width="100" height="64" fill="${c}" opacity=".12"/>`;
  const tour='M52 51H70A19 19 0 0 0 70 13H30A19 19 0 0 0 30 51H42';
  const D={
    '15/15':()=>terrain+fl('M16 28H82')+fl('M84 37H18')+pl([[12,28],[12,37],[88,28],[88,37]]),
    '30/30':()=>terrain+fl('M14 24H80A6 6 0 0 1 80 36H24A5 5 0 0 0 24 46H52')+pl([[10,24],[90,30],[14,41]]),
    'IFT':()=>terrain+fl('M9 27H88')+fl('M90 38H54')+pl([[6,27],[50,27],[94,27],[6,38],[50,38],[94,38]]),
    '5-10-5':()=>terrain+fl('M50 22H68')+fl('M70 32H33')+fl('M31 42H48')+pl([[26,32],[50,14],[75,32]]),
    'SUIC':()=>terrain+fl('M6 15H20')+fl('M6 26H48')+fl('M6 38H76')+fl('M6 49H93')+pl([[24,15],[53,26],[81,38]]),
    'RSA':()=>terrain+fl('M22 28H72')+fl('M74 37H25')+pl([[18,28],[18,37],[79,28],[79,37]]),
    'DEF':()=>terrain+fl('M10 52L24 14L40 50L56 14L72 50L86 18','stroke-dasharray="4 3.4"')+pl([[24,11],[40,56],[56,11],[72,56]]),
    'RUN':()=>piste+fl(tour,'stroke-dasharray="6 3"')+homme(50,42,.75),
    '400':()=>piste+fl(tour)+`<text x="50" y="36" text-anchor="middle" font-family="Arial" font-weight="700" font-size="11" fill="#fff">400 m</text>`,
    'PYR':()=>piste+fl('M52 55.5H71')+fl('M52 51H70A19 19 0 0 0 88 36')+fl('M52 46.5H70A14 14 0 0 0 70 17.5H58')+`<text x="46" y="35" text-anchor="middle" font-family="Arial" font-weight="700" font-size="8" fill="#fff">100-200-300</text>`,
    'TAPIS':()=>fond+tr('M14 56L80 44L86 14H76')+tr('M14 60H84',2)+homme(46,44,1.05),
    'CIRC':()=>fond+[[26,18],[74,18],[74,46],[26,46]].map(([a,b],i)=>`<circle cx="${a}" cy="${b}" r="9" fill="#fff" stroke="${c}" stroke-width="2.4"/><text x="${a}" y="${b+4}" text-anchor="middle" font-family="Arial" font-weight="700" font-size="11" fill="${c}">${i+1}</text>`).join('')+fl('M38 18H60')+fl('M74 29V33')+fl('M62 46H40')+fl('M26 35V31'),
    'COTE':()=>fond+`<path d="M0 60L88 18L100 18V64H0z" fill="#8FC47A"/>`+fl('M18 40L72 14')+homme(58,30,.85),
    'ESC':()=>fond+tr('M10 56H26V46H42V36H58V26H74V16H90')+fl('M16 40L62 12'),
    'EAU':()=>fond+`<path d="M0 34Q8 29 16 34T32 34T48 34T64 34T80 34T96 34T112 34V64H0z" fill="#5BB5D6"/>`+homme(50,44,1.1)+'<path d="M0 44Q8 39 16 44T32 44T48 44T64 44T80 44T96 44T112 44" fill="none" stroke="#fff" stroke-width="1.4" opacity=".8"/>'
  };
  const L=x.lieux||[];
  const corps=D[code]?D[code]():L.includes('Terrain')?terrain+fl('M16 32H82')+pl([[12,32],[88,32]]):L.includes('Piste')?piste+fl(tour):fond+tr('M14 34H34L41 18L52 50L60 28L65 34H86');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="256" viewBox="0 0 100 64"><defs><marker id="f" viewBox="0 0 8 8" refX="5" refY="4" markerWidth="3.6" markerHeight="3.6" orient="auto"><path d="M0 0L8 4L0 8z" fill="${c}"/></marker></defs>${corps}</svg>`;
}
const cdNum=v=>{ const n=parseFloat(String(v==null?'':v).replace(',','.')); return isFinite(n)?n:0; };
const cdFr=n=>String(n==null?'':n).replace('.',',');
const cdListe=e=>String(e.trav==null?'':e.trav).split(/[-–+/ ]+/).map(cdNum).filter(n=>n>0);
function cdDur(s){ s=Math.round(s); if(s<60) return s+' s'; const m=Math.floor(s/60), r=s%60; return m+' min'+(r?' '+r+' s':''); }
const cdSchema = x => 'data:image/svg+xml,' + encodeURIComponent(cdSvg({ code: String(x.code || ''), type: x.type, lieux: Array.isArray(x.lieux) ? x.lieux : [] }));
const cdTrav = e => String(e.trav == null ? '' : e.trav).replace('.', ',') + ' ' + (e.travU || 's');
const cdSec = t => { const m = /^(\d+)[:'](\d+)/.exec(String(t || '')); return m ? +m[1] * 60 + +m[2] : 0; };
const CD_REC = { passive: 'passive', active: 'active', marche: 'en marchant' };

/* Vitesse en km/h : 0 si l'intensité n'en donne pas, ou si la VMI manque. */
function cdVit(e, vmi) {
  if (e.intU === 'vmi') return cdNum(vmi) * cdNum(e.int) / 100;
  if (e.intU === 'kmh') return cdNum(e.int);
  if (e.intU === 'allure') { const s = cdSec(e.int); return s ? 3600 / s : 0; }
  return 0;
}
/* Durée en secondes de chaque effort d'une répétition ; null = distance sans vitesse connue (le joueur appuie quand il a fini). */
function cdEfforts(e, vmi) {
  const L = cdListe(e), v = cdVit(e, vmi);
  return L.map(x => e.travU === 'm' ? (v ? Math.round(x / (v / 3.6)) : null) : x * (e.travU === 'min' ? 60 : 1));
}
/* Les 3 cases d'un exercice : [titre, valeur, petit texte] */
function cdCases(e, P) {
  P = P || {}; const vmi = cdNum(P.vmi), n = +e.rep || +e.nbReps || 1, v = cdVit(e, vmi), L = cdListe(e), rec = +e.rec || 0, i = cdFr(e.int);
  const vit = v ? cdFr(Math.round(v * 10) / 10) + ' km/h' : '', sans = e.intU === 'vmi' && !vmi;
  const a = ['RÉPÉT.', (n > 1 ? n + ' × ' : '') + cdTrav(e), rec ? 'récup ' + cdDur(rec) + ' ' + (CD_REC[e.recT] || '') : ''];
  const texte = { vmi: i + ' % VMI', fc: 'Zone ' + i, allure: i + ' /km', kmh: i + ' km/h', rpe: 'RPE ' + i, max: 'Max' }[e.intU] || '—';
  let b = ['INTENSITÉ', texte, sans ? 'VMI non renseignée' : e.intU === 'kmh' ? '' : vit], c;
  if (e.intU === 'fc') { const f = cdNum(P.fc_max), z = cdNum(e.int); b[2] = f && z ? Math.round(f * (.4 + z / 10)) + '–' + Math.round(f * (.5 + z / 10)) + ' bpm' : 'fréquence cardiaque'; }
  const ef = cdEfforts(e, vmi);
  if (e.travU === 'm') c = ['TEMPS CIBLE', v ? ef.map(cdDur).join(' · ') : '—', v && n > 1 ? 'par répétition' : ''];
  else {
    const t = ef.reduce((x, y) => x + y, 0), dist = v ? Math.round(v / 3.6 * t) : 0;
    if (dist) b = ['TA DISTANCE', dist + ' m', e.intU === 'kmh' ? vit : texte + ' · ' + vit];
    c = dist && n > 1 ? ['TOTAL', dist * n + ' m', 'par série'] : ['DURÉE', cdDur(n * (t + rec)), n > 1 ? 'par série' : ''];
  }
  return [a, b, c];
}
const cdMin = s => s < 600 ? cdDur(s) : Math.round(s / 60) + ' min';
/* En-tête d'un bloc : AMRAP 40 min, EMOM 10 × 1 min, circuit 3 tours, sinon les séries. */
const cdTitre = b => { const n = +b.series || 1; return b.type === 'amrap' ? (+b.temps || 20) + ' min' : b.type === 'emom' ? (+b.nb_tours || 10) + ' × ' + (+b.duree_tour || 1) + ' min' : n + (b.type === 'circuit' ? ' tour' : ' série') + (n > 1 ? 's' : ''); };
/* Travail, durée et distance d'un bloc cardio avec la VMI du joueur ; sans vitesse connue, l'estimation de Prépa (b.tps) ; null si rien. */
function cdBloc(b, vmi, repos) {
  const E = (b.exos || []).filter(e => e.cardio), n = +b.series || 1; if (b.type !== 'cardio' || E.length !== (b.exos || []).length || !E.length) return b.tps || null;
  let trav = 0, duree = 0, dist = 0;
  for (const e of E) {
    const ef = cdEfforts(e, vmi), r = +e.rep || +e.nbReps || 1; if (ef.includes(null)) return b.tps || null;
    const t = ef.reduce((x, y) => x + y, 0) * r; trav += t; duree += t + r * (+e.rec || 0) * ef.length;
    dist += e.travU === 'm' ? cdListe(e).reduce((x, y) => x + y, 0) * r : cdVit(e, vmi) / 3.6 * t;
  }
  return { trav: trav * n, duree: duree * n + (n - 1) * repos, dist: Math.round(dist * n) };
}
/* Toutes les étapes du minuteur : travail, récup, récup entre séries. */
function cdEtapes(exos, series, repos, vmi) {
  const E = [{ t: 'pret', s: 10, n: exos[0].n }];
  for (let se = 1; se <= series; se++) {
    exos.forEach(e => {
      const ef = cdEfforts(e, vmi), n = +e.rep || +e.nbReps || 1, tot = n * ef.length; let r = 0;
      for (let k = 0; k < n; k++) ef.forEach(s => { r++; E.push({ t: 'travail', s, n: e.n, r, tot, se }); if (+e.rec) E.push({ t: 'recup', s: +e.rec, n: e.n, r, tot, se, recT: e.recT }); });
    });
    const d = E[E.length - 1];
    if (se < series && repos) { if (d.t === 'recup') E.pop(); E.push({ t: 'serie', s: repos, n: 'Série ' + (se + 1) + ' ensuite', r: 0, tot: 0, se }); } // la récup entre séries remplace la dernière petite récup
    else if (se === series && d.t === 'recup') E.pop(); // rien à récupérer après le dernier effort
  }
  return E;
}

/* ---------- minuteur d'intervalles ---------- */
const CDM = { E: [], i: 0, fin: 0, reste: 0, debut: 0, series: 1, pause: false, id: 0, ac: null, verrou: null };
function cdBip(hz, duree) { try { const a = CDM.ac, o = a.createOscillator(), g = a.createGain(); o.frequency.value = hz; g.gain.value = .25; o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + duree); } catch (e) { /* */ } }
async function cdVerrou(oui) {
  try {
    if (oui && navigator.wakeLock && !document.hidden) { const v = await navigator.wakeLock.request('screen'); if (CDM.id) CDM.verrou = v; else v.release(); }
    else if (!oui && CDM.verrou) { CDM.verrou.release(); CDM.verrou = null; }
  } catch (e) { /* téléphone sans maintien d'écran */ }
}
function cdLancer(exos, series, repos, vmi) {
  exos = exos.filter(e => cdListe(e).length); if (!exos.length) return;
  cdDemarrer(cdEtapes(exos, series, repos, vmi), series);
}
/* AMRAP : un seul décompte. EMOM : un bip au début de chaque tour. */
function cdLancerBloc(b) {
  const am = b.type === 'amrap', n = am ? 1 : +b.nb_tours || 10, s = 60 * (am ? +b.temps || 20 : +b.duree_tour || 1), nom = b.nom || (am ? 'AMRAP' : 'EMOM');
  cdDemarrer([{ t: 'pret', s: 10, n: nom }, ...Array.from({ length: n }, (_, i) => ({ t: 'travail', s, n: nom, r: i + 1, tot: am ? 0 : n, lb: 'Tour' }))], 1);
}
function cdDemarrer(E, series) {
  try { CDM.ac = CDM.ac || new (window.AudioContext || window.webkitAudioContext)(); CDM.ac.resume(); } catch (e) { /* */ }
  clearInterval(CDM.id); CDM.E = E; CDM.series = series; CDM.pause = false;
  CDM.id = setInterval(cdTic, 200); cdAller(0, Date.now()); cdVerrou(true);
}
function cdAller(i, debut) {
  CDM.i = i; CDM.debut = debut; const x = CDM.E[i];
  CDM.fin = x && x.s != null ? debut + x.s * 1000 : 0;
  if (i) { cdBip(!x ? 1320 : x.t === 'travail' ? 1100 : 660, !x || x.t === 'travail' ? .6 : .35); try { navigator.vibrate && navigator.vibrate(x && x.t === 'travail' ? [300] : [120, 80, 120]); } catch (e) { /* */ } }
  cdDessin();
}
function cdTic() {
  if (CDM.pause) return;
  // si le téléphone a dormi, on saute directement à l'étape où on devrait être
  let x = CDM.E[CDM.i], saut = false;
  while (x && x.s != null && Date.now() >= CDM.fin) { const f = CDM.fin; CDM.i++; CDM.debut = f; x = CDM.E[CDM.i]; CDM.fin = x && x.s != null ? f + x.s * 1000 : 0; saut = true; }
  if (saut) cdAller(CDM.i, CDM.debut); else cdTemps();
  if (!x) { clearInterval(CDM.id); CDM.id = 0; cdVerrou(false); }
}
function cdTemps() {
  const c = document.querySelector('#itv .itv-t'), x = CDM.E[CDM.i]; if (!c || !x) return;
  const now = CDM.pause ? CDM.pause : Date.now(), t = x.s == null ? Math.floor((now - CDM.debut) / 1000) : Math.max(0, Math.ceil((CDM.fin - now) / 1000));
  c.textContent = Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
  document.querySelector('#itv .itv-b i').style.width = (x.s ? 100 * (1 - (CDM.fin - now) / (x.s * 1000)) : 0) + '%';
}
function cdDessin() {
  const p = document.getElementById('itv'), x = CDM.E[CDM.i], ech = v => String(v).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
  p.className = 'itv on ' + (x ? x.t : 'fini');
  if (!x) { p.innerHTML = '<div class="itv-l">Terminé</div><div class="itv-t">Bravo !</div><div class="itv-r"><button data-act="itv" data-v="x">Fermer</button></div>'; return; }
  const suite = CDM.E[CDM.i + 1];
  p.innerHTML = '<div class="itv-l">' + { pret: 'Prépare-toi', travail: 'Travail', recup: 'Récup', serie: 'Récup entre séries' }[x.t] + '</div><div class="itv-t"></div><div class="itv-n">' + ech(x.n) + '</div>' +
    '<div class="itv-s">' + (x.tot ? (x.lb || 'Rép.') + ' ' + x.r + ' / ' + x.tot + ' · ' : '') + (x.se ? 'série ' + x.se + ' / ' + CDM.series : '') + '</div><div class="itv-b"><i></i></div>' +
    (x.tot > 1 && x.tot <= 40 ? '<div class="itv-p">' + Array.from({ length: x.tot }, (_, k) => '<i class="' + (k + 1 < x.r || (k + 1 === x.r && x.t === 'recup') ? 'f' : k + 1 === x.r ? 'c' : '') + '"></i>').join('') + '</div>' : '') +
    '<div class="itv-r"><button data-act="itv" data-v="p">' + (CDM.pause ? '▶ Reprendre' : '❚❚ Pause') + '</button><button data-act="itv" data-v="s">' + (x.s == null ? 'J’ai fini ›' : suite ? 'Passer ›' : 'Finir ›') + '</button><button data-act="itv" data-v="x" aria-label="Fermer le minuteur">✕</button></div>';
  cdTemps();
}
function cdBouton(v) {
  if (v === 'x') { clearInterval(CDM.id); CDM.id = 0; cdVerrou(false); document.getElementById('itv').className = 'itv'; return; }
  if (v === 'p') { if (CDM.pause) { const d = Date.now() - CDM.pause; CDM.fin += CDM.fin ? d : 0; CDM.debut += d; CDM.pause = false; cdVerrou(true); } else { CDM.pause = Date.now(); cdVerrou(false); } cdDessin(); return; }
  CDM.pause = false; cdAller(CDM.i + 1, Date.now());
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && CDM.id && !CDM.pause) cdVerrou(true); });
