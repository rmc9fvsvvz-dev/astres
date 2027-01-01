// Métiers selon les placements, et lieux du monde selon les lignes des planètes (astrocartographie).
// ---- métiers : s = signes, p = planètes qui portent cette famille ----
const MTI = [
  { e: '🩺', n: 'Soigner et accompagner', t: 'Tu sens vite ce dont les autres ont besoin.', j: ['Infirmier ou infirmière', 'Aide-soignant·e', 'Psychologue', 'Ergothérapeute', 'Sage-femme ou maïeuticien', 'Kinésithérapeute', 'Auxiliaire de puériculture'], s: { 3: 3, 11: 2.5, 5: 2 }, p: { Moon: 2.5, Neptune: 1.5 } },
  { e: '🤝', n: 'Aider et inclure', t: 'Tu veux que chacun ait sa place.', j: ['Assistant·e de service social', 'Référent·e handicap', 'Éducateur spécialisé ou éducatrice spécialisée', 'Conseiller ou conseillère en insertion', 'Responsable associatif', 'Chargé·e de diversité et d’inclusion'], s: { 10: 3, 11: 2, 3: 2.5 }, p: { Moon: 1.5, Uranus: 1.5, Jupiter: 1 } },
  { e: '📚', n: 'Enseigner et transmettre', t: 'Tu sais donner envie d’apprendre.', j: ['Enseignant·e', 'Formateur ou formatrice', 'Coach professionnel', 'Conseiller ou conseillère d’orientation', 'Bibliothécaire', 'Guide-conférencier'], s: { 8: 3, 2: 2.5, 5: 2 }, p: { Jupiter: 2.5, Mercury: 1.5 } },
  { e: '🎨', n: 'Créer et embellir', t: 'Tu as l’œil, et une touche bien à toi.', j: ['Graphiste', 'Décorateur ou décoratrice', 'Styliste', 'Coiffure et maquillage', 'Photographe', 'Musique ou scène', 'Artisanat d’art'], s: { 1: 2.5, 6: 2.5, 4: 2.5 }, p: { Venus: 2.5, Neptune: 1.5 } },
  { e: '📣', n: 'Communiquer et vendre', t: 'Les mots et le contact te portent.', j: ['Chargé·e de communication', 'Journaliste', 'Création de contenu', 'Commercial·e', 'Attaché·e de presse', 'Marketing', 'Rédaction'], s: { 2: 3, 6: 2, 4: 2.5 }, p: { Mercury: 2.5, Venus: 1.5 } },
  { e: '🚀', n: 'Diriger et entreprendre', t: 'Tu aimes décider et lancer des projets.', j: ['Création d’entreprise', 'Chef ou cheffe de projet', 'Responsable d’équipe', 'Direction d’établissement', 'Travail indépendant'], s: { 0: 3, 4: 2.5, 9: 2 }, p: { Sun: 2.5, Mars: 1.5 } },
  { e: '🗂️', n: 'Organiser et gérer', t: 'Avec toi, les choses sont claires et tiennent debout.', j: ['Comptabilité', 'Assistant·e de direction', 'Gestion administrative', 'Logistique', 'Contrôle qualité', 'Gestion de paie', 'Banque'], s: { 9: 3, 5: 2.5, 1: 2 }, p: { Saturn: 2.5, Mercury: 1.5 } },
  { e: '💻', n: 'Inventer et innover', t: 'Tu vois des solutions que les autres ne voient pas.', j: ['Développement web', 'Données et intelligence artificielle', 'Ingénierie', 'Design d’applications', 'Support informatique', 'Énergies renouvelables'], s: { 10: 3, 5: 2, 2: 2.5 }, p: { Uranus: 2.5, Mercury: 1.5 } },
  { e: '🔎', n: 'Chercher et comprendre', t: 'Tu ne t’arrêtes pas à la surface.', j: ['Recherche', 'Laboratoire', 'Police scientifique', 'Audit', 'Analyse financière', 'Psychologie', 'Archives'], s: { 7: 3, 5: 2, 10: 2.5 }, p: { Pluto: 2, Saturn: 1, Mercury: 1 } },
  { e: '⚖️', n: 'Défendre et concilier', t: 'Tu cherches ce qui est juste pour tout le monde.', j: ['Droit', 'Ressources humaines', 'Médiation', 'Notariat', 'Syndicat', 'Relations internationales'], s: { 6: 3, 8: 2, 9: 2.5 }, p: { Jupiter: 1.5, Venus: 1.5, Saturn: 1 } },
  { e: '🏋🏾‍♀️', n: 'Bouger et protéger', t: 'Ton corps et ton courage sont tes outils.', j: ['Coach sportif ou sportive', 'Secours et pompiers', 'Sécurité', 'Métiers du bâtiment', 'Mécanique', 'Danse', 'Armée ou police'], s: { 0: 3, 7: 2, 8: 2.5 }, p: { Mars: 2.5, Sun: 1.5 } },
  { e: '🌿', n: 'Cultiver et nourrir', t: 'Le concret, le goût et le vivant te font du bien.', j: ['Cuisine', 'Pâtisserie', 'Fleuriste', 'Paysagisme', 'Agriculture', 'Soin aux animaux', 'Diététique'], s: { 1: 3, 3: 2.5, 5: 2 }, p: { Moon: 1.5, Venus: 1.5, Saturn: 1 } },
  { e: '✈️', n: 'Voyager et relier', t: 'Les langues et l’ailleurs t’appellent.', j: ['Traduction et interprétariat', 'Tourisme', 'Commerce international', 'Personnel de bord', 'Humanitaire', 'Organisation de voyages'], s: { 8: 3, 2: 2, 11: 2.5 }, p: { Jupiter: 2.5, Mercury: 1, Neptune: .5 } },
  { e: '🛎️', n: 'Accueillir et rassembler', t: 'Avec toi, on se sent attendu.', j: ['Hôtellerie', 'Événementiel', 'Organisation de mariages', 'Restauration', 'Accueil et relation client', 'Immobilier', 'Esthétique et spa'], s: { 6: 2.5, 3: 2.5, 4: 2.5 }, p: { Venus: 2, Moon: 1.5, Sun: .5 } }
];
const MST = ['Tu avances vite et tu aimes qu’on te laisse décider. Un poste avec des défis courts te va mieux qu’une routine.', 'Tu travailles avec constance et tu aimes voir un résultat solide. Il te faut du calme, du beau et un revenu stable.', 'Tu as besoin de variété, d’échanges et d’idées neuves. Deux activités à la fois ne te font pas peur.', 'Tu donnes le meilleur de toi dans une équipe qui ressemble à une famille. L’ambiance compte autant que le salaire.', 'Tu as besoin de fierté et de reconnaissance. Un métier où l’on voit ce que tu apportes te porte.', 'Tu aimes le travail bien fait et utile. Un cadre clair te rassure ; attention à ne pas tout porter sur tes épaules.', 'Tu brilles dans les échanges et la recherche d’accord. Les conflits t’épuisent : choisis bien ton équipe.', 'Tu aimes aller au fond des choses et garder la maîtrise. Il te faut un sujet qui te passionne vraiment.', 'Tu as besoin de sens, d’espace et d’apprentissage. Un poste trop étroit te donne envie de partir.', 'Tu vois loin et tu construis étape par étape. Les responsabilités viennent avec le temps, et te vont bien.', 'Tu as besoin de liberté et d’idées nouvelles. Un projet utile à tous te motive plus qu’un titre.', 'Tu travailles avec ton intuition et ton cœur. Il te faut un lieu doux, et des limites claires pour ne pas te fatiguer.'];
// chaque placement apporte des points aux familles qui lui ressemblent
function metiers(T, v) {
  const P = v ? T.S : T.W, r = MTI.map(m => ({ m, n: 0, w: [] })), N = b => v ? nomV(b) : nom(b), add = (q, k, c, t) => r.forEach(x => { const a = x.m[c][k]; if (a) { x.n += a * q; x.w.push([a * q, t]); } });
  if (T.H) {
    const s = v ? (T.l0 + 9) % 12 : sg(T.H.mc), b = SG[s][v ? 4 : 3], ti = v ? 'Ta maison 10, celle du métier, est' : 'Ton Milieu du ciel, le point du métier, est';
    add(3, s, 's', `${ti} en ${SG[s][0]}`); add(1.5, b, 'p', `${N(b)} dirige ta maison du métier`); if (P[b]) add(1, P[b].s, 's', `${N(b)}, qui dirige ton métier, est en ${SG[P[b].s][0]}`);
    for (const k in P) { if (k === 'Noeud' || k === 'Ketu') continue; const q = { 10: 3, 6: 2, 2: 1 }[P[k].m]; if (q) add(q, k, 'p', `${N(k)} est dans ta maison ${P[k].m}, ${{ 10: 'celle du métier', 6: 'celle du travail quotidien', 2: 'celle des revenus' }[P[k].m]}`); }
    const a = v ? T.l0 : sg(T.H.asc); add(1, a, 's', `Ton Ascendant est en ${SG[a][0]}`);
  }
  for (const [k, q] of [['Sun', 2.5], ['Moon', 1.5], ['Mercury', 1], ['Mars', 1], ['Saturn', .8]]) add(q, P[k].s, 's', `${k === 'Moon' ? 'Ta' : 'Ton'} ${N(k)} est en ${SG[P[k].s][0]}`);
  return r.sort((a, b) => b.n - a.n).map(x => ({ ...x, pc: Math.round(100 * x.n / r[0].n), w: x.w.sort((a, b) => b[0] - a[0]).slice(0, 3).map(y => y[1]) }));
}
function metV() {
  const v = carte !== 'w', R = metiers(T, v), s = T.H ? v ? (T.l0 + 9) % 12 : sg(T.H.mc) : (v ? T.S : T.W).Sun.s, A = metiers(T, !v).slice(0, 4).map(x => x.m), com = R.slice(0, 4).filter(x => A.includes(x.m)), min = age(T) < 18;
  return `<div class="seg">${['w', 'v'].map(k => `<button data-act="carte" data-k="${k}" aria-pressed="${(k === 'v') === v}">${SYS[k].i} ${SYS[k].n}</button>`).join('')}</div>
<div class="pan cf"><p class="lab" style="margin:0">${min ? 'Ce qui pourrait te plaire plus tard' : 'Ce qui te va le mieux'}</p><h2>${R[0].m.e} ${R[0].m.n}</h2><p>${R[0].m.t}</p><p>Juste après : <b>${R.slice(1, 4).map(x => x.m.n.toLowerCase()).join('</b>, <b>')}</b>.</p></div>
<div class="pan"><h3>💼 Ta façon de travailler</h3><p>${MST[s]}</p><p class="mut sm">${T.H ? `Lu dans ${v ? 'ta maison 10' : 'ton Milieu du ciel'}, en ${SG[s][0]}.` : `Lu dans ton Soleil, en ${SG[s][0]}. Avec ton heure de naissance, ce serait plus précis.`}</p></div>
<h2>Tes familles de métiers</h2><p class="mut">Touche une famille pour voir des métiers, et pourquoi elle sort chez toi.</p>
<div class="pan">${R.slice(0, 5).map((x, i) => `<details class="pl" ${i ? '' : 'open'} data-gd="m${MTI.indexOf(x.m)}"><summary><span class="e" aria-hidden="true">${x.m.e}</span><span class="gr"><b>${x.m.n}</b><small>${i ? x.m.t : 'Ta famille la plus forte'}</small></span></summary><ul class="mj">${x.m.j.map(j => `<li>${j}</li>`).join('')}</ul><p style="padding-bottom:4px"><b>Pourquoi chez toi</b></p><ul class="rs" style="padding-bottom:16px">${x.w.map(w => `<li><span>✨</span><span>${w}</span></li>`).join('')}</ul></details>`).join('')}</div>
${com.length ? `<div class="pan"><h3>🤝 Les deux astrologies sont d’accord</h3><p>Classique et védique mettent toutes les deux en avant : <b>${com.map(x => x.m.n.toLowerCase()).join('</b>, <b>')}</b>.</p></div>` : ''}
<details class="pan pr1"><summary><span class="gr"><b>Voir les ${MTI.length} familles</b><small>Comparées à ta plus forte</small></span></summary><div style="margin-top:12px">${R.map(x => `<div class="jg" style="grid-template-columns:minmax(0,1fr) 84px 34px;padding:6px 0"><span>${x.m.e} ${x.m.n}</span><div class="bar"><i style="width:${x.pc}%"></i></div><b class="num">${x.pc}</b></div>`).join('')}</div></details>
<button class="b g w" data-act="vth" data-k="l">🌍 Et dans quel pays ?</button>
<div class="pan warn"><h3>À garder en tête</h3><p>C’est une tradition, pas un test d’orientation. Tes goûts, tes compétences et ton expérience comptent bien plus : sers-toi de ces idées pour réfléchir, pas pour décider.</p></div>`;
}

