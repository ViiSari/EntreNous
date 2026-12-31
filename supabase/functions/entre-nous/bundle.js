const BANKS={"truefalse":[{"q":"Les pieuvres possèdent trois cœurs.","c":0,"ex":"Deux irriguent les branchies, le troisième le reste du corps.","a":["Vrai","Faux"]},{"q":"Le soleil est une planète.","c":1,"ex":"C'est une étoile.","a":["Vrai","Faux"]},{"q":"Le sucre ordinaire est plus dense que l'eau à l'état solide.","c":0,"ex":"La densité du saccharose solide dépasse celle de l'eau.","a":["Vrai","Faux"]},{"q":"Les chauves-souris sont totalement aveugles.","c":1,"ex":"Elles voient, et beaucoup utilisent aussi l'écholocation.","a":["Vrai","Faux"]},{"q":"L'Antarctique est un désert.","c":0,"ex":"Les précipitations y sont très rares.","a":["Vrai","Faux"]},{"q":"Une année bissextile possède 365 jours.","c":1,"ex":"Elle compte 366 jours.","a":["Vrai","Faux"]},{"q":"Le Mont-Saint-Michel se trouve en Normandie.","c":0,"ex":"Il se situe dans le département de la Manche.","a":["Vrai","Faux"]},{"q":"Les manchots vivent naturellement au pôle Nord.","c":1,"ex":"Ils vivent principalement dans l'hémisphère Sud.","a":["Vrai","Faux"]},{"q":"Le son se propage dans le vide.","c":1,"ex":"Le son nécessite un milieu matériel.","a":["Vrai","Faux"]},{"q":"Le cœur d'une crevette se trouve dans son céphalothorax.","c":0,"ex":"La tête et le thorax forment cette région.","a":["Vrai","Faux"]},{"q":"Le flamant rose doit une partie de sa couleur à son alimentation.","c":0,"ex":"Les caroténoïdes alimentaires contribuent à sa couleur.","a":["Vrai","Faux"]},{"q":"Un carré est aussi un rectangle.","c":0,"ex":"Il possède quatre angles droits.","a":["Vrai","Faux"]},{"q":"Le symbole chimique de l'or est Ag.","c":1,"ex":"Au désigne l'or, Ag l'argent.","a":["Vrai","Faux"]},{"q":"La lune produit elle-même sa lumière visible.","c":1,"ex":"Elle réfléchit principalement celle du Soleil.","a":["Vrai","Faux"]},{"q":"Un escargot a des dents.","c":0,"ex":"Sa radula contient de très nombreuses petites dents.","a":["Vrai","Faux"]},{"q":"Le koala est un ours.","c":1,"ex":"C'est un marsupial.","a":["Vrai","Faux"]},{"q":"Une araignée possède six pattes.","c":1,"ex":"Elle en possède huit.","a":["Vrai","Faux"]},{"q":"La Terre tourne autour du Soleil.","c":0,"ex":"Une orbite dure environ un an.","a":["Vrai","Faux"]},{"q":"Le diamant est constitué de carbone.","c":0,"ex":"C'est une forme cristalline du carbone.","a":["Vrai","Faux"]},{"q":"Le vélo est apparu avant l'automobile à moteur.","c":0,"ex":"Des précurseurs de vélos existaient au début du XIXe siècle.","a":["Vrai","Faux"]},{"q":"Le nombre zéro est pair.","c":0,"ex":"Il est divisible par deux.","a":["Vrai","Faux"]},{"q":"Toutes les espèces d'oiseaux savent voler.","c":1,"ex":"L'autruche et les manchots ne volent pas.","a":["Vrai","Faux"]},{"q":"Le lait de vache contient naturellement du lactose.","c":0,"ex":"C'est un sucre naturellement présent dans le lait.","a":["Vrai","Faux"]},{"q":"Un triangle peut avoir deux angles droits.","c":1,"ex":"La somme de ses angles dans le plan est de 180 degrés.","a":["Vrai","Faux"]},{"q":"Le Danube traverse Vienne.","c":0,"ex":"Vienne est située sur le Danube.","a":["Vrai","Faux"]},{"q":"Un litre contient cent millilitres.","c":1,"ex":"Un litre contient mille millilitres.","a":["Vrai","Faux"]},{"q":"La tomate est un fruit au sens botanique.","c":0,"ex":"Elle provient de la fleur et contient des graines.","a":["Vrai","Faux"]},{"q":"Le mot 'radar' se lit dans les deux sens.","c":0,"ex":"C'est un palindrome.","a":["Vrai","Faux"]},{"q":"Les baleines sont des poissons.","c":1,"ex":"Ce sont des mammifères.","a":["Vrai","Faux"]},{"q":"Le cuivre est un métal.","c":0,"ex":"Il est utilisé notamment en électricité.","a":["Vrai","Faux"]},{"q":"Le rectangle possède quatre angles droits.","c":0,"ex":"C'est sa définition.","a":["Vrai","Faux"]},{"q":"Le piano possède généralement des cordes.","c":0,"ex":"Elles sont frappées par des marteaux.","a":["Vrai","Faux"]}],"mime":[{"word":"Faire du vélo"},{"word":"Un chat qui se réveille"},{"word":"Chercher ses lunettes"},{"word":"Un pingouin sur la glace"},{"word":"Ouvrir un parapluie dans le vent"},{"word":"Pêcher un poisson énorme"},{"word":"Un chef cuisinier"},{"word":"Monter une tente"},{"word":"Un robot en panne"},{"word":"Faire du ski"},{"word":"Un singe qui épluche une orange"},{"word":"Se brosser les dents"},{"word":"Rater son bus"},{"word":"Un astronaute"},{"word":"Un chef d'orchestre"},{"word":"Souffler des bougies"},{"word":"Un serveur maladroit"},{"word":"Jouer au bowling"},{"word":"Porter un carton trop lourd"},{"word":"Un magicien"},{"word":"Éplucher des pommes de terre"},{"word":"Marcher sur des œufs"},{"word":"Changer une roue"},{"word":"Un chat qui chasse une mouche"},{"word":"Un facteur pressé"},{"word":"Faire une crêpe"},{"word":"Un chien qui demande à sortir"},{"word":"Gonfler un matelas"},{"word":"Une girafe qui boit"},{"word":"Ramer dans une barque"},{"word":"Plier un drap housse"},{"word":"Essayer des chaussures trop petites"},{"word":"Faire du patin à roulettes"},{"word":"Chercher un trésor"},{"word":"Un photographe animalier"},{"word":"Faire du jardinage"}],"taboo":[{"word":"Pizza","ban":["Italie","Tomate","Fromage","Pâte","Four"]},{"word":"Bicyclette","ban":["Vélo","Roues","Pédales","Guidon","Tour de France"]},{"word":"Neige","ban":["Blanc","Hiver","Froid","Flocon","Ski"]},{"word":"Cinéma","ban":["Film","Écran","Acteur","Popcorn","Salle"]},{"word":"Anniversaire","ban":["Gâteau","Bougie","Cadeau","Âge","Fête"]},{"word":"Girafe","ban":["Cou","Savane","Animal","Grand","Taches"]},{"word":"Bibliothèque","ban":["Livre","Lire","Emprunter","Étagère","Silence"]},{"word":"Téléphone","ban":["Appeler","Écran","Message","Portable","Numéro"]},{"word":"Boulangerie","ban":["Pain","Croissant","Farine","Four","Baguette"]},{"word":"Parapluie","ban":["Pluie","Mouillé","Ouvrir","Manche","Météo"]},{"word":"Voyage","ban":["Vacances","Valise","Avion","Partir","Destination"]},{"word":"Pompier","ban":["Feu","Camion","Échelle","Incendie","Secours"]},{"word":"Chocolat","ban":["Cacao","Tablette","Sucré","Noir","Dessert"]},{"word":"Jardin","ban":["Plante","Fleur","Herbe","Arrosoir","Maison"]},{"word":"Horloge","ban":["Heure","Temps","Aiguille","Minute","Montre"]},{"word":"Océan","ban":["Mer","Eau","Vagues","Plage","Poisson"]},{"word":"Fantôme","ban":["Maison","Hanté","Esprit","Drap","Peur"]},{"word":"Renard","ban":["Roux","Queue","Animal","Forêt","Rusé"]},{"word":"Escalier","ban":["Marche","Monter","Descendre","Étage","Rampe"]},{"word":"Nuage","ban":["Ciel","Pluie","Blanc","Météo","Vapeur"]},{"word":"Château","ban":["Roi","Reine","Tour","Forteresse","Princesse"]},{"word":"Train","ban":["Gare","Rail","Wagon","Voyage","Locomotive"]},{"word":"Moustique","ban":["Piqûre","Sang","Insecte","Été","Bruit"]},{"word":"Boussole","ban":["Nord","Sud","Aiguille","Orientation","Carte"]},{"word":"Fromage","ban":["Lait","Vache","Camembert","Affinage","Croûte"]},{"word":"Lunettes","ban":["Yeux","Voir","Verre","Monture","Vue"]},{"word":"Ours","ban":["Brun","Miel","Forêt","Animal","Griffe"]},{"word":"Piscine","ban":["Eau","Nager","Maillot","Plongeon","Chlore"]},{"word":"Tortue","ban":["Carapace","Lent","Reptile","Mer","Animal"]},{"word":"Carte postale","ban":["Vacances","Timbre","Adresse","Écrire","Photo"]},{"word":"Bibliothécaire","ban":["Livre","Bibliothèque","Lire","Prêt","Rayon"]},{"word":"Piano","ban":["Touches","Musique","Instrument","Clavier","Note"]},{"word":"Cadeau","ban":["Surprise","Emballage","Anniversaire","Offrir","Noël"]},{"word":"Aspirateur","ban":["Poussière","Ménage","Sol","Tube","Nettoyer"]},{"word":"Montagne","ban":["Sommet","Altitude","Randonnée","Neige","Vallée"]},{"word":"Calendrier","ban":["Date","Jour","Mois","Année","Semaine"]}],"estimate":[{"q":"Combien de minutes compte une journée complète ?","c":1440,"unit":"minutes","ex":"24 × 60 = 1 440."},{"q":"Combien de cases compte un échiquier ?","c":64,"unit":"cases","ex":"8 × 8."},{"q":"Combien de grammes y a-t-il dans 2,5 kg ?","c":2500,"unit":"g","ex":"1 kg = 1 000 g."},{"q":"Combien de secondes durent trois minutes et demie ?","c":210,"unit":"secondes","ex":"3,5 × 60."},{"q":"Combien de cartes contient un jeu standard sans jokers ?","c":52,"unit":"cartes","ex":"4 couleurs de 13 cartes."},{"q":"Combien de kilomètres mesure un marathon officiel ?","c":42.195,"unit":"km","ex":"42 km et 195 mètres."},{"q":"Combien de jours compte une année bissextile ?","c":366,"unit":"jours","ex":"Le mois de février a 29 jours."},{"q":"Combien de centimètres y a-t-il dans 15 mètres ?","c":1500,"unit":"cm","ex":"15 × 100."},{"q":"Combien de joueurs sont sur le terrain au début d'un match classique de basket-ball (deux équipes) ?","c":10,"unit":"joueurs","ex":"Cinq joueurs par équipe."},{"q":"À quelle température l'eau pure gèle-t-elle à pression atmosphérique normale ?","c":0,"unit":"°C","ex":"Zéro degré Celsius."},{"q":"Combien de points y a-t-il au total sur les faces d'un dé classique ?","c":21,"unit":"points","ex":"1 + 2 + 3 + 4 + 5 + 6."},{"q":"Combien d'heures contient une semaine ?","c":168,"unit":"heures","ex":"7 × 24."},{"q":"Combien de touches possède un piano moderne standard ?","c":88,"unit":"touches","ex":"52 blanches et 36 noires."},{"q":"Combien de mètres font trois kilomètres et demi ?","c":3500,"unit":"m","ex":"3,5 × 1 000."},{"q":"Combien de degrés mesure un tour complet ?","c":360,"unit":"degrés","ex":"Un cercle complet."},{"q":"Combien de litres représentent 750 centilitres ?","c":7.5,"unit":"L","ex":"100 cL = 1 L."},{"q":"Combien de centimes valent 17 euros et 50 centimes ?","c":1750,"unit":"centimes","ex":"17 × 100 + 50."},{"q":"Combien de côtés possèdent ensemble trois pentagones ?","c":15,"unit":"côtés","ex":"3 × 5."},{"q":"Combien de secondes compte une heure ?","c":3600,"unit":"secondes","ex":"60 × 60."},{"q":"Combien de pattes ont ensemble quatre araignées ?","c":32,"unit":"pattes","ex":"4 × 8."}],"riddle":[{"q":"Je grandis quand on m'enlève de la matière. Qui suis-je ?","a":["Une bougie","Un trou","Une plante","Un miroir"],"c":1,"ex":""},{"q":"Je peux être cassé sans être touché. Que suis-je ?","a":["Une promesse","Un mur","Une vitre","Un œuf"],"c":0,"ex":""},{"q":"Je possède des aiguilles, mais je ne sais pas coudre.","a":["Un livre","Une horloge","Un ballon","Un tabouret"],"c":1,"ex":""},{"q":"Je te suis quand il fait clair, mais je disparais dans le noir.","a":["Une ombre","Une écharpe","Un écho","Une poussière"],"c":0,"ex":""},{"q":"Je suis plein de trous, mais je peux retenir de l'eau.","a":["Un caillou","Une éponge","Une assiette","Un verre"],"c":1,"ex":""},{"q":"Je suis à toi, mais les autres prononcent souvent plus que toi.","a":["Ton prénom","Ton manteau","Ton âge","Ton sac"],"c":0,"ex":""},{"q":"J'ai des dents mais je ne mange pas.","a":["Un crocodile","Un peigne","Un cheval","Un requin"],"c":1,"ex":""},{"q":"Plus il y en a, moins on voit.","a":["Des lampes","Des fenêtres","De l'obscurité","Des miroirs"],"c":2,"ex":""},{"q":"Qu'est-ce qui monte toujours mais ne redescend jamais ?","a":["Un ballon","Un ascenseur","La marée","Ton âge"],"c":3,"ex":""},{"q":"Je voyage autour du monde en restant collé dans un coin.","a":["Un timbre","Un bateau","Une roue","Un atlas"],"c":0,"ex":""},{"q":"J'ai des pages mais je ne suis pas un arbre.","a":["Une gomme","Un livre","Un parapluie","Un crayon"],"c":1,"ex":""},{"q":"Je peux être ouvert et fermé, sans porte ni serrure, et raconter une histoire.","a":["Un livre","Une fenêtre","Un coffre","Un robinet"],"c":0,"ex":""},{"q":"Je suis au milieu de 'Paris' sans jamais visiter la ville. Quelle lettre suis-je ?","a":["P","A","R","S"],"c":2,"ex":""},{"q":"Deux pères et deux fils mangent chacun une pomme. Trois pommes suffisent. Combien sont-ils ?","a":["2","3","4","5"],"c":1,"ex":"Un grand-père, son fils et son petit-fils."},{"q":"Un panier contient six pommes. Tu en prends deux : combien en as-tu ?","a":["2","4","6","8"],"c":0,"ex":""},{"q":"Quel mois compte au moins 28 jours ?","a":["Février uniquement","Juin uniquement","Décembre uniquement","Tous les mois"],"c":3,"ex":""},{"q":"Un train électrique roule vers l'ouest. Vers où part sa fumée ?","a":["Nord","Est","Ouest","Il n'y a pas de fumée"],"c":3,"ex":""},{"q":"Je peux courir sans jambes et avoir un lit sans dormir.","a":["Une rivière","Un chien","Une voiture","Une montagne"],"c":0,"ex":""},{"q":"Je réponds quand tu parles, mais je n'ai pas de bouche.","a":["Une ombre","Un écho","Un nuage","Un livre"],"c":1,"ex":""},{"q":"Je commence la nuit et termine le matin. Quelle lettre suis-je ?","a":["N","T","M","I"],"c":0,"ex":"La lettre N commence « nuit » et termine « matin »."}],"quiz":[{"q":"Quel animal est représenté sur le logo de la marque automobile Peugeot ?","a":["Un cheval","Un lion","Un taureau","Un aigle"],"c":1,"ex":"Le lion symbolise la marque depuis le XIXe siècle.","theme":"insolite"},{"q":"Combien de faces possède un dé classique ?","a":["4","6","8","12"],"c":1,"ex":"Un dé classique possède six faces.","theme":"insolite"},{"q":"Quelle planète est surnommée la planète rouge ?","a":["Vénus","Jupiter","Mars","Mercure"],"c":2,"ex":"Les oxydes de fer donnent cette couleur à Mars.","theme":"sciences"},{"q":"Quelle ville accueille la tour de Pise ?","a":["Rome","Florence","Venise","Pise"],"c":3,"ex":"Elle est située dans la ville italienne de Pise.","theme":"geographie"},{"q":"Quel instrument possède généralement 88 touches ?","a":["Un piano","Une guitare","Une flûte","Un violon"],"c":0,"ex":"Un piano moderne possède habituellement 88 touches.","theme":"arts"},{"q":"Dans quel pays trouve-t-on la ville de Bruges ?","a":["Pays-Bas","Belgique","Suisse","Allemagne"],"c":1,"ex":"Bruges est une ville belge.","theme":"geographie"},{"q":"Combien de joueurs une équipe de football aligne-t-elle au début d'un match classique ?","a":["7","9","11","15"],"c":2,"ex":"Onze joueurs, gardien inclus.","theme":"sport"},{"q":"Quel fruit est utilisé pour fabriquer le cidre classique ?","a":["Raisin","Pomme","Pêche","Prune"],"c":1,"ex":"Le cidre classique est obtenu par fermentation du jus de pomme.","theme":"cuisine"},{"q":"Quel est le plus grand océan de la Terre ?","a":["Atlantique","Indien","Arctique","Pacifique"],"c":3,"ex":"Le Pacifique est le plus vaste des océans.","theme":"geographie"},{"q":"Quel écrivain a créé le personnage d'Arsène Lupin ?","a":["Jules Verne","Maurice Leblanc","Victor Hugo","Alexandre Dumas"],"c":1,"ex":"Maurice Leblanc est le créateur du gentleman cambrioleur.","theme":"arts"},{"q":"Quelle est la capitale du Portugal ?","a":["Porto","Madrid","Lisbonne","Séville"],"c":2,"ex":"Lisbonne est la capitale du Portugal.","theme":"geographie"},{"q":"Quel insecte produit du miel ?","a":["La fourmi","La libellule","Le papillon","L'abeille"],"c":3,"ex":"Les abeilles domestiques produisent du miel.","theme":"sciences"},{"q":"Dans quel sport utilise-t-on un volant ?","a":["Tennis","Badminton","Squash","Basket-ball"],"c":1,"ex":"Le badminton se joue avec un volant.","theme":"sport"},{"q":"Quelle couleur obtient-on en mélangeant de la peinture bleue et jaune ?","a":["Violet","Orange","Vert","Rouge"],"c":2,"ex":"Le mélange donne généralement du vert.","theme":"arts"},{"q":"Quel personnage de conte perd une chaussure au bal ?","a":["Cendrillon","Blanche-Neige","Raiponce","Belle"],"c":0,"ex":"Cendrillon quitte le bal en perdant sa chaussure.","theme":"arts"},{"q":"Combien de minutes dure une heure et demie ?","a":["60","75","90","120"],"c":2,"ex":"60 + 30 = 90 minutes.","theme":"insolite"},{"q":"Quel est le plus grand mammifère vivant ?","a":["Éléphant d'Afrique","Baleine bleue","Girafe","Orque"],"c":1,"ex":"La baleine bleue est le plus grand animal vivant.","theme":"sciences"},{"q":"Dans quel pays se situe le Machu Picchu ?","a":["Chili","Mexique","Pérou","Brésil"],"c":2,"ex":"","theme":"geographie"},{"q":"Combien de côtés possède un hexagone ?","a":["5","6","7","8"],"c":1,"ex":"","theme":"insolite"},{"q":"Quel gaz les plantes absorbent-elles notamment pour la photosynthèse ?","a":["Hélium","Dioxyde de carbone","Azote","Hydrogène"],"c":1,"ex":"","theme":"sciences"},{"q":"Quel est le symbole chimique de l'eau ?","a":["CO₂","O₂","NaCl","H₂O"],"c":3,"ex":"","theme":"sciences"},{"q":"Quel sport se pratique sur un tatami ?","a":["Golf","Judo","Voile","Curling"],"c":1,"ex":"","theme":"sport"},{"q":"Quelle capitale est traversée par la Tamise ?","a":["Londres","Paris","Vienne","Rome"],"c":0,"ex":"","theme":"geographie"},{"q":"Quelle matière première sert à produire le chocolat ?","a":["Le café","Le cacao","Le thé","Le blé"],"c":1,"ex":"","theme":"cuisine"},{"q":"Quel animal est un amphibien ?","a":["Tortue","Grenouille","Dauphin","Pigeon"],"c":1,"ex":"","theme":"sciences"},{"q":"Quel continent abrite le Sahara ?","a":["Asie","Europe","Afrique","Océanie"],"c":2,"ex":"","theme":"geographie"},{"q":"Quelle est la première saison de l'année civile en France métropolitaine ?","a":["Printemps","Été","Automne","Hiver"],"c":3,"ex":"","theme":"insolite"},{"q":"Quel instrument possède des cordes frottées par un archet ?","a":["Trompette","Violon","Tambour","Harmonica"],"c":1,"ex":"","theme":"arts"},{"q":"Quelle forme a un ballon de rugby classique ?","a":["Sphérique","Ovale","Cubique","Plate"],"c":1,"ex":"","theme":"sport"},{"q":"Combien de lettres comporte l'alphabet français standard ?","a":["24","25","26","27"],"c":2,"ex":"","theme":"insolite"},{"q":"Quelle est la monnaie officielle du Japon ?","a":["Yen","Won","Dollar","Roupie"],"c":0,"ex":"","theme":"geographie"},{"q":"Quel animal a une trompe ?","a":["Rhinocéros","Éléphant","Hippopotame","Zèbre"],"c":1,"ex":"","theme":"sciences"}]};
const QRMODULES={"./QR8bitByte":function(module,exports,require){
var QRMode = require('./QRMode');

function QR8bitByte(data) {
	this.mode = QRMode.MODE_8BIT_BYTE;
	this.data = data;
}

QR8bitByte.prototype = {

	getLength : function() {
		return this.data.length;
	},
	
	write : function(buffer) {
		for (var i = 0; i < this.data.length; i++) {
			// not JIS ...
			buffer.put(this.data.charCodeAt(i), 8);
		}
	}
};

module.exports = QR8bitByte;

},
"./QRBitBuffer":function(module,exports,require){
function QRBitBuffer() {
	this.buffer = [];
	this.length = 0;
}

QRBitBuffer.prototype = {

	get : function(index) {
		var bufIndex = Math.floor(index / 8);
		return ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
	},
	
	put : function(num, length) {
		for (var i = 0; i < length; i++) {
			this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
		}
	},
	
	getLengthInBits : function() {
		return this.length;
	},
	
	putBit : function(bit) {
	
		var bufIndex = Math.floor(this.length / 8);
		if (this.buffer.length <= bufIndex) {
			this.buffer.push(0);
		}
	
		if (bit) {
			this.buffer[bufIndex] |= (0x80 >>> (this.length % 8) );
		}
	
		this.length++;
	}
};

module.exports = QRBitBuffer;

},
"./QRErrorCorrectLevel":function(module,exports,require){
module.exports = {
	L : 1,
	M : 0,
	Q : 3,
	H : 2
};


},
"./QRMaskPattern":function(module,exports,require){
module.exports = {
	PATTERN000 : 0,
	PATTERN001 : 1,
	PATTERN010 : 2,
	PATTERN011 : 3,
	PATTERN100 : 4,
	PATTERN101 : 5,
	PATTERN110 : 6,
	PATTERN111 : 7
};

},
"./QRMath":function(module,exports,require){
var QRMath = {

	glog : function(n) {
	
		if (n < 1) {
			throw new Error("glog(" + n + ")");
		}
		
		return QRMath.LOG_TABLE[n];
	},
	
	gexp : function(n) {
	
		while (n < 0) {
			n += 255;
		}
	
		while (n >= 256) {
			n -= 255;
		}
	
		return QRMath.EXP_TABLE[n];
	},
	
	EXP_TABLE : new Array(256),
	
	LOG_TABLE : new Array(256)

};
	
for (var i = 0; i < 8; i++) {
	QRMath.EXP_TABLE[i] = 1 << i;
}
for (var i = 8; i < 256; i++) {
	QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4]
		^ QRMath.EXP_TABLE[i - 5]
		^ QRMath.EXP_TABLE[i - 6]
		^ QRMath.EXP_TABLE[i - 8];
}
for (var i = 0; i < 255; i++) {
	QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] = i;
}

