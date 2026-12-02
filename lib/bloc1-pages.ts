/**
 * Bloc 1 des pages zones, prestations et Tarifs (chantier du 02/12/2026, Rémy 30/11/2026 : « le
 * bloc 1 de l'accueil partout »). Pour chaque page : une phrase courte fidèle à son propre texte, sans chiffre neuf (deux
 * lignes au plus de 320 à 1 279 px) et LA photo de la prestation, unique, jamais celle de l'accueil
 * (public/bloc1/{ordi,tel}/<slug>.webp, produites par scripts/photos-bloc1.py).
 */
export interface Bloc1Page {
  phrase: string
  alt: string
}

export const BLOC1_ZONES: Record<string, Bloc1Page> = {
  'annecy-le-vieux': {
    phrase: "D'Albigny aux pentes du mont Veyrier, nous rénovons et dépannons.",
    alt: "Électricien sur un escabeau qui pose un spot au plafond d'un séjour neuf, baies vitrées sur les montagnes",
  },
  argonay: {
    phrase: "Des maisons d'époques différentes, des installations qui ne se ressemblent pas.",
    alt: "Électricien qui raccorde une applique extérieure sur la façade d'une maison, la campagne derrière lui",
  },
  'cran-gevrier': {
    phrase: 'Chaque logement a ses pannes typiques, nous commençons par comprendre le vôtre.',
    alt: "Électricien à genoux devant le tableau électrique d'un placard d'entrée d'appartement",
  },
  'epagny-metz-tessy': {
    phrase: "Nos demandes y vont de la panne du soir à l'équipement du garage.",
    alt: "Électricien qui installe une borne de recharge murale dans un garage, une voiture électrique garée à côté",
  },
  meythet: {
    phrase: "Trois âges de bâti, donc trois façons d'aborder l'électricité.",
    alt: "Main gantée qui pose une prise murale neuve dans un salon, la mallette d'outils ouverte au sol",
  },
  poisy: {
    phrase: 'Du chef-lieu aux hameaux, des logements aux besoins électriques très différents.',
    alt: "Électricien qui pose les prises du plan de travail d'une cuisine sous poutres apparentes",
  },
  pringy: {
    phrase: "L'installation neuve et l'équipement en réseau reviennent souvent ici.",
    alt: "Tableau électrique neuf et coffret de communication câblé en réseau dans l'entrée d'une maison",
  },
  rumilly: {
    phrase: 'Du vieux bourg aux quartiers résidentiels, nous dépannons et rénovons.',
    alt: "Électricien qui câble un tableau électrique neuf dans une cave voûtée en pierre",
  },
  'saint-jorioz': {
    phrase: 'Chalets rénovés et logements loués à la saison, sur la rive ouest du lac.',
    alt: "Électricien qui pose une applique murale sur le lambris d'un chalet, le lac par la fenêtre",
  },
  sevrier: {
    phrase: "Près de l'eau, les pièces humides demandent une attention particulière.",
    alt: "Électricien qui pose un spot au plafond d'une salle de bains, près du tableau électrique",
  },
  seynod: {
    phrase: "Beaucoup de maisons ont l'âge où le tableau d'origine mérite d'être revu.",
    alt: "Électricien à genoux qui remet aux normes le tableau électrique d'un sous-sol de maison",
  },
  'veyrier-du-lac': {
    phrase: "Terrasses, jardins étagés et maisons occupées une partie de l'année.",
    alt: "Électricien qui raccorde une borne d'éclairage de jardin sur un terrain en pente au-dessus du lac",
  },
}

export const BLOC1_SERVICES: Record<string, Bloc1Page> = {
  'installation-electrique-neuve': {
    phrase: 'Extension, garage ou borne de recharge, nous réalisons le câblage neuf adapté.',
    alt: "Électricien qui tire les gaines d'une installation neuve vers le tableau, dans une extension en travaux",
  },
  'renovation-electrique-complete': {
    phrase: "Chalet ancien ou appartement à reprendre, du tableau jusqu'aux prises.",
    alt: "Électricien qui refait toute l'électricité d'une pièce aux murs de pierre mis à nu",
  },
  'urgence-depannage-electrique': {
    phrase: 'Nous venons sécuriser votre installation avant de chercher la cause.',
    alt: "Électricien à la lampe frontale devant un tableau électrique, le soir, dans un appartement",
  },
  'mise-en-conformite-diagnostic-electrique': {
    phrase: 'Nous reprenons les anomalies du diagnostic et réalisons la mise en conformité.',
    alt: 'Tableau électrique aux normes, fermé, posé sur le mur blanc d’un séjour',
  },
  'recherche-panne-electrique': {
    phrase: "Nous trouvons l'origine de la panne et la réparons, sans essais au hasard.",
    alt: "Caméra thermique pointée sur un tableau électrique ouvert pour trouver l'origine d'une panne",
  },
  'remise-aux-normes-tableau-electrique': {
    phrase: 'Votre tableau remis aux normes NF\u00a0C\u00a015-100, devis gratuit avant intervention.',
    alt: 'Tableau électrique neuf remis aux normes, porte ouverte, rangées de disjoncteurs repérées',
  },
}

export const BLOC1_TARIFS: Bloc1Page = {
  phrase: "L'heure de main-d'œuvre se situe entre 30 et 75 € selon Prix-pose.",
  alt: "Électricien qui intervient sur un tableau électrique ouvert, ses deux sacs d'outils posés au pied",
}

/** Le H1 en deux lignes : la coupure qui équilibre le mieux les deux lignes, jamais après « à »,
 *  « de » ou « du » (une ligne ne finit pas sur un petit mot). */
export function deuxLignes(h1: string, largeur: (s: string) => number): [string, string] {
  const mots = h1.split(' ')
  let meilleur: [string, string] = [h1, '']
  let score = Infinity
  for (let i = 1; i < mots.length; i++) {
    const fin = mots[i - 1].toLowerCase()
    if (['à', 'de', 'du', 'des', 'le', 'la', 'aux', 'en', "d'un"].includes(fin)) continue
    const a = mots.slice(0, i).join(' ')
    const b = mots.slice(i).join(' ')
    const s = Math.max(largeur(a), largeur(b))
    if (s < score) {
      score = s
      meilleur = [a, b]
    }
  }
  return meilleur
}