// ---- lieux : une ligne montre où une planète se levait, se couchait ou culminait à l'heure de la naissance ----
const LTH = {
  bien: { i: '🏡', n: 'Me sentir bien', q: 'pour te sentir bien', p: { 'Moon IC': 1, 'Venus IC': 1, 'Jupiter IC': .9, 'Venus ASC': .8, 'Jupiter ASC': .8, 'Moon ASC': .7, 'Sun IC': .5 } },
  tra: { i: '💼', n: 'Travailler', q: 'pour travailler', p: { 'Sun MC': 1, 'Jupiter MC': 1, 'Mercury MC': .8, 'Venus MC': .7, 'Mars MC': .6, 'Saturn MC': .5, 'Sun ASC': .5 } },
  ami: { i: '👯🏾‍♀️', n: 'Me faire des amis', q: 'pour te faire des amis', p: { 'Mercury DSC': 1, 'Jupiter DSC': .9, 'Venus ASC': .9, 'Mercury ASC': .8, 'Jupiter ASC': .8, 'Moon DSC': .7, 'Sun DSC': .6 } },
  amo: { i: '💕', n: 'L’amour', q: 'pour l’amour', min: 18, p: { 'Venus DSC': 1, 'Venus ASC': .9, 'Moon DSC': .8, 'Sun DSC': .7, 'Jupiter DSC': .7 } },
  app: { i: '🎓', n: 'Apprendre', q: 'pour apprendre', p: { 'Mercury ASC': 1, 'Mercury MC': .9, 'Jupiter ASC': .8, 'Jupiter MC': .7, 'Mercury IC': .6, 'Jupiter IC': .5 } }
};
const LTX = {
  Sun: { ASC: 'On te remarque, et tu oses être toi.', DSC: 'Tu rencontres des personnes qui rayonnent et te mettent en valeur.', MC: 'Ton travail se voit, on reconnaît ce que tu fais.', IC: 'Tu te sens toi-même, comme à la maison.' },
  Moon: { ASC: 'Tu suis tes émotions et tu te fonds vite dans le décor.', DSC: 'Les liens deviennent vite tendres et familiers.', MC: 'On te fait confiance, surtout pour prendre soin des autres.', IC: 'Un sentiment de foyer, comme si tu connaissais déjà l’endroit.' },
  Mercury: { ASC: 'Tu parles facilement, tu apprends vite, même la langue.', DSC: 'Les conversations s’ouvrent toutes seules, tu rencontres du monde.', MC: 'Bon pour écrire, vendre, enseigner ou communiquer.', IC: 'Un bon endroit pour lire, étudier et réfléchir.' },
  Venus: { ASC: 'Tu te sens bien dans ta peau, et on vient vers toi.', DSC: 'L’affection et les belles rencontres viennent plus facilement.', MC: 'On apprécie ton goût et ta façon de créer du lien au travail.', IC: 'Un foyer doux, joli, où tu te reposes vraiment.' },
  Mars: { ASC: 'Beaucoup d’énergie et de courage, un peu d’impatience aussi.', DSC: 'Des rencontres vives, parfois des disputes.', MC: 'Tu oses, tu te bats pour tes projets. Attention à la fatigue.', IC: 'Ça bouge à la maison : du sport aide à garder le calme.' },
  Jupiter: { ASC: 'Plus de confiance, d’optimisme et d’occasions.', DSC: 'Tu rencontres des personnes généreuses, qui t’ouvrent des portes.', MC: 'Les occasions professionnelles s’élargissent.', IC: 'Tu te sens en sécurité, avec de la place pour grandir.' },
  Saturn: { ASC: 'Un lieu sérieux, qui fait mûrir.', DSC: 'Peu de liens, mais solides.', MC: 'Un travail exigeant, qui construit du durable.', IC: 'De la solitude parfois, et des racines à bâtir.' }
};
const LAN = { ASC: 'se levait', DSC: 'se couchait', MC: 'était au plus haut', IC: 'était au plus bas' };
// pays|drapeau|Europe ou Monde|villes
const LPA = `France|FR|E|Paris:48.86:2.35;Lyon:45.76:4.84;Marseille:43.3:5.37;Bordeaux:44.84:-.58;Strasbourg:48.57:7.75;Nantes:47.22:-1.55
Martinique|MQ|M|Fort-de-France:14.6:-61.07
Guadeloupe|GP|M|Pointe-à-Pitre:16.24:-61.53
Guyane|GF|M|Cayenne:4.92:-52.31
La Réunion|RE|M|Saint-Denis:-20.88:55.45
Nouvelle-Calédonie|NC|M|Nouméa:-22.27:166.46
Polynésie française|PF|M|Papeete:-17.53:-149.57
Belgique|BE|E|Bruxelles:50.85:4.35
Luxembourg|LU|E|Luxembourg:49.61:6.13
Pays-Bas|NL|E|Amsterdam:52.37:4.9
Allemagne|DE|E|Berlin:52.52:13.4;Munich:48.14:11.58;Cologne:50.94:6.96;Hambourg:53.55:9.99
Suisse|CH|E|Genève:46.2:6.14;Zurich:47.38:8.54
Autriche|AT|E|Vienne:48.21:16.37
Italie|IT|E|Rome:41.9:12.5;Milan:45.46:9.19;Palerme:38.12:13.36
Espagne|ES|E|Madrid:40.42:-3.7;Barcelone:41.39:2.17;Séville:37.39:-5.99
Canaries|ES|E|Las Palmas:28.12:-15.43
Portugal|PT|E|Lisbonne:38.72:-9.14;Porto:41.15:-8.61
Açores|PT|E|Ponta Delgada:37.74:-25.67
Royaume-Uni|GB|E|Londres:51.51:-.13;Édimbourg:55.95:-3.19
Irlande|IE|E|Dublin:53.35:-6.26
Islande|IS|E|Reykjavik:64.15:-21.94
Danemark|DK|E|Copenhague:55.68:12.57
Norvège|NO|E|Oslo:59.91:10.75
Suède|SE|E|Stockholm:59.33:18.07
Finlande|FI|E|Helsinki:60.17:24.94
Estonie|EE|E|Tallinn:59.44:24.75
Lettonie|LV|E|Riga:56.95:24.11
Lituanie|LT|E|Vilnius:54.69:25.28
Pologne|PL|E|Varsovie:52.23:21.01;Cracovie:50.06:19.94
Tchéquie|CZ|E|Prague:50.08:14.44
Hongrie|HU|E|Budapest:47.5:19.04
Slovénie|SI|E|Ljubljana:46.06:14.51
Croatie|HR|E|Split:43.51:16.44
Roumanie|RO|E|Bucarest:44.43:26.1
Bulgarie|BG|E|Sofia:42.7:23.32
Grèce|GR|E|Athènes:37.98:23.73;Héraklion:35.34:25.14
Malte|MT|E|La Valette:35.9:14.51
Chypre|CY|E|Nicosie:35.17:33.36
Turquie|TR|M|Istanbul:41.01:28.98;Antalya:36.9:30.7
Maroc|MA|M|Casablanca:33.57:-7.59;Marrakech:31.63:-8
Tunisie|TN|M|Tunis:36.81:10.18
Algérie|DZ|M|Alger:36.75:3.06
Égypte|EG|M|Le Caire:30.04:31.24
Sénégal|SN|M|Dakar:14.72:-17.47
Cap-Vert|CV|M|Praia:14.93:-23.51
Côte d’Ivoire|CI|M|Abidjan:5.36:-4.01
Ghana|GH|M|Accra:5.6:-.19
Bénin|BJ|M|Cotonou:6.37:2.39
Cameroun|CM|M|Douala:4.05:9.77
Gabon|GA|M|Libreville:.42:9.47
Kenya|KE|M|Nairobi:-1.29:36.82
Tanzanie|TZ|M|Dar es Salaam:-6.79:39.21
Rwanda|RW|M|Kigali:-1.94:30.06
Madagascar|MG|M|Antananarivo:-18.88:47.51
Maurice|MU|M|Port-Louis:-20.16:57.5
Seychelles|SC|M|Victoria:-4.62:55.45
Namibie|NA|M|Windhoek:-22.56:17.08
Afrique du Sud|ZA|M|Le Cap:-33.92:18.42;Johannesburg:-26.2:28.05
Émirats arabes unis|AE|M|Dubaï:25.2:55.27
Jordanie|JO|M|Amman:31.95:35.93
Géorgie|GE|M|Tbilissi:41.72:44.79
Kazakhstan|KZ|M|Almaty:43.24:76.89
Inde|IN|M|Delhi:28.61:77.21;Bombay:19.08:72.88;Bangalore:12.97:77.59
Sri Lanka|LK|M|Colombo:6.93:79.86
Maldives|MV|M|Malé:4.18:73.51
Népal|NP|M|Katmandou:27.72:85.32
Thaïlande|TH|M|Bangkok:13.76:100.5
Vietnam|VN|M|Hanoï:21.03:105.85;Hô Chi Minh-Ville:10.82:106.63
Cambodge|KH|M|Phnom Penh:11.56:104.92
Malaisie|MY|M|Kuala Lumpur:3.14:101.69
Singapour|SG|M|Singapour:1.35:103.82
Indonésie|ID|M|Bali:-8.65:115.22;Jakarta:-6.21:106.85
Philippines|PH|M|Manille:14.6:120.98
Chine|CN|M|Pékin:39.9:116.41;Shanghai:31.23:121.47
Taïwan|TW|M|Taipei:25.03:121.57
Corée du Sud|KR|M|Séoul:37.57:126.98
Japon|JP|M|Tokyo:35.68:139.69;Osaka:34.69:135.5;Sapporo:43.06:141.35
Australie|AU|M|Sydney:-33.87:151.21;Melbourne:-37.81:144.96;Perth:-31.95:115.86;Brisbane:-27.47:153.03
Nouvelle-Zélande|NZ|M|Auckland:-36.85:174.76;Christchurch:-43.53:172.64
Fidji|FJ|M|Suva:-18.14:178.44
Canada|CA|M|Montréal:45.5:-73.57;Toronto:43.65:-79.38;Calgary:51.05:-114.07;Vancouver:49.28:-123.12
États-Unis|US|M|New York:40.71:-74.01;Miami:25.76:-80.19;Chicago:41.88:-87.63;Houston:29.76:-95.37;Denver:39.74:-104.99;Los Angeles:34.05:-118.24;Seattle:47.61:-122.33
Hawaï|US|M|Honolulu:21.31:-157.86
Alaska|US|M|Anchorage:61.22:-149.9
Mexique|MX|M|Mexico:19.43:-99.13;Cancún:21.16:-86.85
Costa Rica|CR|M|San José:9.93:-84.08
Panama|PA|M|Panama:8.98:-79.52
République dominicaine|DO|M|Saint-Domingue:18.49:-69.93
Jamaïque|JM|M|Kingston:17.97:-76.79
Barbade|BB|M|Bridgetown:13.1:-59.62
Colombie|CO|M|Bogota:4.71:-74.07;Carthagène:10.39:-75.51
Équateur|EC|M|Quito:-.18:-78.47
Pérou|PE|M|Lima:-12.05:-77.04
Brésil|BR|M|Rio de Janeiro:-22.91:-43.17;São Paulo:-23.55:-46.63;Salvador de Bahia:-12.97:-38.5;Manaus:-3.12:-60.02
Chili|CL|M|Santiago:-33.45:-70.67
Argentine|AR|M|Buenos Aires:-34.6:-58.38
Uruguay|UY|M|Montevideo:-34.9:-56.16`.split('\n').map(l => { const [n, c, z, v] = l.split('|'); return { n, c, z, v: v.split(';').map(x => { const [m, a, o] = x.split(':'); return { m, a: +a, o: +o }; }) }; });
const LPL = Object.keys(LTX);
let lth = 'bien', lzo = 'M';
// ascension droite et déclinaison de chaque planète, dans le ciel de la naissance
function lignes(T) {
  if (T.li) return T.li; const t = new A.AstroTime(new Date(T.ms)), rot = A.Rotation_EQJ_EQD(t), g = A.SiderealTime(t) * 15;
  return T.li = Object.fromEntries(LPL.map(b => { const e = A.EquatorFromVector(A.RotateVector(rot, A.GeoVector(b, t, true))); return [b, { a: N360(e.ra * 15 - g), d: e.dec }]; }));
}
// longitude de la ligne à une latitude donnée ; null si la planète ne s'y lève pas
function ligneA(l, an, la) { if (an === 'MC') return ec(l.a, 0); if (an === 'IC') return ec(l.a + 180, 0); const c = -Math.tan(la * R) * Math.tan(l.d * R); if (Math.abs(c) > 1) return null; const h = Math.acos(c) / R; return ec(l.a + (an === 'ASC' ? -h : h), 0); }
// distance en km entre un point et la ligne la plus proche autour de lui
function ecart(l, an, la, lo) { let m = 1e9; for (let i = -9; i <= 9; i++) { const q = la + i * 1.5, x = Math.abs(q) < 85 ? ligneA(l, an, q) : null; if (x == null) continue; const u = ec(x, lo) * 111.2 * Math.cos((la + q) / 2 * R), v = (q - la) * 111.2; m = Math.min(m, Math.hypot(u, v)); } return m; }
function pres(T, k, la, lo) { const L = lignes(T); return Object.entries(LTH[k].p).map(([c, w]) => { const [b, an] = c.split(' '), km = ecart(L[b], an, la, lo); return { b, an, km, s: w * Math.exp(-((km / 650) ** 2)) }; }).sort((a, b) => b.s - a.s); }
function lieux(T, k) { T.lx ||= {}; return T.lx[k] ||= LPA.map(p => { const c = p.v.map(v => { const l = pres(T, k, v.a, v.o); return { v, l, s: l.reduce((a, x) => a + x.s, 0) }; }).sort((a, b) => b.s - a.s)[0]; return { p, ...c }; }).sort((a, b) => b.s - a.s); }
const lkm = k => k < 50 ? 'juste à côté' : `à environ ${Math.round(k / 50) * 50} km`, ldr = c => String.fromCodePoint(...[...c].map(x => 127397 + x.charCodeAt(0))), lun = b => b === 'Sun' ? 'Le Soleil' : b === 'Moon' ? 'La Lune' : nom(b);
function lproj(lo, la) { const t = Math.asin(Math.sqrt(3) / 2 * Math.sin(la * R)), q = t * t, s = q * q * q; return [(lo * R * Math.cos(t) * 2 / Math.sqrt(3) / (1.340264 - 3 * .081106 * q + s * (7 * .000893 + 9 * .003796 * q)) + 2.7067) * 739, MY0 - t * (1.340264 - .081106 * q + s * (.000893 + .003796 * q)) * 739]; }
function lcarte(T, k, top) {
  const L = lignes(T), l = Object.keys(LTH[k].p).map(c => { const [b, an] = c.split(' '); let d = '', p = null; for (let la = -55; la <= 80; la += 1.5) { const lo = ligneA(L[b], an, la); if (lo == null) { p = null; continue; } const [x, y] = lproj(lo, la); d += `${p != null && Math.abs(lo - p) < 90 ? 'L' : 'M'}${x.toFixed(0)} ${y.toFixed(0)}`; p = lo; } return `<path d="${d}" stroke="${CPL[b]}" ${an === 'DSC' || an === 'IC' ? 'stroke-dasharray="26 18"' : ''}/>`; }).join('');
  return `<div class="lmap" id="lmap" tabindex="0" role="group" aria-label="Carte du monde, à faire glisser"><svg viewBox="0 0 ${MW} ${MH}" role="img" aria-label="Tes lignes et tes cinq meilleurs lieux"><path class="ter" d="${TERRES}"/><g class="lig">${l}</g>${top.map((x, i) => { const [a, b] = lproj(x.v.o, x.v.a); return `<g class="pin"><circle cx="${a.toFixed(0)}" cy="${b.toFixed(0)}" r="62"/><text x="${a.toFixed(0)}" y="${(b + 26).toFixed(0)}">${i + 1}</text></g>`; }).reverse().join('')}</svg></div>`;
}
function lieuxV() {
  if (!T.H) return '<div class="pan empty"><p class="e">🌍</p><h3>Il faut ton heure de naissance</h3><p class="mut">Ces lignes bougent d’environ 1 600 km par heure. Sans heure, le résultat n’aurait pas de sens.</p><button class="b" data-act="modif">Ajouter mon heure</button></div>';
  const ks = Object.keys(LTH).filter(k => age(T) >= (LTH[k].min || 0)); if (!ks.includes(lth)) lth = ks[0];
  const h = LTH[lth], top = lieux(T, lth).filter(x => lzo === 'M' || x.p.z === 'E').slice(0, 5), net = top.filter(x => x.s >= .3), I = ici(), la = pres(T, lth, I.lat, I.lng).filter(x => x.s >= .2).slice(0, 2), pl = [...new Set(Object.keys(h.p).map(c => c.split(' ')[0]))];
  const dit = (x, v) => `À ta naissance, ${lun(x.b).replace(/^L(?=[ea] )/, 'l')} ${LAN[x.an]} ${lkm(x.km)} ${/^Le /.test(v) ? 'du ' + v.slice(3) : /^[AEIOUÉÈÎÔ]/i.test(v) ? 'd’' + v : 'de ' + v}.`;
  return `<p class="mut">À ta naissance, chaque astre se levait ou culminait au-dessus d’un endroit précis de la Terre. La tradition dit que près de ces lignes, tu vis plus fort ce que l’astre représente. On appelle ça l’astrocartographie.</p>
<div class="chips">${ks.map(k => `<button data-act="lth" data-k="${k}" aria-pressed="${k === lth}">${LTH[k].i} ${LTH[k].n}</button>`).join('')}</div>
<div class="seg">${[['M', '🌍 Le monde'], ['E', '🇪🇺 En Europe']].map(([k, t]) => `<button data-act="lzo" data-k="${k}" aria-pressed="${k === lzo}">${t}</button>`).join('')}</div>
<div class="pan cf"><p class="lab" style="margin:0">Tes lieux ${h.q}</p>${net.length ? `<p class="big" style="font-size:30px">${net.slice(0, 3).map(x => `${ldr(x.p.c)} ${esc(x.p.n)}`).join(', ')}</p><p>${LTX[net[0].l[0].b][net[0].l[0].an]}</p>` : `<h2>Pas de ligne nette ${lzo === 'E' ? 'en Europe' : ''}</h2><p>Aucune ligne de ce sujet ne passe tout près. Les lieux ci-dessous sont les moins éloignés : c’est un signal faible.</p>`}</div>
<div class="pan carte lca">${lcarte(T, lth, top)}<p class="lle">${pl.map(b => `<span><i style="background:${CPL[b]}"></i>${nom(b)}</span>`).join('')}</p><p class="mut sm">Fais glisser la carte. Trait plein : l’astre se levait ou était au plus haut. Pointillé : il se couchait ou était au plus bas.</p></div>
<div class="pan"><h3>${h.i} Pourquoi ces lieux</h3>${top.map((x, i) => { const w = x.l.filter(y => y.s >= .12).slice(0, 2), u = w.length ? w : x.l.slice(0, 1); return `<details class="pl" ${i ? '' : 'open'} data-gd="l${x.p.n}"><summary><span class="lnu">${i + 1}</span><span class="gr"><b>${ldr(x.p.c)} ${esc(x.p.n)}</b><small>${esc(x.v.m)} · ${x.s >= .7 ? 'signal fort' : x.s >= .3 ? 'signal moyen' : 'signal faible'}</small></span></summary>${u.map(y => `<p style="padding-bottom:10px">${LTX[y.b][y.an]}<br><span class="mut sm">${dit(y, esc(x.v.m))}</span></p>`).join('')}</details>`; }).join('')}</div>
<div class="pan"><h3>📍 Et là où tu es ?</h3>${la.length ? la.map(x => `<p>${LTX[x.b][x.an]}<br><span class="mut sm">${dit(x, esc(I.n))}</span></p>`).join('') : `<p>Aucune ligne de ce sujet ne passe près de ${esc(I.n)}. Ce n’est pas mauvais signe : c’est simplement neutre.</p>`}<button class="b t" data-act="lieu" style="padding-left:0">Changer de ville (${esc(I.n)})</button></div>
<button class="b g w" data-act="vth" data-k="m">💼 Voir mes métiers</button>
<div class="pan warn"><h3>Avant de faire tes valises</h3><p>C’est une tradition, pas une preuve, et quelques minutes d’écart sur l’heure de naissance déplacent les lignes de plus de 100 km. Pour partir, regarde d’abord la langue, le visa, le travail, la santé, le coût de la vie et les conseils officiels aux voyageurs.</p></div>`;
}
Object.assign(K.acts, { lth: d => { lth = d.k; K.redraw(true); $('#the .chips [data-act=lth][aria-pressed=true]')?.scrollIntoView({ inline: 'center', block: 'nearest' }); }, lzo: d => { lzo = d.k; K.redraw(true); } });
// place la carte sur le premier lieu
function lcentre() { const m = $('#lmap'); if (!m || m.dataset.ok) return; m.dataset.ok = 1; const c = m.querySelector('.pin:last-child circle'); if (c) m.scrollLeft = c.getAttribute('cx') / MW * m.scrollWidth - m.clientWidth / 2; }