module.exports = QRMath;

},
"./QRMode":function(module,exports,require){
module.exports = {
    MODE_NUMBER :       1 << 0,
    MODE_ALPHA_NUM :    1 << 1,
    MODE_8BIT_BYTE :    1 << 2,
    MODE_KANJI :        1 << 3
};

},
"./QRPolynomial":function(module,exports,require){
var QRMath = require('./QRMath');

function QRPolynomial(num, shift) {
	if (num.length === undefined) {
		throw new Error(num.length + "/" + shift);
	}

	var offset = 0;

	while (offset < num.length && num[offset] === 0) {
		offset++;
	}

	this.num = new Array(num.length - offset + shift);
	for (var i = 0; i < num.length - offset; i++) {
		this.num[i] = num[i + offset];
	}
}

QRPolynomial.prototype = {

	get : function(index) {
		return this.num[index];
	},
	
	getLength : function() {
		return this.num.length;
	},
	
	multiply : function(e) {
	
		var num = new Array(this.getLength() + e.getLength() - 1);
	
		for (var i = 0; i < this.getLength(); i++) {
			for (var j = 0; j < e.getLength(); j++) {
				num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ) );
			}
		}
	
		return new QRPolynomial(num, 0);
	},
	
	mod : function(e) {
	
		if (this.getLength() - e.getLength() < 0) {
			return this;
		}
	
		var ratio = QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) );
	
		var num = new Array(this.getLength() );
		
		for (var i = 0; i < this.getLength(); i++) {
			num[i] = this.get(i);
		}
		
		for (var x = 0; x < e.getLength(); x++) {
			num[x] ^= QRMath.gexp(QRMath.glog(e.get(x) ) + ratio);
		}
	
		// recursive call
		return new QRPolynomial(num, 0).mod(e);
	}
};

module.exports = QRPolynomial;

},
"./QRRSBlock":function(module,exports,require){
var QRErrorCorrectLevel = require('./QRErrorCorrectLevel');

function QRRSBlock(totalCount, dataCount) {
	this.totalCount = totalCount;
	this.dataCount  = dataCount;
}

QRRSBlock.RS_BLOCK_TABLE = [

	// L
	// M
	// Q
	// H

	// 1
	[1, 26, 19],
	[1, 26, 16],
	[1, 26, 13],
	[1, 26, 9],
	
	// 2
	[1, 44, 34],
	[1, 44, 28],
	[1, 44, 22],
	[1, 44, 16],

	// 3
	[1, 70, 55],
	[1, 70, 44],
	[2, 35, 17],
	[2, 35, 13],

	// 4		
	[1, 100, 80],
	[2, 50, 32],
	[2, 50, 24],
	[4, 25, 9],
	
	// 5
	[1, 134, 108],
	[2, 67, 43],
	[2, 33, 15, 2, 34, 16],
	[2, 33, 11, 2, 34, 12],
	
	// 6
	[2, 86, 68],
	[4, 43, 27],
	[4, 43, 19],
	[4, 43, 15],
	
	// 7		
	[2, 98, 78],
	[4, 49, 31],
	[2, 32, 14, 4, 33, 15],
	[4, 39, 13, 1, 40, 14],
	
	// 8
	[2, 121, 97],
	[2, 60, 38, 2, 61, 39],
	[4, 40, 18, 2, 41, 19],
	[4, 40, 14, 2, 41, 15],
	
	// 9
	[2, 146, 116],
	[3, 58, 36, 2, 59, 37],
	[4, 36, 16, 4, 37, 17],
	[4, 36, 12, 4, 37, 13],
	
	// 10		
	[2, 86, 68, 2, 87, 69],
	[4, 69, 43, 1, 70, 44],
	[6, 43, 19, 2, 44, 20],
	[6, 43, 15, 2, 44, 16],

	// 11
	[4, 101, 81],
	[1, 80, 50, 4, 81, 51],
	[4, 50, 22, 4, 51, 23],
	[3, 36, 12, 8, 37, 13],

	// 12
	[2, 116, 92, 2, 117, 93],
	[6, 58, 36, 2, 59, 37],
	[4, 46, 20, 6, 47, 21],
	[7, 42, 14, 4, 43, 15],

	// 13
	[4, 133, 107],
	[8, 59, 37, 1, 60, 38],
	[8, 44, 20, 4, 45, 21],
	[12, 33, 11, 4, 34, 12],

	// 14
	[3, 145, 115, 1, 146, 116],
	[4, 64, 40, 5, 65, 41],
	[11, 36, 16, 5, 37, 17],
	[11, 36, 12, 5, 37, 13],

	// 15
	[5, 109, 87, 1, 110, 88],
	[5, 65, 41, 5, 66, 42],
	[5, 54, 24, 7, 55, 25],
	[11, 36, 12],

	// 16
	[5, 122, 98, 1, 123, 99],
	[7, 73, 45, 3, 74, 46],
	[15, 43, 19, 2, 44, 20],
	[3, 45, 15, 13, 46, 16],

	// 17
	[1, 135, 107, 5, 136, 108],
	[10, 74, 46, 1, 75, 47],
	[1, 50, 22, 15, 51, 23],
	[2, 42, 14, 17, 43, 15],

	// 18
	[5, 150, 120, 1, 151, 121],
	[9, 69, 43, 4, 70, 44],
	[17, 50, 22, 1, 51, 23],
	[2, 42, 14, 19, 43, 15],

	// 19
	[3, 141, 113, 4, 142, 114],
	[3, 70, 44, 11, 71, 45],
	[17, 47, 21, 4, 48, 22],
	[9, 39, 13, 16, 40, 14],

	// 20
	[3, 135, 107, 5, 136, 108],
	[3, 67, 41, 13, 68, 42],
	[15, 54, 24, 5, 55, 25],
	[15, 43, 15, 10, 44, 16],

	// 21
	[4, 144, 116, 4, 145, 117],
	[17, 68, 42],
	[17, 50, 22, 6, 51, 23],
	[19, 46, 16, 6, 47, 17],

	// 22
	[2, 139, 111, 7, 140, 112],
	[17, 74, 46],
	[7, 54, 24, 16, 55, 25],
	[34, 37, 13],

	// 23
	[4, 151, 121, 5, 152, 122],
	[4, 75, 47, 14, 76, 48],
	[11, 54, 24, 14, 55, 25],
	[16, 45, 15, 14, 46, 16],

	// 24
	[6, 147, 117, 4, 148, 118],
	[6, 73, 45, 14, 74, 46],
	[11, 54, 24, 16, 55, 25],
	[30, 46, 16, 2, 47, 17],

	// 25
	[8, 132, 106, 4, 133, 107],
	[8, 75, 47, 13, 76, 48],
	[7, 54, 24, 22, 55, 25],
	[22, 45, 15, 13, 46, 16],

	// 26
	[10, 142, 114, 2, 143, 115],
	[19, 74, 46, 4, 75, 47],
	[28, 50, 22, 6, 51, 23],
	[33, 46, 16, 4, 47, 17],

	// 27
	[8, 152, 122, 4, 153, 123],
	[22, 73, 45, 3, 74, 46],
	[8, 53, 23, 26, 54, 24],
	[12, 45, 15, 28, 46, 16],

	// 28
	[3, 147, 117, 10, 148, 118],
	[3, 73, 45, 23, 74, 46],
	[4, 54, 24, 31, 55, 25],
	[11, 45, 15, 31, 46, 16],

	// 29
	[7, 146, 116, 7, 147, 117],
	[21, 73, 45, 7, 74, 46],
	[1, 53, 23, 37, 54, 24],
	[19, 45, 15, 26, 46, 16],

	// 30
	[5, 145, 115, 10, 146, 116],
	[19, 75, 47, 10, 76, 48],
	[15, 54, 24, 25, 55, 25],
	[23, 45, 15, 25, 46, 16],

	// 31
	[13, 145, 115, 3, 146, 116],
	[2, 74, 46, 29, 75, 47],
	[42, 54, 24, 1, 55, 25],
	[23, 45, 15, 28, 46, 16],

	// 32
	[17, 145, 115],
	[10, 74, 46, 23, 75, 47],
	[10, 54, 24, 35, 55, 25],
	[19, 45, 15, 35, 46, 16],

	// 33
	[17, 145, 115, 1, 146, 116],
	[14, 74, 46, 21, 75, 47],
	[29, 54, 24, 19, 55, 25],
	[11, 45, 15, 46, 46, 16],

	// 34
	[13, 145, 115, 6, 146, 116],
	[14, 74, 46, 23, 75, 47],
	[44, 54, 24, 7, 55, 25],
	[59, 46, 16, 1, 47, 17],

	// 35
	[12, 151, 121, 7, 152, 122],
	[12, 75, 47, 26, 76, 48],
	[39, 54, 24, 14, 55, 25],
	[22, 45, 15, 41, 46, 16],

	// 36
	[6, 151, 121, 14, 152, 122],
	[6, 75, 47, 34, 76, 48],
	[46, 54, 24, 10, 55, 25],
	[2, 45, 15, 64, 46, 16],

	// 37
	[17, 152, 122, 4, 153, 123],
	[29, 74, 46, 14, 75, 47],
	[49, 54, 24, 10, 55, 25],
	[24, 45, 15, 46, 46, 16],

	// 38
	[4, 152, 122, 18, 153, 123],
	[13, 74, 46, 32, 75, 47],
	[48, 54, 24, 14, 55, 25],
	[42, 45, 15, 32, 46, 16],

	// 39
	[20, 147, 117, 4, 148, 118],
	[40, 75, 47, 7, 76, 48],
	[43, 54, 24, 22, 55, 25],
	[10, 45, 15, 67, 46, 16],

	// 40
	[19, 148, 118, 6, 149, 119],
	[18, 75, 47, 31, 76, 48],
	[34, 54, 24, 34, 55, 25],
	[20, 45, 15, 61, 46, 16]
];

QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
	
	var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
	
	if (rsBlock === undefined) {
		throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
	}

	var length = rsBlock.length / 3;
	
	var list = [];
	
	for (var i = 0; i < length; i++) {

		var count = rsBlock[i * 3 + 0];
		var totalCount = rsBlock[i * 3 + 1];
		var dataCount  = rsBlock[i * 3 + 2];

		for (var j = 0; j < count; j++) {
			list.push(new QRRSBlock(totalCount, dataCount) );	
		}
	}
	
	return list;
};

QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {

	switch(errorCorrectLevel) {
	case QRErrorCorrectLevel.L :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
	case QRErrorCorrectLevel.M :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
	case QRErrorCorrectLevel.Q :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
	case QRErrorCorrectLevel.H :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
	default :
		return undefined;
	}
};

module.exports = QRRSBlock;

},
"./QRUtil":function(module,exports,require){
var QRMode = require('./QRMode');
var QRPolynomial = require('./QRPolynomial');
var QRMath = require('./QRMath');
var QRMaskPattern = require('./QRMaskPattern');

var QRUtil = {

    PATTERN_POSITION_TABLE : [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],        
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
    ],

    G15 : (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
    G18 : (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
    G15_MASK : (1 << 14) | (1 << 12) | (1 << 10)    | (1 << 4) | (1 << 1),

    getBCHTypeInfo : function(data) {
        var d = data << 10;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
            d ^= (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) );    
        }
        return ( (data << 10) | d) ^ QRUtil.G15_MASK;
    },

    getBCHTypeNumber : function(data) {
        var d = data << 12;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
            d ^= (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) );    
        }
        return (data << 12) | d;
    },

    getBCHDigit : function(data) {

        var digit = 0;

        while (data !== 0) {
            digit++;
            data >>>= 1;
        }

        return digit;
    },

    getPatternPosition : function(typeNumber) {
        return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
    },

    getMask : function(maskPattern, i, j) {
        
        switch (maskPattern) {
            
        case QRMaskPattern.PATTERN000 : return (i + j) % 2 === 0;
        case QRMaskPattern.PATTERN001 : return i % 2 === 0;
        case QRMaskPattern.PATTERN010 : return j % 3 === 0;
        case QRMaskPattern.PATTERN011 : return (i + j) % 3 === 0;
        case QRMaskPattern.PATTERN100 : return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 === 0;
        case QRMaskPattern.PATTERN101 : return (i * j) % 2 + (i * j) % 3 === 0;
        case QRMaskPattern.PATTERN110 : return ( (i * j) % 2 + (i * j) % 3) % 2 === 0;
        case QRMaskPattern.PATTERN111 : return ( (i * j) % 3 + (i + j) % 2) % 2 === 0;

        default :
            throw new Error("bad maskPattern:" + maskPattern);
        }
    },

    getErrorCorrectPolynomial : function(errorCorrectLength) {

        var a = new QRPolynomial([1], 0);

        for (var i = 0; i < errorCorrectLength; i++) {
            a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0) );
        }

        return a;
    },

    getLengthInBits : function(mode, type) {

        if (1 <= type && type < 10) {

            // 1 - 9

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 10;
            case QRMode.MODE_ALPHA_NUM  : return 9;
            case QRMode.MODE_8BIT_BYTE  : return 8;
            case QRMode.MODE_KANJI      : return 8;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 27) {

            // 10 - 26

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 12;
            case QRMode.MODE_ALPHA_NUM  : return 11;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 10;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 41) {

            // 27 - 40

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 14;
            case QRMode.MODE_ALPHA_NUM  : return 13;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 12;
            default :
                throw new Error("mode:" + mode);
            }

        } else {
            throw new Error("type:" + type);
        }
    },

    getLostPoint : function(qrCode) {
        
        var moduleCount = qrCode.getModuleCount();
        var lostPoint = 0;
        var row = 0; 
        var col = 0;

        
        // LEVEL1
        
        for (row = 0; row < moduleCount; row++) {

            for (col = 0; col < moduleCount; col++) {

                var sameCount = 0;
                var dark = qrCode.isDark(row, col);

                for (var r = -1; r <= 1; r++) {

                    if (row + r < 0 || moduleCount <= row + r) {
                        continue;
                    }

                    for (var c = -1; c <= 1; c++) {

                        if (col + c < 0 || moduleCount <= col + c) {
                            continue;
                        }

                        if (r === 0 && c === 0) {
                            continue;
                        }

                        if (dark === qrCode.isDark(row + r, col + c) ) {
                            sameCount++;
                        }
                    }
                }

                if (sameCount > 5) {
                    lostPoint += (3 + sameCount - 5);
                }
            }
        }

        // LEVEL2

        for (row = 0; row < moduleCount - 1; row++) {
            for (col = 0; col < moduleCount - 1; col++) {
                var count = 0;
                if (qrCode.isDark(row,     col    ) ) count++;
                if (qrCode.isDark(row + 1, col    ) ) count++;
                if (qrCode.isDark(row,     col + 1) ) count++;
                if (qrCode.isDark(row + 1, col + 1) ) count++;
                if (count === 0 || count === 4) {
                    lostPoint += 3;
                }
            }
        }

        // LEVEL3

        for (row = 0; row < moduleCount; row++) {
            for (col = 0; col < moduleCount - 6; col++) {
                if (qrCode.isDark(row, col) && 
                        !qrCode.isDark(row, col + 1) && 
                         qrCode.isDark(row, col + 2) && 
                         qrCode.isDark(row, col + 3) && 
                         qrCode.isDark(row, col + 4) && 
                        !qrCode.isDark(row, col + 5) && 
                         qrCode.isDark(row, col + 6) ) {
                    lostPoint += 40;
                }
            }
        }

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount - 6; row++) {
                if (qrCode.isDark(row, col) &&
                        !qrCode.isDark(row + 1, col) &&
                         qrCode.isDark(row + 2, col) &&
                         qrCode.isDark(row + 3, col) &&
                         qrCode.isDark(row + 4, col) &&
                        !qrCode.isDark(row + 5, col) &&
                         qrCode.isDark(row + 6, col) ) {
                    lostPoint += 40;
                }
            }
        }

        // LEVEL4
        
        var darkCount = 0;

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount; row++) {
                if (qrCode.isDark(row, col) ) {
                    darkCount++;
                }
            }
        }
        
        var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        lostPoint += ratio * 10;

        return lostPoint;       
    }

};

module.exports = QRUtil;

},
"./index":function(module,exports,require){
//---------------------------------------------------------------------
// QRCode for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//   http://www.opensource.org/licenses/mit-license.php
//
// The word "QR Code" is registered trademark of 
// DENSO WAVE INCORPORATED
//   http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------
// Modified to work in node for this project (and some refactoring)
//---------------------------------------------------------------------

var QR8bitByte = require('./QR8bitByte');
var QRUtil = require('./QRUtil');
var QRPolynomial = require('./QRPolynomial');
var QRRSBlock = require('./QRRSBlock');
var QRBitBuffer = require('./QRBitBuffer');

function QRCode(typeNumber, errorCorrectLevel) {
	this.typeNumber = typeNumber;
	this.errorCorrectLevel = errorCorrectLevel;
	this.modules = null;
	this.moduleCount = 0;
	this.dataCache = null;
	this.dataList = [];
}

QRCode.prototype = {
	
	addData : function(data) {
		var newData = new QR8bitByte(data);
		this.dataList.push(newData);
		this.dataCache = null;
	},
	
	isDark : function(row, col) {
		if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
			throw new Error(row + "," + col);
		}
		return this.modules[row][col];
	},

	getModuleCount : function() {
		return this.moduleCount;
	},
	
	make : function() {
		// Calculate automatically typeNumber if provided is < 1
		if (this.typeNumber < 1 ){
			var typeNumber = 1;
			for (typeNumber = 1; typeNumber < 40; typeNumber++) {
				var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);

				var buffer = new QRBitBuffer();
				var totalDataCount = 0;
				for (var i = 0; i < rsBlocks.length; i++) {
					totalDataCount += rsBlocks[i].dataCount;
				}

				for (var x = 0; x < this.dataList.length; x++) {
					var data = this.dataList[x];
					buffer.put(data.mode, 4);
					buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
					data.write(buffer);
				}
				if (buffer.getLengthInBits() <= totalDataCount * 8)
					break;
			}
			this.typeNumber = typeNumber;
		}
		this.makeImpl(false, this.getBestMaskPattern() );
	},
	
	makeImpl : function(test, maskPattern) {
		
		this.moduleCount = this.typeNumber * 4 + 17;
		this.modules = new Array(this.moduleCount);
		
		for (var row = 0; row < this.moduleCount; row++) {
			
			this.modules[row] = new Array(this.moduleCount);
			
			for (var col = 0; col < this.moduleCount; col++) {
				this.modules[row][col] = null;//(col + row) % 3;
			}
		}
	
		this.setupPositionProbePattern(0, 0);
		this.setupPositionProbePattern(this.moduleCount - 7, 0);
		this.setupPositionProbePattern(0, this.moduleCount - 7);
		this.setupPositionAdjustPattern();
		this.setupTimingPattern();
		this.setupTypeInfo(test, maskPattern);
		
		if (this.typeNumber >= 7) {
			this.setupTypeNumber(test);
		}
	
		if (this.dataCache === null) {
			this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
		}
	
		this.mapData(this.dataCache, maskPattern);
	},

	setupPositionProbePattern : function(row, col)  {
		
		for (var r = -1; r <= 7; r++) {
			
			if (row + r <= -1 || this.moduleCount <= row + r) continue;
			
			for (var c = -1; c <= 7; c++) {
				
				if (col + c <= -1 || this.moduleCount <= col + c) continue;
				
				if ( (0 <= r && r <= 6 && (c === 0 || c === 6) ) || 
                     (0 <= c && c <= 6 && (r === 0 || r === 6) ) || 
                     (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
					this.modules[row + r][col + c] = true;
				} else {
					this.modules[row + r][col + c] = false;
				}
			}		
		}		
	},
	
	getBestMaskPattern : function() {
	
		var minLostPoint = 0;
		var pattern = 0;
	
		for (var i = 0; i < 8; i++) {
			
			this.makeImpl(true, i);
	
			var lostPoint = QRUtil.getLostPoint(this);
	
			if (i === 0 || minLostPoint >  lostPoint) {
				minLostPoint = lostPoint;
				pattern = i;
			}
		}
	
		return pattern;
	},
	
	createMovieClip : function(target_mc, instance_name, depth) {
	
		var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
		var cs = 1;
	
		this.make();

		for (var row = 0; row < this.modules.length; row++) {
			
			var y = row * cs;
			
			for (var col = 0; col < this.modules[row].length; col++) {
	
				var x = col * cs;
				var dark = this.modules[row][col];
			
				if (dark) {
					qr_mc.beginFill(0, 100);
					qr_mc.moveTo(x, y);
					qr_mc.lineTo(x + cs, y);
					qr_mc.lineTo(x + cs, y + cs);
					qr_mc.lineTo(x, y + cs);
					qr_mc.endFill();
				}
			}
		}
		
		return qr_mc;
	},

	setupTimingPattern : function() {
		
		for (var r = 8; r < this.moduleCount - 8; r++) {
			if (this.modules[r][6] !== null) {
				continue;
			}
			this.modules[r][6] = (r % 2 === 0);
		}
	
		for (var c = 8; c < this.moduleCount - 8; c++) {
			if (this.modules[6][c] !== null) {
				continue;
			}
			this.modules[6][c] = (c % 2 === 0);
		}
	},
	
	setupPositionAdjustPattern : function() {
	
		var pos = QRUtil.getPatternPosition(this.typeNumber);
		
		for (var i = 0; i < pos.length; i++) {
		
			for (var j = 0; j < pos.length; j++) {
			
				var row = pos[i];
				var col = pos[j];
				
				if (this.modules[row][col] !== null) {
					continue;
				}
				
				for (var r = -2; r <= 2; r++) {
				
					for (var c = -2; c <= 2; c++) {
					
						if (Math.abs(r) === 2 || 
                            Math.abs(c) === 2 ||
                            (r === 0 && c === 0) ) {
							this.modules[row + r][col + c] = true;
						} else {
							this.modules[row + r][col + c] = false;
						}
					}
				}
			}
		}
	},
	
	setupTypeNumber : function(test) {
	
		var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
        var mod;
	
		for (var i = 0; i < 18; i++) {
			mod = (!test && ( (bits >> i) & 1) === 1);
			this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
		}
	
		for (var x = 0; x < 18; x++) {
			mod = (!test && ( (bits >> x) & 1) === 1);
			this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
		}
	},
	
	setupTypeInfo : function(test, maskPattern) {
	
		var data = (this.errorCorrectLevel << 3) | maskPattern;
		var bits = QRUtil.getBCHTypeInfo(data);
        var mod;
	
		// vertical		
		for (var v = 0; v < 15; v++) {
	
			mod = (!test && ( (bits >> v) & 1) === 1);
	
			if (v < 6) {
				this.modules[v][8] = mod;
			} else if (v < 8) {
				this.modules[v + 1][8] = mod;
			} else {
				this.modules[this.moduleCount - 15 + v][8] = mod;
			}
		}
	
		// horizontal
		for (var h = 0; h < 15; h++) {
	
			mod = (!test && ( (bits >> h) & 1) === 1);
			
			if (h < 8) {
				this.modules[8][this.moduleCount - h - 1] = mod;
			} else if (h < 9) {
				this.modules[8][15 - h - 1 + 1] = mod;
			} else {
				this.modules[8][15 - h - 1] = mod;
			}
		}
	
		// fixed module
		this.modules[this.moduleCount - 8][8] = (!test);
	
	},
	
	mapData : function(data, maskPattern) {
		
		var inc = -1;
		var row = this.moduleCount - 1;
		var bitIndex = 7;
		var byteIndex = 0;
		
		for (var col = this.moduleCount - 1; col > 0; col -= 2) {
	
			if (col === 6) col--;
	
			while (true) {
	
				for (var c = 0; c < 2; c++) {
					
					if (this.modules[row][col - c] === null) {
						
						var dark = false;
	
						if (byteIndex < data.length) {
							dark = ( ( (data[byteIndex] >>> bitIndex) & 1) === 1);
						}
	
						var mask = QRUtil.getMask(maskPattern, row, col - c);
	
						if (mask) {
							dark = !dark;
						}
						
						this.modules[row][col - c] = dark;
						bitIndex--;
	
						if (bitIndex === -1) {
							byteIndex++;
							bitIndex = 7;
						}
					}
				}
								
				row += inc;
	
				if (row < 0 || this.moduleCount <= row) {
					row -= inc;
					inc = -inc;
					break;
				}
			}
		}
		
	}

};

QRCode.PAD0 = 0xEC;
QRCode.PAD1 = 0x11;

QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
	
	var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
	
	var buffer = new QRBitBuffer();
	
	for (var i = 0; i < dataList.length; i++) {
		var data = dataList[i];
		buffer.put(data.mode, 4);
		buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
		data.write(buffer);
	}

	// calc num max data.
	var totalDataCount = 0;
	for (var x = 0; x < rsBlocks.length; x++) {
		totalDataCount += rsBlocks[x].dataCount;
	}

	if (buffer.getLengthInBits() > totalDataCount * 8) {
		throw new Error("code length overflow. (" + 
            buffer.getLengthInBits() + 
            ">" +  
            totalDataCount * 8 + 
            ")");
	}

	// end code
	if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
		buffer.put(0, 4);
	}

	// padding
	while (buffer.getLengthInBits() % 8 !== 0) {
		buffer.putBit(false);
	}

	// padding
	while (true) {
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD0, 8);
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD1, 8);
	}

	return QRCode.createBytes(buffer, rsBlocks);
};

QRCode.createBytes = function(buffer, rsBlocks) {

	var offset = 0;
	
	var maxDcCount = 0;
	var maxEcCount = 0;
	
	var dcdata = new Array(rsBlocks.length);
	var ecdata = new Array(rsBlocks.length);
	
	for (var r = 0; r < rsBlocks.length; r++) {

		var dcCount = rsBlocks[r].dataCount;
		var ecCount = rsBlocks[r].totalCount - dcCount;

		maxDcCount = Math.max(maxDcCount, dcCount);
		maxEcCount = Math.max(maxEcCount, ecCount);
		
		dcdata[r] = new Array(dcCount);
		
		for (var i = 0; i < dcdata[r].length; i++) {
			dcdata[r][i] = 0xff & buffer.buffer[i + offset];
		}
		offset += dcCount;
		
		var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
		var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);

		var modPoly = rawPoly.mod(rsPoly);
		ecdata[r] = new Array(rsPoly.getLength() - 1);
		for (var x = 0; x < ecdata[r].length; x++) {
            var modIndex = x + modPoly.getLength() - ecdata[r].length;
			ecdata[r][x] = (modIndex >= 0)? modPoly.get(modIndex) : 0;
		}

	}
	
	var totalCodeCount = 0;
	for (var y = 0; y < rsBlocks.length; y++) {
		totalCodeCount += rsBlocks[y].totalCount;
	}

	var data = new Array(totalCodeCount);
	var index = 0;

	for (var z = 0; z < maxDcCount; z++) {
		for (var s = 0; s < rsBlocks.length; s++) {
			if (z < dcdata[s].length) {
				data[index++] = dcdata[s][z];
			}
		}
	}

	for (var xx = 0; xx < maxEcCount; xx++) {
		for (var t = 0; t < rsBlocks.length; t++) {
			if (xx < ecdata[t].length) {
				data[index++] = ecdata[t][xx];
			}
		}
	}

	return data;

};

