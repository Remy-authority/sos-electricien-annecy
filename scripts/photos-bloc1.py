#!/usr/bin/env python3
"""Photos du bloc 1 des pages zones, prestations et Tarifs, nettes en plein cadre (02/12/2026,
kickoff « bloc 1 de l'accueil partout », Rémy 30/11/2026).

Sources : tasks/photos/bloc1/<source>.jpg (16 photos neuves 2752 x 1536, 3 photos de prestation
gardées, 2085 à 2400 px de large). Sorties :
  - TÉLÉPHONE : bande au rapport 1,12 centrée sur le sujet (CENTRE), agrandie en local
    (Real-ESRGAN x4, gratuit) puis ramenée à 2 412 px de haut (~2 700 de large),
    public/bloc1/tel/<nom>.webp ;
  - ORDINATEUR : la photo entière à 2 880 px de large (agrandie par Real-ESRGAN seulement si la
    source fait moins de 2 600 px), public/bloc1/ordi/<nom>.webp.
WebP qualité 88.

Usage : ESRGAN=~/outils/realesrgan/realesrgan-ncnn-vulkan python3 scripts/photos-bloc1.py [noms…]
        CODE 0 et « OK : N photos écrites » si tout est écrit.
"""
import os, subprocess, sys, tempfile
from PIL import Image

ESRGAN = os.path.expanduser(os.environ.get("ESRGAN", ""))
if not os.access(ESRGAN, os.X_OK):
    print("ECHEC : variable ESRGAN absente ou binaire introuvable (voir l'usage en tête du script)")
    sys.exit(2)
HAUTEUR_TEL, LARGEUR_ORDI, RAPPORT = 2412, 2880, 1.12
# nom servi : (source dans tasks/photos/bloc1, centre du sujet en fraction de la largeur)
PHOTOS = {
    "annecy-le-vieux": ("z-annecy-le-vieux", 0.42),
    "argonay": ("z-argonay", 0.5),
    "cran-gevrier": ("z-cran-gevrier", 0.52),
    "epagny-metz-tessy": ("z-epagny-metz-tessy", 0.42),
    "meythet": ("z-meythet", 0.65),
    "poisy": ("z-poisy", 0.55),
    "pringy": ("z-pringy", 0.38),
    "rumilly": ("z-rumilly", 0.4),
    "saint-jorioz": ("z-saint-jorioz", 0.55),
    "sevrier": ("z-sevrier", 0.55),
    "seynod": ("z-seynod", 0.5),
    "veyrier-du-lac": ("z-veyrier-du-lac", 0.62),
    "installation-electrique-neuve": ("s-installation-electrique-neuve", 0.47),
    "renovation-electrique-complete": ("s-renovation-electrique-complete", 0.58),
    "urgence-depannage-electrique": ("s-urgence-depannage-electrique", 0.38),
    "mise-en-conformite-diagnostic-electrique": ("s-mise-en-conformite-diagnostic-electrique-v2", 0.65),
    "recherche-panne-electrique": ("s-recherche-panne-electrique-v2", 0.62),
    "remise-aux-normes-tableau-electrique": ("s-remise-aux-normes-tableau-electrique-v2", 0.47),
    "tarifs": ("tarifs", 0.65),
}
racine = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
choix = sys.argv[1:] or list(PHOTOS)
for d in ("tel", "ordi"):
    os.makedirs(os.path.join(racine, "public", "bloc1", d), exist_ok=True)


def agrandir(im):
    with tempfile.TemporaryDirectory() as tmp:
        entree, x4 = os.path.join(tmp, "in.png"), os.path.join(tmp, "x4.png")
        im.save(entree)
        subprocess.run([ESRGAN, "-i", entree, "-o", x4, "-n", "realesrgan-x4plus",
                        "-m", os.path.join(os.path.dirname(ESRGAN), "models")], check=True, capture_output=True)
        return Image.open(x4).convert("RGB")


faits = 0
for nom in choix:
    source, centre = PHOTOS[nom]
    im = Image.open(os.path.join(racine, "tasks", "photos", "bloc1", f"{source}.jpg")).convert("RGB")
    l, h = im.size
    bande = min(l, round(h * RAPPORT))
    x0 = min(max(round(centre * l - bande / 2), 0), l - bande)
    tel = agrandir(im.crop((x0, 0, x0 + bande, h))).resize((round(HAUTEUR_TEL * bande / h), HAUTEUR_TEL), Image.LANCZOS)
    tel.save(os.path.join(racine, "public", "bloc1", "tel", f"{nom}.webp"), "WEBP", quality=88, method=6)
    base = im if l >= 2600 else agrandir(im)
    ordi = base.resize((LARGEUR_ORDI, round(LARGEUR_ORDI * h / l)), Image.LANCZOS)
    ordi.save(os.path.join(racine, "public", "bloc1", "ordi", f"{nom}.webp"), "WEBP", quality=88, method=6)
    faits += 1
    print(f"{nom:42} {l}x{h} : téléphone {tel.size[0]}x{tel.size[1]}, ordinateur {ordi.size[0]}x{ordi.size[1]}", flush=True)
print(f"OK : {faits} photos écrites dans public/bloc1/")
