// « Ton histoire » : chaque planète dans sa maison, pour l'enfance puis pour aujourd'hui.
// Toujours des questions ou des « peut-être » : aucune maladie, aucun drame, aucun fait affirmé.
// Un texte par maison, de 1 à 12 : enfance | aujourd'hui
const HIS = {
  Moon: [
    'Tu ressentais peut-être tout très fort, et on lisait tes émotions sur ton visage. As-tu souvent entendu « tu es trop sensible » ?|Ton humeur se voit vite. Ta sensibilité t’aide à comprendre les autres sans qu’ils parlent.',
    'L’affection passait peut-être par les repas, les cadeaux ou le confort. Parlait-on souvent d’argent à la maison ?|Te sentir en sécurité passe par un compte en ordre. Observe si tu achètes pour te consoler.',
    'Un frère, une sœur, une cousine ou un voisin a peut-être beaucoup compté. Racontais-tu tes journées, ou gardais-tu tout dans un cahier ?|Parler ou écrire te soulage. Tes proches sont ton premier soutien.',
    'La maison et la personne qui prenait soin de toi ont sans doute beaucoup compté. Étais-tu très proche d’elle, ou sentais-tu ses soucis avant qu’elle n’en parle ?|Ton foyer recharge tes batteries. Tu recrées, ou tu répares, l’ambiance de ton enfance.',
    'Le jeu, le dessin ou le spectacle étaient peut-être ton refuge. Cherchais-tu à faire rire pour que l’on te regarde ?|Créer te fait du bien. Tu as un lien tendre avec les enfants, ou avec ta propre part d’enfance.',
    'Tu aidais peut-être très tôt, ou tu te rendais utile pour faire plaisir. Te disait-on que tu étais raisonnable pour ton âge ?|Tu prends soin des autres au quotidien. Ton corps te dit vite quand tu en fais trop.',
    'Tu observais peut-être beaucoup le couple des adultes autour de toi. Jouais-tu le rôle de celui ou celle qui apaise ?|La vie à deux te fait du bien. Vérifie que tes besoins comptent autant que ceux de l’autre.',
    'Tu devinais peut-être ce que les adultes ne disaient pas. Y avait-il des sujets que l’on évitait à la maison ?|Tu ressens en profondeur et tu supportes mal les secrets. En parler avec une personne sûre allège beaucoup.',
    'Un voyage, une autre culture, une croyance ou un grand-parent a peut-être nourri ton imaginaire. Rêvais-tu d’ailleurs ?|Apprendre et voyager te consolent. Tu as besoin de donner un sens à ce que tu vis.',
    'On attendait peut-être beaucoup de toi, ou la famille tenait à son image. Un parent était-il très pris par son travail ?|Ton métier touche à tes émotions. On te connaît pour ta façon de prendre soin des gens.',
    'Tes amis étaient peut-être une deuxième famille. Passais-tu beaucoup de temps chez les autres ?|Les groupes te portent. Choisis des amis qui te demandent aussi comment tu vas.',
    'Tu avais peut-être un monde à toi, et besoin de t’isoler. Cachais-tu ta peine pour ne pas inquiéter ?|Le calme et la solitude te réparent. Ose dire quand ça ne va pas.'],
  Sun: [
    'On te remarquait sans doute tôt. T’a-t-on souvent demandé d’être un exemple ?|Tu te construis en étant toi-même, sans attendre la permission.',
    'On t’a peut-être appris la valeur des choses, ou l’importance de posséder. Avais-tu une tirelire ?|Gagner ta vie par tes talents nourrit ta confiance. Ta valeur ne se résume pas à ton salaire.',
    'L’école, les mots ou un frère ou une sœur ont peut-être façonné ta place. Devais-tu parler fort pour que l’on t’écoute ?|Tu brilles en expliquant, en écrivant, en reliant les gens.',
    'L’histoire de ta famille pèse peut-être beaucoup dans ton identité. Une personne était-elle le pilier de la maison ?|Créer ton propre foyer est une grande étape. Ton assurance grandit dans la seconde partie de la vie.',
    'On a peut-être encouragé ta créativité, ou tu as dû te battre pour la montrer. Quel jeu te faisait oublier l’heure ?|Tu t’épanouis en créant et en t’amusant. Garde une vraie place pour le plaisir.',
    'On te félicitait peut-être surtout quand tu étais utile. Avais-tu tes petites tâches à la maison ?|Le travail bien fait est ta fierté. Tu as aussi de la valeur quand tu te reposes.',
    'Tu t’es peut-être construit en te comparant à quelqu’un. Y avait-il un ami ou un modèle que tu suivais partout ?|Tu te révèles dans les relations. Choisis des partenaires qui te laissent ta place.',
    'Un grand changement a peut-être marqué une étape de ton enfance. T’a-t-il fait mûrir plus vite ?|Tu sais te réinventer. Les moments de crise montrent ta force.',
    'On t’a peut-être transmis de fortes convictions ou l’envie de voir loin. Qui te racontait le monde ?|Tu grandis par les études, les voyages et la transmission.',
    'Une figure d’autorité, souvent un père dans la tradition, a peut-être beaucoup compté, par sa présence ou par son absence. Voulais-tu la rendre fière ?|Ta carrière compte pour toi. Vérifie que ce but est bien le tien.',
    'Tu cherchais peut-être ta place dans la bande. Étais-tu celui ou celle qui lançait les idées ?|Tu avances grâce aux projets communs. Ton réseau est une vraie richesse.',
    'On te remarquait peut-être peu, ou tu préférais rester en retrait. Gardais-tu tes talents secrets ?|Ta force agit en coulisses. Ose te montrer un peu plus.'],
  Saturn: [
    'On te disait peut-être très sage pour ton âge. Te sentais-tu responsable très tôt ?|Tu gagnes en légèreté et en assurance avec les années. Traite-toi avec douceur.',
    'On faisait peut-être attention à l’argent à la maison. Hésitais-tu à demander quelque chose ?|Tu construis ta sécurité pas à pas. Gâter ta vie de temps en temps n’est pas gaspiller.',
    'Prendre la parole te coûtait peut-être, en classe ou à table. Un adulte t’a-t-il fait douter de tes capacités ?|Ta parole a du poids, car tu réfléchis avant. Chaque prise de parole te renforce.',
    'L’ambiance de la maison était peut-être sérieuse, avec des règles ou peu de mots tendres. As-tu dû tenir bon pour les autres ?|Tu construis un foyer solide, à ta manière. Tu as le droit de faire autrement que ta famille.',
    'Le jeu passait peut-être après les devoirs. T’a-t-on dit d’être sage plutôt que de t’amuser ?|Tu apprends à te détendre et à créer sans viser la perfection.',
    'Tu avais peut-être des tâches ou des horaires stricts. Avais-tu peur de mal faire ?|Ton sérieux est une force. Prévois tes pauses comme des rendez-vous.',
    'Le couple des adultes te semblait peut-être une affaire sérieuse, ou compliquée. Qu’as-tu décidé de faire autrement ?|Tu t’engages tard ou avec prudence, et pour de bon. Cherche quelqu’un de fiable et de tendre.',
    'Certaines choses ne se disaient peut-être pas. As-tu appris à garder tes inquiétudes pour toi ?|Tu es solide dans les moments difficiles. Accepte que l’on t’aide, surtout pour l’argent partagé.',
    'On t’a peut-être transmis des règles ou des croyances strictes. Osais-tu poser des questions ?|Tu te forges une pensée personnelle. Reprendre des études peut te réussir.',
    'On attendait peut-être de toi de bons résultats. Sentais-tu une pression à réussir ?|Tu montes lentement et sûrement. Ta réussite ne dépend plus du regard de ta famille.',
    'Te faire des amis a peut-être pris du temps. Te sentais-tu à part dans le groupe ?|Tu as peu d’amis, mais de vrais. Les projets de long terme te réussissent.',
    'Tu gardais peut-être tes peurs pour toi. Avais-tu besoin d’un endroit où personne ne te demande rien ?|Le repos t’apprend à lâcher prise. Parler de ce qui pèse change beaucoup.'],
  Venus: [
    'On remarquait peut-être ton charme, et tu as vite compris que plaire aide. T’a-t-on souvent parlé de ton apparence ?|Ton charme ouvre des portes. Tu as le droit de déplaire parfois.',
    'Tu aimais peut-être les jolies choses et les petits trésors. Collectionnais-tu quelque chose ?|Tu attires le confort. Fais-toi plaisir avec un budget prévu.',
    'Les mots doux, la lecture ou la complicité entre enfants ont peut-être compté. Écrivais-tu des petits mots ?|Ta façon de parler plaît. Un message tendre arrange bien des choses.',
    'Ton foyer avait peut-être de la douceur, ou on y cherchait la paix à tout prix. Quelle odeur te ramène à ton enfance ?|Tu aimes une maison belle et accueillante. Tu y répares tes journées.',
    'Jouer, chanter, danser ou dessiner faisait peut-être ton bonheur. Avais-tu de grands coups de cœur ?|La romance et la création te vont bien. Garde du temps pour jouer.',
    'Tu faisais peut-être plaisir en aidant. Aimais-tu t’occuper d’un animal ou de tes affaires ?|Tu apprécies une bonne ambiance au travail. Les petits soins quotidiens te font du bien.',
    'Tu cherchais peut-être très tôt un meilleur ami ou une meilleure amie. Détestais-tu les disputes ?|La vie à deux t’attire et tu sais créer l’entente. Garde aussi ta vie à toi.',
    'Tes attachements étaient peut-être forts et secrets. Avais-tu peur de perdre ceux que tu aimais ?|Tu aimes en profondeur. La confiance se construit avec du temps et des mots clairs.',
    'Un pays, une langue ou une histoire lointaine t’a peut-être séduit. Qui te faisait voyager par les récits ?|L’amour et les belles rencontres peuvent venir d’ailleurs, ou des études.',
    'On appréciait peut-être tes bonnes manières. Faisais-tu attention à l’image de la famille ?|Ton tact sert ta carrière. Les métiers de relation ou de beauté te vont bien.',
    'On t’invitait peut-être facilement. Étais-tu le lien entre plusieurs groupes ?|Tes amitiés t’apportent beaucoup, parfois même l’amour.',
    'Tu aimais peut-être en secret, ou tu rêvais beaucoup. Gardais-tu tes sentiments pour toi ?|Tu aimes avec délicatesse. Choisis quelqu’un de disponible et de clair.'],
  Mars: [
    'Tu bougeais peut-être sans arrêt. Te disait-on de te calmer ?|Ton énergie est directe. Le sport en fait une force.',
    'Tu défendais peut-être tes affaires avec ardeur. Devais-tu te battre pour avoir ta part ?|Tu sais gagner de l’argent par l’action. Attends avant les achats impulsifs.',
    'Il y avait peut-être des chamailleries avec des frères, des sœurs ou des camarades. Avais-tu la réplique facile ?|Ta parole est vive et courageuse. Choisis tes combats.',
    'La maison était peut-être animée, avec des voix qui montaient parfois. Comment réagissais-tu ?|Tu mets de l’énergie dans ton foyer : travaux, déménagements, projets. Apprends à poser ta colère à la porte.',
    'Tu aimais peut-être les jeux et les risques. Aimais-tu gagner ?|La création et le défi te passionnent. Le jeu reste un bon moyen de décharger la tension.',
    'Tu faisais peut-être les choses vite, parfois trop. Aimais-tu bricoler ou démonter des objets ?|Tu travailles fort. Ménage ton corps et varie tes efforts.',
    'Tu t’opposais peut-être souvent à quelqu’un. Est-ce ainsi que tu as appris à t’affirmer ?|Tes relations ont du relief. Une bonne dispute se termine par un accord.',
    'Tu avais peut-être une volonté de fer et des colères rentrées. Savais-tu garder un secret ?|Tu réagis bien en cas de crise. Parle d’argent commun avec calme et par écrit.',
    'Tu voulais peut-être partir à l’aventure ou contredire les grandes personnes. Quelle idée défendais-tu ?|Tu te bats pour tes convictions. Écoute celles des autres aussi.',
    'Tu voulais peut-être arriver en tête. Un adulte te poussait-il à te dépasser ?|Ton ambition est forte. Avance sans écraser, et sans t’épuiser.',
    'Tu entraînais peut-être toute la bande. Décidais-tu des jeux ?|Tu mobilises un groupe vers un but. Laisse aussi les autres mener.',
    'Tu cachais peut-être ta colère. Avais-tu l’impression qu’il ne fallait pas la montrer ?|Ton énergie agit en silence. Dire « non » à voix haute te fait du bien.'],
  Mercury: [
    'Tu posais peut-être mille questions. Parlais-tu tôt, ou beaucoup ?|On te remarque par ta vivacité d’esprit.',
    'Tu comptais peut-être tes pièces ou tu aimais échanger des objets. Faisais-tu de petits commerces ?|Tes idées peuvent te rapporter. Écris ton budget.',
    'Lire, parler ou apprendre était peut-être ton jeu favori. Quel livre t’a marqué ?|Tu es à l’aise pour écrire, enseigner ou vendre.',
    'On discutait peut-être beaucoup chez toi, ou tu as changé de maison. Qui te racontait les histoires de famille ?|Ton chez-toi est un lieu d’idées. Travailler de la maison peut te convenir.',
    'Tu inventais peut-être des histoires et des jeux. Aimais-tu faire le clown avec les mots ?|Ton humour et ton imagination sont des talents.',
    'Tu aimais peut-être ranger, classer, comprendre comment ça marche. Te faisais-tu du souci pour un détail ?|Ton sens pratique est précieux. Coupe ton mental le soir.',
    'Tu avais peut-être toujours quelqu’un à qui parler. Aidais-tu les autres à se réconcilier ?|Le dialogue est la base de tes relations. Un accord écrit évite les malentendus.',
    'Tu cherchais peut-être à percer les secrets des adultes. Aimais-tu les énigmes ?|Tu comprends ce qui est caché. Enquête, psychologie ou gestion peuvent t’attirer.',
    'Tu rêvais peut-être d’autres pays ou tu lisais les atlas. Quelle question te fascinait ?|Tu apprends toute ta vie. Les langues et l’enseignement te vont bien.',
    'On attendait peut-être de toi de bonnes notes. Parlais-tu comme un adulte ?|Ta parole construit ta réputation. Communiquer peut être ton métier.',
    'Tu avais peut-être beaucoup de copains avec qui échanger. Lançais-tu des projets ensemble ?|Tes idées grandissent en groupe. Ton réseau t’informe.',
    'Tu pensais peut-être beaucoup sans le dire. Avais-tu un journal ou un ami imaginaire ?|Ton intuition nourrit ta pensée. Écrire t’aide à y voir clair.'],
  Jupiter: [
    'On remarquait peut-être ta joie et ta confiance. Te disait-on que tu avais de la chance ?|Ta confiance attire les occasions. Évite seulement d’en faire trop.',
    'On ne manquait peut-être pas de l’essentiel, ou on partageait volontiers. Qui était généreux avec toi ?|L’argent vient assez facilement, et repart aussi. Mets-en un peu de côté.',
    'Tu apprenais peut-être avec plaisir. Un adulte croyait-il en tes capacités ?|Tes mots encouragent. Écrire, former ou conseiller te réussit.',
    'La maison était peut-être ouverte et accueillante, ou la famille nombreuse. Où te sentais-tu en sécurité ?|Ton foyer est une source de chance. Tu aimes recevoir et voir grand.',
    'On encourageait peut-être tes talents. Qu’aimais-tu montrer aux autres ?|La création, les enfants et la joie t’ouvrent des portes.',
    'Tu aimais peut-être rendre service. Te remerciait-on souvent ?|Tu trouves des occasions par ton travail. Surveille les excès du quotidien.',
    'Les rencontres te portaient peut-être déjà chance. Quel ami t’a fait grandir ?|Tes partenaires t’aident à avancer, en amour comme en affaires.',
    'Une aide est peut-être arrivée dans un moment compliqué. Qui était là pour toi ?|Tu rebondis bien. L’aide arrive souvent au bon moment.',
    'Un voyage, un professeur ou une croyance t’a peut-être ouvert l’esprit. Que voulais-tu découvrir ?|Études, voyages et transmission te portent chance.',
    'On imaginait peut-être pour toi un bel avenir. Ce rêve était-il le tien ?|Ta carrière peut s’ouvrir largement. Reste simple dans la réussite.',
    'Tu trouvais peut-être facilement des amis. Quel groupe t’a donné confiance ?|Tes amis et tes projets collectifs t’apportent beaucoup.',
    'Tu avais peut-être l’impression que quelqu’un veillait sur toi. Avais-tu une foi ou un rituel à toi ?|Ta chance est discrète. Aider les autres te fait du bien.']
};
// maisons qui parlent le plus des premières années
const ENF = [4, 1, 3, 12, 8];
function histoireV() {
  if (age(T) < 18) return '';
  if (!T.H) return '<div class="pan"><h3>🧸 Ton histoire</h3><p>Pour lire tes planètes dans tes maisons, et ce que la tradition en dit pour ton enfance, il faut ton heure de naissance. Elle est souvent écrite sur l’acte de naissance complet.</p></div>';
  const v = carte === 'v', o = b => { const i = ENF.indexOf((v ? T.S : T.W)[b].m); return i < 0 ? 9 : i; }, l = Object.keys(HIS).map((b, i) => [b, o(b), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]);
  return `<h2>🧸 Ton histoire</h2><p class="mut">Une planète dans une maison : ce que la tradition y lit pour ton enfance, puis pour aujourd’hui.</p>
<div class="pan warn"><p><b>À lire comme des questions, pas comme des souvenirs.</b> Ta carte ne peut pas savoir ce que tu as vécu. Si une phrase ne te parle pas, laisse-la.</p></div>
<div class="pan">${l.map(([b, k], i) => { const m = (v ? T.S : T.W)[b].m, [e, a] = HIS[b][m - 1].split('|'); return `<details class="pl" ${i ? '' : 'open'} data-gd="h${b}"><summary><span class="e" aria-hidden="true">${GUI[b][0]}</span><span class="gr"><b>${nom(b)} en maison ${m}</b><small>${MAJ(MA[m - 1][0])}${k < 9 ? ' · parle des débuts' : ''}</small></span></summary><p><b>🧸 Enfance</b><br>${e}</p><p><b>🌿 Aujourd’hui</b><br>${a}</p></details>`; }).join('')}<p class="mut sm">Un souvenir difficile remonte ? Parles-en à une personne de confiance, ou à un professionnel.</p></div>`;
}