module.exports = QRCode;

},
};
const QRCACHE={};function qrRequire(id){if(QRCACHE[id])return QRCACHE[id].exports;const m={exports:{}};QRCACHE[id]=m;QRMODULES[id](m,m.exports,qrRequire);return m.exports;}const QRCode=qrRequire("./index");
// Shared card protocol for the editor and server. All values are rebuilt, never spread from input.
const text=(s,n)=>{if(typeof s!=='string')throw Error('Texte invalide.');const v=s.trim();if(!v||v.length>n)throw Error('Texte vide ou trop long (maximum '+n+').');return v};
const optional=(s,n)=>s==null||s===''?'':text(s,n);
const QUIZ_THEMES={histoire:'Histoire',geographie:'Géographie',sciences:'Sciences et nature',sport:'Sport',arts:'Arts et littérature',pop:'Cinéma, séries et pop culture',cuisine:'Cuisine et gastronomie',insolite:'Insolite et divers'};
const PACK_LABELS={classic:'Classique',trash:'Trash',mixed:'Mélangé'};
function validateCard(type,raw){
 const card=validateCardContent(type,raw);
 if(raw.pack!==undefined){if(!['classic','trash'].includes(raw.pack))throw Error('Pack invalide.');card.pack=raw.pack;}
 if(type==='quiz'&&raw.theme!==undefined){if(!Object.hasOwn(QUIZ_THEMES,raw.theme))throw Error('Thème de quiz invalide.');card.theme=raw.theme;}
 if(type==='caption'&&raw.prompt!=null&&raw.prompt!=='')card.prompt=text(raw.prompt,240);
 return card;
}
function validateCardContent(type,raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Carte invalide.');
 if(type==='quiz'||type==='riddle'){
  if(!Array.isArray(raw.a)||raw.a.length!==4||!Number.isInteger(raw.c)||raw.c<0||raw.c>3)throw Error('Quatre réponses et une bonne réponse sont nécessaires.');
  const a=raw.a.map(x=>text(x,100));if(new Set(a.map(x=>x.toLocaleLowerCase('fr'))).size!==4)throw Error('Les quatre réponses doivent être différentes.');
  return {q:text(raw.q,240),a,c:raw.c,ex:optional(raw.ex,300)};
 }
 if(type==='truefalse'){if(![0,1].includes(raw.c))throw Error('Choisis vrai ou faux.');return {q:text(raw.q,240),a:['Vrai','Faux'],c:raw.c,ex:optional(raw.ex,300)}}
 if(type==='estimate'){if(typeof raw.c!=='number'||!Number.isFinite(raw.c)||Math.abs(raw.c)>1e12)throw Error('Indique un nombre valide (maximum 1 000 milliards).');return {q:text(raw.q,240),c:raw.c,unit:optional(raw.unit,30),ex:optional(raw.ex,300)}}
 if(type==='mime')return {word:text(raw.word,100)};
 if(type==='taboo'){if(!Array.isArray(raw.ban)||raw.ban.length!==5)throw Error('Cinq mots interdits sont nécessaires.');const word=text(raw.word,100),ban=raw.ban.map(x=>text(x,60));if(new Set([word,...ban].map(x=>x.toLocaleLowerCase('fr'))).size!==6)throw Error('Le mot et les mots interdits doivent être différents.');return {word,ban}}
 if(type==='mission'||type==='challenge')return {text:text(raw.text,240)};
 if(type==='vote'){const q=text(raw.q,240);if(raw.kind==='players')return {q,kind:'players'};if(raw.kind!=='choices'||!Array.isArray(raw.a)||raw.a.length<2||raw.a.length>4)throw Error('Choisis 2 à 4 options ou les participants.');const a=raw.a.map(x=>text(x,100));if(new Set(a.map(x=>x.toLocaleLowerCase('fr'))).size!==a.length)throw Error('Les options doivent être différentes.');return {q,kind:'choices',a}}
 if(['prefer','known'].includes(type)){if(!Array.isArray(raw.a)||raw.a.length<2||raw.a.length>4)throw Error('2 à 4 choix.');const a=raw.a.map(x=>text(x,100));if(new Set(a.map(x=>x.toLowerCase())).size!==a.length)throw Error('Choix différents nécessaires.');return {q:text(raw.q,240),a}}
 if(['who','sync','author'].includes(type))return {q:text(raw.q,240)};
 if(type==='intruder'){const word=text(raw.word,100),other=text(raw.other,100);if(word.toLowerCase()===other.toLowerCase())throw Error('Deux mots différents.');return {word,other}}
 if(type==='draw')return {word:text(raw.word,100)};
 if(type==='rule')return {text:text(raw.text,240),rule:text(raw.rule,240)};
 if(type==='alibi')return {text:text(raw.text,240),q:text(raw.q,240)};
 if(type==='caption'){
  const caption={text:text(raw.text,240)};
  if(raw.media!=null){
   const m=raw.media;
   if(!m||typeof m!=='object'||!['builtin','upload'].includes(m.source)||!['image','video'].includes(m.kind)||typeof m.path!=='string')throw Error('Média invalide.');
   const ok=m.source==='builtin'?/^caption-(0[1-9]|1[0-2])\.webp$/.test(m.path)&&m.kind==='image':/^[a-f0-9]{48}\.(jpg|png|webp|mp4|webm)$/.test(m.path)&&((m.kind==='video')===/\.(mp4|webm)$/.test(m.path));
   if(!ok)throw Error('Fichier média non autorisé.');
   caption.media={kind:m.kind,source:m.source,path:m.path};
  }
  return caption;
 }
 if(type==='reverse'){if(!Number.isSafeInteger(raw.number)||Math.abs(raw.number)>1e12)throw Error('Nombre invalide.');return {number:raw.number,ex:optional(raw.ex,300)}}
 if(['truth','story','improv','invention','telephone','ten','court'].includes(type))return {text:text(raw.text,240)};
 throw Error('Mode inconnu.');
}

const SOCIAL_NAMES={who:'Qui de nous ?',sync:'Même longueur d’onde',prefer:'Tu préfères ?',known:'Me connais-tu vraiment ?',intruder:'L’Intrus',truth:'Vérité ou mensonge',alibi:'Alibi',story:'Histoire collective',improv:'Improvisation',invention:'Invention probable',caption:'Meilleure légende',telephone:'Téléphone dessiné',draw:'Dessin mystère',rule:'Devine la règle',author:'Qui a écrit ça ?',ten:'C’est un(e) 10, mais…',court:'Le tribunal de l’absurde',reverse:'La question à l’envers'};
const SOCIAL_MIN={rule:3,intruder:3,alibi:3,improv:2,telephone:3,author:3,court:3};
const isSocial=type=>Object.hasOwn(SOCIAL_NAMES,type);
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const socialPoints=(r,id,n=100)=>{const p=r.players.find(x=>x.id===id);if(p)grant(r,p,n)};
function drawData(v){if(!Array.isArray(v)||v.length>48)throw fail(400,'Dessin trop complexe.');let n=0;return v.map(line=>{if(!Array.isArray(line)||line.length<1||line.length>100)throw fail(400,'Trait invalide.');n+=line.length;if(n>450)throw fail(400,'Dessin trop complexe.');return line.map(p=>{if(!Array.isArray(p)||p.length!==2||!p.every(x=>Number.isInteger(x)&&x>=0&&x<=1000))throw fail(400,'Coordonnée invalide.');return p})})}
function socialStage(r,stage,eligible,t,seconds){const g=r.game,s=g.social;s.stage=stage;s.step++;s.eligible=eligible;s.entries={};g.deadline=(r.settings.timer||partyState(r).auto)?t+Math.max(seconds||0,r.settings.timer||45)*1000:null;}
function socialOpen(r,t){const g=r.game,q=current(r),ids=g.eligible.slice();const rotation=g.rotation.filter(x=>ids.includes(x));const act=rotation[g.index%rotation.length]||ids[0];g.actor=act;const s=g.social={stage:'',step:0,eligible:[],entries:{},ids,actor:act,pair:[],result:null,drawing:[],history:[],options:[],clues:[],captions:[],chains:[]};
 const others=ids.filter(x=>x!==act);
 if(g.type==='rule'&&g.ruleFormat===2)return openRule(r,t);
 switch(g.type){
 case 'who':s.options=ids.map(id=>({id,label:r.players.find(p=>p.id===id).name}));socialStage(r,'choose',ids,t);break;
 case 'prefer':s.options=q.a.map((label,i)=>({id:String(i),label}));socialStage(r,'choose',ids,t);break;
 case 'known':s.options=q.a.map((label,i)=>({id:String(i),label}));socialStage(r,'secret', [act],t);break;
 case 'sync':socialStage(r,'text',ids,t);break;
 case 'intruder':s.intruder=ids[randomInt(ids.length)];socialStage(r,'clue',ids,t,45);break;
 case 'truth':socialStage(r,'anecdote',[act],t,60);break;
 case 'alibi':s.pair=[act,others[0]];socialStage(r,'prep',s.pair,t,45);break;
 case 'story':s.storyOrder=rotation.length?rotation:ids;s.storyIndex=0;socialStage(r,'story',[s.storyOrder[0]],t,35);break;
 case 'improv':s.pair=[act,others[0]];socialStage(r,'perform',s.pair,t,60);break;
 case 'author':case 'reverse':case 'invention':case 'caption':socialStage(r,'text',ids,t,45);break;
 case 'ten':s.options=Array.from({length:11},(_,i)=>({id:String(i),label:String(i)+'/10'}));socialStage(r,'choose',ids,t);break;
 case 'court':s.pair=[act,others[0]];socialStage(r,'perform',s.pair,t,60);break;
 case 'telephone':s.chains=ids.map((id,i)=>({id,items:[{kind:'text',value:(g.telephonePrompts||g.cards.map(c=>c.text))[(g.index+i)%(g.telephonePrompts||g.cards).length]}]}));s.chainTurn=0;socialStage(r,'chainDraw',ids,t,60);break;
 case 'draw':socialStage(r,'guess',others,t,60);break;
 case 'rule':socialStage(r,'ruleGuess',others,t,60);break;
 }}
