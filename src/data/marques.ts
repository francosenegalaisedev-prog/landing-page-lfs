import benn from '../assets/marques/benn-logotype-petit-format.svg';
import logcard from '../assets/marques/logcard-horizontal.svg';
import nekk from '../assets/marques/nekk.png';
import teranga from '../assets/marques/teranga-immobilier-blanc.png';

/**
 * Marques du bandeau défilant. Les logos y sont passés en noir (filtre CSS) :
 * chaque fichier doit avoir un fond transparent, sinon il devient un rectangle noir.
 * largeur et hauteur : taille d'affichage dans le bandeau, en pixels.
 */
export const marques = [
	{ nom: 'benn', logo: benn, largeur: 93, hauteur: 30 },
	{ nom: 'LogCard', logo: logcard, largeur: 104, hauteur: 32 },
	{ nom: 'Nëkk', logo: nekk, largeur: 75, hauteur: 46 },
	{ nom: 'Teranga Immobilier', logo: teranga, largeur: 113, hauteur: 34 },
];
