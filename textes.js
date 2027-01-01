// Signes : nom, élément, mode, maître occidental, maître traditionnel (védique), nom sanskrit, manière, force, défi
const SG = [
  ['Bélier', 'Feu', 'cardinal', 'Mars', 'Mars', 'Mesha', 'avec élan et franchise', 'le courage de commencer', 'la patience'],
  ['Taureau', 'Terre', 'fixe', 'Venus', 'Venus', 'Vrishabha', 'avec calme et sens du concret', 'la constance', 'accepter le changement'],
  ['Gémeaux', 'Air', 'mutable', 'Mercury', 'Mercury', 'Mithuna', 'avec curiosité et vivacité', 'la parole et l’adaptation', 'rester sur un seul sujet'],
  ['Cancer', 'Eau', 'cardinal', 'Moon', 'Moon', 'Karka', 'avec sensibilité et protection', 'le soin et la mémoire', 'laisser partir le passé'],
  ['Lion', 'Feu', 'fixe', 'Sun', 'Sun', 'Simha', 'avec chaleur et fierté', 'le rayonnement et la loyauté', 'le besoin de reconnaissance'],
  ['Vierge', 'Terre', 'mutable', 'Mercury', 'Mercury', 'Kanya', 'avec précision et modestie', 'l’analyse et le service', 'l’autocritique'],
  ['Balance', 'Air', 'cardinal', 'Venus', 'Venus', 'Tula', 'avec tact et goût du beau', 'le sens de l’équilibre', 'trancher'],
  ['Scorpion', 'Eau', 'fixe', 'Pluto', 'Mars', 'Vrishchika', 'avec intensité et profondeur', 'la volonté et l’intuition', 'faire confiance'],
  ['Sagittaire', 'Feu', 'mutable', 'Jupiter', 'Jupiter', 'Dhanu', 'avec enthousiasme et vision', 'l’optimisme et le goût d’apprendre', 'les détails et les limites'],
  ['Capricorne', 'Terre', 'cardinal', 'Saturn', 'Saturn', 'Makara', 'avec sérieux et méthode', 'l’endurance', 'se relâcher'],
  ['Verseau', 'Air', 'fixe', 'Uranus', 'Saturn', 'Kumbha', 'avec indépendance et originalité', 'les idées neuves et l’amitié', 'montrer ses émotions'],
  ['Poissons', 'Eau', 'mutable', 'Neptune', 'Jupiter', 'Mina', 'avec douceur et imagination', 'l’empathie et l’inspiration', 'poser des limites']
];
// Planètes : nom, nom sanskrit, domaine, début de phrase
const PL = {
  Sun: ['Soleil', 'Surya', 'l’identité et la vitalité', 'Tu affirmes qui tu es'],
  Moon: ['Lune', 'Chandra', 'les émotions et les besoins', 'Tu ressens les choses'],
  Mercury: ['Mercure', 'Budha', 'la pensée, la parole et les échanges', 'Tu penses et tu parles'],
  Venus: ['Vénus', 'Shukra', 'l’amour, le plaisir et l’argent qui circule', 'Tu aimes et tu choisis ce qui te plaît'],
  Mars: ['Mars', 'Mangala', 'l’action et le désir', 'Tu agis et tu te défends'],
  Jupiter: ['Jupiter', 'Guru', 'la croissance, la chance et le sens', 'Tu grandis et tu fais confiance à la vie'],
  Saturn: ['Saturne', 'Shani', 'les responsabilités et le temps long', 'Tu construis et tu apprends la rigueur'],
  Uranus: ['Uranus', '', 'la liberté et les ruptures', 'Ta génération change les règles'],
  Neptune: ['Neptune', '', 'le rêve et l’idéal', 'Ta génération rêve'],
  Pluto: ['Pluton', '', 'la transformation profonde', 'Ta génération se transforme'],
  Noeud: ['Nœud Nord', 'Rahu', 'le désir et la direction à explorer', 'Tu avances vers l’inconnu'],
  Ketu: ['Nœud Sud', 'Ketu', 'le détachement et les acquis', 'Tu lâches ce que tu maîtrises déjà']
};
// Maisons : domaine court, phrase
const MA = [
  ['toi, ton corps, ton image', 'ta façon d’arriver dans le monde'], ['l’argent gagné et les biens', 'ta sécurité matérielle et ce que tu possèdes'],
  ['la parole, les proches, les petits trajets', 'tes échanges quotidiens et ton entourage'], ['le foyer, la famille, l’immobilier', 'ton chez-toi et tes racines'],
  ['la créativité, les amours, les enfants', 'ce que tu crées et ce qui te fait vibrer'], ['le travail quotidien et la santé', 'tes habitudes et tes tâches'],
  ['le couple et les contrats', 'tes liens à deux et tes accords'], ['l’argent partagé, les crédits, les héritages', 'les ressources communes et les grands tournants'],
  ['les voyages lointains et les études', 'ton horizon et tes convictions'], ['la carrière et la réputation', 'ta place dans la société'],
  ['les amis, les projets, les gains', 'tes réseaux et tes espoirs'], ['l’intériorité, le repos, l’étranger', 'ce qui se passe dans l’ombre et le retrait']
];
// Nakshatras : nom, symbole, maître, sens, nature (F fixe, M mobile, L légère, T tendre, V vive, A féroce, X mixte)
const NK = [
  ['Ashwini', 'tête de cheval', 'Ketu', 'rapidité, soin, nouveaux départs', 'L'], ['Bharani', 'matrice', 'Venus', 'intensité, responsabilité, création', 'A'], ['Krittika', 'lame', 'Sun', 'clarté, exigence, courage', 'X'],
  ['Rohini', 'chariot', 'Moon', 'charme, croissance, goût du beau', 'F'], ['Mrigashira', 'tête de cerf', 'Mars', 'curiosité, recherche, douceur', 'T'], ['Ardra', 'larme', 'Noeud', 'émotion forte, renouveau, lucidité', 'V'],
  ['Punarvasu', 'carquois', 'Jupiter', 'retour, optimisme, foyer', 'M'], ['Pushya', 'fleur', 'Saturn', 'soutien, générosité, stabilité', 'L'], ['Ashlesha', 'serpent', 'Mercury', 'finesse, instinct, stratégie', 'V'],
  ['Magha', 'trône', 'Ketu', 'dignité, héritage familial, respect des anciens', 'A'], ['Purva Phalguni', 'hamac', 'Venus', 'plaisir, art, affection', 'A'], ['Uttara Phalguni', 'lit', 'Sun', 'fidélité, entraide, engagement', 'F'],
  ['Hasta', 'main', 'Moon', 'habileté, humour, sens pratique', 'L'], ['Chitra', 'joyau', 'Mars', 'création, beauté, précision', 'T'], ['Swati', 'jeune pousse au vent', 'Noeud', 'indépendance, souplesse, commerce', 'M'],
  ['Vishakha', 'arche', 'Jupiter', 'objectif, persévérance, ambition', 'X'], ['Anuradha', 'lotus', 'Saturn', 'amitié, dévouement, organisation', 'T'], ['Jyeshtha', 'talisman', 'Mercury', 'protection, autorité, responsabilité', 'V'],
  ['Mula', 'racines', 'Ketu', 'recherche de la vérité, détachement', 'V'], ['Purva Ashadha', 'éventail', 'Venus', 'conviction, élan, persuasion', 'A'], ['Uttara Ashadha', 'défense d’éléphant', 'Sun', 'droiture, victoire durable', 'F'],
  ['Shravana', 'oreille', 'Moon', 'écoute, apprentissage, voyages', 'M'], ['Dhanishta', 'tambour', 'Mars', 'rythme, prospérité, groupe', 'M'], ['Shatabhisha', 'cercle', 'Noeud', 'soin, secret, science', 'M'],
  ['Purva Bhadrapada', 'épée', 'Jupiter', 'idéal, passion, profondeur', 'A'], ['Uttara Bhadrapada', 'jumeaux', 'Saturn', 'sagesse, calme, compassion', 'F'], ['Revati', 'poisson', 'Mercury', 'bienveillance, voyages, achèvement', 'T']
];
const NAT = { F: 'fixe : bonne pour ce qui doit durer', M: 'mobile : bonne pour bouger et changer', L: 'légère : bonne pour commencer, acheter et échanger', T: 'tendre : bonne pour les liens et les arts', V: 'vive : mieux vaut éviter les engagements', A: 'féroce : mieux vaut éviter les commencements', X: 'mixte : pour les affaires courantes' };
// Périodes védiques : durée en années, thème
const DA = {
  Ketu: [7, 'détachement, tri, recherche intérieure. On quitte ce qui n’a plus de sens.'], Venus: [20, 'relations, confort, arts, argent et plaisir. Une longue période tournée vers ce que l’on aime.'],
  Sun: [6, 'affirmation, autorité, visibilité. On prend sa place.'], Moon: [10, 'émotions, famille, foyer, public. La vie bouge au rythme du cœur.'], Mars: [7, 'action, énergie, immobilier, affirmation. On avance vite, parfois en force.'],
  Noeud: [18, 'ambition, étranger, nouveautés, changements soudains. On sort des chemins connus.'], Jupiter: [16, 'croissance, études, conseil, enfants, prospérité. On élargit sa vie.'],
  Saturn: [19, 'travail, patience, structure. Les efforts réguliers portent leurs fruits.'], Mercury: [17, 'commerce, études, parole, contrats. On apprend et on échange.']
};
const DO = ['Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Noeud', 'Jupiter', 'Saturn', 'Mercury'];
// Aspects : nom, angle, orbe, ton (1 facile, -1 tendu, 0 fusion)
const AS = [['conjonction', 0, 8, 0], ['sextile', 60, 4, 1], ['carré', 90, 6, -1], ['trigone', 120, 7, 1], ['opposition', 180, 8, -1]];
const AST = { conjonction: 'se mêlent et se renforcent', sextile: 's’entraident quand tu fais le premier pas', carré: 'se frottent : la tension pousse à agir', trigone: 'coulent ensemble, avec naturel', opposition: 'se font face : il faut trouver l’équilibre' };
// Sujets : w maisons occidentales, p points sensibles, v maisons védiques, k planètes significatrices, j jours favorables, x jours défavorables, n étoiles favorables, l signes lunaires favorables
const SJ = {
  cha: { n: 'Chance', i: '🍀', w: [5, 9, 11], p: ['Jupiter', 'Sun'], v: [5, 9, 11], k: ['Jupiter', 'Venus'], j: [0, 4, 5], x: [6], a: 'LFT', l: [3, 8, 11] },
  pro: { n: 'Prospérité', i: '💰', w: [2, 11, 8], p: ['Venus', 'Jupiter', 'MC'], v: [2, 9, 11], k: ['Jupiter', 'Venus'], j: [3, 4, 5], x: [2, 6], a: 'FL', l: [1, 3, 11] },
  inv: { n: 'Investir', i: '📈', w: [2, 8], p: ['Jupiter', 'Venus'], v: [2, 5, 9, 11], k: ['Jupiter', 'Mercury'], j: [1, 3, 4, 5], x: [2, 6], a: 'FL', l: [1, 5, 9] },
  mai: { n: 'Maison', i: '🏡', w: [4], p: ['Moon', 'Saturn'], v: [4, 11], k: ['Mars', 'Venus'], j: [1, 3, 4, 5], x: [0, 2], a: 'FT', l: [1, 3, 4] },
  ach: { n: 'Gros achat', i: '🛋️', w: [2], p: ['Venus', 'Jupiter'], v: [2, 11], k: ['Venus'], j: [1, 3, 4, 5], x: [2], a: 'LTF', l: [1, 6, 11] },
  sig: { n: 'Signer', i: '✍️', w: [3, 7], p: ['Mercury', 'Sun'], v: [3, 7, 11], k: ['Mercury', 'Jupiter'], j: [3, 4, 5], x: [2, 6], a: 'FL', l: [2, 5, 6] },
  tra: { n: 'Travail', i: '💼', w: [10, 6], p: ['Sun', 'MC', 'Saturn'], v: [10, 6, 11], k: ['Sun', 'Saturn'], j: [0, 1, 3, 4], x: [6], a: 'FLM', l: [0, 5, 9] },
  amo: { n: 'Amour', i: '💞', w: [7, 5], p: ['Venus', 'Moon'], v: [7, 5], k: ['Venus'], j: [1, 4, 5], x: [2, 6], a: 'TF', l: [1, 3, 6] },
  voy: { n: 'Voyages', i: '✈️', w: [9, 3], p: ['Mercury', 'Jupiter'], v: [9, 12, 3], k: ['Moon', 'Jupiter'], j: [1, 3, 4, 5], x: [6], a: 'MLT', l: [2, 8, 11] },
  ene: { n: 'Énergie', i: '⚡', w: [1], p: ['Sun', 'ASC', 'Mars'], v: [1, 11], k: ['Sun', 'Mars'], j: [0, 1, 2, 4], x: [6], a: 'LFM', l: [0, 4, 8] }
};
const JV = ['Soleil', 'Lune', 'Mars', 'Mercure', 'Jupiter', 'Vénus', 'Saturne'];