// Devine la règle is a spoken group game, independent of stored question cards.
const RULE_TIMES=[30,60,90,120,180,300];
function openRule(r,t){
 const g=r.game,s=g.social,ids=s.ids,order=[...g.rotation.filter(id=>ids.includes(id)),...ids.filter(id=>!g.rotation.includes(id))];
 if(order.length<3){s.ruleMode=true;s.table=[];s.investigators=[];s.duration=120;return finishSocial(r,t,{title:'Il faut au moins trois participants'});}
 const n=Math.floor(order.length/2),offset=(g.index*n)%order.length;
 s.ruleMode=true;s.investigators=Array.from({length:n},(_,i)=>order[(offset+i)%order.length]);s.table=order.filter(id=>!s.investigators.includes(id));
 s.duration=g.ruleDuration||120;s.ruleText=null;s.stage='ruleSetup';s.step=1;s.eligible=s.table.slice();s.entries={};g.actor=null;g.deadline=null;
}
function finishRule(r,t,found,cancelled=false){const g=r.game,s=g.social;
 if(!cancelled)for(const id of (found?s.investigators:s.table))socialPoints(r,id,100);
 finishSocial(r,t,{title:cancelled?'Manche annulée':found?'Les enquêteurs ont trouvé !':'Temps écoulé : la table gagne !',detail:cancelled?null:'La règle était : '+s.ruleText});
}
function ruleAction(r,p,b,t){const g=r.game,s=g.social,table=s.table.includes(p.id);
 if(!['rule_set','rule_start','rule_found','rule_cancel','rule_edit'].includes(b.type))throw fail(400,'Utilise les commandes de Devine la règle.');
 if(b.type==='rule_cancel'){leader(r,p);finishRule(r,t,false,true);return true;}
 if(!table)throw fail(403,'Seuls les joueurs autour de la table peuvent faire cela.');
 if(b.type==='rule_set'){
  if(s.stage!=='ruleSetup')throw fail(409,'La règle a déjà été choisie.');
  const v=b.value;if(!v||typeof v.text!=='string'||!v.text.trim()||v.text.length>500||!RULE_TIMES.includes(v.duration))throw fail(400,'Choisis une règle et une durée valides.');
  s.ruleText=clean(v.text,500);s.duration=v.duration;g.ruleDuration=v.duration;
  s.stage='ruleReturn';s.step++;s.eligible=s.table.slice();g.deadline=null;return true;
 }
 if(b.type==='rule_edit'){if(s.stage!=='ruleReturn')throw fail(409,'La recherche a déjà commencé.');s.stage='ruleSetup';s.step++;return true;}
 if(b.type==='rule_start'){if(s.stage!=='ruleReturn'||!s.ruleText)throw fail(409,'Choisis d’abord une règle.');s.stage='rulePlay';s.step++;g.deadline=t+s.duration*1000;return true;}
 if(b.type==='rule_found'){if(s.stage!=='rulePlay')throw fail(409,'La recherche n’a pas commencé.');if(t>=g.deadline)throw fail(409,'Temps écoulé.');finishRule(r,t,true);return true;}
 throw fail(400,'Action inconnue.');
}
function ruleView(r,p,t){const g=r.game,s=g.social,tv=p.id==='tv',reveal=r.phase!=='question',table=!tv&&s.table.includes(p.id),investigator=!tv&&s.investigators.includes(p.id),role=table?'table':investigator?'investigator':'spectator';
 let title='',hint='';
 if(reveal){title='Devine la règle';}
 else if(s.stage==='ruleSetup'){title=tv?'Préparation de la règle':table?'Reste autour de la table':investigator?'Éloigne-toi de la table':'Préparation de la règle';hint=table?'Mettez-vous d’accord à voix basse sur une règle. Saisissez-la ensemble sur un seul téléphone.':investigator?'Ne regarde pas les autres écrans. Attends le signal pour revenir.':'Les enquêteurs s’éloignent pendant que la table choisit sa règle.';}
 else if(s.stage==='ruleReturn'){title=table?'Faites revenir les enquêteurs':investigator?'Tu peux revenir à la table !':'Les enquêteurs peuvent revenir';hint=table?'Lance le chronomètre quand tout le monde est de retour.':investigator?'Le chrono va bientôt démarrer.':'Le chronomètre démarre au signal de la table.';}
 else {title=tv?'Trouvez la règle !':table?'Respecte la règle secrète':investigator?'À toi de trouver la règle !':'Trouvez la règle !';hint=table?'Réponds aux questions en respectant la règle. Valide dès que les enquêteurs l’ont trouvée.':investigator?'Pose des questions, observe les réactions et propose la règle à voix haute.':'Posez des questions et observez les réactions de la table.';}
 return {ruleGame:true,stage:s.stage,step:s.step,title,hint,secret:!reveal&&table?s.ruleText:null,previous:null,options:[],clues:[],drawing:null,result:reveal?s.result:null,canSubmit:!reveal&&table,submitted:false,actor:false,received:0,expected:0,role,table:s.table.map(id=>person(r,id)),investigators:s.investigators.map(id=>person(r,id)),duration:s.duration,durations:table&&!reveal&&s.stage==='ruleSetup'?RULE_TIMES:[]};
}
const person=(r,id)=>r.players.find(p=>p.id===id)?.name||'Ancien joueur';
function tally(s){return s.options.map(o=>({label:o.label,count:Object.values(s.entries).filter(v=>v===o.id).length}));}
function choicesFrom(s,entries){s.options=shuffle(Object.entries(entries).map(([id,label])=>({id:random().slice(0,12),label,author:id}))); }
function finishSocial(r,t,result){const g=r.game;g.social.result=result;g.social.stage='result';g.deadline=null;g.revealedAt=t;r.phase='reveal';remember(r,t,result);}
function advanceSocial(r,t){const g=r.game,s=g.social,q=current(r),e=s.entries,others=s.ids.filter(x=>x!==s.actor);
 switch(g.type){
 case 'who':case 'prefer':return finishSocial(r,t,{title:'Les choix du groupe',rows:tally(s)});
 case 'sync':{const groups=Object.create(null);for(const [id,v] of Object.entries(e)){const k=norm(v);if(!k)continue;(groups[k]??={label:v,ids:[]}).ids.push(id)}const rows=Object.values(groups).sort((a,b)=>b.ids.length-a.ids.length);for(const row of rows)for(const id of row.ids)if(row.ids.length>1)socialPoints(r,id,Math.min(100,(row.ids.length-1)*25));return finishSocial(r,t,{title:'Réponses communes',rows:rows.map(x=>({label:x.label,count:x.ids.length}))});}
 case 'known':if(s.stage==='secret'){if(e[s.actor]===undefined)return finishSocial(r,t,{title:'Manche passée'});s.secret=e[s.actor];return socialStage(r,'predict',others,t)}for(const [id,v] of Object.entries(e))if(v===s.secret)socialPoints(r,id);return finishSocial(r,t,{title:person(r,s.actor)+' a choisi : '+s.options.find(o=>o.id===s.secret)?.label,rows:tally(s)});
 case 'intruder':if(s.stage==='clue'){s.clues=Object.entries(e).map(([id,value])=>({name:person(r,id),value}));s.options=s.ids.map(id=>({id,label:person(r,id)}));return socialStage(r,'suspect',s.ids,t)}{const rows=tally(s);const most=Math.max(0,...rows.map(x=>x.count));const caught=most>0&&s.options.filter((o,i)=>rows[i].count===most).length===1&&rows[s.options.findIndex(o=>o.id===s.intruder)]?.count===most;if(caught){for(const [id,v] of Object.entries(e))if(v===s.intruder&&id!==s.intruder)socialPoints(r,id)}else socialPoints(r,s.intruder);return finishSocial(r,t,{title:(caught?'Intrus démasqué : ':'Intrus échappé : ')+person(r,s.intruder),detail:'Mots : '+q.word+' / '+q.other,rows});}
 case 'truth':if(s.stage==='anecdote'){if(!e[s.actor])return finishSocial(r,t,{title:'Manche passée'});s.secret=e[s.actor].truth;s.anecdote=e[s.actor].text;s.options=[{id:'true',label:'Vérité'},{id:'false',label:'Mensonge'}];return socialStage(r,'verdict',others,t)}for(const [id,v] of Object.entries(e))if(v===s.secret)socialPoints(r,id);return finishSocial(r,t,{title:s.secret==='true'?'C’était vrai !':'C’était inventé !',detail:s.anecdote,rows:tally(s)});
 case 'alibi':if(s.stage==='prep')return socialStage(r,'alibiAnswer',s.pair,t,60);if(s.stage==='alibiAnswer'){s.clues=s.pair.map(id=>({name:person(r,id),value:e[id]||'Pas de réponse'}));s.options=[{id:'yes',label:'Alibi cohérent'},{id:'no',label:'Contradiction'}];return socialStage(r,'alibiVote',s.ids.filter(id=>!s.pair.includes(id)),t)}{const rows=tally(s);if(rows[0].count>rows[1].count)for(const id of s.pair)socialPoints(r,id);return finishSocial(r,t,{title:rows[0].count>rows[1].count?'Alibi convaincant !':'Alibi non validé',rows,lines:s.clues.map(x=>x.name+' : '+x.value)});}
 case 'story':{const id=s.storyOrder[s.storyIndex];if(e[id])s.history.push({name:person(r,id),value:e[id]});s.storyIndex++;if(s.storyIndex<s.storyOrder.length)return socialStage(r,'story',[s.storyOrder[s.storyIndex]],t,35);return finishSocial(r,t,{title:'Notre histoire',lines:[q.text,...s.history.map(x=>x.value)]});}
 case 'improv':if(s.stage==='perform'){s.options=[{id:'yes',label:'Défi réussi'},{id:'no',label:'On passe'}];return socialStage(r,'applause',s.ids,t)}{const rows=tally(s);if(rows[0].count>=rows[1].count&&rows[0].count>0)for(const id of s.pair)socialPoints(r,id);return finishSocial(r,t,{title:'Applaudissements pour les acteurs !',rows});}
 case 'author':{if(s.stage==='text'){s.authored=shuffle(Object.entries(e).map(([id,label])=>({id,label})));s.authorIndex=0;s.authorResults=[];s.authorScores={};if(!s.authored.length)return finishSocial(r,t,{title:'Aucune réponse'});}else{const a=s.authored[s.authorIndex];let n=0;for(const [id,v] of Object.entries(e))if(v===a.id){s.authorScores[id]=(s.authorScores[id]||0)+100;n++;}s.authorResults.push(a.label+' — '+person(r,a.id)+' · '+n+' bonne(s) réponse(s)');s.authorIndex++;}if(s.authorIndex>=s.authored.length){for(const [id,n] of Object.entries(s.authorScores))socialPoints(r,id,n);return finishSocial(r,t,{title:'Les auteurs révélés',lines:s.authorResults});}s.options=s.ids.map(id=>({id,label:person(r,id)}));return socialStage(r,'authorGuess',s.ids.filter(id=>id!==s.authored[s.authorIndex].id),t);}
 case 'ten':{const votes=Object.values(e).map(Number);return finishSocial(r,t,{title:votes.length?'Note moyenne : '+(votes.reduce((a,b)=>a+b,0)/votes.length).toFixed(1)+'/10':'Aucun vote',detail:q.text,rows:tally(s)});}
 case 'court':if(s.stage==='perform'){s.options=[{id:'defense',label:'Défense · '+person(r,s.pair[0])},{id:'accusation',label:'Accusation · '+person(r,s.pair[1])}];return socialStage(r,'jury',s.ids.filter(id=>!s.pair.includes(id)),t);}else{const rows=tally(s);const winner=rows[0].count===rows[1].count?-1:rows[0].count>rows[1].count?0:1;if(winner>=0)socialPoints(r,s.pair[winner]);return finishSocial(r,t,{title:winner<0?'Égalité !':'Le jury donne raison à '+rows[winner].label,detail:q.text,rows});}
 case 'reverse':case 'invention':case 'caption':if(s.stage==='text'){choicesFrom(s,e);if(!s.options.length)return finishSocial(r,t,{title:'Aucune proposition'});return socialStage(r,'creativeVote',s.ids,t)}{const rows=tally(s),max=Math.max(0,...rows.map(x=>x.count));s.options.forEach((o,i)=>{if(max>0&&rows[i].count===max)socialPoints(r,o.author)});return finishSocial(r,t,{title:'Les propositions du groupe',detail:g.type==='reverse'?'Nombre : '+q.number+(q.ex?' · Exemple : '+q.ex:''):undefined,rows:rows.map((x,i)=>({...x,label:x.label+' — '+person(r,s.options[i].author)}))});}
 case 'telephone':{const n=s.ids.length;for(let i=0;i<n;i++){const id=s.ids[(i+s.chainTurn)%n],kind=s.stage==='chainDraw'?'drawing':'text';s.chains[i].items.push({kind,value:e[id]??(kind==='drawing'?[]:'(passé)'),name:person(r,id)})}s.chainTurn++;if(s.chainTurn<3)return socialStage(r,s.chainTurn%2===0?'chainDraw':'chainText',s.ids,t,60);return finishSocial(r,t,{title:'Les chaînes révélées',chains:s.chains.map(x=>x.items)});}
 case 'draw':{const winners=Object.entries(e).filter(([,v])=>norm(v)===norm(q.word));for(const [id] of winners)socialPoints(r,id);if(winners.length)socialPoints(r,s.actor);return finishSocial(r,t,{title:'Le dessin représentait : '+q.word,detail:winners.length?winners.map(([id])=>person(r,id)).join(', ')+' · Bonne réponse !':'Personne n’a trouvé.',drawing:s.drawing});}
 case 'rule':if(s.stage==='ruleGuess'){choicesFrom(s,e);if(!s.options.length)return finishSocial(r,t,{title:'La règle était : '+q.rule});return socialStage(r,'ruleJudge',[s.actor],t)}{const selected=e[s.actor];const winner=s.options.find(x=>x.id===selected)?.author;if(winner)socialPoints(r,winner);return finishSocial(r,t,{title:'La règle était : '+q.rule,detail:winner?person(r,winner)+' · Bonne réponse !':'Personne n’a trouvé.',lines:s.options.map(x=>x.label)});}
 }}
function socialComplete(r,t){const s=r.game.social;return s.eligible.every(id=>Object.hasOwn(s.entries,id)||!r.players.some(p=>p.id===id&&online(p,t)))}
function socialAction(r,p,b,t){const g=r.game,s=g?.social;if(!s||!isSocial(g.type))return false;const ruleControl=g.type==='rule'&&s.ruleMode;if(!['social_submit','social_advance','social_draw','rule_set','rule_start','rule_found','rule_cancel','rule_edit'].includes(b.type))return false;roundGuard(r,b);if(r.phase!=='question'||b.step!==s.step)throw fail(409,'Étape terminée.');if(ruleControl)return ruleAction(r,p,b,t);if(b.type.startsWith('rule_'))throw fail(400,'Action indisponible.');if(b.type==='social_advance'){leader(r,p);advanceSocial(r,t);return true}
 if(g.deadline&&t>=g.deadline)throw fail(409,'Temps écoulé.');
 if(b.type==='social_draw'){if(g.type!=='draw'||s.actor!==p.id)throw fail(403,'Seul le dessinateur peut dessiner.');s.drawing=drawData(b.value);return true}
 if(!s.eligible.includes(p.id))throw fail(403,'Ce n’est pas ton tour.');
 if(Object.hasOwn(s.entries,p.id)&&s.stage!=='guess')throw fail(409,'Réponse déjà envoyée.');
 let v=b.value;switch(s.stage){
 case 'choose':case 'secret':case 'predict':case 'suspect':case 'verdict':case 'alibiVote':case 'applause':case 'creativeVote':case 'authorGuess':case 'jury':case 'ruleJudge':
 if(typeof v!=='string'||(!s.options.some(o=>o.id===v)&&!(s.stage==='ruleJudge'&&v==='none')))throw fail(400,'Choix invalide.');if(s.stage==='creativeVote'&&s.options.some(o=>o.id===v&&o.author===p.id))throw fail(400,'Vote pour quelqu’un d’autre.');break;
 case 'prep':case 'perform':if(v!=='ready')throw fail(400,'Choix invalide.');break;
 case 'anecdote':if(!v||!['true','false'].includes(v.truth)||typeof v.text!=='string'||!v.text.trim()||v.text.length>500)throw fail(400,'Anecdote invalide.');v={text:clean(v.text,500),truth:v.truth};break;
 case 'chainDraw':v=drawData(v);break;
 default:if(typeof v!=='string'||!v.trim()||v.length>500)throw fail(400,'Réponse invalide.');v=clean(v,500);break;
 }
 s.entries[p.id]=v;
 // Drawing guesses can be retried until the correct word or host closes.
 if(s.stage==='guess'){if(norm(v)===norm(current(r).word)){advanceSocial(r,t);}return true}
 if(socialComplete(r,t))advanceSocial(r,t);return true;
}
function socialView(r,p,t){const g=r.game,s=g.social;if(g.type==='rule'&&s.ruleMode)return ruleView(r,p,t);const q=current(r),tv=p.id==='tv',reveal=r.phase!=='question',can=!tv&&s.eligible.includes(p.id),actor=s.actor===p.id;let title=q.q||q.text||SOCIAL_NAMES[g.type],hint='',secret=null,previous=null,options=[],drawing=null,clues=[];
 switch(g.type){
 case 'who':case 'prefer':case 'known':options=s.options; if(g.type==='known'){title='Que choisirait '+person(r,s.actor)+' ? '+q.q;hint=s.stage==='secret'?'Le joueur désigné répond secrètement.':'Devine son choix.';}break;
 case 'sync':hint='Écris la réponse qui sera la plus populaire.';break;
 case 'intruder':title='Donne un indice sans révéler ton mot';if(!tv&&!reveal&&s.ids.includes(p.id))secret=p.id===s.intruder?q.other:q.word;if(s.stage==='suspect'){title='Qui est l’intrus ?';clues=s.clues;options=s.options}break;
 case 'truth':title=s.stage==='anecdote'?'Raconte une anecdote vraie ou inventée : '+q.text:s.anecdote;options=s.options;hint='À '+person(r,s.actor)+' de raconter.';break;
 case 'alibi':title=s.stage==='prep'?'Les suspects préparent leur alibi':s.stage==='alibiAnswer'?q.q:'Les alibis sont-ils cohérents ?';hint=s.pair.map(id=>person(r,id)).join(' et ');if(!tv&&s.pair.includes(p.id)&&!reveal)secret=q.text;if(s.stage==='alibiVote'){clues=s.clues;options=s.options;}break;
 case 'story':title='À '+person(r,s.storyOrder[s.storyIndex]||s.actor)+' de poursuivre l’histoire';if(can)previous=s.history.at(-1)?.value||q.text;break;
 case 'improv':title=q.text;hint='À '+s.pair.map(id=>person(r,id)).join(' et ')+' de jouer !';options=s.options;break;
 case 'author':if(s.stage==='authorGuess'&&s.authored[s.authorIndex]){title='Qui a écrit « '+s.authored[s.authorIndex].label+' » ?';options=s.options.filter(o=>tv||o.id!==p.id);hint='Devine l’auteur de cette réponse.';}else hint='Réponds anonymement. Les autres devront deviner qui a écrit quoi.';break;
 case 'ten':title='C’est un(e) 10, mais… '+q.text;options=s.options;hint='Quelle note lui donnes-tu ? Vote anonyme.';break;
 case 'court':title=q.text;hint='Défense : '+person(r,s.pair[0])+' · Accusation : '+person(r,s.pair[1])+' · '+(s.stage==='perform'?'Plaidez à voix haute, puis validez.':'Le jury vote pour le plaidoyer le plus convaincant.');options=s.options;break;
 case 'reverse':title='Nombre : '+q.number;hint=s.stage==='text'?'Invente une question dont la réponse est ce nombre.':'Vote pour la question la plus convaincante ou drôle.';options=s.options;break;
 case 'invention':case 'caption':options=s.options;hint=s.stage==='text'?'Propose une réponse créative.':'Vote pour ta proposition préférée.';if(g.type==='caption'&&q.mediaUrl){title='Meilleure légende';hint=s.stage==='text'?(q.prompt||'Invente une légende pour cette scène.'):'Vote pour ta légende préférée.';}break;
 case 'telephone':title=s.stage==='chainDraw'?'Dessine la phrase en secret':'Décris le dessin en secret';if(can&&!reveal){const i=(s.ids.indexOf(p.id)-s.chainTurn+s.ids.length)%s.ids.length;previous=s.chains[i]?.items.at(-1)}break;
 case 'draw':title=person(r,s.actor)+' dessine !';if(actor&&!reveal)secret=q.word;drawing=s.drawing;hint='Trouve le mot dessiné.';break;
 case 'rule':title='Devine la règle cachée';hint=q.text;if(actor&&!reveal)secret=q.rule;options=s.stage==='ruleJudge'&&actor?s.options:[];if(actor&&s.stage==='ruleJudge')options=[...options,{id:'none',label:'Aucune bonne réponse'}];break;
 }
 // Only current action's options; do not expose authors before result; TV never receives secret options.
 if(g.type==='known'&&s.stage==='secret'&&!actor)options=[];if(g.type==='rule'&&tv)options=[];
 if(s.stage==='creativeVote'&&!tv)options=options.filter(o=>o.author!==p.id);
 const visibleOptions=options.map(o=>({id:o.id,label:o.label}));
 return {stage:s.stage,step:s.step,title,hint,...(g.type==='caption'&&q.mediaUrl?{media:{kind:q.media.kind,url:q.mediaUrl,alt:q.text}}:{}),secret:tv?null:secret,previous:tv?null:previous,options:visibleOptions,clues,drawing,result:reveal?s.result:null,canSubmit:can,submitted:Object.hasOwn(s.entries,p.id),actor,received:Object.keys(s.entries).length,expected:s.eligible.length};
}

const PARTY_MODES=['mission','vote','challenge'];
const GAME_SEQUENCE=['quiz','mime','truefalse','estimate','taboo','riddle'];
const PRESETS={
 libre:{rounds:8,timer:0,interval:5,games:GAME_SEQUENCE},
 'nouvel-an':{rounds:5,timer:30,interval:3,games:['quiz','estimate','mime','truefalse','taboo','riddle']},
 famille:{rounds:5,timer:60,interval:10,games:['riddle','quiz','mime','truefalse','estimate','taboo']},
 anniversaire:{rounds:5,timer:45,interval:5,games:['mime','taboo','quiz','riddle','estimate','truefalse']},
 amis:{rounds:8,timer:45,interval:3,games:['taboo','estimate','mime','quiz','truefalse','riddle']}
};
function partyState(r){const p=r.party||(r.party={auto:false,fil:false,interval:5,due:null,stageAt:null,sequence:0,event:null,missions:{},revealedMissions:[],used:[],counter:0});if(!Array.isArray(p.queue))p.queue=[];return p}
function ranking(r){const rank=rows=>rows.sort((a,b)=>b.score-a.score).map((x,i,a)=>({...x,rank:a.findIndex(y=>y.score===x.score)+1}));return {players:rank(r.players.map(x=>({name:x.name,score:x.score}))),teams:rank(TEAM_NAMES.slice(0,r.settings.teams).map((name,i)=>({name,score:r.teamScores[i]||0})))}}
async function requestEvent(r,env,type,t){const p=partyState(r);if(!['vote','challenge','ranking','nextgame'].includes(type))throw fail(400,'Animation inconnue.');if(p.event?.type===type||p.queue.includes(type))throw fail(409,'Animation déjà programmée.');if(r.phase==='question'||p.roulette||p.event||p.queue.length){p.queue.push(type);return true}return startPartyEvent(r,env,type,t)}
async function flushQueue(r,env,t){const p=partyState(r);if(r.phase==='question'||p.roulette||p.event||!p.queue.length)return false;while(p.queue.length){const type=p.queue.shift();try{await startPartyEvent(r,env,type,t);return true}catch(e){if(!e.status||e.status>=500)throw e;}}return true}
function interludeGuard(r){const p=partyState(r);if(p.roulette||p.event||p.queue.length)throw fail(409,'Termine les animations programmées avant de continuer.')}

