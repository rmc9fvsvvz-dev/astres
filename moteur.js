// Calculs : positions géocentriques apparentes (Astronomy Engine), zodiaque tropical et sidéral (Lahiri)
const A = Astronomy, N360 = x => ((x % 360) + 360) % 360, ec = (a, b) => { const d = N360(a - b); return d > 180 ? d - 360 : d; }, R = Math.PI / 180;
const CORPS = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'], V9 = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Noeud', 'Ketu'];
const lon = (b, t) => A.Ecliptic(A.GeoVector(b, t, true)).elon;
const noeud = ut => { const T = ut / 36525; return N360(125.04452 - 1934.136261 * T + .0020708 * T * T); };
const aya = ut => 23.857092 + 3.82473e-5 * ut;
const sg = x => Math.floor(N360(x) / 30), dg = x => { const v = N360(x) % 30, m = Math.floor(v * 60 + 1e-6); return `${Math.floor(m / 60)}° ${pad(m % 60)}′`; };
// heure locale vers temps universel, avec l'historique des fuseaux
function decal(ms, tz) { const p = {}; new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(ms).forEach(x => p[x.type] = +x.value); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000; }
function enUT(d, h, tz) { const [y, m, j] = d.split('-').map(Number), [a, b] = (h || '12:00').split(':').map(Number), x = new Date(0); x.setUTCFullYear(y, m - 1, j); x.setUTCHours(a, b); const l = +x; let u = l - decal(l, tz); return l - decal(u, tz); }
// maisons Placidus, en degrés entiers si impossible
function maisons(t, lat, lng) {
  const th = N360(A.SiderealTime(t) * 15 + lng), e = A.e_tilt ? A.e_tilt(t).tobl : 23.43929 - .0130042 * t.tt / 36525, ce = Math.cos(e * R), se = Math.sin(e * R), tf = Math.tan(lat * R);
  const mc = N360(Math.atan2(Math.sin(th * R), Math.cos(th * R) * ce) / R), asc = N360(Math.atan2(Math.cos(th * R), -(Math.sin(th * R) * ce + tf * se)) / R), H = Array(12).fill(0);
  H[0] = asc; H[9] = mc; let ok = Math.abs(lat) < 66;
  const cusp = (o, f, bas) => { let ra = N360(th + o); for (let i = 0; i < 60; i++) { const l = Math.atan2(Math.sin(ra * R), Math.cos(ra * R) * ce), dec = Math.asin(se * Math.sin(l)), q = tf * Math.tan(dec); if (Math.abs(q) >= 1) { ok = false; return 0; } const ad = Math.asin(q) / R; ra = bas ? N360(th + 180 - (90 - ad) * f) : N360(th + (90 + ad) * f); } return N360(Math.atan2(Math.sin(ra * R), Math.cos(ra * R) * ce) / R); };
  H[10] = cusp(30, 1 / 3); H[11] = cusp(60, 2 / 3); H[1] = cusp(120, 2 / 3, 1); H[2] = cusp(150, 1 / 3, 1);
  if (!ok) for (let i = 0; i < 12; i++) H[i] = N360(asc + 30 * i);
  else { H[3] = N360(mc + 180); H[4] = N360(H[10] + 180); H[5] = N360(H[11] + 180); H[6] = N360(asc + 180); H[7] = N360(H[1] + 180); H[8] = N360(H[2] + 180); }
  return { H, asc, mc: ok ? mc : mc, pla: ok };
}
const ord = n => n === 1 ? '1re' : n + 'e';
const mais = (H, x) => { for (let i = 0; i < 12; i++) if (N360(x - H[i]) < N360(H[(i + 1) % 12] - H[i])) return i + 1; return 1; };
const nak = s => { const k = N360(s) * 27 / 360, i = Math.floor(k); return { i, pada: Math.floor((k - i) * 4) + 1, f: k - i }; };
const d9 = s => Math.floor(N360(s) * 9 / 30) % 12;
const AN = 365.25 * 864e5, MAIT = i => SG[i][4];
function theme(g) {
  const ms = enUT(g.d, g.hi ? '12:00' : g.h, g.lieu.tz), t = new A.AstroTime(new Date(ms)), t2 = t.AddDays(.5), o = aya(t.ut), W = {}, H = g.hi ? null : maisons(t, g.lieu.lat, g.lieu.lng);
  CORPS.forEach(b => { const x = lon(b, t); W[b] = { x, r: b !== 'Sun' && b !== 'Moon' && ec(lon(b, t2), x) < 0 }; });
  const n = noeud(t.ut); W.Noeud = { x: n, r: false }; W.Ketu = { x: N360(n + 180), r: false };
  const S = {}; V9.forEach(b => S[b] = { x: N360(W[b].x - o), r: W[b].r }); const la = H && N360(H.asc - o), l0 = H ? sg(la) : sg(S.Moon.x);
  for (const b in W) { W[b].s = sg(W[b].x); if (H) W[b].m = mais(H.H, W[b].x); }
  V9.forEach(b => { const x = S[b]; x.s = sg(x.x); x.m = (x.s - l0 + 12) % 12 + 1; x.n = nak(x.x); x.d9 = d9(x.x); });
  const asp = [], pts = [...CORPS, ...(H ? ['ASC', 'MC'] : [])], X = b => b === 'ASC' ? H.asc : b === 'MC' ? H.mc : W[b].x;
  pts.forEach((a, i) => pts.slice(i + 1).forEach(b => { if (a === 'ASC') return; const d = Math.abs(ec(X(a), X(b))); AS.forEach(s => { const q = Math.abs(d - s[1]); if (q <= s[2] * (b === 'ASC' || b === 'MC' ? .6 : 1)) asp.push({ a, b, n: s[0], t: s[3], o: q }); }); }));
  asp.sort((a, b) => a.o - b.o);
  // dashas
  const k = S.Moon.n, i0 = DO.indexOf(NK[k.i][2]); let d0 = ms - k.f * DA[DO[i0]][0] * AN; const da = [];
  for (let i = 0; i < 9; i++) { const b = DO[(i0 + i) % 9], L = DA[b][0] * AN; let q = d0; const sub = DO.map((_, j) => { const c = DO[(i0 + i + j) % 9], z = L * DA[c][0] / 120, r = { b: c, a: q, z: q + z }; q += z; return r; }); da.push({ b, a: d0, z: d0 + L, sub }); d0 += L; }
  const el = {}; ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'].forEach(b => { const e = SG[W[b].s][1]; el[e] = (el[e] || 0) + (b === 'Sun' || b === 'Moon' ? 2 : 1); }); if (H) el[SG[sg(H.asc)][1]] = (el[SG[sg(H.asc)][1]] || 0) + 2;
  return { g, ms, W, S, H, asp, da, l0, la, o, el, X };
}
const dashaA = (T, ms) => { const m = T.da.find(x => ms >= x.a && ms < x.z) || T.da.at(-1); return { m, s: m.sub.find(x => ms >= x.a && ms < x.z) || m.sub.at(-1) }; };
const nom = b => b === 'ASC' ? 'Ascendant' : b === 'MC' ? 'Milieu du ciel' : PL[b][0], nomV = b => b === 'Noeud' ? 'Rahu' : b === 'Ketu' ? 'Ketu' : PL[b][0];

