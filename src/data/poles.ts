/** Les cinq pôles de benn, dans l'ordre des onglets. */

export type PoleId = 'marketing' | 'audiovisuel' | 'communication' | 'dispositifs' | 'informatique';

export interface Pole {
	id: PoleId;
	numero: string;
	nom: string;
	surtitre: string;
	/** Titre du panneau ; la fin (titreAccent) s'affiche en italique, dans la couleur du pôle. */
	titre: string;
	titreAccent: string;
	texte: string;
	services: string[];
	icone: 'courbe' | 'camera' | 'porte-voix' | 'carte-nfc' | 'code';
}

export const poles: Pole[] = [
	{
		id: 'marketing',
		numero: '01',
		nom: 'Marketing phygital',
		surtitre: 'Pôle marketing phygital',
		titre: 'Attirer, convertir et fidéliser, ',
		titreAccent: 'sur tous les canaux.',
		texte: 'Faire venir, faire acheter, faire revenir, et savoir ce qui marche.',
		services: [
			'Étude du besoin',
			'Étude de marché',
			'Analyse terrain',
			'Business model',
			'Plan d’action',
			'Campagnes sponsorisées',
			'Marketing opérationnel',
		],
		icone: 'courbe',
	},
	{
		id: 'audiovisuel',
		numero: '02',
		nom: 'Audiovisuel',
		surtitre: 'Pôle audiovisuel',
		titre: 'Faire connaître, valoriser ',
		titreAccent: 'et diffuser vos messages.',
		texte: 'Photo, vidéo, drone, radio et télévision\u00a0: des images qui donnent envie.',
		services: [
			'Shooting produit et e-commerce',
			'Shooting corporate',
			'Spot publicitaire et vidéo corporate',
			'Prises de vue par drone',
			'Spots radio et télévisés',
			'Présentateur ou présentatrice',
		],
		icone: 'camera',
	},
	{
		id: 'communication',
		numero: '03',
		nom: 'Communication',
		surtitre: 'Pôle communication et community management',
		titre: 'Créer une marque ',
		titreAccent: 'cohérente et reconnaissable.',
		texte: 'Logo et charte graphique, création digitale, objets et textile, réseaux sociaux et page Google Business\u00a0: une marque qu’on reconnaît partout.',
		services: [
			'Logo et charte graphique',
			'Création digitale',
			'Community management',
			'Page Google Business',
			'Objets et textile',
		],
		icone: 'porte-voix',
	},
	{
		id: 'dispositifs',
		numero: '04',
		nom: 'Dispositifs phygitaux',
		surtitre: 'Pôle dispositifs phygitaux',
		titre: 'Connecter vos espaces physiques ',
		titreAccent: 'à vos services digitaux.',
		texte: 'Stickers et cartes NFC, chevalets, bâches, kakémonos, enseignes et objets connectés\u00a0: vos supports ouvrent vos contenus, d’un simple scan.',
		services: [
			'Supports connectés',
			'Impression grand format',
			'Objets connectés',
			'Chevalets et stickers QR',
			'Supports d’accueil et de service',
			'Impression et encodage à l’atelier',
		],
		icone: 'carte-nfc',
	},
	{
		id: 'informatique',
		numero: '05',
		nom: 'Développement informatique',
		surtitre: 'Pôle développement informatique',
		titre: 'Construire, intégrer ',
		titreAccent: 'et sécuriser vos outils numériques.',
		texte: 'Landing pages, sites vitrines, sites marchands, applications web et mobiles, IA et chatbots\u00a0: des outils rapides, simples, à vous.',
		services: [
			'Landing page',
			'Site vitrine',
			'Site marchand',
			'Application web et mobile',
			'Développement IA et chatbot',
		],
		icone: 'code',
	},
];

export function nomDuPole(id: PoleId): string {
	return poles.find((pole) => pole.id === id)?.nom ?? id;
}