const livePlayers=(r,t)=>r.players.filter(p=>online(p,t));
async function getBank(env,type,pack='classic',theme='all'){
 const rows=await env.DB.getCards(type);return rows.map(row=>({id:row.id,card:validateCard(type,row.card)})).filter(({card})=>(pack==='mixed'||(card.pack||'classic')===pack)&&(type!=='quiz'||theme==='all'||(card.theme||'insolite')===theme));
}
async function drawParty(r,env,type){const p=partyState(r),bank=await getBank(env,type);if(!bank.length)throw fail(409,'Aucune carte active pour cette animation.');const available=bank.filter(x=>!p.used.includes(x.id)),item=shuffle(available.length?available:bank)[0];p.used.push(item.id);p.used=p.used.slice(-100);return item}
async function assignMissions(r,env,t){const p=partyState(r),targets=livePlayers(r,t).filter(x=>!p.missions[x.id]);if(!targets.length)return false;const cards=shuffle(await getBank(env,'mission'));if(!cards.length)throw fail(409,'Aucune mission active.');for(let i=0;i<targets.length;i++){const card=cards[i%cards.length];p.missions[targets[i].id]={id:random().slice(0,12),text:card.card.text,status:'assigned'};}return true}
async function startPartyEvent(r,env,type,t){const p=partyState(r);if(p.event)throw fail(409,'Une animation est déjà en cours.');if(type==='ranking'){p.event={id:random().slice(0,12),type,phase:'result',title:'Classement de la soirée',ranking:ranking(r),eligible:[],resultUntil:null};return true}if(type==='nextgame'){const players=livePlayers(r,t),options=shuffle(candidates(r,t)).slice(0,4).map(id=>({id,label:GAME_NAMES[id]}));if(players.length<2||options.length<2)throw fail(409,'Pas assez de joueurs ou de jeux disponibles.');p.event={id:random().slice(0,12),type,phase:'open',ends:t+45000,eligible:players.map(x=>x.id),title:'Au tour de quel jeu ?',options,votes:{}};return true}if(!['vote','challenge'].includes(type))throw fail(400,'Animation inconnue.');const players=livePlayers(r,t);if(type==='vote'&&players.length<2)throw fail(409,'Au moins deux joueurs pour voter.');if(!players.length)throw fail(409,'Aucun joueur connecté.');const item=await drawParty(r,env,type);const e={id:random().slice(0,12),type,phase:'open',ends:t+(type==='vote'?45000:60000),eligible:players.map(x=>x.id),title:item.card.q||item.card.text};
 if(type==='vote'){e.options=item.card.kind==='players'?players.map(x=>({id:x.id,label:x.name})):item.card.a.map((label,i)=>({id:String(i),label}));e.votes={};}
 else{const target=players[randomInt(players.length)];e.target=target.id;e.targetName=target.name;}
 p.event=e;p.due=t+p.interval*60000;return true;
}
function closeVote(r,e,t){if(!['vote','nextgame'].includes(e.type)||e.phase!=='open')return false;e.results=e.options.map(o=>({id:o.id,label:o.label,count:Object.values(e.votes).filter(v=>v===o.id).length}));e.submitted=Object.keys(e.votes).length;if(e.type==='nextgame'&&e.submitted){const max=Math.max(...e.results.map(x=>x.count));const winner=shuffle(e.results.filter(x=>x.count===max))[0];partyState(r).nextGame=winner.id;e.winner=winner.label;}delete e.votes;e.phase='result';e.resultUntil=t+9000;return true}
function closeChallenge(r,e,success,t){if(e.type!=='challenge'||e.phase!=='open')return false;e.success=success===true&&t<e.ends;if(e.success){const target=r.players.find(p=>p.id===e.target);if(target)grant(r,target,50);}e.phase='result';e.resultUntil=t+9000;return true}
function partyView(r,player,t){const p=partyState(r),e=p.event,m=p.missions[player.id];let event=null;if(e){event={id:e.id,type:e.type,phase:e.phase,ends:e.ends,title:e.title,eligible:e.eligible.length,canVote:e.eligible.includes(player.id),target:e.target,targetName:e.targetName,success:e.phase==='result'?e.success:null};if(e.type==='ranking')event.ranking=e.ranking;if(['vote','nextgame'].includes(e.type)){event.winner=e.winner;event.options=e.options;event.count=e.phase==='open'?Object.keys(e.votes).length:e.submitted;event.voted=e.phase==='open'?Object.hasOwn(e.votes,player.id):false;event.results=e.phase==='result'?e.results:null}}
 const revealed=Object.entries(p.missions).filter(([id,m])=>m.status==='done'&&(p.revealedMissions||[]).includes(id)).map(([id,m])=>({name:r.players.find(x=>x.id===id)?.name||'Ancien joueur',text:m.text}));return {roulette:rouletteView(p),rouletteNotice:p.rouletteNotice||null,plan:p.plan||null,nextGame:p.nextGame?{id:p.nextGame,name:GAME_NAMES[p.nextGame]}:null,memoryCount:p.memories?.length||0,auto:p.auto,fil:p.fil,interval:p.interval,due:p.due,stageAt:p.stageAt,event,mission:m?{id:m.id,text:m.text,status:m.status}:null,completed:Object.values(p.missions).filter(x=>x.status==='done').length,revealed,assigned:Object.keys(p.missions).length,queue:player.id===r.lead?p.queue:[]}}
async function partyAction(r,p,b,t,env){const s=partyState(r),e=s.event;
 switch(b.type){
 case 'party_auto':leader(r,p);s.auto=b.value===true;s.stageAt=s.auto?t+8000:null;if(s.auto&&r.phase==='reveal'&&!r.game.revealedAt)r.game.revealedAt=t;if(s.auto&&r.phase==='question'&&!r.game.deadline&&!r.game.social?.ruleMode)r.game.deadline=t+(r.settings.timer||45)*1000;return true;
 case 'party_fil':leader(r,p);s.fil=b.value===true;if(s.fil){s.due=t+s.interval*60000;await assignMissions(r,env,t)}else s.due=null;return true;
 case 'party_interval':leader(r,p);if(![3,5,10].includes(b.value))throw fail(400,'Intervalle invalide.');s.interval=b.value;if(s.fil)s.due=t+s.interval*60000;return true;
 case 'mission_assign':leader(r,p);await assignMissions(r,env,t);return true;
 case 'mission_done':case 'mission_pass':{const m=s.missions[p.id];if(!m||m.id!==b.mission||m.status!=='assigned')throw fail(409,'Mission déjà traitée ou introuvable.');m.status=b.type==='mission_done'?'done':'passed';if(m.status==='done')grant(r,p,50);return true}
 case 'mission_reveal':leader(r,p);s.revealedMissions=Object.entries(s.missions).filter(([,m])=>m.status==='done').map(([id])=>id);return true;
 case 'party_start':leader(r,p);await requestEvent(r,env,b.event,t);return true;
 case 'party_vote':if(!e||e.id!==b.event||!['vote','nextgame'].includes(e.type)||e.phase!=='open'||t>=e.ends||!e.eligible.includes(p.id))throw fail(409,'Ce vote est terminé ou indisponible.');if(Object.hasOwn(e.votes,p.id))throw fail(409,'Vote déjà enregistré.');if(!e.options.some(x=>x.id===b.option))throw fail(400,'Option invalide.');e.votes[p.id]=b.option;if(Object.keys(e.votes).length===e.eligible.length)closeVote(r,e,t);return true;
 case 'party_close_vote':leader(r,p);if(!e||e.id!==b.event||!closeVote(r,e,t))throw fail(409,'Vote déjà terminé.');return true;
 case 'party_challenge':if(!e||e.id!==b.event||e.type!=='challenge'||e.phase!=='open')throw fail(409,'Défi terminé.');if(p.id!==e.target&&p.id!==r.lead)throw fail(403,'Seul le joueur désigné ou le présentateur peut valider.');closeChallenge(r,e,b.success===true,t);return true;
 case 'party_dismiss':leader(r,p);if(!e||e.id!==b.event||e.phase!=='result')throw fail(409,'Animation encore en cours.');s.event=null;s.stageAt=t+5000;if(r.phase==='reveal'&&r.game)r.game.revealedAt=t;await flushQueue(r,env,t);return true;
 }return false;
}
async function partyTick(r,env,t){const p=partyState(r);let changed=false;if(p.roulette)return finishRoulette(r,t);const e=p.event;
 if(e?.phase==='open'&&t>=e.ends){if(['vote','nextgame'].includes(e.type))closeVote(r,e,t);else closeChallenge(r,e,false,t);changed=true;}
 if(p.event?.phase==='result'&&p.event.type!=='ranking'&&(p.auto||p.fil)&&t>=p.event.resultUntil){p.event=null;p.stageAt=t+5000;if(r.phase==='reveal'&&r.game)r.game.revealedAt=t;changed=true;}
 if(p.event)return changed;if(r.phase!=='question'&&p.plan?.active&&p.plan.endsAt&&t>=p.plan.endsAt){p.plan.active=false;p.auto=false;p.fil=false;p.stageAt=null;p.due=null;changed=true;}if(r.phase==='question'&&r.game?.buzzer){const b=r.game.buzzer;if(b.holder&&t>=b.until){b.holder=null;b.until=null;changed=true;}if(r.game.deadline&&t>=r.game.deadline){scoreRound(r,t);await flushQueue(r,env,t);return true;}}if(await flushQueue(r,env,t))return true;
 if(p.fil&&p.due&&t>=p.due&&r.phase!=='question'){try{await startPartyEvent(r,env,p.plan?.active?(p.plan.features.votes&&p.plan.features.challenges?(p.counter%2===0?'vote':'challenge'):p.plan.features.votes?'vote':'challenge'):(p.counter%2===0?'vote':'challenge'),t);p.counter++;if(!p.plan?.active||p.plan.features.missions)await assignMissions(r,env,t);return true}catch(e){if(!e.status||e.status>=500)throw e;p.due=t+p.interval*60000;changed=true;}}
 if(r.phase==='question'&&r.game?.social){const sg=r.game;if(sg.social.ruleMode){if(sg.social.stage==='rulePlay'&&sg.deadline&&t>=sg.deadline){finishRule(r,t,false);await flushQueue(r,env,t);return true;}return changed;}if((sg.deadline&&t>=sg.deadline)||(p.auto&&socialComplete(r,t)&&sg.social.stage!=='guess')){advanceSocial(r,t);await flushQueue(r,env,t);return true;}return changed;}
 if(!p.auto)return changed;
 const g=r.game;
 if(r.phase==='question'&&g){if(!g.deadline){g.deadline=t+(r.settings.timer||45)*1000;changed=true;}if(isActing(g.type)){if(t>=g.deadline){g.outcome='pass';g.revealedAt=t;r.phase='reveal';changed=true;}}else if(t>=g.deadline||g.eligible.every(id=>Object.hasOwn(g.answers,id)||g.skipped?.[id]||!r.players.some(x=>x.id===id&&online(x,t)))){scoreRound(r,t);changed=true;}}
 else if(r.phase==='reveal'&&g&&!g.revealedAt){g.revealedAt=t;changed=true;}else if(r.phase==='reveal'&&g&&t>=g.revealedAt+7000){if(g.index+1>=g.order.length){r.phase='finished';p.stageAt=t+10000;}else{g.index++;openRound(r,t);}changed=true;}
 else if(['lobby','finished'].includes(r.phase)&&livePlayers(r,t).length>=1){if(!p.stageAt){p.stageAt=t+8000;changed=true;}else if(t>=p.stageAt){if(p.plan?.active&&p.plan.features.nextgame&&g&&p.plan.lastVoteGame!==g.id&&!p.nextGame){p.plan.lastVoteGame=g.id;try{await startPartyEvent(r,env,'nextgame',t);return true}catch(e){if(e.status!==409)throw e;}}if(p.plan?.active||p.nextGame){try{await randomGame(r,t,env);p.stageAt=null;return true}catch(e){if(e.status!==409)throw e;p.stageAt=t+30000;return true;}}const sequence=[...(PRESETS[r.settings.event]||PRESETS.libre).games,...Object.keys(SOCIAL_NAMES)];const ordered=Array.from({length:sequence.length},(_,i)=>sequence[(p.sequence+i)%sequence.length]);try{await randomGame(r,t,env,ordered);p.sequence=(sequence.indexOf(p.roulette.game.type)+1)%sequence.length;return true}catch(e){if(e.status!==409)throw e;}p.stageAt=t+30000;changed=true;}}
 if(await flushQueue(r,env,t))return true;return changed;
}

const GAME_GROUPS={culture:['quiz','truefalse','estimate','riddle'],complicite:['who','sync','prefer','known','author','ten'],bluff:['intruder','truth','alibi','rule','court'],creative:['mime','taboo','story','improv','invention','caption','telephone','draw','reverse']};
const minPlayers=type=>(isActing(type)||isSocial(type))?(SOCIAL_MIN[type]||2):1;
function candidates(r,t){const p=partyState(r),categories=p.plan?.active?p.plan.categories:Object.keys(GAME_GROUPS),n=livePlayers(r,t).length;return categories.flatMap(k=>GAME_GROUPS[k]||[]).filter(k=>n>=minPlayers(k)&&(!p.plan?.active||!p.plan.games?.length||p.plan.games.includes(k)))}
async function randomGame(r,t,env,ordered=null){const p=partyState(r),eligible=candidates(r,t),list=ordered?ordered.filter(type=>eligible.includes(type)):shuffle(eligible.slice());if(!ordered&&list.length>1&&list[0]===p.lastGame)list.push(list.shift());if(list.includes(p.nextGame)){list.splice(list.indexOf(p.nextGame),1);list.unshift(p.nextGame)}for(const type of list){try{const game=await prepareGame(r,type,t,env);const options=shuffle([type,...shuffle(eligible.filter(x=>x!==type)).slice(0,7)]).map(id=>({id,label:GAME_NAMES[id]}));const start=now()+600;p.roulette={id:random().slice(0,12),options,winner:options.findIndex(x=>x.id===type),start,spinEnd:start+5500,end:start+8000,game};p.rouletteNotice=null;p.stageAt=null;return true}catch(e){if(e.status!==409)throw e;}}throw fail(409,'Aucun jeu compatible avec les joueurs connectés et les cartes disponibles.')}
function rouletteView(p){const q=p.roulette;return q?{id:q.id,options:q.options,winner:q.winner,start:q.start,spinEnd:q.spinEnd,end:q.end}:null}
function finishRoulette(r,t){const p=partyState(r),q=p.roulette;if(!q||t<q.end)return false;p.roulette=null;try{activateGame(r,q.game,t)}catch(e){if(e.status!==409)throw e;p.rouletteNotice='Tirage annulé : le nombre de participants a changé. Relance la roulette.';p.stageAt=p.auto?t+10000:null;}return true}
function cancelRoulette(r){const p=partyState(r);p.roulette=null;p.rouletteNotice='Roulette annulée par le présentateur.';p.auto=false;p.stageAt=null;if(p.plan?.active){p.plan.active=false;p.fil=false;p.due=null;}}
function remember(r,t,result){if(r.settings.memories===false||!['story','caption','invention','telephone','draw','author','ten','court','reverse'].includes(r.game.type))return;const p=partyState(r);p.memories??=[];const item={game:GAME_NAMES[r.game.type],at:t,result};if(JSON.stringify(item).length>60000)return;p.memories.push(item);while(p.memories.length>20||JSON.stringify(p.memories).length>150000)p.memories.shift();}
const questionMode=g=>g&&!isSocial(g.type)&&!isActing(g.type);
const buzzerMode=g=>questionMode(g)&&g.type!=='estimate';
function playerJokers(r,p){return partyState(r).jokers?.[p.id]||{}}
function grantRound(r,p,pts){grant(r,p,pts*(r.game.double?.[p.id]?2:1))}
function roundExtras(r,p,g,t){if(!questionMode(g)||p.id==='tv')return {};const used=playerJokers(r,p);return {skipped:!!g.skipped?.[p.id],hiddenChoices:g.hints?.[p.id]||[],jokers:r.settings.jokers!==false?{skip:!used.skip,double:!used.double,hint:!used.hint&&['quiz','riddle'].includes(g.type)}:null,buzzer:g.buzzer?{holder:g.buzzer.holder?person(r,g.buzzer.holder):null,mine:g.buzzer.holder===p.id,canBuzz:!g.buzzer.holder&&!Object.hasOwn(g.answers,p.id)&&!g.skipped?.[p.id]&&g.eligible.includes(p.id),until:g.buzzer.until}:null}}
async function extrasAction(r,p,b,t,env){const s=partyState(r),g=r.game;
 if(b.type==='cancel_roulette'){leader(r,p);if(!s.roulette||s.roulette.id!==b.rouletteId)throw fail(409,'Ce tirage est terminé.');cancelRoulette(r);return true}
 if(b.type==='start_random'){leader(r,p);interludeGuard(r);if(!['lobby','finished'].includes(r.phase))throw fail(409,'Termine le jeu en cours.');await randomGame(r,t,env);return true}
 if(b.type==='party_plan'){leader(r,p);interludeGuard(r);if(!['lobby','finished'].includes(r.phase))throw fail(409,'Termine le jeu en cours.');const v=b.value||{},cats=v.categories;if(!Array.isArray(cats)||!cats.length||cats.some(k=>!Object.hasOwn(GAME_GROUPS,k))||![0,30,60,90,120].includes(v.duration))throw fail(400,'Programme invalide.');const games=v.games??[];if(!Array.isArray(games)||games.some(k=>!cats.flatMap(c=>GAME_GROUPS[c]).includes(k)))throw fail(400,'Jeu hors des catégories sélectionnées.');s.plan={active:true,games:[...new Set(games)],categories:[...new Set(cats)],endsAt:v.duration?t+v.duration*60000:null,features:{missions:v.missions===true,votes:v.votes===true,challenges:v.challenges===true,nextgame:v.nextgame===true}};if(Object.hasOwn(PRESETS,v.event))r.settings.event=v.event;s.auto=true;s.stageAt=t+5000;s.fil=s.plan.features.votes||s.plan.features.challenges;s.due=s.fil?t+s.interval*60000:null;r.settings.jokers=v.jokers===true;r.settings.buzzer=v.buzzer===true;r.settings.memories=v.memories===true;if(s.plan.features.missions)await assignMissions(r,env,t);return true}
 if(b.type==='party_plan_stop'){leader(r,p);if(s.roulette)cancelRoulette(r);if(s.plan)s.plan.active=false;s.auto=false;s.fil=false;s.stageAt=null;s.due=null;return true}
 if(!['joker','buzz'].includes(b.type))return false;
 roundGuard(r,b);if(r.phase!=='question'||!questionMode(g)||!g.eligible.includes(p.id)||g.skipped?.[p.id]||Object.hasOwn(g.answers,p.id)||g.deadline&&t>=g.deadline)throw fail(409,'Action indisponible.');
 if(b.type==='buzz'){if(!g.buzzer)throw fail(409,'Buzzer désactivé.');if(g.buzzer.holder&&t<g.buzzer.until)throw fail(409,'Un joueur a déjà buzzé.');g.buzzer={holder:p.id,until:t+10000};return true}
 if(r.settings.jokers===false||!['skip','double','hint'].includes(b.value))throw fail(400,'Joker indisponible.');s.jokers??={};const used=s.jokers[p.id]??={};if(used[b.value])throw fail(409,'Joker déjà utilisé.');if(b.value==='hint'){if(!['quiz','riddle'].includes(g.type))throw fail(400,'Indice indisponible.');g.hints??={};g.hints[p.id]=shuffle(current(r).a.map((_,i)=>i).filter(i=>i!==current(r).c)).slice(0,2);}
 if(b.value==='double'){g.double??={};g.double[p.id]=true;}
 if(b.value==='skip'){g.skipped??={};g.skipped[p.id]=true;if(g.buzzer?.holder===p.id)g.buzzer={holder:null,until:null};if(g.eligible.every(id=>g.skipped[id]||Object.hasOwn(g.answers,id)))scoreRound(r,t);}
 used[b.value]=true;return true;
}

