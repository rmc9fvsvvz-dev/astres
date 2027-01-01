// ---- pourquoi un jour est bien ou mal noté, en mots simples ----
const PQ = [
  [/Mercure est rétrograde/, 'Mercure représente les papiers, les prix et les messages. Quand il semble reculer, la tradition attend des retards, des erreurs et des changements d’avis.'],
  [/Vénus est rétrograde/, 'Vénus représente l’argent, le goût et l’amour. Quand elle recule, on risque de regretter un choix fait sur un coup de cœur.'],
  [/Mars est rétrograde/, 'Mars représente l’élan. Quand il recule, l’effort donne moins et l’agacement monte.'],
  [/clipse/, 'Une éclipse marque un basculement. La tradition conseille d’attendre quelques jours avant de commencer.'],
  [/Ton étoile du jour/, 'En védique, la Lune change d’étoile chaque jour. Comptée depuis ton étoile de naissance, celle du jour te porte ou te freine.'],
  [/La Lune est en 8e/, 'C’est la place la plus délicate de la Lune : on garde les décisions pour plus tard.'],
  [/La Lune est .*depuis ta Lune/, 'La place de la Lune, comptée depuis la tienne, donne l’humeur du jour.'],
  [/Étoile lunaire/, 'Chaque étoile a une nature : certaines aident ce qui doit durer, d’autres le mouvement ou les liens.'],
  [/« vide »/, 'Ces jours lunaires sont dits vides : ce que l’on commence donne peu.'], [/Nouvelle lune/, 'La Lune n’éclaire pas : on prépare, on ne lance pas.'], [/Jour lunaire/, 'Le mois lunaire a des jours réputés porteurs pour commencer.'],
  [/Yoga/, 'Cette combinaison du Soleil et de la Lune est réputée instable.'], [/Jour de/, 'Chaque jour de la semaine appartient à une planète, plus ou moins amie du sujet.'],
  [/Sade Sati/, 'Saturne passe près de ta Lune : la tradition demande patience et simplicité.'],
  [/(grande|sous-)période/, 'La planète qui gouverne cette partie de ta vie est liée à ce sujet : il devient plus actif.'],
  [/La Lune croît/, 'La lumière augmente : on sème.'], [/La Lune décroît/, 'La lumière baisse : on trie et on finit.'], [/La Lune est en/, 'Le signe de la Lune donne le ton des deux jours.'],
  [/Jupiter/, 'Jupiter représente la chance, la confiance et la croissance. Son passage ouvre ou non des portes.'], [/Saturne/, 'Saturne représente le temps et l’effort. Il solidifie ou il ralentit.'],
  [/Uranus/, 'Uranus représente l’imprévu : une bonne surprise ou un changement brusque.'], [/Neptune/, 'Neptune brouille les repères : on relit tout deux fois.'], [/Mars/, 'Mars accélère : utile pour agir, risqué pour signer sous la pression.'],
  [/Vénus/, 'Vénus facilite les accords, l’argent et les rencontres.'], [/Soleil/, 'Le Soleil éclaire ce domaine de ta vie pendant quelques semaines.'], [/Mercure/, 'Mercure anime les échanges et les papiers.']
];
const pq = t => PQ.find(x => x[0].test(t))?.[1] || '';
// raisons qui reviennent le plus dans une période
function raisons(f, L, n, c = 3, S) { const m = {}; L.filter(x => x.d >= f.a && x.d <= f.z).forEach(x => [...(S === 'v' ? [] : x.lw), ...(S === 'w' ? [] : x.lv)].forEach(([p, t]) => { if (n ? p > 0 : p < 0) { const k = t.replace(/Étoile lunaire [^,]+, [^:]+/, 'Étoile lunaire du jour ').replace(/Jour lunaire \d+/, 'Jour lunaire').replace(/\(tara \d\) /, '').replace(/^Jour de \S+,/, 'Jour de la semaine'); const q = m[k] ||= { k, t, p: 0, n: 0 }; q.p += Math.abs(p); q.n++; } })); return Object.values(m).sort((a, b) => b.p - a.p).slice(0, c).map(q => ({ t: f.n > 2 ? q.k.replace('Étoile lunaire du jour : ', 'Étoile lunaire ') : q.t, e: pq(q.t) })); }
const FAIRE = {
  cha: ['Bon moment pour oser : propose, postule, rencontre, dis oui à une occasion.', 'Ne force rien. Prépare tes idées et reste proche des personnes qui te soutiennent.'],
  pro: ['Bon moment pour demander une augmentation, vendre, lancer une idée ou mettre de l’argent de côté.', 'Garde ton budget simple, limite les dépenses et reporte ce qui peut attendre.'],
  inv: ['Bon moment pour ouvrir un contrat déjà comparé, ou commencer un versement régulier.', 'Sers-t’en pour comparer les frais et faire tes calculs. Rien ne presse.'],
  mai: ['Bon moment pour visiter, faire une offre ou déposer un dossier de prêt.', 'Sers-t’en pour lire les diagnostics, refaire ton budget et poser des questions.'],
  ach: ['Bon moment pour acheter ce que tu as choisi à tête reposée.', 'Note ton envie et laisse passer une semaine. Garde les tickets si tu dois acheter.'],
  sig: ['Bon moment pour signer un texte que tu as relu.', 'Demande un délai, fais relire, vérifie les dates et les montants.'],
  tra: ['Bon moment pour demander, postuler ou montrer ton travail.', 'Termine, classe, prépare. Évite les conflits inutiles.'],
  amo: ['Bon moment pour une sortie, un aveu ou une vraie discussion.', 'Écoute plus que tu ne réponds, et laisse passer les petites tensions.'],
  voy: ['Bon moment pour partir ou réserver.', 'Si tu pars, prévois de la marge et vérifie tes billets.'],
  ene: ['Bon moment pour une séance exigeante ou un nouveau départ.', 'Dors plus, marche, allège ton programme.']
};
// ---- conseils ----
const CSG = ['Attends une nuit avant de répondre quand tu es en colère.', 'Change une petite habitude par mois : tu garderas ta stabilité sans te figer.', 'Finis une chose avant d’en ouvrir une autre.', 'Dis ce dont tu as besoin, au lieu d’attendre qu’on le devine.', 'Fais une belle chose que personne ne verra.', 'Décide à l’avance quand ton travail est « assez bien ».', 'Donne-toi une heure limite pour choisir, puis tiens-la.', 'Partage un doute avec quelqu’un de sûr avant qu’il ne grossisse.', 'Écris les détails : prix, dates, distances.', 'Mets le repos dans ton agenda, comme un rendez-vous.', 'Dis ce que tu ressens, pas seulement ce que tu penses.', 'Apprends une phrase simple pour dire non.'];
const CDA = { Ketu: 'Trie, allège, et ne prends pas de grande décision par lassitude.', Venus: 'Soigne tes liens et tes finances, sans dépenser pour te consoler.', Sun: 'Montre ton travail et accepte des responsabilités, sans écraser les autres.', Moon: 'Protège ton sommeil, ta maison et les personnes qui te font du bien.', Mars: 'Bouge chaque jour et garde ton énergie pour un seul grand projet.', Noeud: 'Ose le nouveau, mais vérifie deux fois ce qui paraît trop beau.', Jupiter: 'Apprends, demande conseil, et aide quelqu’un à ton tour.', Saturn: 'Avance petit à petit, tiens tes engagements et repose-toi vraiment.', Mercury: 'Forme-toi, écris, compare, et relis tout avant de signer.' };
const CEL = { Feu: 'Il y a peu de Feu dans ta carte : du sport et de petits défis t’aident à garder l’élan.', Terre: 'Il y a peu de Terre dans ta carte : un budget écrit et des horaires réguliers t’aident à concrétiser.', Air: 'Il y a peu d’Air dans ta carte : parle de tes idées, lis et prends du recul avant de décider.', Eau: 'Il y a peu d’Eau dans ta carte : prends un moment pour nommer ce que tu ressens.' };
const CDO = {
  2: { Feu: 'Attends 48 heures avant un achat important.', Terre: 'Automatise ton épargne : la régularité te réussit.', Air: 'Suis tes dépenses par écrit : tu les oublies vite.', Eau: 'Évite de dépenser quand le moral est bas.' },
  4: { Feu: 'Choisis un lieu où tu peux bouger et recevoir.', Terre: 'Vise la qualité du bâti plutôt que la surface.', Air: 'Cherche de la lumière et un quartier vivant.', Eau: 'Écoute ce que tu ressens dans le lieu, puis vérifie les chiffres.' },
  10: { Feu: 'Cherche un poste où tu peux prendre des initiatives.', Terre: 'Mise sur une compétence précise et reconnue.', Air: 'Choisis un travail d’échange, d’idées ou de réseau.', Eau: 'Choisis un travail qui a du sens et protège tes soirées.' },
  7: { Feu: 'Cherche quelqu’un d’enthousiaste, et apprends à céder parfois.', Terre: 'Regarde les actes plus que les promesses.', Air: 'Le dialogue compte plus que tout : garde du temps pour parler.', Eau: 'Dis tes limites tôt, avec douceur.' }
};
function conseils(T, k) {
  const w = k !== 'v', r = [], A0 = dashaA(T, Date.now()), te = Object.values(T.el).reduce((a, b) => a + b, 0), s = b => (w ? T.W : T.S)[b].s;
  r.push(['Pour avancer', CSG[s('Sun')]]); if (s('Moon') !== s('Sun')) r.push(['Pour tes émotions', CSG[s('Moon')]]); if (T.H) { const a = w ? sg(T.H.asc) : T.l0; if (a !== s('Sun') && a !== s('Moon')) r.push(['Dans tes premiers contacts', CSG[a]]); }
  if (w) { const v = ['Feu', 'Terre', 'Air', 'Eau'].filter(e => (T.el[e] || 0) / te < .1); if (v.length) r.push(['Pour ton équilibre', CEL[v[0]]]); } else r.push([`Pour ta période de ${nomV(A0.m.b)}`, CDA[A0.m.b]], [`Jusqu’en ${dt(A0.s.z)}, sous-période de ${nomV(A0.s.b)}`, CDA[A0.s.b]]);
  if (T.H) [[2, 'Pour ton argent'], [4, 'Pour ton logement'], [10, 'Pour ton travail'], ...(age(T) >= 18 ? [[7, 'Pour tes relations']] : [])].forEach(([h, t]) => { const e = SG[w ? sg(T.H.H[h - 1]) : (T.l0 + h - 1) % 12][1]; r.push([t, CDO[h][e]]); });
  return r;
}
const age = T => Math.floor((Date.now() - T.ms) / AN);
// ---- prédictions : périodes où la tradition voit un thème s'activer ----
const TH = {
  chance: { i: '🍀', n: 'Chance et occasions', h: [9, 5], k: ['Jupiter', 'Venus'], w: [5, 11] },
  couple: { i: '💍', n: 'Couple et mariage', h: [7], k: ['Venus', 'Jupiter'], w: [7, 5], min: 18 }, enfants: { i: '👶🏾', n: 'Enfants', h: [5], k: ['Jupiter'], w: [5], min: 18, max: 50 },
  maison: { i: '🏡', n: 'Maison et immobilier', h: [4], k: ['Mars', 'Venus'], w: [4] }, travail: { i: '💼', n: 'Travail et carrière', h: [10], k: ['Sun', 'Saturn', 'Mercury'], w: [10, 6] },
  argent: { i: '💰', n: 'Prospérité financière', h: [2, 11], k: ['Jupiter'], w: [2, 8] }, voyages: { i: '✈️', n: 'Voyages et étranger', h: [9, 12], k: ['Noeud', 'Moon'], w: [9] },
  etudes: { i: '🎓', n: 'Études et examens', h: [5, 9], k: ['Mercury', 'Jupiter'], w: [3, 9] }, projets: { i: '🚀', n: 'Projets et amitiés', h: [11, 3], k: ['Mercury', 'Jupiter'], w: [11] }
};
const ASV = { Jupiter: [0, 4, 6, 8], Saturn: [0, 2, 6, 9] };
function avenir(T) {
  if (T.av) return T.av; const mo = [], n = new Date(), M = 144; for (let i = 0; i < M; i++) { const d = new Date(n.getFullYear(), n.getMonth() + i, 15, 12), t = new A.AstroTime(d), o = aya(t.ut), j = lon('Jupiter', t), s = lon('Saturn', t); mo.push({ d, j, s, js: sg(j - o), ss: sg(s - o), D: dashaA(T, +d) }); }
  const touche = (b, s, c) => ASV[b].some(a => (s + a) % 12 === c), r = {};
  for (const k in TH) {
    const t = TH[k], l = T.H ? t.h.map(h => (T.l0 + h - 1) % 12) : t.h.map(h => (T.S.Moon.s + h - 1) % 12), lo = l.map(MAIT), oc = V9.filter(b => l.includes(T.S[b].s)), lie = b => lo.includes(b) ? 1 : oc.includes(b) ? .8 : t.k.includes(b) ? .7 : 0;
    const P = mo.map(x => { let p = 0; const w = []; const a = lie(x.D.m.b), b = lie(x.D.s.b); if (a) { p += a; w.push([a, `Ta grande période de ${nomV(x.D.m.b)} est liée à ce thème.`]); } if (b) { p += 1.5 * b; w.push([1.5 * b, `Ta sous-période de ${nomV(x.D.s.b)}, jusqu’en ${dt(x.D.s.z)}, active ce thème.`]); }
      const jt = l.some(c => touche('Jupiter', x.js, c)), jl = lo.some(q => touche('Jupiter', x.js, T.S[q].s)), st = l.some(c => touche('Saturn', x.ss, c)), sl = lo.some(q => touche('Saturn', x.ss, T.S[q].s));
      if (jt) { p += 1; w.push([1, 'Jupiter, qui ouvre et fait grandir, regarde cette maison de ta carte védique.']); } else if (jl) { p += .6; w.push([.6, 'Jupiter touche la planète qui gouverne ce thème.']); } if ((jt || jl) && (st || sl)) { p += .9; w.push([.9, 'Jupiter et Saturne touchent ce thème ensemble : pour la tradition, c’est le signe des événements qui durent.']); }
      if (T.H && t.w.includes(mais(T.H.H, x.j))) { p += .9; w.push([.9, `En classique, Jupiter traverse ta maison ${mais(T.H.H, x.j)} (${MA[mais(T.H.H, x.j) - 1][0]}).`]); } return { p, w, d: x.d }; });
    const s = [...P].map(x => x.p).sort((a, b) => b - a), seuil = Math.max(1.8, s[Math.floor(M * .2)]), W = []; let c = null; P.forEach(x => { if (x.p >= seuil) { if (!c) W.push(c = []); c.push(x); } else c = null; });
    const coupe = W.flatMap(w => w.length > 15 ? [w.slice(0, 12), w.slice(12)] : [w]).filter(w => w.length > 1);
    const f = coupe.map(w => { const b = [...w].sort((a, q) => q.p - a.p)[0]; return { a: w[0].d, z: w.at(-1).d, p: b.p, b: b.d, w: b.w.sort((a, q) => q[0] - a[0]).slice(0, 3).map(q => q[1]) }; }).sort((a, b) => b.p * Math.min(1.25, 1 + (b.z - b.a) / 4e10) - a.p).slice(0, 3).sort((a, b) => a.a - b.a);
    r[k] = { f, l: l[0], m: lo[0], oc };
  }
  return T.av = r;
}
const moisA = f => { const o = { month: 'long', year: 'numeric' }, a = f.a.toLocaleDateString('fr-FR', o), z = f.z.toLocaleDateString('fr-FR', o); return a === z ? a : `de ${a} à ${z}`; };
const MET = { Sun: 'la direction, l’administration, la représentation', Moon: 'le soin, l’accueil, l’alimentation, le contact avec le public', Mars: 'la technique, le sport, la sécurité, l’immobilier', Mercury: 'la communication, la gestion, le commerce, l’informatique', Jupiter: 'l’enseignement, le conseil, le droit, la formation', Venus: 'la beauté, l’art, la décoration, le luxe, les relations humaines', Saturn: 'l’organisation, la logistique, l’industrie, le service public' };
const CONJ = ['directe et énergique', 'calme et fidèle', 'bavarde et curieuse', 'tendre et protectrice', 'chaleureuse et fière', 'sérieuse et attentionnée', 'élégante et conciliante', 'intense et loyale', 'joyeuse et ouverte sur le monde', 'mûre et fiable', 'originale et indépendante', 'sensible et rêveuse'];
const LOG = { Feu: 'un lieu lumineux, avec de l’espace pour bouger', Terre: 'un logement solide, avec un extérieur ou un terrain', Air: 'un lieu bien situé, proche de la vie et des transports', Eau: 'un lieu calme, près de l’eau ou de la nature' };
function enfants(T) { // lecture traditionnelle de la 5e maison et du saptamsa
  const d7 = x => { const s = sg(x), p = Math.floor((N360(x) % 30) / (30 / 7)); return (s + (s % 2 ? 6 : 0) + p) % 12; }, s5 = T.H ? (T.l0 + 4) % 12 : (T.S.Moon.s + 4) % 12, l = MAIT(s5), oc = V9.filter(b => T.S[b].s === s5), bon = b => ['Jupiter', 'Venus', 'Moon', 'Mercury'].includes(b);
  let n = 1.5 + oc.filter(bon).length * .6 - oc.filter(b => !bon(b)).length * .2; if (ASV.Jupiter.some(a => (T.S.Jupiter.s + a) % 12 === s5)) n += .7; if (EX[l] === T.S[l].s || MAIT(T.S[l].s) === l) n += .4; if (ASV.Saturn.some(a => (T.S.Saturn.s + a) % 12 === s5)) n -= .4; n = Math.max(1, Math.min(3.4, n));
  const g = [s5, T.S[l].s, d7(T.S[l].x), d7(T.S.Jupiter.x), ...(T.H ? [d7(T.la)] : [])].reduce((a, s) => a + (s % 2 ? -1 : 1), 0); return { n: n < 1.4 ? '1 ou 2 enfants' : n < 2.2 ? '2 enfants' : '2 ou 3 enfants', g: g >= 2 ? 'plutôt des garçons' : g <= -2 ? 'plutôt des filles' : 'un mélange de filles et de garçons', s5, l };
}
function predictions(T) {
  const A1 = avenir(T), a = age(T), r = [];
  for (const k in TH) { const t = TH[k], x = A1[k]; if ((t.min && a < t.min) || (t.max && a > t.max)) continue; const s = SG[x.l], m = x.m; let d, c;
    if (k === 'couple') { d = `La tradition décrit une personne ${CONJ[x.l]}. ${artV(m)}, qui gouverne ta maison du couple, est en ${SG[T.S[m].s][0]} : ${T.H ? `la rencontre se relie à ${MA[T.S[m].m - 1][1]}.` : 'elle donne le ton de tes liens.'}`; c = CDO[7][s[1]]; }
    else if (k === 'enfants') { const e = enfants(T); d = `Selon la lecture traditionnelle : ${e.n}, ${e.g}.`; c = 'Prends ces mots comme un jeu. À chaque naissance, c’est environ une chance sur deux, et aucune carte ne dit si une personne aura des enfants.'; }
    else if (k === 'maison') { d = `La carte évoque ${LOG[s[1]]}. ${artV(m)} gouverne ce thème${T.H ? `, depuis ta maison ${T.S[m].m} (${MA[T.S[m].m - 1][0]})` : ''}.`; c = CDO[4][s[1]] + ' Le bon moment dépend surtout de ton apport, de ton taux et de tes revenus.'; }
    else if (k === 'travail') { d = `Domaines cités par la tradition : ${MET[m]}.${x.oc.filter(b => MET[b] && b !== m).length ? ` Avec aussi : ${MET[x.oc.find(b => MET[b] && b !== m)]}.` : ''}`; c = CDO[10][s[1]]; }
    else if (k === 'chance') { d = `Pour la tradition, ta chance passe par le signe ${/^[AEIOU]/.test(s[0]) ? 'd’' : 'de '}${s[0]} : elle vient quand tu avances ${s[6]}. ${artV(m)} la gouverne${T.H ? `, depuis ta maison ${T.S[m].m} (${MA[T.S[m].m - 1][0]})` : ''}.`; c = 'Utilise ces périodes pour proposer, rencontrer et essayer. Elles ne changent rien aux jeux d’argent : le hasard reste le hasard.'; }
    else if (k === 'argent') { d = `Ton argent vient ${T.H ? `surtout par ${MA[T.S[m].m - 1][0]}` : 'par étapes'}. ${artV(m)} en ${SG[T.S[m].s][0]} invite à gérer ${SG[T.S[m].s][6]}.`; c = CDO[2][s[1]] + ' Ces périodes ne garantissent aucun gain.'; }
    else if (k === 'voyages') { d = `Ce thème passe par le signe ${/^[AEIOU]/.test(s[0]) ? 'd’' : 'de '}${s[0]} : tu voyages ${s[6]}.`; c = 'Réserve tôt ce qui te tient à cœur, et garde de la souplesse pour le reste.'; }
    else if (k === 'etudes') { d = `Tu apprends ${SG[T.W.Mercury.s][6]}. Ta force : ${SG[T.W.Mercury.s][7]}.`; c = 'Un peu chaque jour vaut mieux qu’une longue séance. Utilise ces périodes pour t’inscrire à un examen.'; }
    else { d = `Tes projets avancent ${s[6]}, avec l’aide de tes proches et de tes réseaux.`; c = 'Parle de ton projet à trois personnes : l’une d’elles ouvrira une porte.'; }
    r.push({ k, ...t, d, c, f: x.f }); }
  return r;
}
// ---- synastrie ----
const YO = ['cheval', 'éléphant', 'mouton', 'serpent', 'serpent', 'chien', 'chat', 'mouton', 'chat', 'rat', 'rat', 'vache', 'buffle', 'tigre', 'buffle', 'tigre', 'cerf', 'cerf', 'chien', 'singe', 'mangouste', 'singe', 'lion', 'cheval', 'lion', 'vache', 'éléphant'], YE = ['vache tigre', 'éléphant lion', 'cheval buffle', 'chien cerf', 'serpent mangouste', 'singe mouton', 'chat rat'];
const GA = 'dmrmdmddrrmmdrdrdrrmmdrrmmd', NA = 'amnnmaamnnmaamnnmaamnnmaamn', VR = [1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0], VA0 = ['q', 'q', 'h', 'e', 'l', 'h', 'h', 'i', 'h', 'q', 'h', 'e'], VS = { hq: 1, eq: 1, lq: 0, iq: 1, eh: .5, hi: 1, hl: 0, ei: 1, el: 1, il: 0 };
const AM = { Sun: ['Moon Mars Jupiter', 'Venus Saturn'], Moon: ['Sun Mercury', ''], Mars: ['Sun Moon Jupiter', 'Mercury'], Mercury: ['Sun Venus', 'Moon'], Jupiter: ['Sun Moon Mars', 'Mercury Venus'], Venus: ['Mercury Saturn', 'Sun Moon'], Saturn: ['Mercury Venus', 'Sun Moon Mars'] };
function kutas(X, Y) {
  const a = X.S.Moon, b = Y.S.Moon, i = a.n.i, j = b.n.i, r = [], am = (p, q) => p === q ? 2 : AM[p][0].includes(q) ? 2 : AM[p][1].includes(q) ? 0 : 1, tb = (p, q) => [3, 5, 7].includes((q - p + 27) % 9 + 1) ? 0 : 1.5, c = [VA0[a.s], VA0[b.s]].sort().join(''), y = [YO[i], YO[j]], g = [GA[i], GA[j]].sort().join(''), m = am(MAIT(a.s), MAIT(b.s)) + am(MAIT(b.s), MAIT(a.s)), di = (b.s - a.s + 12) % 12;
  r.push(['Valeurs', VR[a.s] === VR[b.s] ? 1 : .5, 1, 'Ce qui guide chaque personne.'], ['Influence', VA0[a.s] === VA0[b.s] ? 2 : VS[c] ?? 1, 2, 'Qui entraîne l’autre, et comment.'], ['Chance commune', tb(i, j) + tb(j, i), 3, 'Ce que chaque présence apporte à l’autre.'], ['Instinct', y[0] === y[1] ? 4 : YE.some(e => e.includes(y[0]) && e.includes(y[1]) && e.split(' ').sort().join() === [...y].sort().join()) ? 0 : 2, 4, `Symboles : ${y[0]} et ${y[1]}.`]);
  r.push(['Amitié', [0, .5, 3, 4, 5][m] ?? 5, 5, 'Facilité à se comprendre au quotidien.'], ['Tempérament', g[0] === g[1] ? 6 : g === 'dm' ? 5 : g === 'dr' ? 1 : 0, 6, 'Douceur, sens pratique ou intensité.'], ['Émotions et projets', [1, 11, 4, 8, 5, 7].includes(di) ? 0 : 7, 7, 'Place d’une Lune par rapport à l’autre.'], ['Rythmes', NA[i] === NA[j] ? 0 : 8, 8, 'Deux rythmes différents sont vus comme complémentaires.']);
  return { l: r, t: r.reduce((s, x) => s + x[1], 0) };
}
const ZS = { emo: ['💗', 'Émotions', [['Moon', 'Moon', 2], ['Sun', 'Moon', 2], ['Moon', 'Venus', 1.5]]], att: ['🔥', 'Attirance', [['Venus', 'Mars', 2], ['Venus', 'Venus', 1.5], ['Sun', 'Venus', 1.3], ['Mars', 'Mars', 1], ['ASC', 'Venus', 1.3]]], par: ['💬', 'Dialogue', [['Mercury', 'Mercury', 2], ['Mercury', 'Moon', 1.3], ['Sun', 'Mercury', 1.2], ['Mercury', 'Jupiter', 1]]], dur: ['⏳', 'Durée', [['Sun', 'Saturn', 1.5], ['Moon', 'Saturn', 1.5], ['Venus', 'Saturn', 1.5], ['Sun', 'Jupiter', 1.2], ['Moon', 'Jupiter', 1.2]]], jeu: ['🎉', 'Joie et projets', [['Jupiter', 'Jupiter', 1], ['Sun', 'Jupiter', 1.5], ['Venus', 'Jupiter', 1.5], ['Sun', 'Sun', 1.5], ['ASC', 'ASC', 1], ['Mars', 'Jupiter', 1]]] };
function synastrie(X, Y, am) {
  const ok = (T, b) => b !== 'ASC' || T.H, L = [], Z = Object.entries(ZS).filter(([k]) => am || k !== 'att').map(([k, [i, n, p]]) => { let s = 0; const tx = []; p.forEach(([a, b, q]) => (a === b ? [[a, b, X, Y]] : [[a, b, X, Y], [b, a, X, Y]]).forEach(([c, d]) => { if (!ok(X, c) || !ok(Y, d)) return; const e = Math.abs(ec(X.X(c), Y.X(d))); AS.forEach(z => { const f = Math.abs(e - z[1]), o = z[2] * .8; if (f > o) return; const u = q * (1 - f / o * .6), sat = [c, d].includes('Saturn'), v = z[3] > 0 ? u : z[3] < 0 ? -u * .75 : sat ? u * .3 : u; s += v; const w = { c, d, n: z[0], t: z[3], v, o: f, k }; tx.push(w); L.push(w); }); })); return { k, i, n, s: Math.round(Math.max(15, Math.min(95, 52 + 38 * Math.tanh(s / 2.6)))), tx }; });
  const K0 = kutas(X, Y), w = Math.round(Z.reduce((a, z) => a + z.s, 0) / Z.length); return { Z, L: L.filter((x, i) => L.findIndex(y => y.c === x.c && y.d === x.d && y.n === x.n) === i).sort((a, b) => Math.abs(b.v) - Math.abs(a.v)), K: K0, w, v: Math.round(100 * K0.t / 36) };
}
const SYT = { emo: ['Vos émotions se répondent vite. Gardez des moments calmes à deux.', 'Vous ressentez les choses autrement. Demandez « de quoi as-tu besoin ? » avant de proposer une solution.'], att: ['L’attirance est bien soulignée. Nourrissez-la avec de la nouveauté.', 'Le désir demande du temps et des mots. Dites ce qui vous plaît.'], par: ['Vous parlez facilement. Évitez seulement de tout analyser.', 'Les malentendus sont possibles : reformulez, et réglez les sujets importants en face.'], dur: ['Le lien a de quoi tenir. Fixez un projet commun à un an.', 'L’engagement peut peser par moments. Avancez par étapes claires.'], jeu: ['Vous vous donnez de l’élan. Planifiez vite une sortie.', 'Vos joies sont différentes : gardez chacun un loisir, et trouvez-en un à deux.'] };
// ---- affinités : quels signes s'accordent avec ta carte, selon le sujet ----
// r : points de ta carte et leur poids ; h : maison du sujet ; lu : points comparés à la Lune de l'autre personne
const AFF = {
  cou: { i: '💍', n: 'Couple', q: 'pour la vie à deux', h: 7, hn: 'ta maison du couple', r: { Venus: 1.5, Moon: 1.3, Sun: 1, Mars: .8 }, lu: { Moon: 1.3, Sun: 1.2, Venus: 1 }, min: 18 },
  tra: { i: '💼', n: 'Travail', q: 'pour s’associer', h: 10, hn: 'ta maison du travail', r: { Mercury: 1.4, Saturn: 1.2, Sun: 1, Mars: .7 }, lu: { Mercury: 1.2, Saturn: 1, Moon: .7 } },
  ami: { i: '🤝', n: 'Amitié', q: 'pour l’amitié', h: 11, hn: 'ta maison des amitiés', r: { Moon: 1.2, Mercury: 1.2, Jupiter: 1, Sun: .8 }, lu: { Moon: 1.3, Jupiter: 1, Mercury: .8 } }
};
const APP = {
  tra: ['lance les projets et décide vite', 'gère l’argent avec sérieux et tient la durée', 'vend, écrit et trouve des contacts', 'prend soin de l’équipe et des clients', 'porte l’image du projet et motive', 'organise, vérifie et améliore', 'négocie et arrondit les angles', 'cherche, analyse et garde la tête froide en crise', 'voit grand et ouvre de nouveaux marchés', 'planifie et tient les objectifs', 'innove et trouve des solutions neuves', 'imagine, crée et sent les besoins des gens'],
  ami: ['te pousse à sortir et à essayer', 'reste là dans la durée', 'te fait rire et te tient au courant de tout', 'écoute et réconforte', 'met de la joie et de la chaleur', 'aide concrètement quand ça compte', 'apaise et met tout le monde à l’aise', 'garde tes secrets et dit la vérité', 't’emmène voir ailleurs', 'donne des conseils solides', 'respecte ta liberté et tes idées', 'comprend sans que tu expliques']
};
// écart entre deux signes, de 0 à 6 : valeur et mot simple
const ECS = [[.8, 'même signe que'], [0, ''], [.8, 'stimule'], [-.7, 'peut heurter'], [1, 'même énergie que'], [-.3, 'demande des réglages avec'], [.45, 'complète']];
const POS = { Sun: 'ton Soleil', Moon: 'ta Lune', Mercury: 'ton Mercure', Venus: 'ta Vénus', Mars: 'ton Mars', Jupiter: 'ton Jupiter', Saturn: 'ton Saturne' };
function affinites(T, k) {
  const a = AFF[k], ecs = (x, y) => { const d = (x - y + 12) % 12; return Math.min(d, 12 - d); }, hs = T.H ? sg(T.H.H[a.h - 1]) : null;
  const calc = (s, r, m) => { const l = Object.entries(r).map(([b, p]) => { const [v, t] = ECS[ecs(s, T.W[b].s)]; return { v: v * p, t: t && `${t} ${POS[b]} en ${SG[T.W[b].s][0]}` }; }); let P = Object.values(r).reduce((x, y) => x + y, 0); if (m && hs != null) { const [v, t] = ECS[ecs(s, hs)]; l.push({ v: v * 1.2, t: s === hs ? `c’est le signe de ${a.hn}` : t && `${t} ${a.hn}` }); P += 1.2; } return { s, n: Math.round(50 + 45 * l.reduce((x, y) => x + y.v, 0) / P), p: l.filter(x => x.v > 0).sort((x, y) => y.v - x.v).map(x => x.t), c: l.filter(x => x.v < 0).sort((x, y) => x.v - y.v).map(x => x.t) }; };
  const tri = (r, m) => Array.from({ length: 12 }, (_, s) => calc(s, r, m)).sort((x, y) => y.n - x.n);
  // védique, pour le couple : moyenne des accords sur les neuf parts de chaque signe lunaire
  const v = k !== 'cou' ? null : Array.from({ length: 12 }, (_, s) => ({ s, n: Array.from({ length: 9 }, (_, i) => kutas(T, { S: { Moon: { s, n: { i: Math.floor((s * 9 + i) / 4) } } } }).t).reduce((x, y) => x + y, 0) / 9 })).sort((x, y) => y.n - x.n);
  return { l: tri(a.r, 1), lu: tri(a.lu), v };
}
const apport = (k, s) => k === 'cou' ? `Une personne ${CONJ[s]}.` : `Cette personne ${APP[k][s]}.`;
// ---- horoscope du jour : le ciel d'aujourd'hui comparé au thème de la personne ----
const HLU = ['La journée démarre vite et donne envie d’agir.', 'Le rythme ralentit : on cherche le confort et les choses simples.', 'Les idées et les messages circulent : ça parle beaucoup aujourd’hui.', 'L’ambiance est tendre, tournée vers la maison et les proches.', 'L’ambiance est chaleureuse : on a envie de briller et de se faire plaisir.', 'La journée aime l’ordre : on trie, on range, on améliore.', 'La journée cherche l’équilibre et les échanges en douceur.', 'Les émotions sont plus profondes, et on va droit au but.', 'Il y a de l’air et de l’envie d’ailleurs : l’humeur est à l’optimisme.', 'La journée est sérieuse : elle aide à avancer pas à pas.', 'L’ambiance est libre et originale : les idées neuves passent bien.', 'L’ambiance est rêveuse : l’intuition parle plus fort que la logique.'];
// place de la Lune comptée depuis celle de naissance
const HMO = ['Tu ressens tout un peu plus fort : écoute-toi avant d’écouter les autres.', 'Tu as surtout besoin de sécurité : occupe-toi de tes affaires, calmement.', 'Tu oses davantage : une parole ou un petit pas peut débloquer quelque chose.', 'Tu as besoin de calme : garde un moment rien que pour toi.', 'Ta créativité est réveillée : laisse une place au plaisir.', 'Tu es efficace : un problème qui traînait peut se régler.', 'Les autres comptent beaucoup aujourd’hui : une discussion peut t’éclairer.', 'Tu peux être plus sensible que d’habitude : avance doucement et ne décide rien à chaud.', 'Tu prends de la hauteur : un conseil ou une lecture peut te faire du bien.', 'On remarque ce que tu fais : montre ton travail sans te forcer.', 'Les rencontres te portent : accepte un coup de main.', 'Tu as besoin de repos : dis non à ce qui peut attendre.'];
const HDO = {
  amo: [['Garde ton calme : un mot de travers ne dit pas tout.', 'Ne cherche pas à tout régler ce soir, un peu d’espace fait du bien.', 'Écoute d’abord, réponds ensuite : la tension retombera.'], ['Journée tranquille : une petite attention suffit.', 'Rien ne presse : profite d’un moment simple à deux, ou avec toi-même.', 'Dis clairement ce qui te ferait plaisir, sans attendre qu’on devine.'], ['Le courant passe bien : fais le premier pas.', 'Belle journée pour une vraie discussion ou une sortie.', 'Ta douceur touche les autres : montre ce que tu ressens.']],
  tra: [['Évite les bras de fer et termine ce qui est déjà commencé.', 'Relis-toi deux fois et garde les grandes demandes pour un autre jour.', 'Va à l’essentiel : une seule tâche bien finie suffit.'], ['Avance à ton rythme, sans chercher l’exploit.', 'Bon jour pour classer, répondre et préparer la suite.', 'Une question posée au bon moment t’évitera un détour.'], ['Bon jour pour demander, proposer ou montrer ton travail.', 'Tes efforts se voient : lance ce que tu as préparé.', 'Tu convaincs facilement : parle de ton idée.']],
  pro: [['Laisse passer l’envie d’achat jusqu’à demain.', 'Pas de grosse dépense aujourd’hui : vérifie d’abord tes comptes.', 'Reporte ce qui peut attendre et garde ton budget simple.'], ['Rien de spécial à craindre : tiens ton budget habituel.', 'Un petit tri dans tes dépenses te fera du bien.', 'Compare avant d’acheter, tu as le temps.'], ['Bon jour pour mettre un peu de côté ou négocier un prix.', 'Une bonne affaire est possible si elle était déjà prévue.', 'Bon jour pour parler d’argent et poser tes conditions.']],
  ene: [['Ton énergie est basse : dors tôt et allège ta journée.', 'Ménage-toi : une marche vaut mieux qu’un gros effort.', 'Fais des pauses, même courtes.'], ['Ton énergie est stable : bouge un peu, sans forcer.', 'Garde un rythme régulier et pense à boire.', 'Une activité douce te remettra d’aplomb.'], ['Tu as de l’élan : profites-en pour bouger.', 'Bonne journée pour une séance de sport ou un nouveau départ.', 'Ta forme est là : attaque par le plus difficile.']]
};
const HNO = { amo: ['💕', 'Amour'], tra: ['💼', 'Travail'], pro: ['💰', 'Argent'], ene: ['🔋', 'Énergie'] };
const HCH = { cha: 'tenter ta chance', pro: 'tes finances', inv: 'préparer un placement', mai: 'tes projets de logement', ach: 'un achat déjà réfléchi', sig: 'les papiers et les signatures', tra: 'le travail', amo: 'les sentiments', voy: 'partir ou réserver', ene: 'bouger' };
function horoscope(T, d, l) {
  const c = pos(d), P = panchang(d), cb = (sg(P.sm) - T.S.Moon.s + 12) % 12, n = jours('2026-01-01', d), ks = Object.keys(HNO).filter(k => l.some(x => x.k === k));
  const g = Math.round(l.reduce((a, x) => a + x.t, 0) / l.length), tri = [...l].sort((a, b) => b.t - a.t), h = tri[0], b = tri.at(-1);
  return {
    et: Math.max(1, Math.min(5, Math.round(3 + (g - 50) / 9))), ton: HLU[sg(c.Moon)], toi: HMO[cb],
    dom: ks.map((k, i) => { const x = l.find(y => y.k === k), v = niveau(x.t); return { k, i: HNO[k][0], n: HNO[k][1], v, t: HDO[k][v][(n + i + T.W.Sun.s) % 3] }; }),
    plus: niveau(h.t) === 2 ? `Le plus favorable aujourd’hui : ${HCH[h.k]}.` : 'Aucun sujet ne se détache : c’est une journée pour avancer tranquillement.', moins: niveau(b.t) === 0 ? `À remettre à plus tard si tu peux : ${HCH[b.k]}.` : ''
  };
}
