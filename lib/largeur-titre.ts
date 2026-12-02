/**
 * Largeur des signes du titre du bloc 1 (Fraunces, graisse 500), en em, mesurée dans Chromium sur
 * le site en ligne le 02/12/2026 (canvas, 1 000 px). Sert à donner à chaque titre de page intérieure
 * la plus grande taille qui tient sur deux lignes (#R70), sans compter les lettres : un « m » et un
 * « i » n'ont pas la même largeur. Modèle : forage-puits-auvergne.fr/lib/largeur-titre.ts.
 */
const LARGEURS: Record<string, number> = { "0": 0.662, "1": 0.459, "2": 0.606, "3": 0.552, "4": 0.612, "5": 0.576, "6": 0.605, "7": 0.517, "8": 0.599, "9": 0.609, "a": 0.551, "b": 0.601, "c": 0.516, "d": 0.613, "e": 0.527, "f": 0.381, "g": 0.568, "h": 0.631, "i": 0.309, "j": 0.309, "k": 0.605, "l": 0.312, "m": 0.948, "n": 0.631, "o": 0.59, "p": 0.616, "q": 0.601, "r": 0.465, "s": 0.478, "t": 0.376, "u": 0.618, "v": 0.555, "w": 0.823, "x": 0.541, "y": 0.562, "z": 0.483, "A": 0.724, "B": 0.694, "C": 0.7, "D": 0.79, "E": 0.653, "F": 0.604, "G": 0.761, "H": 0.84, "I": 0.394, "J": 0.491, "K": 0.776, "L": 0.623, "M": 0.912, "N": 0.775, "O": 0.795, "P": 0.681, "Q": 0.796, "R": 0.733, "S": 0.599, "T": 0.686, "U": 0.747, "V": 0.71, "W": 1.046, "X": 0.728, "Y": 0.686, "Z": 0.64, "à": 0.551, "â": 0.551, "ä": 0.551, "ç": 0.516, "é": 0.527, "è": 0.527, "ê": 0.527, "ë": 0.527, "î": 0.308, "ï": 0.308, "ô": 0.59, "ö": 0.59, "ù": 0.618, "û": 0.618, "ü": 0.618, "À": 0.724, "Â": 0.724, "É": 0.653, "È": 0.653, "Ê": 0.653, "Î": 0.394, "Ô": 0.795, "Û": 0.747, " ": 0.221, " ": 0.221, "'": 0.168, "’": 0.222, "-": 0.413, ",": 0.267, ".": 0.256, ":": 0.261, ";": 0.273, "!": 0.315, "?": 0.513, "(": 0.354, ")": 0.354, "«": 0.573, "»": 0.573, "&": 0.753, "/": 0.494 }

/** Approche des titres (tracking-tight, -0,025 em), retirée à chaque signe. */
const APPROCHE = -0.025

/** Largeur d'une ligne en em ; un signe absent de la table compte large (0,7 em). */
export function largeurEnEm(ligne: string): number {
  return Array.from(ligne).reduce((total, signe) => total + (LARGEURS[signe] ?? 0.7) + APPROCHE, 0)
}