const ADMIN_MODES=[...GAME_SEQUENCE,...Object.keys(SOCIAL_NAMES),...PARTY_MODES];
async function guardAdmin(req,env){const auth=req.headers.get('authorization')||'';if(!/^Bearer [A-Za-z0-9._-]{20,8192}$/.test(auth))throw fail(401,'Connexion administrateur requise.');const user=await env.DB.authUser(auth.slice(7));if(!user?.email||!user.email_confirmed_at||user.is_anonymous||!await env.DB.isAdmin(user.email))throw fail(403,'Accès administrateur refusé.');return user}
const CAPTION_MIMES={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','video/mp4':'mp4','video/webm':'webm'};
function validMediaBytes(bytes,mime){const ascii=(a,b)=>String.fromCharCode(...bytes.slice(a,b));return mime==='image/jpeg'?bytes[0]===255&&bytes[1]===216&&bytes[2]===255:mime==='image/png'?bytes[0]===137&&ascii(1,4)==='PNG':mime==='image/webp'?ascii(0,4)==='RIFF'&&ascii(8,12)==='WEBP':mime==='video/mp4'?ascii(4,8)==='ftyp':mime==='video/webm'?bytes[0]===0x1a&&bytes[1]===0x45&&bytes[2]===0xdf&&bytes[3]===0xa3:false}
async function captionURL(env,media){if(media.source==='builtin')return '/caption-media/'+media.path;return env.DB.signCaption(media.path)}
async function captionUpload(req,env,t){await rate(env,req,'caption-upload',t);const mime=(req.headers.get('content-type')||'').split(';')[0];if(!Object.hasOwn(CAPTION_MIMES,mime))throw fail(400,'Formats autorisés : JPG, PNG, WebP, MP4 et WebM.');const max=6*1024*1024,len=Number(req.headers.get('content-length')||0);if(len>max)throw fail(413,'Le fichier doit faire au maximum 6 Mo.');const chunks=[];let total=0;const reader=req.body?.getReader();if(!reader)throw fail(400,'Fichier absent.');while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>max){await reader.cancel();throw fail(413,'Le fichier doit faire au maximum 6 Mo.');}chunks.push(value)}const bytes=new Uint8Array(total);let offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.length}if(total<12||!validMediaBytes(bytes,mime))throw fail(400,'Le contenu du fichier ne correspond pas au format annoncé.');const media={kind:mime.startsWith('video/')?'video':'image',source:'upload',path:random()+'.'+CAPTION_MIMES[mime]};await env.DB.uploadCaption(media.path,bytes,mime);return json({media,preview:await env.DB.signCaption(media.path,3600)},201)}
async function adminRoute(req,env,path,url,origin,t){
 if(req.method==='POST'&&path==='/api/admin/magic'){const b=await jsonBody(req),email=String(b.email||'').trim().toLowerCase();if(email.length>254||!await env.DB.isAdmin(email))throw fail(403,'Accès administrateur refusé.');await rate(env,req,'admin-login',t);if(!await env.DB.sendMagic(email,origin+'/admin.html'))throw fail(429,'Envoi impossible. Vérifie la configuration Auth ou réessaie plus tard.');return json({ok:true})}
 await guardAdmin(req,env);
 if(req.method==='POST'&&path==='/api/admin/caption-media')return captionUpload(req,env,t);
 if(req.method==='GET'&&path==='/api/admin/cards'){const mode=url.searchParams.get('mode');if(!ADMIN_MODES.includes(mode))throw fail(400,'Mode inconnu.');const cards=await env.DB.listCards(mode);if(mode==='caption')for(const row of cards){if(row.card.media)try{row.preview=await captionURL(env,validateCard(mode,row.card).media)}catch{}}return json({cards})}
 if(req.method==='POST'&&path==='/api/admin/cards'){const b=await jsonBody(req);if(!ADMIN_MODES.includes(b.mode))throw fail(400,'Mode inconnu.');let card;try{card=validateCard(b.mode,b.card)}catch(e){throw fail(400,e.message)}
 if(b.mode==='caption'&&card.media?.source==='upload'){try{await env.DB.signCaption(card.media.path,60)}catch{throw fail(400,'Média introuvable.')}}if(b.mode==='caption'&&b.active!==false&&!card.media)throw fail(400,'Ajoute une image ou une courte vidéo.');if(b.id===undefined){if((await env.DB.listCards(b.mode)).length>=500)throw fail(409,'Limite de 500 cartes par mode.');return json({card:await env.DB.addCard(b.mode,card,b.active!==false)},201)}
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(b.id)||!Number.isSafeInteger(b.revision)||b.revision<0||typeof b.active!=='boolean')throw fail(400,'Carte ou révision invalide.');const existing=(await env.DB.listCards(b.mode)).find(x=>x.id===b.id);if(!existing)throw fail(404,'Carte introuvable dans ce mode.');if(b.card.pack===undefined&&existing.card.pack!==undefined)card.pack=existing.card.pack;if(b.mode==='quiz'&&b.card.theme===undefined&&existing.card.theme!==undefined)card.theme=existing.card.theme;if(b.mode==='caption'&&b.card.prompt===undefined&&existing.card.prompt!==undefined)card.prompt=existing.card.prompt;const updated=await env.DB.updateCard(b.id,b.revision,card,b.active);if(!updated)throw fail(409,'Cette carte a changé. Recharge les données.');return json({card:updated})}
 throw fail(404,'Page introuvable.');
}