// ---- ciel d'un jour, à midi en France ----
const CI = new Map(); let ECL = null;
const midi = d => new A.AstroTime(new Date(enUT(d, '12:00', 'Europe/Paris')));
function pos(d) { let c = CI.get(d); if (c) return c; const t = midi(d); c = { t, d }; CORPS.slice(0, 9).forEach(b => c[b] = lon(b, t)); c.Noeud = noeud(t.ut); c.Ketu = N360(c.Noeud + 180); c.o = aya(t.ut); CI.set(d, c); return c; }
const retro = (b, d) => ec(pos(addDays(d, 1))[b], pos(addDays(d, -1))[b]) < 0;
function eclipses(d, n = 420) {
  if (ECL?.d === d) return ECL.l; const l = [], fin = midi(addDays(d, n)).ut; let t = midi(addDays(d, -20)), e;
  for (e = A.SearchGlobalSolarEclipse(t); e.peak.ut < fin; e = A.NextGlobalSolarEclipse(e.peak)) l.push({ s: 1, d: iso(e.peak.date), k: e.kind });
  for (e = A.SearchLunarEclipse(t); e.peak.ut < fin; e = A.NextLunarEclipse(e.peak)) if (e.kind !== 'penumbral') l.push({ s: 0, d: iso(e.peak.date), k: e.kind });
  l.sort((a, b) => a.d < b.d ? -1 : 1); ECL = { d, l }; return l;
}
const KIND = { partial: 'partielle', total: 'totale', annular: 'annulaire', hybrid: 'hybride' };
function panchang(d) {
  const c = pos(d), sm = N360(c.Moon - c.o), ss = N360(c.Sun - c.o), ph = N360(c.Moon - c.Sun), ti = Math.floor(ph / 12) + 1, y = Math.floor(N360(sm + ss) * 27 / 360);
  return { ph, ti, tn: (ti - 1) % 15 + 1, cr: ti <= 15, n: nak(sm), y, sm, v: day(d).getDay() };
}
const jours = (a, b) => Math.round((day(b) - day(a)) / 864e5);
// ---- note d'un jour pour un sujet. Chaque règle donne des points et une raison. ----
const TRW = { Jupiter: [3, 2, 2, -.5], Venus: [2, 1.2, 1.2, 0], Sun: [2, .5, .6, -.5], Mercury: [2, .4, .5, -.3], Mars: [2, -.3, .5, -1.1], Saturn: [3, -.9, 1.1, -1.6], Uranus: [2, -.5, .5, -1.1], Neptune: [2, -.5, .3, -1.1] };
const MSW = { Jupiter: 2, Venus: 1.3, Sun: .6, Mercury: .3, Mars: -.5, Saturn: -1, Uranus: -.6 };
function note(T, k, d, E) {
  const s = SJ[k], c = pos(d), w = [], v = [], P = panchang(d), D = dashaA(T, +c.t.date), arg = 'pro inv mai ach sig'.includes(k);
  // occidentale
  if (T.H) for (const b in MSW) { const m = mais(T.H.H, c[b]); if (s.w.includes(m)) { let p = MSW[b]; if (b === 'Mars' && (k === 'ene' || k === 'tra')) p = .8; w.push([p, `${nom(b)} traverse ta maison ${m} (${MA[m - 1][0]})`]); } }
  const cible = s.p.filter(x => T.H || (x !== 'ASC' && x !== 'MC')); if (T.H) { const r = SG[sg(T.H.H[s.w[0] - 1])][3]; if (!cible.includes(r)) cible.push(r); }
  cible.forEach(q => { for (const b in TRW) { const [o, cj, dx, du] = TRW[b], e = Math.abs(ec(c[b], T.X(q))); AS.forEach(a => { const f = Math.abs(e - a[1]); if (f > o) return; const p = (a[3] > 0 ? dx : a[3] < 0 ? du : cj) * (1 - f / o * .6); if (Math.abs(p) > .15) w.push([p, `${nom(b)} en ${a[0]} à ${/^[AM]/.test(q) && q.length === 3 || q === 'MC' ? (q === 'ASC' ? 'ton Ascendant' : 'ton Milieu du ciel') : `${q === 'Moon' || q === 'Venus' ? 'ta' : 'ton'} ${nom(q)} de naissance`}`]); }); } });
  if (retro('Mercury', d)) { const p = { cha: -.4, pro: -1.2, sig: -2.4, ach: -1.9, voy: -1.6, inv: -1.2, mai: -1.2, tra: -.7 }[k]; if (p) w.push([p, 'Mercure est rétrograde : on relit, on ne se presse pas']); }
  if (retro('Venus', d)) { const p = { cha: -.6, pro: -1.6, amo: -2, ach: -1.8, inv: -1.3, mai: -1 }[k]; if (p) w.push([p, 'Vénus est rétrograde : prudence avec l’argent et les coups de cœur']); }
  if (retro('Mars', d)) { const p = { ene: -1.5, tra: -1, mai: -.6, sig: -.4 }[k]; if (p) w.push([p, 'Mars est rétrograde : l’élan manque']); }
  w.push(P.ph < 180 ? [.5, 'La Lune croît : bon pour commencer'] : [arg ? -.3 : -.1, 'La Lune décroît : bon pour terminer']);
  if (s.l.includes(sg(c.Moon))) w.push([.9, `La Lune est en ${SG[sg(c.Moon)][0]}, signe favorable pour ce sujet`]);
  const ecl = E.find(e => Math.abs(jours(d, e.d)) <= 3); if (ecl) { w.push([-1.4, `Éclipse de ${ecl.s ? 'Soleil' : 'Lune'} toute proche`]); v.push([-2, 'Éclipse toute proche : on évite de commencer']); }
  // védique
  const i0 = T.S.Moon.n.i, tb = (P.n.i - i0 + 27) % 9 + 1, cb = (sg(P.sm) - T.S.Moon.s + 12) % 12 + 1;
  if ([3, 5, 7].includes(tb)) v.push([-1.5, `Ton étoile du jour (tara ${tb}) est défavorable`]); else if (tb > 1) v.push([tb === 6 || tb === 2 || tb === 9 ? 1.3 : .8, `Ton étoile du jour (tara ${tb}) est favorable`]);
  if (cb === 8) v.push([-2, 'La Lune est en 8e depuis ta Lune : jour délicat']); else if (cb === 4 || cb === 12) v.push([-1, `La Lune est en ${ord(cb)} depuis ta Lune`]); else if ([1, 3, 6, 7, 10, 11].includes(cb)) v.push([1, `La Lune est bien placée, en ${ord(cb)} depuis ta Lune`]);
  const na = NK[P.n.i]; if (s.a.includes(na[4])) v.push([1.3, `Étoile lunaire ${na[0]}, ${NAT[na[4]].split(' :')[0]} : adaptée`]); else if ('VA'.includes(na[4])) v.push([-1.2, `Étoile lunaire ${na[0]}, ${NAT[na[4]].split(' :')[0]} : peu adaptée`]);
  if ([4, 9, 14].includes(P.tn)) v.push([-1.1, `Jour lunaire ${P.tn}, dit « vide »`]); else if (P.ti === 30) v.push([-1.5, 'Nouvelle lune : on attend']); else if ([2, 3, 5, 7, 10, 11, 13].includes(P.tn)) v.push([P.cr ? .9 : .5, `Jour lunaire ${P.tn}, favorable`]);
  if (s.j.includes(P.v)) v.push([.6, `Jour de ${JV[P.v]}, favorable`]); else if (s.x.includes(P.v)) v.push([-.8, `Jour de ${JV[P.v]}, peu favorable`]);
  if (P.y === 16 || P.y === 26) v.push([-1.4, `Yoga ${P.y === 16 ? 'Vyatipata' : 'Vaidhriti'} : à éviter`]);
  const ju = (sg(c.Jupiter - c.o) - T.S.Moon.s + 12) % 12 + 1, sa = (sg(c.Saturn - c.o) - T.S.Moon.s + 12) % 12 + 1;
  v.push([2, 5, 7, 9, 11].includes(ju) ? [1.3, `Jupiter est en ${ord(ju)} depuis ta Lune : soutien`] : [-.4, `Jupiter est en ${ord(ju)} depuis ta Lune : peu de soutien`]);
  if ([3, 6, 11].includes(sa)) v.push([.9, `Saturne est en ${ord(sa)} depuis ta Lune : effort payant`]); else if ([12, 1, 2].includes(sa)) v.push([-.9, 'Tu es en Sade Sati : on avance avec prudence']); else if ([4, 8].includes(sa)) v.push([-.9, `Saturne est en ${ord(sa)} depuis ta Lune : freins`]);
  [[D.m.b, 1, 'grande période'], [D.s.b, .8, 'sous-période']].forEach(([b, q, t]) => { const own = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter(i => MAIT(i) === b).map(i => (i - T.l0 + 12) % 12 + 1), h = [...own, T.S[b].m]; if (s.k.includes(b) || h.some(z => s.v.includes(z))) v.push([q, `Ta ${t} de ${nomV(b)} touche ce sujet`]); });
  const S = l => l.reduce((a, x) => a + x[0], 0), f = (x, m, z) => Math.round(50 + 50 * Math.tanh((x - m) / z)), nw = f(S(w), 0, 5), nv = f(S(v), 1, 6), tri = l => l.sort((a, b) => Math.abs(b[0]) - Math.abs(a[0]));
  return { d, k, w: nw, v: nv, t: Math.round((nw + nv) / 2), lw: tri(w), lv: tri(v) };
}
const NO = new Map(); let cle = '';
function notes(T, k, d, n) { const E = eclipses(iso().slice(0, 8) + '01'), c = JSON.stringify(T.g); if (c !== cle) { NO.clear(); cle = c; } return Array.from({ length: n }, (_, i) => { const x = addDays(d, i), q = k + x; if (!NO.has(q)) { const r = note(T, k, x, E), z = base(T, k, E), f = (v, m) => Math.max(1, Math.min(99, Math.round(v - .65 * (m - 50)))); r.w = f(r.w, z[0]); r.v = f(r.v, z[1]); r.t = Math.round((r.w + r.v) / 2); NO.set(q, r); } return NO.get(q); }); }
// moyenne de l'année, pour que les notes comparent tes jours entre eux
function base(T, k, E) { const q = 'b' + k; if (!NO.has(q)) { const l = Array.from({ length: 41 }, (_, i) => note(T, k, addDays(iso(), i * 9), E)), m = c => l.reduce((a, x) => a + x[c], 0) / l.length; NO.set(q, [m('w'), m('v')]); } return NO.get(q); }
const SEU = [62, 39], niveau = t => t >= SEU[0] ? 2 : t <= SEU[1] ? 0 : 1, NIV = ['À éviter', 'Neutre', 'Favorable'];
// suites de jours du même niveau, classées
function fenetres(l, n) { const r = []; let c = null; l.forEach(x => { if (niveau(x.t) === n) { if (!c) r.push(c = []); c.push(x); } else c = null; }); return r.map(a => { const m = a.reduce((s, x) => s + x.t, 0) / a.length, b = [...a].sort((p, q) => n ? q.t - p.t : p.t - q.t)[0]; return { a: a[0].d, z: a.at(-1).d, n: a.length, m: Math.round(m), b, q: (n ? m - 50 : 50 - m) * Math.pow(a.length, .35), ok: n ? a.some(x => x.w >= 58 && x.v >= 58) : a.some(x => x.w <= 42 && x.v <= 42) }; }).sort((a, b) => b.q - a.q); }
// rétrogradations et cycles lents
function retros(d, n = 365) { const r = []; ['Mercury', 'Venus', 'Mars'].forEach(b => { let a = null; for (let i = 0; i <= n; i++) { const x = addDays(d, i), q = retro(b, x); if (q && !a) a = x; if ((!q || i === n) && a) { r.push({ b, a, z: q ? null : addDays(x, -1) }); a = null; } } }); return r.sort((a, b) => a.a < b.a ? -1 : 1); }
function cycles(T) {
  const pas = 8, a0 = T.ms, l = [], lo = (b, ms) => lon(b, new A.AstroTime(new Date(ms))), an = Date.now(), de = an - 9 * AN, fin = an + 22 * AN, sm = T.S.Moon.s; let P = {}, ss = null;
  const exact = (b, m1, m2, x) => { for (let i = 0; i < 22; i++) { const m = (m1 + m2) / 2; if (Math.sign(ec(lo(b, m), x)) === Math.sign(ec(lo(b, m1), x))) m1 = m; else m2 = m; } return m1; };
  for (let m = de; m < fin; m += pas * 864e5) {
    for (const b of ['Saturn', 'Jupiter']) { const q = ec(lo(b, m), T.W[b].x); if (P[b] != null && Math.sign(q) !== Math.sign(P[b]) && Math.abs(q) < 40) l.push({ b, ms: exact(b, m - pas * 864e5, m, T.W[b].x) }); P[b] = q; }
    const s = (sg(lo('Saturn', m) - aya(new A.AstroTime(new Date(m)).ut)) - sm + 12) % 12 + 1, i = [12, 1, 2].includes(s); if (i && !ss) l.push(ss = { ss: 1, a: m, z: m }); if (i) ss.z = m; else if (ss && m - ss.z > 400 * 864e5) ss = null;
  }
  const gr = b => { const r = []; l.filter(x => x.b === b).forEach(x => { const q = r.at(-1); if (q && x.ms - q.at(-1) < 500 * 864e5) q.push(x.ms); else r.push([x.ms]); }); return r; };
  return { sat: gr('Saturn'), jup: gr('Jupiter'), ss: l.filter(x => x.ss && x.z - x.a > 300 * 864e5) };
}
// heures du jour au lieu actuel : lever, coucher, Rahu Kalam, Abhijit
function heures(d, L) {
  const o = new A.Observer(L.lat, L.lng, 0), t = new A.AstroTime(new Date(enUT(d, '00:30', L.tz))), a = A.SearchRiseSet('Sun', o, 1, t, 1), z = a && A.SearchRiseSet('Sun', o, -1, a, 1); if (!a || !z) return null;
  const p = (z.date - a.date) / 8, r = [7, 1, 6, 4, 5, 3, 2][day(d).getDay()], m = (+a.date + +z.date) / 2, f = ms => new Date(ms).toLocaleTimeString('fr-FR', { timeZone: L.tz, hour: '2-digit', minute: '2-digit' });
  return { l: f(+a.date), c: f(+z.date), ra: f(+a.date + p * r), rz: f(+a.date + p * (r + 1)), aa: f(m - (z.date - a.date) / 30), az: f(m + (z.date - a.date) / 30), mer: day(d).getDay() === 3 };
}