const TTL=12*3600e3, ONLINE=48e3, HEARTBEAT=12e3;
const TEAM_NAMES=['Équipe Lune','Équipe Soleil','Équipe Étoile','Équipe Comète'];
const GAME_NAMES={...SOCIAL_NAMES,quiz:'Quiz',truefalse:'Vrai ou faux',mime:'Mimes',taboo:'Mots interdits',estimate:'Le juste nombre',riddle:'Devinettes'};
const now=()=>Date.now(), fail=(status,message)=>Object.assign(new Error(message),{status});
const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),x=>x.toString(16).padStart(2,'0')).join('');
const randomInt=n=>{const a=new Uint32Array(1);const max=2**32-2**32%n;do{crypto.getRandomValues(a)}while(a[0]>=max);return a[0]%n};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=randomInt(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const clean=(v,max=24)=>String(v??'').trim().replace(/\s+/g,' ').slice(0,max);
const name=v=>{const n=clean(v);if(!n)throw fail(400,'Choisis un prénom.');return n};
const online=(p,t)=>t-p.seen<ONLINE;
const isActing=g=>g==='mime'||g==='taboo';
const freshPlayer=(n,code,t)=>({id:random().slice(0,12),token:code+'.'+random(),name:n,seen:t,score:0,team:null});
function repairLead(r,t){const p=r.players.find(p=>p.id===r.lead);if(p&&online(p,t))return false;const next=r.players.find(p=>online(p,t));if(next&&r.lead!==next.id){r.lead=next.id;return true}return false}
function assignTeams(r,t){const count=r.settings.teams;if(!count){for(const p of r.players)p.team=null;return}const active=r.players.filter(p=>online(p,t));for(const p of active)if(!Number.isInteger(p.team)||p.team>=count||p.team<0)p.team=null;for(const p of active.filter(p=>p.team===null)){const sizes=Array.from({length:count},(_,i)=>active.filter(x=>x.team===i).length);p.team=sizes.indexOf(Math.min(...sizes))}}
const current=r=>r.game?(r.game.cards||BANKS[r.game.type])[r.game.order[r.game.index]]:null;
function openRound(r,t){const g=r.game;g.answers={};g.eligible=r.players.filter(p=>online(p,t)).map(p=>p.id);g.deadline=(r.settings.timer||partyState(r).auto)?t+(r.settings.timer||45)*1000:null;g.outcome=null;g.revealedAt=null;g.winners=[];g.actor=null;g.skipped={};g.double={};g.hints={};g.buzzer=r.settings.buzzer&&buzzerMode(g)?{holder:null,until:null}:null;if(isActing(g.type)){const rotation=g.rotation.filter(id=>g.eligible.includes(id));g.actor=rotation.length?rotation[g.index%rotation.length]:g.eligible[0];}r.phase='question';if(isSocial(g.type))socialOpen(r,t)}
function grant(r,p,pts){p.score+=pts;if(r.settings.teams&&p.team!==null)r.teamScores[p.team]=(r.teamScores[p.team]||0)+pts}
async function prepareGame(r,type,t,env,theme='all'){if(!GAME_SEQUENCE.includes(type)&&!isSocial(type))throw fail(400,'Jeu inconnu.');if(type==='quiz'&&theme!=='all'&&!Object.hasOwn(QUIZ_THEMES,theme))throw fail(400,'Thème inconnu.');if(type!=='quiz')theme='all';const pack=r.settings.pack||'classic',active=r.players.filter(p=>online(p,t));if((isActing(type)||isSocial(type))&&active.length<(SOCIAL_MIN[type]||2))throw fail(409,'Il faut au moins '+(SOCIAL_MIN[type]||2)+' participants pour ce jeu.');const bank=type==='rule'?Array.from({length:r.settings.rounds},()=>({card:{text:'Règle libre choisie par la table'}})):await getBank(env,type,pack,theme);if(!bank.length)throw fail(409,'Aucune carte active pour ce jeu et ce pack. Essaie un autre pack ou thème.');const allCards=shuffle(bank.map(x=>x.card)),selected=allCards.slice(0,r.settings.rounds);
 if(type==='caption'){for(const card of selected)if(card.media){try{card.mediaUrl=await captionURL(env,card.media)}catch{throw fail(409,'Un média de la banque est indisponible.')}}}
 return {id:random().slice(0,12),type,pack,theme,index:0,cards:selected,...(type==='rule'?{ruleFormat:2,ruleDuration:120}:{}),...(type==='telephone'?{telephonePrompts:allCards.slice(0,30).map(c=>c.text)}:{}),order:selected.map((_,i)=>i),rotation:[],answers:{},eligible:[],actor:null,deadline:null,outcome:null}}
function activateGame(r,g,t){const active=livePlayers(r,t);if(active.length<minPlayers(g.type))throw fail(409,'Il manque des participants pour ce jeu.');assignTeams(r,t);g.rotation=g.type==='rule'?shuffle(active.map(p=>p.id)):active.map(p=>p.id);r.game=g;const p=partyState(r);p.lastGame=g.type;p.nextGame=null;p.rouletteNotice=null;openRound(r,t)}
async function startGame(r,type,t,env,theme='all'){activateGame(r,await prepareGame(r,type,t,env,theme),t)}
function scoreRound(r,t){const g=r.game;if(g.type==='estimate'){const answered=r.players.filter(x=>Object.hasOwn(g.answers,x.id));const min=Math.min(...answered.map(x=>Math.abs(g.answers[x.id]-current(r).c)));g.winners=answered.filter(x=>Math.abs(Math.abs(g.answers[x.id]-current(r).c)-min)<=1e-9).map(x=>x.id);for(const x of answered)if(g.winners.includes(x.id))grantRound(r,x,100)}else for(const x of r.players)if(g.answers[x.id]===current(r).c)grantRound(r,x,100);r.phase='reveal';g.revealedAt=t}
function leader(r,p){if(r.lead!==p.id)throw fail(403,'Seul le présentateur peut faire cela.')}
function roundGuard(r,b){if(!r.game||b.round!==r.game.id+':'+r.game.index)throw fail(409,'La manche a changé.')}
function initRoom(r){if(!Object.hasOwn(PACK_LABELS,r.settings.pack))r.settings.pack='classic';if(!Array.isArray(r.pending))r.pending=[];if(!r.inviteKey)r.inviteKey=random();if(typeof r.settings.approval!=='boolean')r.settings.approval=true;const ps=partyState(r);if(r.phase==='question'&&ps.event){if(!ps.queue.includes(ps.event.type))ps.queue.unshift(ps.event.type);ps.event=null;}return r}
function view(r,p,origin,t){initRoom(r);if(r.pending.some(x=>x.id===p.id))return {code:r.code,me:p.id,phase:'pending',serverTime:t};const g=r.game,q=current(r),revealed=['reveal','finished'].includes(r.phase);let game=null;if(g&&q){const acting=isActing(g.type),canSee=acting&&(g.actor===p.id||revealed);game={id:g.id,type:g.type,name:GAME_NAMES[g.type]+(g.type==='quiz'&&g.theme&&g.theme!=='all'?' · '+QUIZ_THEMES[g.theme]:''),pack:g.pack||'classic',theme:g.theme||'all',number:g.index+1,total:g.order.length,actor:g.actor,deadline:g.deadline,expired:!!g.deadline&&t>=g.deadline,eligible:g.eligible.length,answered:Object.hasOwn(g.answers,p.id),canAnswer:g.eligible.includes(p.id),count:Object.keys(g.answers).length,myAnswer:g.answers[p.id]??null,question:acting?null:q.q,choices:acting?null:q.a||[],unit:g.type==='estimate'?q.unit||'':null,winners:g.type==='estimate'&&revealed?g.winners||[]:[],correct:!acting&&revealed?q.c:null,explanation:!acting&&revealed?q.ex:null,word:canSee?q.word:null,ban:canSee?q.ban||[]:[],outcome:g.outcome};Object.assign(game,roundExtras(r,p,g,t));if(game.skipped||game.buzzer&&!game.buzzer.mine)game.canAnswer=false;if(isSocial(g.type)){game={...game,question:null,choices:[],word:null,ban:[],correct:null,explanation:null,social:socialView(r,p,t)};}}
return {code:r.code,title:r.title,invite:origin+'/?room='+r.code+'&key='+r.inviteKey,inviteKey:r.inviteKey,pending:r.lead===p.id?r.pending.map(x=>({id:x.id,name:x.name})):[],me:p.id,lead:r.lead,creator:r.creator,locked:r.locked,settings:r.settings,teamScores:r.lead===p.id?r.teamScores:null,tv:r.lead===p.id&&r.tv?{pin:r.tv.pin,url:origin+'/tv.html'}:null,teamNames:TEAM_NAMES,players:r.players.map(x=>({id:x.id,name:x.name,team:x.team,...(r.lead===p.id?{score:x.score}:{}),online:online(x,t)})),phase:r.phase,game,party:partyView(r,p,t),serverTime:t}}
function makeRoom(code,n,title,t,event){const p=freshPlayer(n,code,t);event=Object.hasOwn(PRESETS,event)?event:'libre';const preset=PRESETS[event];return {code,title,creator:p.id,lead:p.id,locked:false,inviteKey:random(),pending:[],players:[p],settings:{event,teams:0,rounds:preset.rounds,timer:preset.timer,approval:true,pack:'classic'},teamScores:[0,0,0,0],phase:'lobby',game:null,party:{...partyState({}),interval:preset.interval}}}
async function rate(env,req,type,t){const span=type==='create'||type==='admin-login'?600000:60000;const bucket=Math.floor(t/span),ip=req.headers.get('cf-connecting-ip')||'shared';const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(type+'|'+bucket+'|'+ip));const key=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');const count=await env.DB.incrementRate(key,(bucket+1)*span);if(count>(type==='admin-login'?3:type==='create'?12:type==='tv-pair'?12:60))throw fail(429,'Trop de tentatives. Réessaie dans quelques instants.')}
async function getRow(env,code,t){const row=await env.DB.getRoom(code,t);if(!row)throw fail(404,'Salon introuvable ou expiré.');return row}
async function mutate(env,code,t,fn){for(let i=0;i<8;i++){const row=await getRow(env,code,t),raw=JSON.parse(row.data),needsUpgrade=!raw.inviteKey||!Array.isArray(raw.pending)||typeof raw.settings.approval!=='boolean'||!raw.party,r=initRoom(raw),out=await fn(r);if(out.readOnly&&!needsUpgrade)return out;if(out.remove){if(await env.DB.deleteRoom(code,row.rev))return out;continue;}if(await env.DB.updateRoom(code,row.rev,t+TTL,JSON.stringify(r)))return out;}throw fail(409,'Plusieurs actions simultanées. Réessaie.')}
function auth(req){const token=req.headers.get('x-room-token')||'';if(!/^\d{4}\.[0-9a-f]{48}$/.test(token))throw fail(401,'Session manquante.');return {code:token.slice(0,4),token}}
function player(r,a,includePending=false){const p=r.players.find(x=>x.token===a.token)||(includePending?r.pending.find(x=>x.token===a.token):null);if(!p)throw fail(401,'Session terminée ou invitation refusée.');return p}
async function jsonBody(req){const len=Number(req.headers.get('content-length')||0);if(len>65536)throw fail(413,'Requête trop volumineuse.');const s=await req.text();if(new TextEncoder().encode(s).length>65536)throw fail(413,'Requête trop volumineuse.');try{const v=JSON.parse(s||'{}');if(!v||typeof v!=='object'||Array.isArray(v))throw Error();return v}catch{throw fail(400,'Requête invalide.')}}
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}})}
function qrResponse(url){const qr=new QRCode(-1,1);qr.addData(url);qr.make();const n=qr.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))d+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';return new Response('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(n+8)+' '+(n+8)+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+d+'" fill="#171323"/></svg>',{headers:{'content-type':'image/svg+xml','cache-control':'no-store'}})}
async function action(r,p,b,t,env){
 if(partyState(r).roulette&&['start','start_random','settings','party_plan','reset','balance','lobby','next','stop_game'].includes(b.type))throw fail(409,'La roulette tourne déjà.');
 if(await extrasAction(r,p,b,t,env)){await flushQueue(r,env,t);return {};}
 if(await partyAction(r,p,b,t,env))return {};
 if(socialAction(r,p,b,t)){await flushQueue(r,env,t);return {};}
 const g=r.game;switch(b.type){
 case 'tv_enable':leader(r,p);r.tv={pin:String(randomInt(1000000)).padStart(6,'0'),key:random()};break;
 case 'tv_disable':leader(r,p);r.tv=null;break;
 case 'transfer':{leader(r,p);const next=r.players.find(x=>x.id===b.target&&x.id!==p.id&&online(x,t));if(!next)throw fail(400,'Choisis un autre joueur connecté.');r.lead=next.id;break}
 case 'lock':leader(r,p);r.locked=!!b.value;break;
 case 'approve':{leader(r,p);const target=r.pending.find(x=>x.id===b.target);if(!target)throw fail(404,'Demande introuvable.');if(r.players.length>=30)throw fail(409,'Le salon est complet.');r.pending=r.pending.filter(x=>x.id!==target.id);target.seen=t;r.players.push(target);assignTeams(r,t);break}
 case 'reject':leader(r,p);r.pending=r.pending.filter(x=>x.id!==b.target);break;
 case 'kick':{leader(r,p);const target=r.players.find(x=>x.id===b.target);if(!target||target.id===p.id)throw fail(400,'Ce joueur ne peut pas être retiré.');r.players=r.players.filter(x=>x.id!==target.id);r.inviteKey=random();break}
 case 'close':leader(r,p);return {remove:true,left:true};
 case 'settings':leader(r,p);if(r.phase!=='lobby')throw fail(409,'Retourne au salon pour changer les règles.');{
 const s=b.settings||{}, teams=[0,2,3,4].includes(s.teams)?s.teams:r.settings.teams;
 if(teams!==r.settings.teams&&(r.players.some(x=>x.score>0)||r.teamScores.some(x=>x>0)))throw fail(409,'Le format ne peut plus changer après des points. Réinitialise les scores.');
 if(s.pack!==undefined&&!Object.hasOwn(PACK_LABELS,s.pack))throw fail(400,'Pack inconnu.');const previousEvent=r.settings.event;r.settings={jokers:typeof s.jokers==='boolean'?s.jokers:r.settings.jokers!==false,buzzer:typeof s.buzzer==='boolean'?s.buzzer:!!r.settings.buzzer,memories:typeof s.memories==='boolean'?s.memories:r.settings.memories!==false,pack:s.pack??r.settings.pack??'classic',event:['libre','nouvel-an','famille','amis','anniversaire'].includes(s.event)?s.event:r.settings.event,teams,rounds:[5,8,10,12].includes(s.rounds)?s.rounds:r.settings.rounds,timer:[0,30,45,60,90].includes(s.timer)?s.timer:r.settings.timer,approval:typeof s.approval==='boolean'?s.approval:r.settings.approval};
 if(previousEvent!==r.settings.event){const ps=partyState(r);ps.interval=PRESETS[r.settings.event].interval;ps.sequence=0;if(ps.fil)ps.due=t+ps.interval*60000;}
 if(teams!==0)assignTeams(r,t);else for(const x of r.players)x.team=null;
 if(typeof s.title==='string'&&clean(s.title,40))r.title=clean(s.title,40);break}
 case 'team':{if(r.phase!=='lobby'||!r.settings.teams)throw fail(409,'Les équipes se choisissent au salon.');const target=b.target?r.players.find(x=>x.id===b.target):p;if(!target)throw fail(404,'Joueur introuvable.');if(target.id!==p.id)leader(r,p);if(target.score>0)throw fail(409,'Le joueur a déjà des points. Réinitialise les scores pour changer son équipe.');if(!Number.isInteger(b.team)||b.team<0||b.team>=r.settings.teams)throw fail(400,'Équipe invalide.');target.team=b.team;break}
 case 'balance':leader(r,p);if(r.phase!=='lobby')throw fail(409,'Retourne au salon.');if(r.players.some(x=>x.score>0))throw fail(409,'Réinitialise les scores pour rééquilibrer.');for(const x of r.players)x.team=null;assignTeams(r,t);break;
 case 'reset':leader(r,p);if(r.phase!=='lobby')throw fail(409,'Retourne au salon.');for(const x of r.players)x.score=0;r.teamScores=[0,0,0,0];break;
 case 'start':leader(r,p);interludeGuard(r);if(!['lobby','finished'].includes(r.phase))throw fail(409,'Une partie est déjà en cours.');if(b.custom!==undefined||(b.source!==undefined&&b.source!=='default'))throw fail(400,'Seules les cartes globales sont autorisées.');await startGame(r,b.game,t,env,b.theme??'all');break;
 case 'answer':roundGuard(r,b);if(r.phase!=='question'||isSocial(g.type)||isActing(g.type)||!g.eligible.includes(p.id))throw fail(409,'Tu pourras jouer à la prochaine question.');if(g.deadline&&t>=g.deadline)throw fail(409,'Le temps est écoulé.');if(Object.hasOwn(g.answers,p.id))throw fail(409,'Réponse déjà envoyée.');if(g.type==='estimate'){if(typeof b.answer!=='number'||!Number.isFinite(b.answer)||Math.abs(b.answer)>1e12)throw fail(400,'Nombre invalide.')}else if(!Number.isInteger(b.answer)||b.answer<0||b.answer>=current(r).a.length)throw fail(400,'Réponse invalide.');if(g.skipped?.[p.id]||g.hints?.[p.id]?.includes(b.answer))throw fail(409,'Réponse indisponible.');if(g.buzzer&&(g.buzzer.holder!==p.id||t>=g.buzzer.until))throw fail(409,'Tu dois buzzer avant de répondre.');g.answers[p.id]=b.answer;if(g.buzzer){g.buzzer={holder:null,until:null};if(b.answer===current(r).c||g.eligible.every(id=>g.skipped?.[id]||Object.hasOwn(g.answers,id)))scoreRound(r,t);}break;
 case 'reveal':leader(r,p);roundGuard(r,b);if(r.phase!=='question'||isSocial(g.type)||isActing(g.type))throw fail(409,'Manche déjà terminée.');scoreRound(r,t);break;
 case 'judge':roundGuard(r,b);if(r.phase!=='question'||!isActing(g.type))throw fail(409,'Manche déjà terminée.');if(p.id!==g.actor&&p.id!==r.lead)throw fail(403,'Seul le joueur actif ou le présentateur peut valider.');{
 const expired=g.deadline&&t>=g.deadline;g.outcome=b.success===true&&!expired?'success':'pass';const actor=r.players.find(x=>x.id===g.actor);if(actor&&g.outcome==='success')grant(r,actor,100);r.phase='reveal';g.revealedAt=t;break}
 case 'next':leader(r,p);interludeGuard(r);roundGuard(r,b);if(r.phase!=='reveal')throw fail(409,'Termine d’abord la manche.');if(g.index+1>=g.order.length){r.phase='finished';partyState(r).stageAt=t+10000;}else{g.index++;openRound(r,t);}break;
 case 'stop_game':{
  leader(r,p);if(!g||r.phase==='lobby'||b.gameId!==g.id)throw fail(409,'Ce jeu n’est plus en cours.');
  // Stop the game only, not the room or independent party events. Disable
  // automatic game chaining until the presenter explicitly restarts it.
  r.phase='lobby';r.game=null;const ps=partyState(r);ps.auto=false;ps.stageAt=null;if(ps.plan?.active){ps.plan.active=false;ps.fil=false;ps.due=null;}
  return {};
 }
 case 'lobby':leader(r,p);interludeGuard(r);if(r.phase==='question')throw fail(409,'Termine d’abord la manche.');r.phase='lobby';r.game=null;partyState(r).stageAt=t+8000;break;
 case 'leave':r.players=r.players.filter(x=>x.id!==p.id);if(!r.players.length)return {remove:true};repairLead(r,t);return {left:true};
 default:throw fail(400,'Action inconnue.');
 }await flushQueue(r,env,t);return {};
}
export default {async fetch(req,env){try{
 const url=new URL(req.url),path=url.pathname.replace(/^\/(functions\/v1\/)?entre-nous(?=\/|$)/,''),t=now(),origin=env.WEB_ORIGIN||url.origin;if(req.headers.get('origin')&&req.headers.get('origin')!==origin)throw fail(403,'Origine non autorisée.');
 if(path.startsWith('/api/admin/'))return await adminRoute(req,env,path,url,origin,t);
 if(req.method==='GET'&&path==='/api/health'){await env.DB.ping();return json({ok:true,version:'0.10.1',backend:'supabase',database:'ok'});}
 if(req.method==='GET'&&path==='/api/qr'){const code=url.searchParams.get('room'),key=url.searchParams.get('key');if(!/^\d{4}$/.test(code))throw fail(400,'Code invalide.');return qrResponse(origin+'/?room='+code+(/^[0-9a-f]{48}$/.test(key||'')?'&key='+key:''))}
 if(req.method==='POST'&&path==='/api/tv/pair'){
  const b=await jsonBody(req),code=String(b.code||''),pin=String(b.pin||'');await rate(env,req,'tv-pair',t);
  if(!/^\d{4}$/.test(code)||!/^\d{6}$/.test(pin))throw fail(400,'Codes invalides.');
  const row=await env.DB.getRoom(code,t),r=row?JSON.parse(row.data):null;
  if(!r?.tv||r.tv.pin!==pin)throw fail(403,'Codes TV invalides ou affichage désactivé.');
  return json({token:code+'.'+r.tv.key});}
 if(req.method==='GET'&&path==='/api/tv/state'){
  const a=auth(req),row=await getRow(env,a.code,t),r=initRoom(JSON.parse(row.data));
  if(!r.tv||a.token!==r.code+'.'+r.tv.key)throw fail(401,'Affichage TV désactivé.');
  const v=view(r,{id:'tv'},origin,t),g=v.game,e=v.party.event;
  return json({code:v.code,title:v.title,theme:v.settings.event,phase:v.phase,roulette:v.party.roulette,rouletteNotice:v.party.rouletteNotice,serverTime:t,lead:v.players.find(p=>p.id===v.lead)?.name,players:v.players.map(p=>({name:p.name,online:p.online})),game:g?{type:g.type,name:g.name,number:g.number,total:g.total,actor:v.players.find(p=>p.id===g.actor)?.name,deadline:g.deadline,count:g.count,eligible:g.eligible,question:g.question,choices:g.choices,unit:g.unit,correct:g.correct,explanation:g.explanation,word:g.word,outcome:g.outcome,social:g.social}:null,event:e?{id:e.id,type:e.type,phase:e.phase,title:e.title,ends:e.ends,options:e.options?.map(o=>({label:o.label})),count:e.count,eligible:e.eligible,results:e.results?.map(o=>({label:o.label,count:o.count})),targetName:e.targetName,success:e.success,ranking:e.ranking}:null});}
 if(req.method==='POST'&&path==='/api/create'){
  const b=await jsonBody(req),n=name(b.name),title=clean(b.title,40)||'Soirée entre nous';await rate(env,req,'create',t);
  await env.DB.cleanup(t);
  for(let i=0;i<20;i++){const code=String(randomInt(10000)).padStart(4,'0'),r=makeRoom(code,n,title,t,b.event),p=r.players[0];if(await env.DB.insertRoom(code,t+TTL,JSON.stringify(r)))return json({token:p.token,state:view(r,p,origin,t)},201)}throw fail(503,'Impossible de réserver un code. Réessaie.')}
 if(req.method==='POST'&&path==='/api/join'){
  const b=await jsonBody(req),n=name(b.name),code=String(b.code||'');if(!/^\d{4}$/.test(code))throw fail(400,'Le code doit contenir 4 chiffres.');await rate(env,req,'join',t);
  const out=await mutate(env,code,t,r=>{if(r.locked)throw fail(403,'Le salon est verrouillé par le présentateur.');if(r.players.length>=30)throw fail(409,'Ce salon est complet.');r.pending=r.pending.filter(x=>t-x.seen<120000);if(r.pending.length>=30)throw fail(429,'Trop de demandes en attente.');if([...r.players,...r.pending].some(x=>x.name.toLocaleLowerCase('fr')===n.toLocaleLowerCase('fr')))throw fail(409,'Ce prénom est déjà utilisé.');const p=freshPlayer(n,code,t);if(!r.settings.approval&&b.key===r.inviteKey){r.players.push(p);assignTeams(r,t);repairLead(r,t)}else r.pending.push(p);return {token:p.token,state:view(r,p,origin,t)}});return json(out)}
 if(req.method==='GET'&&path==='/api/memories'){const a=auth(req),row=await getRow(env,a.code,t),r=initRoom(JSON.parse(row.data));player(r,a);return json({memories:partyState(r).memories||[]});}
 if(req.method==='GET'&&path==='/api/state'){
  const a=auth(req);const out=await mutate(env,a.code,t,async r=>{const p=player(r,a,true),heart=t-p.seen>=HEARTBEAT;if(heart)p.seen=t;const pending=r.pending.some(x=>x.id===p.id),changed=pending?false:repairLead(r,t),partyChanged=pending?false:await partyTick(r,env,t);return {readOnly:!heart&&!changed&&!partyChanged,state:view(r,p,origin,t)}});return json(out.state)}
 if(req.method==='POST'&&path==='/api/action'){
  const a=auth(req),b=await jsonBody(req);const out=await mutate(env,a.code,t,async r=>{const p=player(r,a,true);p.seen=t;if(r.pending.some(x=>x.id===p.id)){if(b.type!=='leave')throw fail(403,'En attente de validation.');r.pending=r.pending.filter(x=>x.id!==p.id);return {left:true}}repairLead(r,t);const out=await action(r,p,b,t,env);if(out.remove)return {remove:true,left:true};if(out.left)return out;return {state:view(r,p,origin,t)}});return json(out.left?{left:true}:out.state)}
 throw fail(404,'Page introuvable.');
 }catch(e){if(!e.status)console.error('Entre Nous backend error:',e.message);return json({error:e.status?e.message:'Erreur du serveur. Réessaie.'},e.status||500)}}};
