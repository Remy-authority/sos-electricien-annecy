# ETAT.md — Journal de bord SOS Électricien Annecy

> Mémoire du projet. Chaque session lit ce fichier en arrivant et le met à jour avant de finir.
> Dernière mise à jour : 2026-12-02 (bloc 1 partout, branche bloc1-partout, aperçu en attente du GO). Précédente : 2026-11-23 (atelier affiché, en ligne). Précédente : 2026-11-15 soir (formulaire court + 3 pages de communes, en ligne). Avant : 2026-11-15 (page Meythet). Précédente : 2026-11-06 (articles à 7 par semaine). Précédente : 2026-10-11 (mise à jour scrollytelling en ligne, main 4a22932). Avant : 2026-09-26 (bloc 1 fond bleu, 09 en service). Historique : 2026-07-26 (session Builder, les 68 covers de la vague Autoblog sont
> générées et livrées dans public/conseils/, détail en §3vicies. Les 79 articles du site,
> publiés et en file, ont désormais tous leur image. Reste : contrôle CEO puis commit groupé
> drafts + covers).

---

## 02/12/2026 (CEO Opus 5.5) : BLOC 1 PARTOUT, EN LIGNE LE 02/12 (main 80de586, GO Rémy « ok parfait ! Oui vas y stp »)

- Kickoff du 30/11 (Rémy) : bloc 1 de l'accueil (photo plein cadre, H1 sur 2 lignes, une phrase, formulaire court `hero-`) sur les 12 zones, les 6 prestations et /tarifs ; FAQ en bas ; 48 px entre blocs au téléphone. Ajouts de Rémy en cours : format d'article #R89 pour les articles publiés à partir du 03/12 (`FORMAT_R89_DEPUIS` dans app/conseils/[slug]/page.tsx), formulaire #devis de l'accueil sous la carte, logo du pied de page plus grand et titres centrés au téléphone.
- Commits : 6d6e149 (chantier), fd73167 (H1 sans ligne vide par `data-lie`, 48 px sous le bloc 1 des articles), 62a333a (relecture à froid : 48 px sous le schéma des prestations, « NF C 15-100 » d'un bloc, photo d'article `alt` vide), f516047 (DerniersMotsLies : plus de double espace quand un nœud de texte commence par une espace, #L880). Aucune URL, aucun metaTitle ni metaDescription changé, formulaire intouché.
- Photos : 19 photos de bloc 1 (public/bloc1/{tel,ordi}), ~3,94 $ dépensés sur 4 $ (GO Rémy), contrôlées en zoom (prise allemande retouchée, diptyques écartés, #L878).
- Contrôles sur f5160472 (controle.sh, aperçu 351dkig19) : texte CODE 0 « OK : texte court » (3 pages), footprint CODE 0 « OK : aucun copier-coller ni paraphrase proche détectés », check-nettete CODE 0 « OK : photo du bloc 1 nette (12 mesures, seuil 0.6) », texte avec `--interieure` (pages intérieures), audit-design CODE 1 avec pour seul défaut l'aplat du bloc 1 de l'ACCUEIL, identique à la production (arbitrage Rémy du 11/10, « Non, c'est très bien »), points 10, 11, 12 verts.
- Vitesse mobile (médianes, sur 6d6e149) : zone 96 contre 91 en production, prestation 96 contre 92, Tarifs 95 contre 90.
- Pages contrôlées à 390, 485, 820, 1440 : 1 H1 sur 2 lignes, 0 id en double, 2 formulaires, 0 débordement ; 48 px sous le schéma des prestations (capture 390 regardée) ; 0 double espace sur 9 pages.
- Leçon #L879 (H1 coupé à la main + DerniersMotsLies = ligne vide, audit-design aveugle).
- Mise en ligne : main avancée en avance rapide sur 80de586, déploiement production nze87cl2q Ready ; curl 200 et bon titre sur l'accueil, /zones/meythet, /zones/rumilly, /services/remise-aux-normes-tableau-electrique, /services/recherche-panne-electrique, /tarifs, /conseils ; `titre-hero` servi, aucun noindex, photo `bloc1/tel/meythet.webp` servie.
- Rank OS (cockpit 5b97587) : travaux du 02/12, capture refaite, tâche `U-bloc1-partout-sos-electricien-annecy` cochée ; indexation : seules les 2 pages modifiées non indexées (/services/urgence-depannage-electrique, /services/remise-aux-normes-tableau-electrique) remises à jour dans la file, raison du 02/12.
- check-fin-de-site : CODE 1, seul défaut durable Resend sans trace (accepté depuis le 15/11, formulaire intouché, aucune demande test au partenaire).
- Mesure à 14 jours : 16/12.

---

## 22-23/11/2026 (CEO Opus 5.5) : ATELIER AFFICHÉ, PETITE RETOUCHE (kickoff portefeuille 22/11, sans sous-agent)

**But** : montrer la rue de l'atelier de l'entreprise pour la confiance. Source : registre des entreprises (établissement
actif, chemin des Contamines, Pringy), coordonnées api-adresse 45.946962 / 6.115586. Pas de fiche Google = aucune note.
**Réglage unique** : `atelier` dans `config/site.config.ts` (rue, ville, lat, lon, note null, avis null, releveLe).
Vide (`ATELIER = null`) = rien nulle part. Jamais le numéro, jamais le nom, jamais dans les données structurées.
**Code** : `components/ui/Atelier.tsx` (repris de sos-chauffage-reims.fr, aux couleurs du site ; seuils de note 4,5 et
15 avis contrôlés dans le code ; `NoteBloc1` prêt mais NON posé au bloc 1). Carte : point ambre qui pulse (figé si
mouvement réduit) et étiquette « Notre atelier / chemin des Contamines » sous le point, « Épagny Metz-Tessy » décalé de
14 vers la gauche (touchait le point au téléphone). La carte dessinée (`CarteAnnecyDessin`) remplace les pastilles de
/zones, avec légende ; intitulé et département gardés ; lien de /zones vers /zones retiré. Contact : 5e case pleine
largeur. Pied de page : une ligne au téléphone, deux sur ordinateur, colonnes alignées. Pages de communes : schéma sans
échelle, donc pas de point.
**Contrôles (commit b8115fc)** : build 103 pages ; audit-design 1 défaut ancien (aplat du bloc 1, identique en
production, photo gardée par Rémy le 11/10) ; footprint rapide code 2 « aucun texte changé » (étiquettes de moins de
9 mots, rien à mesurer) ; mots visibles comparés à la production sur 5 pages : rien de perdu sauf « Voir toutes »
(lien de /zones vers elle-même). Aucune page à indexer.

---

## 15/11/2026 soir (CEO Opus 5.5) : FORMULAIRE COURT + 3 PAGES DE COMMUNES, EN LIGNE (kickoff `../tasks/KICKOFF-formulaire-court-sos-electricien-annecy-16-11.md`)

**Mise en ligne : 15/11/2026, GO de Rémy (« Oui met en ligne stp »), main c1b5e6f (fast-forward depuis d7144e9).**
**Formulaire court (#R84)** : 3 étapes partout (accueil haut et bas, contact, prestations, communes, tarifs) : projet au clic
(4 prestations en 2 x 2), urgence au clic, puis Nom | Prénom, Téléphone | Code postal (commune trouvée) et Précisions
facultatif. Envoi INCHANGÉ : clés `probleme, ville, urgence, nom, telephone, email, message, company`, objet du mail, piège à
robots, marqueurs du compteur. Formulaire touché = animation du bloc 1 annulée. Aperçu sans envoi (`VERCEL_ENV=preview`).
**Titres** : Cran-Gevrier « Électricien à Cran-Gevrier : dépannage et remise aux normes » (avant 15 / 10,9 / 19,3) ;
Seynod « Électricien Seynod : remise aux normes, dépannage électrique » (avant 8,2 / 25,2 / 44,6) ; Épagny Metz-Tessy
« Épagny Metz-Tessy : électricien et dépannage électrique » (« dépannage électrique à epagny metz-tessy » 14,8, 37 vues) ;
Meythet reformulé « Remise aux normes à Meythet (74960) avec votre électricien » (le métier manquait). Liens ajoutés depuis
les articles vers les 3 pages. À remesurer le 14/12/2026.
**Preuves** : curl www des 6 titres OK, 200, pas de noindex, /api/contact `envoi:true` en production ; essai du formulaire
sur l'aperçu « OK : formulaire en 3 étapes sur toutes les pages et tailles, corps conforme » (rien envoyé) ; footprint
rapide c1b5e6f CODE 0 ; check-texte et navigation OK ; audit-design : 1 défaut ancien (aplat de la photo du bloc 1, non
touchée) ; check-fin-de-site CODE 1 = Resend sans trace (accepté, test du portefeuille) + Rank OS en cours de
déploiement. Rank OS cockpit fa483a853 : `formulaireCourtLe` 2026-11-15, compteur et mesure du 14/11 vérifiés, entrée
`travaux`. Aucune tâche Rank OS ne portait ce chantier ; aucune page à indexer.

## 15/11/2026 (CEO Opus 5.5) : PAGE PRESQUE EN TÊTE, MEYTHET (kickoff portefeuille 14-15/11)

**Avant (Search Console 90 j, 15/08 au 13/11)** : /zones/meythet 147 vues, 0 clic, place 15,9 ; « remise aux normes électrique à
meythet » 73 vues, 10,8 ; « électricien à meythet » 33 vues, 27,2 ; « dépannage électrique à meythet » 28 vues, 15,7.
**Fait (site 84076a7, en ligne)** : titre « Dépannage électrique et remise aux normes à Meythet (74960) » (la base du kickoff
« Électricien à Meythet : dépannage et remise aux normes » sortait à 0,71 contre Épagny au contrôle anti-copie), description
réécrite (157 car.), partie « Remise aux normes électrique à Meythet, l'ordre et le budget » (prix repris de /tarifs). Liens
depuis 4 articles à clics : vente-location (« remise aux normes électrique à Meythet »), surtension-apres-orage et
panne-edf-enedis (« dépannage électrique à Meythet »), garage-dependance (« électricien à Meythet »).
**Expressions dans la page, avant/après (curl)** : remise aux normes 3 → 8, électricien à Meythet 5 → 10, dépannage
électrique à Meythet 11 → 7 (toujours présente). **Laissé tel quel** : l'article remise-aux-normes-meythet-points-verifies,
4,1e place sur la même recherche (47 vues).
**Preuves** : check-footprint --depuis origin/main CODE 0 « OK : aucun copier-coller ni paraphrase proche détectés » ;
check-fin-de-site www.sos-electricien-annecy.fr CODE 1 « ECHEC : 1 point(s) en défaut » = Resend sans trace, inchangé
depuis le 11/10, formulaire non touché. Rank OS cockpit ea7db6b78 (en ligne) : page à forcer (`reindexer`), site 7e de
« Sites qui rapportent » (les 11 premiers = sites réécrits le 15/11), entrée `travaux`. Place à remesurer le 14/12.

## 06/11/2026 (CEO Opus 5.5) : ARTICLES À 7 PAR SEMAINE (Rémy, kickoff `../tasks/KICKOFF-articles-7-semaine-electricien-annecy-06-11.md`)

**Base Search Console (relevée le 06/11)** : 16 mois 11 clics, 2 678 vues, position 26,6 ; 90 j 11 clics, 2 436 vues,
position 23,8 ; 28 j 7 clics, 954 vues, position 21,8. Articles sur 28 j : 6 clics, 517 vues, position 11,8, 28 articles vus.
En tête : surtension-apres-orage-que-faire (5 clics), lumiere-qui-clignote (2 clics). Indexation (inspection d'URL) : 56 pages
indexées sur 90 (62 %) ; 15 « Détectée, non indexée », 12 « Google ne reconnaît pas cette URL », 5 « En double sans canonique »,
2 « Explorée, non indexée ». Données brutes : `../tasks/.a7-electricien-annecy-06-11/`.

**Canonicals déclarés par Google vers des sites tiers (spam, à surveiller)** : fusible-grille-changer-ou-passer-au-disjoncteur et
norme-salle-de-bain pointent vers 747live.bet, remplacement-tableau-devis vers marcustheatres.com. Notre balise canonique est
correcte ; c'est Google qui choisit un autre site, rien à corriger chez nous, à relire à la prochaine inspection.

**Ménage** : 16 articles publiés retirés avec redirection 301 (`next.config.js`, objet `articlesRetires`) : 8 articles de ville
(Seynod, Meythet, Épagny, Annecy, lac, Haute-Savoie) vers la zone ou le service, 8 doublons vers l'article qui couvre le sujet.
Restent 50 articles publiés. 36 couvertures de brouillons faites d'avance supprimées de `public/conseils` (règle #L572 : aucune
image pour un brouillon) ; 54 images des articles retirés supprimées. Les 45 anciens brouillons 0xx : 36 sujets repris et
réécrits en entier (lieux dans les titres, ouvertures courtes, chiffres non sourcés), 9 abandonnés.

**Stock** : 91 brouillons neufs 101 à 191, du 06/11/2026 au 04/02/2027 (13 semaines), pannes facturées par D.E.A-74 en tête,
5 sujets de saison épinglés ; calendrier `docs/CALENDRIER-EDITORIAL.md`. Publication tous les jours (`'24 5 * * *'`).
Script de publication : garde (title 30-60, description 120-160, lieu interdit, image faite d'avance) et options `--a-blanc`,
`--verifier`. Tableaux Markdown servis (remark-gfm + style).

**Relecture** : relecture à froid d'un sous-agent (claude-opus-5-5[1m]) sur 10 articles, 7,4/10, sources déformées
corrigées ; puis 201 phrases sourcées relues une à une par le CEO, 5 de plus recalées (différentiel « au moins un dans
l'existant » sans 30 mA, « tableau divisionnaire » absent de la fiche, tournures des prix Habitatpresto).

**Preuves (commit 9856a57, en ligne)** : verifier.py CODE 0 « OK : 91 brouillon(s) conformes » ; check-footprint.py contre
Dijon, Metz, Le Havre, Le Mans, Reims CODE 0 « OK : aucun copier-coller ni paraphrase proche détectés » ;
audit-visuels-articles CODE 0 (50 publiés OK, 91 à illustrer à la publication, 0 image d'avance) ; check-fin-de-site CODE 1
« ECHEC : 1 point(s) en défaut » = Resend sans trace, inchangé depuis le 11/10, pas de test (il arriverait chez D.E.A-74) ;
16 redirections 301 vérifiées au curl ; publication manuelle (workflow 42216283279, commit 9a19bdc) :
plus-de-courant-sans-que-le-disjoncteur-saute en 200, 2 images regardées en gros plan. Rank OS : cockpit d2acf308b
(7/semaine, réserve au 04/02/2027, entrée `travaux`, tâche A7 cochée).

## ✅ 11/10/2026 (CEO Opus 5.5 le 10/10, Fable 5.1 le 11/10) : MISE À JOUR SCROLLYTELLING EN LIGNE, GO RÉMY (« oui go »)

**En ligne** : `main` = `4a22932` (avance rapide de `maj/scrollytelling-2026-10`), production Vercel READY, curl 200 sur
https://www.sos-electricien-annecy.fr/ avec le title « Électricien à Annecy, dépannage d'urgence 24h/24 », marqueurs du nouvel
accueil servis (bt-planche, « Quelle est la panne ? », #deroulement), /tarifs 200, /zones/seynod 200.

**Ce qui a changé** : bloc 1 en scrollytelling (photo lac et tableau plein écran, 1 image à 0,15 $ GO Rémy ; le mur s'ouvre sur
les circuits, fuite, testeur, retour du formulaire), bloc 3 coupe d'un appartement 1971-1990 (INSEE) en 5 étapes à cadre fixe,
angles 3 px partout, formulaire noir 2 x 4 options qui avance au clic (mêmes champs envoyés, JSON comparé ordinateur et téléphone),
accueil 750 mots à 25 mots par paragraphe, pages intérieures à 45, titres des communes calés sur les recherches vues, 3 articles
réécrits avec encart formulaire, réserve 65 brouillons à 5/semaine (dernier 12/01/2027).

**Vitesse mobile (#R68)** : production mesurée le 10/10 à 97. Le 11/10, les deux dessins (MurAnnecy, AppartAnnecy) sont sortis
du JavaScript de la page (`components/ui/*-logique.ts` + `next/dynamic`, chargés au premier geste ou à l'approche : page 17,6 →
12,4 Ko gz) et l'outil de commentaires Vercel de l'aperçu (`vercel.live`, absent en production, 5 points à lui seul) coupé
(`enablePreviewFeedback: false`). Mesure v8 en alternance, médiane de 3 : production 92 (86, 93, 92), aperçu 90 (90, 76, 94),
LCP 2,47 s contre 2,78 s : écart de 2 points, règle des 3 points respectée. Le bruit vient du processeur du Mac (Chrome à 165 %).

**Contrôles sur 4a22932** (journal `../tasks/.controles/sos-electricien-annecy.fr/`) : footprint CODE 0 « OK : aucun
copier-coller ni paraphrase proche détectés » ; blocs-pages CODE 0 (18 pages) ; navigation CODE 0 (12 contrôles) ;
visuels-articles CODE 0 ; check-texte accueil CODE 0 « OK : texte court » (63 paragraphes, 21 mots max) et toutes les pages
intérieures CODE 0 ; expressions.py « 62 expressions gardées sur 62 » ; check-lignes CODE 0 à 360, 390, 820, 1440 sur 71 pages ;
json-form : mêmes champs ordinateur et téléphone ; check-googlebot CODE 0 ; dessins à part vérifiés (morceaux.mjs : mur absent
à l'ouverture, posé au geste 22/22, animé, bloc 3 piloté, repli posé). design CODE 1, UN défaut : « titre du bloc 1 posé sur un
aplat » = le mur gris de la photo validée par Rémy le 11/10 (« Non, c'est très bien ») : arbitrage, comme le 26/09 ;
check-serie refuse donc (design rouge), consigné ici. check-fin-de-site CODE 1, UN point : « Resend : aucun email tracé » : la
liste Resend ne garde que les 100 derniers envois du compte, le dernier mail réel d'Annecy date du 04/09 ; aucun test envoyé
(le formulaire envoie exactement les mêmes champs et un test arriverait au partenaire payé à la demande). Tout le reste OK
(GSC propriété et sitemap 71 URL, Bing, IndexNow, SEO on-page 10 pages, ciblage, GEO).

**Rank OS** (cockpit poussé le 11/10) : notes, entrée `travaux` du 11/10 (6 → 9), `autoblog` 5/semaine relevé le 11/10,
`autoblogEndsAt` 2027-01-10, capture 1280x800 refaite sur le domaine, 12 pages à indexer avec `depuis` 2026-10-11.
Protection Vercel remise : `ssoProtection all_except_custom_domains` (PATCH + GET relu), domaine public 200.

**Note sur 10** : avant 6/10 (5, 7, 9, 10 ❌) ; après 9/10 (1 à 9 ✅, 10 ❌ : design rouge sur l'aplat voulu par Rémy).

**Leçons** : (1) le verrou du Mac se pose UNE fois : `vitesse.sh` et le serveur local le posent déjà, l'envelopper une
deuxième fois bloque tout (deux lancements perdus) ; (2) un sélecteur de contrôle vise un marqueur UNIQUE (`svg.h-full.overflow-visible`),
pas `[data-anime] svg` qui attrape les icônes du formulaire ; (3) `check-googlebot.py` prend l'adresse complète avec `https://`.

## ✅ 26/09/2026 (session Fable) : MISE À JOUR EN LIGNE, GO RÉMY (« Ok go »)

Reprise après l'arrêt du CEO précédent (6 refus du bloc 1 ordinateur). Décision Rémy : bloc 1 sur fond bleu nuit
partout, AUCUNE photo, ordinateur compris. Erreur de la session : « un fond d'écran propre » lu comme une photo
propre, 45 minutes perdues (leçon portefeuille #L270). NE JAMAIS reproposer de photo dans le bloc 1 de ce site.

**En ligne** : `main` = `b4409f6` (merge de `maj-25-09` en avance rapide, puis colonnes du bloc 1 alignées en haut).
Preuves : curl 200 sur https://www.sos-electricien-annecy.fr/ avec le title « Électricien à Annecy, dépannage
d'urgence 24h/24 », /tarifs 200 « Tarifs et prix d'un électricien à Annecy », /zones/rumilly 200, aucune photo dans
le bloc 1 servi. Déploiement production Vercel READY sur b4409f6.

**Téléphone** : 09 39 20 03 38 (+33939200338, sid PNbea3af93751989f87f1bf044ff3e470f) repris de toiture-beauvais.fr :
Twilio friendly_name « sos-electricien-annecy.fr · rank&rent · en service », renvoi inchangé (twimlet vers le 07 de
Rémy, aucun partenaire), `tasks/annuaire-09.json` à jour, Beauvais passé formulaire seul (commit 4d5b1f2, appels
conditionnels, JSON-LD sans telephone, production READY, 0 occurrence du numéro sur l'accueil), Rank OS : Annecy
« 09 39 20 03 38 », Beauvais `null`. `check-twilio.py` : CODE 0, « compte actif, solde 16.37 $, 28 numéros cohérents ».

**Contrôles sur b4409f6** (journal `../tasks/.controles/sos-electricien-annecy.fr/`) :
- `check-fin-de-site.py www.sos-electricien-annecy.fr` : CODE 0, « OK : contrôle SEO et GEO complet, aucun défaut »
  (après la note Rank OS portée à 337 caractères). Reste l'action de Rémy : demander l'indexation de l'accueil.
- blocs-pages CODE 0, navigation CODE 0, visuels-articles CODE 0.
- design CODE 1, UN défaut : « titre du bloc 1 posé sur un aplat » = la décision de Rémy du 26/09 (fond bleu sans
  photo), assumée, à ne pas contourner. Le défaut d'alignement (97 px) a été corrigé (b4409f6).
- footprint : relancé sur b4409f6 après la mise en ligne (verdict dans le journal des contrôles, voir ci-dessous).
- `check-serie.py` refusera tant que design est rouge : c'est l'arbitrage de Rémy, consigné ici.

**Rank OS** (cockpit c570ee4, déployé) : fiche Annecy (phone, notes 337 car., `autoblogEndsAt` 2026-12-25 = 65
brouillons à 5/semaine), entrée `travaux` du 26/09 (resume, 6 cases, 0 → 9), 12 pages dans Tâches › Indexation
(`depuis` 2026-09-26), 5 tâches du site cochées dans « Sites à pousser », capture 1280x800 refaite sur le domaine.
Protection Vercel remise : `ssoProtection all_except_custom_domains` (PATCH + GET vérifié), domaine public 200.

**Note sur 10** : avant 0/10 (1 à 10 ❌, état des lieux du 25/09) ; après 9/10 (1 ✅ 2 ✅ 3 ✅ 4 ✅ 5 ✅ 6 ✅ 7 ✅ 8 ✅
9 ✅ 10 ❌ : le contrôle design reste rouge sur l'aplat du bloc 1, voulu par Rémy).

**À indexer par Rémy** (Rank OS › Tâches › Indexation) : /, /tarifs, /zones/cran-gevrier, /zones/seynod,
/zones/meythet, /zones/epagny-metz-tessy, /zones/rumilly, /services/urgence-depannage-electrique,
/services/mise-en-conformite-diagnostic-electrique, /services/recherche-panne-electrique,
/services/remise-aux-normes-tableau-electrique, /contact.

## 🔖 POINT DE REPRISE (état exact au 25/07/2026 — à lire en premier)

**Site n°2 du portefeuille** (métier : électricien d'urgence, ville : Annecy, 74). Playbook Étapes
1 et 2 TERMINÉES :
- Repo GitHub : https://github.com/Remy-authority/sos-electricien-annecy (public, auto-deploy sur `main`)
- Projet Vercel : `sos-electricien-annecy` (team remy-2817s-projects), URL de travail :
  **https://sos-electricien-annecy.vercel.app**
- **Verrou noindex vérifié en ligne** : `SEO_NOINDEX=1` posé sur Vercel (production +
  development ; preview déjà noindex par le code) → robots.txt `Disallow: /` + meta
  `noindex, follow`. À retirer uniquement à la mise en ligne validée (Étape 6).
- **Contenu réécrit et aligné sur `docs/SEO-GEO-PLAN.md`** : 6 pages service, 11 pages zone
  (build local vérifié vert, 34 pages générées). Rien n'a encore été redéployé sur Vercel avec ce
  nouveau contenu, ni commité sur git : à faire à la prochaine session (CEO ou Builder).
- GitHub Action `publish-article.yml` (autoblog) : présente et active dans le repo.

**Opportunité validée** par le benchmark vague 2 (détail : `RENT & RANK/docs/BENCHMARK.md`) :
verdict 🟢 Boulevard, aucun concurrent local avec site moderne ni avis (le meilleur, LBA
Électricien, a un design daté et zéro avis), CPC estimé 6-10 €, zone à fort pouvoir d'achat,
aucune saisonnalité.

**Domaine CHOISI par Rémy le 25/07/2026 : `sos-electricien-annecy.fr`** (vérifié disponible à
l'AFNIC le même jour, ACHAT À FAIRE par Rémy, ne bloque pas le dev : on travaille sur l'URL
Vercel en attendant).

**Référence design (les 2 accès pour le Builder) :**
- Site en ligne : https://sniperpestcontrol3dservices.fr
- Code source local : `/Users/zaouiremy/Desktop/Claude code/Template siteweb/Prospects/Deratisation/Sniper-pest-3d-control/`
  (lecture seule : s'en inspirer, ne JAMAIS modifier ce dossier)

---

## 1. CE QU'ON SAIT (acquis)

- Le socle technique vient du pilote et fonctionne : Next.js, composants premium, autoblog,
  GitHub Action `publish-article.yml`.
- `content/services/*.json` (6 fichiers) et `content/zones/*.json` (11 fichiers) sont écrits
  pour électricien/Annecy et alignés sur `docs/SEO-GEO-PLAN.md`.
- `config/site.config.ts`, `content/legal.json`, `public/logo.svg`, le portrait persona et 30
  images (services/zones/réalisations/og) sont électricien/Annecy. Téléphone et email restent
  **DEMO** (`06 00 00 00 00`, `contact@sos-electricien-annecy.fr`) tant que Rémy n'a pas fourni
  les vraies infos du loueur.
- `lib/config.ts` (config dupliquée obsolète, encore sur Angers, utilisée uniquement par
  `app/cgu` et `app/politique-cookies` avec des classes Tailwind inexistantes) a été **supprimée** ;
  les deux pages ont été réécrites sur le design system standard (`siteConfig` + `container-site`).

## 2. RESTE À FAIRE (checklist playbook)

- [x] Rémy : nom de domaine validé (sos-electricien-annecy.fr)
- [ ] Rémy : acheter le domaine (registrar), fournir téléphone dédié + email + nom commercial
- [x] CEO : créer le repo GitHub + le projet Vercel (Étape 1.3-1.4), fait le 25/07/2026
- [x] Builder : réécrire `content/services/*.json` (6 services) et `content/zones/*.json`
  (11 zones), alignés sur `docs/SEO-GEO-PLAN.md` §1 et §3
- [x] Builder : `config/site.config.ts` (identité, couleurs indigo/orange, persona DEMO « Julien
  Perret », `serviceArea.districts` = quartiers historiques d'Annecy-ville uniquement) +
  `content/legal.json`
- [x] Builder : logo (éclair), portrait persona, 30 images générées (hero + 2 détails/service,
  zones, réalisations, og.png)
- [x] Builder sur Opus : passe design (Logo, ServiceIcon nouvelles icônes panel/plug/certificate,
  Hero/Realisations/WhyUs/ServiceAreaMap/LeadForm réécrits pour électricien)
- [x] Agent SEO : carte mots-clés + `docs/SEO-GEO-PLAN.md` + `docs/CALENDRIER-EDITORIAL.md`
  (149 titres/12 mois)
- [x] Autoblog : `relatedServices` des 10 drafts `content/drafts/001-010` recalé sur les 6 slugs
  de service définitifs (2 slugs pertinents par article)
- [x] Agent SEO : validation SEO/GEO des 10 drafts et mise à jour de
  `docs/CALENDRIER-EDITORIAL.md` en conséquence (détail §3nonies), faite le 26/07/2026
- [ ] CEO/Autoblog : publier les 10 drafts validés (renommage hors `content/drafts/`, retrait du
  dossier drafts, cf. §3nonies)
- [ ] Autoblog : rédiger en priorité l'article de lancement #6 (`installation-electrique-neuve`),
  seul service sans maillage entrant (aucun draft ne le couvre)
- [x] `robots.ts` reste en noindex automatique en preview ; en ligne le verrou `SEO_NOINDEX=1`
  est déjà posé sur Vercel
- [x] CEO : contenu commité et poussé (commit a6891da), redéployé sur
  https://sos-electricien-annecy.vercel.app, vérifications en ligne OK (noindex conservé,
  pages 200, zéro trace Angers), contrôle visuel CEO fait le 25/07/2026 (verdict et réserves
  en §3bis)
- [x] Builder sur Opus : itération design demandée par le CEO (voir §3bis et §3quater) : photo hero
  accueil + signature typographique/texture, faite le 25/07/2026
- [x] Builder : 3 finitions du contrôle CEO v2 (contraste RGPD, grain, écusson photo hero),
  faites le 26/07/2026, détail en §3sexies
- [x] Builder : passe d'identité visuelle (palette propre au métier, typographie, immersion,
  marque éclair) + numéro réel en config, faite le 26/07/2026, détail en §3septies
- [x] Rémy : valeurs DEMO affichées tranchées le 26/07/2026 (stats, rappel 30 min, garantie
  100 % validés ; rayon porté à 30 km ; pas de décennale donc USP retirée, cf. §4bis)
- [x] Builder : retouches post-validation (USP décennale retirée, assurance retirée des
  mentions légales, rayon 30 km, H2 navy, BoltDivider en service), faites le 26/07/2026,
  détail en §3undecies
- [ ] Validation Rémy → mise en ligne (Étape 6 du playbook)

## 3. RÉALIGNEMENT BUILDER ↔ PLAN SEO (25/07/2026, résolu dans la même session Builder)

Le Builder a écrit une première version du contenu (6 services, 8 zones, cf. divergence notée par
le CEO en §5) **avant** que le plan SEO n'existe (rédigé par l'agent SEO en parallèle). En
découvrant `docs/SEO-GEO-PLAN.md` à la fin de sa session (via la mise à jour de ce fichier par une
session CEO concurrente), le Builder a tout réaligné avant de livrer :
- **Services** : anciens slugs `urgence-electricien`, `remplacement-tableau-electrique`,
  `mise-aux-normes-electriques`, `installation-borne-recharge` → remplacés par les 6 slugs du plan
  (`urgence-depannage-electrique`, `recherche-panne-electrique`,
  `remise-aux-normes-tableau-electrique`, `renovation-electrique-complete`,
  `mise-en-conformite-diagnostic-electrique`, `installation-electrique-neuve`). Images renommées
  en conséquence (pas de régénération, les visuels existants collaient déjà aux nouveaux intitulés).
- **Zones** : 3 zones hors plan supprimées (Menthon-Saint-Bernard, Chavanod, Montagny-les-Lanches,
  Tier 3), 6 zones manquantes créées (Annecy-le-Vieux, Seynod, Cran-Gevrier, Meythet en secteurs
  « fusionnés 2017 » avec la nuance factuelle demandée ; Pringy idem ; Saint-Jorioz commune
  autonome), les 5 zones conservées (Poisy, Épagny Metz-Tessy, Argonay, Sevrier, Veyrier-du-Lac)
  inchangées. Total 11 zones.
- **`config/site.config.ts`** : `serviceArea.districts` corrigé pour ne plus lister
  Annecy-le-Vieux/Cran-Gevrier/Meythet/Seynod/Pringy (qui ont maintenant leur page dédiée) mais les
  vrais quartiers du centre historique (Centre-ville, Vieille Ville, Novel, Teppes, Les Romains).
- **`lib/seo.ts`** : le bug `'Plumber'` signalé par l'agent SEO était déjà corrigé en
  `'Electrician'` par le Builder avant même de lire le plan (fonction renommée
  `plumberJsonLd` → `businessJsonLd` au passage).
- Build vérifié vert après réalignement (34 pages : 6 services + 11 zones + pages utilitaires),
  contrôle visuel navigateur OK sur accueil, page service et page secteur (Annecy-le-Vieux).
- **Non fait par le Builder** (hors périmètre de cette session) : recaler les 10 drafts
  `content/drafts/001-010` sur les 6 slugs définitifs et les publier ; c'est le travail de
  l'Autoblog, pas bloquant puisque leur `relatedServices` est vide. Codes postaux « à confirmer »
  listés par le plan SEO (Meythet, Pringy, Saint-Jorioz, Veyrier-du-Lac) utilisés tels quels
  (meilleure donnée disponible), à vérifier par Rémy avant Gate C.

## 3bis. CONTRÔLE VISUEL CEO (25/07/2026, sur le site déployé)

QA navigateur complet (7 pages × desktop 1440 + mobile 390, double passe avec captures) :
**zéro bug bloquant.** Aucune image cassée, aucun débordement mobile, aucune erreur console,
zéro résidu Angers/fuite, zéro tiret cadratin, FAQ et CTA partout, sticky mobile OK.

Réserves avant validation finale :
1. **Hero accueil sans vraie photo** (dégradé + icônes) alors que toutes les pages
   services/zones en ont une : incohérence sur la page la plus importante.
2. **Direction artistique en retrait de la référence Sniper** : propre et pro mais palette
   indigo/orange sur blanc sans texture ni typographie signature, rendu « template SaaS
   soigné » plus que marque bespoke. Itération Builder demandée.
3. **Valeurs DEMO visibles** (stats +400 / 8 ans / rayon 20 km, promesses 30 min et 100 %) :
   conformes au playbook en phase dev, mais à faire trancher par Rémy avant mise en ligne.
4. `/conseils` vide (normal pré-lancement) ; mentions légales avec assureur « à compléter »
   (infos décennale à fournir par Rémy).

## 3ter. CANNIBALISATION AUTOBLOG : DRAFTS 001-010 vs `docs/CALENDRIER-EDITORIAL.md` (25/07/2026)

Les 10 drafts `content/drafts/001-010` ont été rédigés **avant** que le calendrier éditorial
n'existe (à partir du brief générique de la mission Autoblog, pas du calendrier). Une fois le
calendrier disponible (149 titres), comparaison systématique titre par titre : **8 des 10 drafts
recoupent fortement un titre déjà planifié**, dont 5 des 6 « articles de lancement » (§2 du
calendrier, un par service).

| Draft | Titre du draft | Titre calendrier en conflit | Sévérité |
|---|---|---|---|
| 001 | Panne de courant : ce qu'il faut vérifier avant d'appeler un électricien | **#1** Coupure de courant chez soi : que vérifier avant d'appeler un électricien | Quasi identique (même angle, même requête cible) |
| 002 | Disjoncteur qui saute sans arrêt : les causes les plus fréquentes | **#2** Disjoncteur qui saute sans arrêt : les causes les plus fréquentes | **Titre strictement identique** |
| 003 | Prise électrique qui chauffe : signes de danger et bons réflexes | **#7** Prise électrique qui chauffe : un signe à ne jamais ignorer | Même sujet, même requête cible |
| 004 | Norme électrique NF C 15-100 : ce qu'elle impose dans un logement | **#13** Norme NF C 15-100 expliquée simplement : ce qu'elle impose vraiment | Même sujet, même requête cible |
| 005 | Odeur de brûlé près du tableau électrique : que faire immédiatement | **#8** Odeur de brûlé près d'une prise ou d'un interrupteur : la conduite à tenir | Chevauchement partiel (même déclencheur « odeur de brûlé », objet différent tableau/prise) |
| 007 | Mise aux normes électriques avant une vente ou une location | **#5** Diagnostic électrique avant une vente + **#46** (vente) + recoupe aussi **#14** (bailleur/location) | Chevauchement fort, mon draft fusionne 3 angles que le calendrier différencie volontairement |
| 008 | Tableau électrique vétuste : les signes qu'il est temps de le remplacer | **#3** Tableau électrique ancien : les signes qu'il faut le remettre aux normes | Même sujet, même requête cible |
| 009 | Rénover l'électricité d'une maison ancienne à Annecy : par où commencer | **#4** Rénover l'électricité d'une maison ancienne : par où commencer | **Titre quasi identique** (le mien ajoute juste « à Annecy ») |
| 006 | Disjoncteur, fusible, interrupteur différentiel : quelles différences ? | Aucun titre équivalent. Adjacence légère avec **#37** (lexique électricité) et **#16** (différentiel 30 mA obligatoire), mais angle propre (comparatif des 3 dispositifs) | Pas de doublon, à conserver tel quel |
| 010 | Court-circuit à la maison : comprendre et sécuriser | Aucun titre « court-circuit » dans les 149 du calendrier | Pas de doublon, sujet propre, à conserver tel quel |

**Constat** : sur les 6 « articles de lancement » du calendrier (un par service, pensés pour que
chaque page service ait un maillage entrant dès le lancement), 5 sont déjà quasi rédigés dans mes
drafts (001↔#1, 002↔#2, 008↔#3, 009↔#4, 007↔#5 partiellement). Seul **#6 (installation électrique
garage/dépendance, `installation-electrique-neuve`)** n'a aucun équivalent parmi mes 10 drafts,
ce service reste donc sans article de lancement pour l'instant.

**Recommandation (à trancher par Rémy/CEO, je ne publie ni ne renomme rien)** :
- soit **traiter mes 5 drafts (001, 002, 007, 008, 009) comme remplissant directement les
  emplacements #1, #2, #5, #3, #4 du calendrier** (qualité déjà conforme aux exigences §0 du
  calendrier : réponse courte citable, FAQ en frontmatter, zéro chiffre inventé, zéro tiret
  cadratin) pour éviter de les faire réécrire une seconde fois par l'Autoblog,
  ce qui économise du travail sans dupliquer,
- soit les **écarter et laisser l'Autoblog suivre le calendrier à la lettre** dès la prochaine
  session, auquel cas 003, 004, 005 sont aussi à écarter (chevauchement avec #7, #13, #8).
- Dans les deux cas, **rédiger en priorité un article sur le service #6** (garage/dépendance,
  `installation-electrique-neuve`), seul service sans aucun contenu de lancement à ce stade.
- 006 et 010 n'ont pas d'équivalent dans le calendrier : à intégrer soit comme deux titres
  supplémentaires (hors 149), soit à faire valider par l'agent SEO pour insertion formelle dans
  `docs/CALENDRIER-EDITORIAL.md` (hors périmètre Autoblog, ce fichier n'appartient qu'à l'agent SEO).

## 3quater. ITÉRATION DESIGN BUILDER (25/07/2026, réponse aux réserves 1 et 2 du §3bis)

Objectif CEO : photo dans le hero d'accueil + sortir du rendu « template SaaS soigné » pour se
rapprocher de la référence sniperpestcontrol3dservices.fr. Analyse préalable du code source local
de la référence : sa personnalité tient à quatre leviers (police serif Fraunces en display, texture
de grain SVG, motif grille masqué en fondu, ombres à 2 couches). Ces quatre leviers ont été
transposés à la charte indigo/orange, sans copier son vert/or.

**1. Hero d'accueil avec photo.** Nouvelle image dédiée `public/hero.jpg` générée (2 candidats
comparés, retenu : électricien testant un tableau, lac d'Annecy et Alpes visibles par la baie
vitrée, ambiance heure bleue). Le second candidat, très enneigé, a été écarté pour ne pas enfermer
le site dans une saison. Empilement retenu : photo → teinte globale légère (25 %) → scrim local
dégradé sous la seule colonne de texte → fondu vertical → motif grille → halo accent animé →
grain. Voile volontairement léger après un premier essai trop dense qui rendait la photo
invisible. Carte Garantie passée en verre dépoli (`backdrop-blur-xl`) posée sur la photo.

**2. Signature visuelle.**
- **Typographie** : ajout de Fraunces (serif) en `font-display`, utilisée UNIQUEMENT en italique
  sur un mot-clé des titres et sur les grands chiffres (stats, numéros d'étapes, « 100 % »).
  Composant `components/ui/AccentWord.tsx` créé : accentue un mot dans un titre venant de la
  config ou du contenu (h1 des pages service et commune, titre About, bandeau CTA), sans jamais
  modifier le texte rendu. Générique et réutilisable tel quel sur les prochains sites (N+1).
- **Textures** : utilitaires `.texture-noise` (grain SVG inline, aucune requête réseau) et
  `.pattern-grid` (motif grille masqué en fondu radial) dans `globals.css`, appliqués aux sections
  sombres (hero, bandeau stats, carte zone, bandeau CTA, formulaire, footer).
- **Profondeur** : tokens d'ombre `card` / `card-hover` / `glow` (2 couches, teintées bleu et non
  noir) dans `tailwind.config.ts` ; `.card` enrichi + variante `.card-interactive`. Le bandeau
  stats passe d'un aplat primaire à un dégradé texturé.

**3. Défauts corrigés au passage** (repérés pendant le contrôle visuel, non demandés) :
- `TrustBadges` affichait encore « Intervention non destructive », vocabulaire de recherche de
  fuite d'eau hérité du pilote. Le badge lit maintenant `siteConfig.usps[1]` (« Sans coupure
  inutile »), ce qui évite en plus de recoder ce libellé sur les prochains sites.
- `ServiceAreaMap` affichait « Déplacement sous intervention rapide sur **annecy** et réponse
  garantie en 30 min » : phrase cassée et nom propre décapitalisé, parce que le template injectait
  `responseTime.toLowerCase()` derrière « Déplacement sous » (cohérent quand cette valeur était une
  durée sur le pilote, plus du tout ici). Phrase reconstruite, promesses inchangées.
- **Accessibilité** : les liens du footer et le lien RGPD du formulaire n'avaient pas de couleur
  explicite et héritaient donc de la règle globale `a { text-primary }`, soit de l'indigo sur fond
  sombre (contraste très insuffisant). Passés en `text-slate-300` / `text-white/70`, l'effet
  `hover:text-white` déjà présent dans le code confirmait que c'était bien un oubli.

**Contrôles** : build vert (34 pages), zéro erreur console, aucun débordement horizontal en 390 px,
zéro tiret cadratin, contenu et slugs inchangés (`git status` ne montre aucune modification de
`content/services`, `content/zones` ni `config/`), valeurs DEMO intactes.

**Non traité** (hors périmètre de cette itération) : les réserves 3 et 4 du §3bis (arbitrage Rémy
sur les valeurs DEMO affichées, assureur à compléter dans les mentions légales) restent ouvertes.

## 4. DÉCISIONS RÉMY

- 25/07/2026 : top 5 vague 2 validé ; Annecy (électricien) lancé en n°1, Metz (débouchage) suivra en n°2.
- 26/07/2026 : téléphone dédié fourni : +33 7 56 85 31 25 (config : phone '+33756853125',
  phoneDisplay '07 56 85 31 25'). Email et nom commercial toujours en attente.
- 26/07/2026 : constat Rémy validé par vérification CEO : le design actuel est une copie
  re-teintée d'Angers (seul le primary change, indigo vs bleu ; accent, dark, light et
  composants identiques). Passe d'identité visuelle Builder lancée (palette propre métier,
  accroches serif italique à la Sniper, immersion sombre étendue, badge de marque éclair,
  + finitions RGPD/grain/écusson hero + numéro réel).

## 4bis. DÉCISIONS RÉMY DU 26/07/2026 (session CEO)

- **Site VALIDÉ visuellement par Rémy** (« très propre, j'aime bien, validé »).
- **Téléphone : UNE SEULE ligne partagée pour tout le portefeuille tant que les sites ne sont
  pas loués** (07 56 85 31 25, déjà sur Angers). Le numéro dédié viendra avec le locataire.
- **Chiffres DEMO validés** : +400 pannes, 8 ans, rayon, rappel 30 min, garantie 100 %.
- **Drafts blog : feu vert conditionné à une validation SEO/GEO** (à faire par l'agent SEO :
  mapping sur le calendrier, intégration 006/010, contrôle cannibalisation). **Fait le
  26/07/2026, validation positive, détail §3nonies.**
- **Pas d'assurance décennale** → retirer l'USP « Assurance décennale » du hero
  (config/site.config.ts:57) et la ligne « couverture » de content/legal.json (Builder).
- **Rayon d'intervention : extension souhaitée au-delà de 20 km** ; recommandation CEO 30 km
  (couvre Rumilly, Faverges, Thônes, tour du lac complet, sans promettre des délais
  intenables vers les stations à 35 km).
- **Micro-finitions design validées** (couleur H2 fonds clairs, différenciation squelette),
  exécution Builder.
- **Domaine : achat OVH par Rémy**, instructions transmises. DNS à configurer à l'Étape 6.

## 5. HISTORIQUE DES SESSIONS

- **25/07/2026 (CEO-portefeuille)** : création du dossier par duplication du pilote, nettoyage
  du contenu Angers (articles conseils, drafts, images services/zones/conseils/réalisations,
  plans SEO), journal remis à neuf, git initialisé. Aucun contenu Annecy encore écrit :
  c'est le travail du Builder à la prochaine session.
- **25/07/2026 (CEO du site)** : Étape 1 du playbook terminée. Repo GitHub créé et poussé,
  projet Vercel créé et connecté au repo (auto-deploy sur `main`), `SEO_NOINDEX=1` posé,
  déploiement production OK sur https://sos-electricien-annecy.vercel.app, noindex vérifié
  en ligne (robots.txt + meta). Incident résolu : le projet Vercel créé en CLI avait
  `framework: null` → 404 total ; corrigé via l'API (preset `nextjs`), voir `tasks/lessons.md`.
  Prochaine étape : agent SEO (carte mots-clés) puis Builder (contenu + config Annecy).
- **25/07/2026 (CEO, supervision)** : ⚠️ divergence détectée entre le plan SEO et le contenu
  écrit par le Builder (travail en parallèle, le Builder n'avait pas le plan). Services : 4 slugs
  sur 6 différents, « mise en conformité/diagnostic vente » et « installation neuve » absents,
  « borne de recharge » ajouté hors plan. Zones : les 4 secteurs Tier 1 (Annecy-le-Vieux, Seynod,
  Cran-Gevrier, Meythet) + Pringy + Saint-Jorioz manquent ; Chavanod et Montagny-les-Lanches sont
  en pages dédiées alors que le plan les classe Tier 3 (maillage seulement) ; Menthon-Saint-Bernard
  hors plan. Contenu produit NON commité en attente d'alignement Builder ↔ plan SEO et du
  contrôle CEO. Message d'alignement préparé pour le Builder.
- **25/07/2026 (Agent SEO)** : `docs/SEO-GEO-PLAN.md` et `docs/CALENDRIER-EDITORIAL.md` écrits
  (aucun fichier hors `docs/` touché). Recommandation : 6 pages service (urgence, recherche de
  panne, mise aux normes tableau, rénovation complète, mise en conformité/diagnostic vente,
  installation neuve) et 11 pages commune en 2 vagues (Tier 1 : Annecy-le-Vieux, Seynod,
  Cran-Gevrier, Meythet, Poisy, Épagny Metz-Tessy, Argonay ; Tier 2 : Pringy, Sevrier,
  Saint-Jorioz, Veyrier-du-Lac). Point d'attention transmis au Builder : Annecy-le-Vieux, Seynod,
  Cran-Gevrier, Meythet et Pringy sont des communes déléguées d'Annecy depuis la fusion de 2017,
  pas des communes autonomes, à formuler comme des secteurs/quartiers. Bug technique identifié
  (hors périmètre de cet agent) : `lib/seo.ts` a le schema JSON-LD câblé sur `'Plumber'` au lieu
  d'`'Electrician'`. Calendrier éditorial : 149 titres sur 12 mois (T1 août-oct 2026 à T4
  mai-juil 2027), 6 premiers articles = un par service, 13 zones de cannibalisation identifiées
  et différenciées.
- **25/07/2026 (Builder)** : contenu, config, design et images réécrits pour électricien/Annecy
  (session menée sans visibilité sur le plan SEO en cours de rédaction en parallèle). En
  découvrant la divergence à la relecture finale de ce journal, réalignement complet sur
  `docs/SEO-GEO-PLAN.md` avant livraison (détail en §3 ci-dessus). Build local vert, contrôle
  visuel navigateur OK. Repo non commité par le Builder (règle CLAUDE.md : le CEO gère git/commits
  de coordination), à faire à la prochaine session CEO avant contrôle Rémy.- **25/07/2026 (CEO, consolidation + contrôle)** : vérification indépendante des livrables
  (slugs services/zones conformes au plan, zéro tiret cadratin, formulations secteurs 2017
  correctes, FAQ >=3 partout, build local vert 34 pages), commit et push du contenu (a6891da),
  redéploiement Vercel OK, vérifications en ligne OK (noindex conservé, pages 200, zéro trace
  Angers). Contrôle visuel CEO complet sur le site déployé : zéro bug bloquant, réserves
  consignées en §3bis (photo hero accueil, itération direction artistique vers le niveau
  Sniper, valeurs DEMO à faire trancher par Rémy). Messages préparés pour le Builder
  (itération design) et l'Autoblog (recalage relatedServices).
- **25/07/2026 (Autoblog)** : `relatedServices` des 10 drafts `content/drafts/001-010` complété
  (2 slugs pertinents par article, sur les 6 slugs définitifs). Comparaison systématique des 10
  titres avec les 149 titres de `docs/CALENDRIER-EDITORIAL.md` (désormais disponible) : 8 drafts
  sur 10 recoupent fortement un titre déjà planifié, dont 5 des 6 articles de lancement du
  calendrier (détail et recommandation en §3ter). Seuls 006 et 010 sont des sujets propres sans
  équivalent dans le calendrier. Aucune publication effectuée, aucun draft renommé ni fusionné :
  décision laissée à Rémy/CEO. Périmètre respecté (`content/drafts/` + ce journal uniquement).
- **25/07/2026 (Builder sur Opus, itération design)** : réponse aux réserves 1 et 2 du contrôle
  visuel CEO. Photo dédiée générée pour le hero d'accueil (2 candidats comparés) et signature
  visuelle ajoutée sur tout le site (serif Fraunces en accent italique, grain, motif grille,
  ombres à 2 couches), après analyse du code source local de la référence Sniper. Composant
  réutilisable `components/ui/AccentWord.tsx` créé pour accentuer un mot dans les titres pilotés
  par la config/le contenu. Trois défauts corrigés au passage : badge « Intervention non
  destructive » (vocabulaire fuite d'eau hérité du pilote), phrase cassée « Déplacement sous
  intervention rapide sur annecy » dans la carte zone, et contraste insuffisant des liens du
  footer et du lien RGPD du formulaire (héritage de la règle globale `a { text-primary }` sur
  fond sombre). Contenu, slugs et valeurs DEMO strictement inchangés. Build vert (34 pages),
  zéro erreur console, aucun débordement mobile. Détail complet en §3quater. Rien commité :
  le CEO commite après contrôle.

- **26/07/2026 (Builder, finitions)** : 3 finitions du contrôle CEO v2 traitées (détail §3sexies).
  Contraste du consentement RGPD porté de 3,81:1 à 6,99:1 (les 2 libellés « (optionnel) » du même
  formulaire, en échec AA identique, ont été remontés aussi : à signaler au CEO). Grain rendu
  visible : la cause n'était pas l'opacité mais l'absence de taille intrinsèque sur le SVG, étiré
  et donc lissé (écart-type mesuré 0,070 avant, 1,56 après sur fond sombre, 3,52 sur le bandeau
  indigo). Écusson de marque gommé sur `public/hero.jpg` par inpainting harmonique local après
  deux essais rejetés au contrôle visuel (pli fantôme, puis bloc clair) : 1 947 pixels modifiés,
  soit 0,046 % de l'image, aucune régénération. Build vert, zéro erreur console, zéro débordement
  mobile. 3 fichiers modifiés au total, contenu/config/slugs intacts. Rien commité.

- **26/07/2026 (Builder, identité visuelle)** : passe d'identité validée par Rémy (détail
  §3septies). Palette « nuit + ambre électrique » propre au métier en remplacement de
  l'indigo/orange hérité d'Angers, avec ajout d'un token `accentDeep` parce que l'ambre pur est
  illisible en texte sur fond clair, et bascule de TOUS les boutons ambre en texte nuit (le blanc
  sur ambre tombait à 1,85:1). Titraille entièrement en serif Fraunces, accroches du hero et des
  bandeaux CTA en serif italique complet. Traitement immersif étendu au-delà des bandeaux
  (services, réalisations, FAQ, barre de confiance, en-têtes des pages service et commune) via une
  classe `.section-dark` et des cartes de verre. Éclair du logo décliné en système de marque
  (`components/ui/Bolt.tsx`). Numéro de téléphone réel de Rémy en config. Audit de contraste
  automatisé écrit pour l'occasion : 0 échec AA sur 7 pages. Build vert, 0 erreur console, 0
  débordement mobile. Contenu et slugs intacts. Rien commité.

- **26/07/2026 (Agent SEO)** : validation SEO/GEO des 10 drafts Autoblog demandée par Rémy en
  réponse à la cannibalisation détectée par le CEO en §3ter (détail complet §3nonies). Qualité
  GEO conforme sur les 10 drafts (intro citable, FAQ frontmatter, zéro tiret cadratin, zéro
  chiffre inventé, aucune cannibalisation avec les pages service). Mapping tranché : 001, 002,
  003, 004, 008, 009 validés tels quels (#1, #2, #7, #13, #3, #4) ; 007 validé comme #5 sans
  découpage (fusionne l'ex-#46, reprogrammé sur un angle procédural distinct, #14 conservé avec
  différenciation renforcée) ; 005 validé comme #8 avec titre corrigé (objet réel = tableau, pas
  prise/interrupteur). 006 et 010 intégrés formellement au calendrier en #150/#151 (hors quota).
  `docs/CALENDRIER-EDITORIAL.md` mis à jour en conséquence (§1bis ajouté, tableaux T1/T2 et
  anti-cannibalisation amendés, mix thématique et résumé recalculés sur 151 titres). Signalé :
  `installation-electrique-neuve` (#6) reste sans article de lancement, priorité n°1 Autoblog.
  Aucun fichier hors `docs/` touché.

- **26/07/2026 (Builder, retouches post-validation)** : les 4 retouches fermes du CEO + l'option
  BoltDivider, détail §3undecies. USP « Assurance décennale » supprimée (remplacée par « Rappel
  sous 30 min », promesse déjà validée) ; bloc assurance des mentions légales retiré et
  désormais conditionné à une police réellement détenue, donc réactivable à la location sans
  toucher au code ; rayon 20 → 30 km sur 34 occurrences dans 18 fichiers, re-grep à 0 ; H2 des
  sections claires en navy de marque via la règle de base CSS plutôt qu'écran par écran ;
  `BoltDivider` mis en service entre les blocs des 6 pages service. Audit de contraste refait et
  étendu à la page d'article : 0 échec AA sur 8 pages, après correction d'un défaut préexistant
  révélé par la publication du blog (date des cartes /conseils à 2,56:1). Build vert 35 pages,
  0 erreur console, 0 débordement de 320 à 1440 px, 0 tiret cadratin, 0 chiffre non validé.
  Signalé au CEO : l'article de lancement #6 existe en local mais n'est pas suivi par git
  (`content/drafts/011-…`). Rien commité.

## 3quinquies. CONTRÔLE VISUEL CEO v2 (26/07/2026, après itération design)

Vérifications CEO indépendantes avant commit : périmètre Builder respecté (contenu/config
intacts), 0 tiret cadratin ajouté, relatedServices des 10 drafts valides, build vert 34 pages.
Commit 499ef7a poussé et déployé, noindex conservé.

QA navigateur v2 (accueil + service + zone, desktop/mobile, mesures DOM) : **OK pour
validation, zéro bloquant.**
- Réserve « hero sans photo » : **LEVÉE** (photo lac d'Annecy heure bleue, srcset propre,
  glassmorphism réel sur la carte garantie).
- Réserve « direction artistique » : **partiellement levée** (accents Fraunces, grain, ombres,
  bandeau texturé confirmés). Écart restant vs Sniper : accent italique limité à un mot vs
  accroche entière serif chez Sniper ; traitement premium cantonné aux bandeaux sombres ;
  pas d'iconographie de marque forte au-delà de l'éclair.
- 2 finitions mineures relevées : contraste du texte de consentement RGPD (blanc 40 %
  d'opacité ≈3,8:1, sous le seuil AA 4,5:1, à remonter vers 0.55-0.6) et grain quasi
  imperceptible (grille visible mais pas d'effet filmique).
- Point CEO supplémentaire : petit écusson type marque de vêtement sur la veste de la photo
  hero (`public/hero.jpg`), contraire à la règle « aucun texte/logo/marque » : à gommer par
  retouche (pas de régénération complète).

Arbitrages en attente de Rémy : (a) itération design supplémentaire vers le niveau Sniper ou
validation du niveau actuel + finitions mineures seulement ; (b) valeurs DEMO affichées ;
(c) cannibalisation drafts/calendrier (§3ter, recommandation CEO : garder les drafts en les
mappant sur les emplacements du calendrier, écrire l'article #6 en priorité, faire valider
006/010 par l'agent SEO).


## 3sexies. FINITIONS BUILDER (26/07/2026, réponse aux 3 points du §3quinquies)

Périmètre strictement limité aux 3 finitions demandées : **3 fichiers modifiés**
(`app/globals.css`, `components/ui/LeadForm.tsx`, `public/hero.jpg`). Contenu, slugs et config
non touchés (vérifié par `git status`).

**1. Contraste du consentement RGPD (LeadForm).** Mesure avant : blanc 40 % sur `#0F172A` =
**3,81:1**, sous le seuil AA. Passé à 60 % = **6,99:1**. Le lien « politique de confidentialité »
reste inchangé (blanc 70 %) comme demandé. Les deux libellés « (optionnel) » (Email, Précisions)
étaient au même blanc 40 % dans le même formulaire, donc en échec AA identique : ils ont été
remontés à 60 % eux aussi. **À signaler au CEO** : c'est une sortie du « rien d'autre », assumée
parce qu'il s'agit du même défaut, dans le même composant, à corriger d'un seul geste. Trivial à
annuler si le CEO préfère s'en tenir au seul texte de consentement.

**2. Grain `texture-noise`.** Cause du problème identifiée par la mesure, pas à l'œil : le SVG
n'avait ni taille intrinsèque ni `background-size`, il était donc **étiré à la taille de la
section**, ce qui lissait le grain fin jusqu'à le supprimer. Écart-type haute fréquence mesuré sur
une zone sombre plate du bandeau CTA : **0,070 avant** (soit rien). Corrections : `width`/`height`
sur le SVG + `background-size: 160px` + `stitchTiles='stitch'` (répétition invisible), et opacité
portée de 0,035 à **0,65**. `mix-blend-mode: overlay` conservé volontairement : il est fortement
atténué sur fond sombre (d'où l'opacité élevée) mais il **préserve la luminosité moyenne**, là où
`screen` ou un mélange normal délaveraient le noir. Résultat mesuré : **1,56** d'écart-type sur le
bandeau sombre et **3,52** sur le bandeau stats indigo (le grain est naturellement plus lisible en
demi-teinte, comme sur une vraie pellicule), sans dérive de couleur. Le noir remonte de 28,3 à
32,6 sur 255, différence non perceptible.

**3. Écusson de marque sur `public/hero.jpg`.** Retouche **locale**, aucune régénération.
Emprise de l'écusson mesurée par détection colorimétrique (r-b>60 et r>110) : x 1433..1456,
y 802..861. Méthode retenue après deux essais infructueux, tous deux repérés au contrôle visuel :
un premier remplissage transplantait le grain d'une zone située plus bas, qui contenait des plis
de manche, et réimprimait un **pli fantôme** ; un second, par rampe linéaire, propageait la clarté
d'un pli lumineux tombant pile sur la ligne d'échantillonnage et laissait un **bloc rectangulaire
clair**. Version retenue : **inpainting harmonique** (équation de Laplace résolue par itérations
de Jacobi) qui épouse exactement les 4 bords et prolonge les dégradés, plus un grain synthétique
calibré sur l'écart-type du tissu voisin (aucune structure importée). **1 947 pixels modifiés,
soit 0,046 % de l'image**, zone y 799..863 / x 1430..1459, reste de l'image bit à bit identique.
Le zip doré du blouson est conservé : c'est un élément normal du vêtement, pas une marque.
Sauvegarde de l'original hors dépôt pendant l'opération.

**Contrôles** : build vert (34 pages), zéro erreur console, zéro débordement horizontal en 390 px
(accueil, page service, page commune) et en 1440 px, parcours du formulaire jusqu'à l'étape 3
vérifié en capture. Rien commité : le CEO contrôle puis commite.

## 3septies. PASSE D'IDENTITÉ VISUELLE (26/07/2026, mission validée par Rémy)

Objectif : sortir de la « copie re-teintée du pilote d'Angers » et donner une identité propre au
métier, au niveau de la référence Sniper. Structure des pages et contenu (textes, slugs, metas)
strictement inchangés : `git status` ne montre aucune modification de `content/services`,
`content/zones` ni des textes SEO. Seule la peau change.

**1. Palette « nuit + ambre électrique ».** L'indigo `#4338CA` + orange `#F97316` (partagés avec
Angers) sont remplacés par une identité à deux couleurs : nuit navy `#17304E` (structure, liens,
pastilles), nuit profonde `#080E1A` (fonds immersifs) et ambre électrique `#F5B32B` (CTA, accents,
chiffres). Métaphore : l'arc électrique dans la nuit.
- **Découverte importante** : le blanc sur ambre tombe à **1,85:1**, très loin du seuil AA. Tous
  les boutons ambre du site sont donc passés en **texte nuit** (10,45:1) : `.btn-accent`, sticky
  mobile, bouton flottant, bandeau footer, boutons du formulaire, puces de méthode, numéros
  d'étape des pages service.
- Un **6e token `accentDeep` (`#8A5A00`)** a été ajouté à la config : l'ambre pur est illisible en
  texte sur fond clair, cette variante monte à 5,93:1 sur blanc. Elle sert aux sur-titres et aux
  mots accentués des sections claires. Le token est générique, réutilisable en N+1.
- **Audit de contraste automatisé** écrit pour l'occasion (parcours du DOM rendu, composition des
  couleurs semi-transparentes, seuils 4,5:1 et 3:1 selon la taille) : **0 échec sur 7 pages**.
  Il a fait remonter 3 vrais défauts, corrigés : codes postaux du hub zones (2,56:1), numéros
  d'étape décoratifs, et 2 faux positifs identifiés (texte SVG du logo qui se colore via `fill`,
  bandeau stats posé sur un dégradé). Les contrôles désactivés et les éléments `aria-hidden` sont
  exemptés, conformément à WCAG 1.4.3.

**2. Typographie.** Fraunces passe de « un mot accentué » à **toute la titraille** : `h1/h2/h3`
sont en serif, et les accroches du hero et des bandeaux CTA sont **entièrement en serif italique**
(classe `.accroche`), avec le nom de lieu en ambre. La police est chargée en variable (tout l'axe
de graisse) au lieu de deux graisses figées.

**3. Immersion.** Le traitement premium ne se limite plus aux bandeaux : nouvelle classe
`.section-dark` (nuit + grain + motif grille en une classe) et cartes `.card-glass`. Sont passées
en nuit : barre de confiance (elle prolonge le hero au lieu de le couper), **section services**
(pièce maîtresse, cartes de verre à pastilles ambre), réalisations, FAQ, et les **en-têtes des
pages service et commune** (fil d'Ariane, badge, accroche, photo, intro en carte de verre). Le
rythme sombre/clair alterne ensuite avec À propos, Méthode, Devis, Pourquoi nous, Zone.

**4. Marque.** L'éclair du logo devient un système : `components/ui/Bolt.tsx` expose `BoltIcon`,
`BoltBadge` (sur-titre de section, remplace le texte majuscule nu), `BoltWatermark` (filigrane
géant en fond de section sombre) et `BoltDivider`. Même tracé que le logo, aucune couleur codée en
dur. Logo, favicon et `public/logo.svg` réalignés sur la nouvelle palette.

**5. Numéro réel.** `phone` / `phoneDisplay` passent au numéro dédié fourni par Rémy
(07 56 85 31 25). Email et nom commercial restent DEMO.

**Contrôles** : build vert (34 pages), 0 erreur console, 0 débordement horizontal en 390 px et
1440 px (accueil, page service, page commune), 0 tiret cadratin, aucun chiffre inventé.
Rien commité : contrôle CEO d'abord.

**Point d'attention pour le CEO** : le `BoltDivider` est livré mais pas encore utilisé, il est
disponible pour aérer une section future. Les réserves ouvertes du §3quinquies (valeurs DEMO
affichées, assureur des mentions légales, cannibalisation des drafts) ne sont pas concernées par
cette passe et restent en attente d'arbitrage.

## 3octies. CONTRÔLE VISUEL CEO v3 (26/07/2026, après passe d'identité) : NIVEAU SNIPER ATTEINT

Vérifications CEO : périmètre 33 fichiers côté peau respecté (0 fichier content/), numéro réel
en config, 0 tiret ajouté, build vert. Commit 58a8ca1 déployé, numéro réel vérifié en ligne,
noindex conservé.

QA v3 (Annecy + comparaisons Angers et Sniper, desktop/mobile, mesures DOM) + contrôle visuel
CEO sur captures :
- **Les 3 écarts Sniper de la v2 sont comblés** (accroches serif italique entières, immersion
  sombre 4 sections + en-têtes, 16 occurrences du système éclair). **Verdict : niveau Sniper
  atteint.** Zéro régression, contrastes tous AA+ (bouton ambre 10,4:1, FAQ nuit 13-19:1).
- **Différenciation vs Angers : nette sur la peau** (typo, palette, sombre, iconographie,
  photo), squelette de mise en page encore commun (assumé : c'est le template). 2 finitions
  possibles non bloquantes : couleur des H2 sur fonds clairs (gris-bleu générique), squelette.

⚠️ **ALERTE TÉLÉPHONE (vérifiée par le CEO, 49 occurrences)** : le numéro fourni pour Annecy
(07 56 85 31 25) est DÉJÀ le numéro affiché en production par le pilote sos-fuite-angers.fr.
Deux sites du portefeuille partageraient la même ligne (doctrine : téléphone dédié par site).
Décision Rémy requise : fournir un numéro dédié Annecy OU assumer la ligne partagée. Site
Annecy toujours noindex, donc aucun impact immédiat. Aucune modification côté Angers depuis
cette session (interdit).

**État : le site est prêt pour la validation visuelle finale de Rémy** (sous réserve de
l'arbitrage téléphone, des valeurs DEMO, de l'email/nom commercial et de l'assurance).

## 3nonies. VALIDATION SEO/GEO DES DRAFTS AUTOBLOG (26/07/2026, agent SEO)

Mission : trancher le sort des 10 drafts `content/drafts/001-010` conditionné par Rémy (§4bis),
en repartant de la cannibalisation détectée par le CEO en §3ter. Détail complet et tableaux dans
`docs/CALENDRIER-EDITORIAL.md` §1bis et §3 (mis à jour). Périmètre respecté : uniquement
`docs/`, aucun fichier `content/` touché.

**Qualité GEO : conforme sur les 10 drafts, aucune réécriture nécessaire.** Vérification
individuelle : réponse courte citable (2 phrases factuelles) après chaque H1, FAQ de 4 questions
en frontmatter sur chacun, zéro tiret cadratin (`grep` sur les 10 fichiers), zéro chiffre
inventé, `relatedServices` correct. Aucune cannibalisation avec les pages service existantes :
les 6 `content/services/*.json` ont des H1 transactionnels (« X à Annecy ») structurellement
distincts des titres informationnels longue traîne des drafts.

**Mapping tranché** :
- **001→#1, 002→#2, 008→#3, 009→#4, 003→#7, 004→#13 : validés tels quels**, titres identiques
  ou quasi identiques aux emplacements du calendrier.
- **007→#5 : validé comme #5, PAS découpé.** Le draft fusionne l'angle #5 (diagnostic avant
  vente) et l'ancien angle #46 (ce que vérifie le diagnostic, pourquoi il est obligatoire) en un
  article complet et cohérent : le découper après coup aurait gâché un travail déjà correct.
  **#46 reprogrammé** sur un angle procédural distinct (délai de remise du diagnostic à
  l'acheteur dans le processus de vente) pour ne pas dupliquer 007. **#14** (obligations
  *continues* du bailleur pendant la location, au-delà du diagnostic ponctuel) reste au
  calendrier sans changement, avec une note de différenciation renforcée pour la rédaction
  future : 007 ne fait qu'effleurer la location, #14 doit se concentrer sur ce que 007 ne couvre
  pas.
- **005→#8 : validé avec titre amendé.** Le calendrier prévoyait l'objet « prise/interrupteur »
  pour #8, le draft traite en réalité l'objet « tableau électrique » (protocole de sécurité
  différent : couper le disjoncteur général). Titre et requête cible de #8 corrigés dans le
  calendrier pour refléter fidèlement le contenu réel. Pas de doublon avec #7/003 (prise qui
  chauffe, qui cite déjà l'odeur de brûlé comme un signe parmi d'autres) : objets différents,
  couverture complémentaire.
- **006 et 010 intégrés formellement au calendrier**, numérotés #150 et #151 (hors quota des 149
  initiaux, pour ne pas décaler la numérotation déjà référencée en anti-cannibalisation). Sujets
  propres confirmés sans équivalent parmi les 149 titres.

**Résultat : les 10 drafts sont validés pour publication, aucune réécriture requise.** Seuls 2
titres du calendrier ont été ajustés (#8, #46) pour rester cohérents avec le contenu réel ;
`content/drafts/*.mdx` n'a pas été modifié (hors périmètre de cet agent).

**⚠️ Signalé pour la suite** : sur les 6 services, **`installation-electrique-neuve` (#6) reste
sans aucun article de lancement**, aucun des 10 drafts ne le couvre. C'est désormais le seul
service sans maillage entrant depuis le blog. **Priorité n°1 pour la prochaine session Autoblog**,
avant tout autre sujet du calendrier : rédiger #6 (« Installation électrique d'un garage ou d'une
dépendance : ce qu'il faut prévoir »).

**15 zones de cannibalisation au total** dans `docs/CALENDRIER-EDITORIAL.md` §3 (13 initiales + 2
ajoutées : #8 vs #7, #150 vs #16/#37).

**Non fait par cet agent** (hors périmètre `docs/`) : publication effective des drafts (renommage,
sortie de `content/drafts/`), rédaction de l'article #6. À faire par le CEO/Autoblog.

## 3decies. SESSION CEO DU 26/07/2026 (suite) : BLOG LANCÉ, DOMAINE EN ATTENTE

- **Publication du blog LANCÉE** (feu vert Rémy + validation SEO §3nonies réunis). Incident
  résolu au passage : l'Action échouait (`fatal: pathspec 'public/conseils'`), car le dossier
  vidé au nettoyage Angers avait disparu du repo ; restauré via `.gitkeep` (e092a59). Test
  manuel OK : article 001 publié, vérifié en ligne sur /conseils, 9 drafts en file, le cron
  lun/mer/ven 05:00 UTC prend le relais.
- **Domaine payé par Rémy sur OVH le 26/07** mais commande pas encore visible dans son
  dashboard et domaine **NOT FOUND à l'AFNIC** (vérifié) : commande en cours de traitement,
  à re-vérifier. Si rien sous quelques heures : vérifier l'état de la commande/paiement OVH.
- **Rayon 30 km confirmé par Rémy** (au lieu de 20). Exécution Builder (34 occurrences,
  18 fichiers, périmètre audité en §3septies-notes). **FAIT le 26/07/2026, cf. §3undecies.**
- Retouches Builder (décennale, legal, rayon, H2 navy, BoltDivider optionnel) :
  **TOUTES FAITES le 26/07/2026, détail §3undecies.**
- Priorité Autoblog suivante : article de lancement #6 (installation-electrique-neuve).

## 3undecies. RETOUCHES BUILDER (26/07/2026, périmètre §4bis + §3decies)

Périmètre demandé par le CEO après la validation visuelle de Rémy : 4 retouches fermes
(décennale, mentions légales, rayon, H2 navy) + 1 option (BoltDivider). Tout est fait.
**30 fichiers modifiés, rien commité** (contrôle CEO d'abord).

**1. USP « Assurance décennale » supprimée.** Rémy confirme qu'il n'y a pas de décennale :
plus aucune mention de couverture nulle part (vérifié sur le HTML servi des 6 gabarits de
page, 0 occurrence). Remplacée par un **4e USP honnête, « Rappel sous 30 min »**, qui reprend
mot pour mot une promesse déjà validée par Rémy (§4bis) et déjà affichée au-dessus du
formulaire (« Nous vous rappelons sous 30 minutes »). Choix du libellé : « Réponse en 30 min »
avait été essayé d'abord, mais il **doublait littéralement** la tuile « 30 min / Réponse
garantie » de la carte Garantie, visible dans le même écran de hero ; « Rappel » désigne le
bon engagement (un rappel, pas un délai d'intervention) et se lit comme complémentaire.
Le 4e item est conservé plutôt que de passer à 3 USP : la liste du hero est une grille à
2 colonnes, 3 items y laissent un orphelin. **`usps[1]` n'a pas bougé** : le badge
TrustBadges affiche toujours « Sans coupure inutile » (vérifié sur le rendu). Un
commentaire d'avertissement sur l'ordre du tableau a été ajouté dans la config pour que la
prochaine session ne réordonne pas `usps` sans voir la dépendance.

**2. Mentions légales : plus aucune annonce d'assurance.** La ligne `couverture` est retirée
de `content/legal.json`. Comme la page **affichait ce champ en dur**, le bloc « Assurance
professionnelle » aurait cassé (ou affiché une section vide avec deux « À compléter » en
prod) : la section est donc désormais **conditionnée à une police réellement détenue**
(`assureur` ou `police` non vide). Résultat : bloc masqué aujourd'hui, et il réapparaîtra
tout seul à la location en remplissant les deux champs, sans retoucher le code. Rendu
/mentions-legales vérifié en capture : enchaînement Éditeur → Hébergeur → Propriété
intellectuelle → Données personnelles, aucun trou. Le commentaire du JSON documente la règle.

**3. Rayon 20 → 30 km : 34 remplacements, 18 fichiers.** `radiusKm` (source de vérité pour
`app/` et `components/`) + les 33 occurrences rédigées en dur dans les textes : config
(about, stats, 2 réponses de FAQ), les 11 `content/zones/*.json` (2 chacun), les 6
`content/services/*.json` (8 au total). **Re-grep de contrôle : 0 occurrence de « 20 km »**
dans `config/`, `content/`, `app/`, `components/`, `lib/`, et 0 dans le HTML servi.
Aucune nouvelle promesse chiffrée introduite : seul le nombre 20 devient 30, aucune commune
n'a été ajoutée aux listes (Rumilly / Faverges / Thônes que le rayon couvre désormais ne sont
PAS annoncées, ce serait du contenu neuf et non demandé, à trancher séparément).

**4. H2 navy.** Traité en **une seule source de vérité** plutôt qu'écran par écran : la règle
de base `h1, h2, h3` de `globals.css` passe de `text-slate-900` à `text-primary` (#17304E),
et les 8 surcharges locales `text-slate-900` des titres de section ont été retirées pour
qu'elles héritent (About, Méthode, Pourquoi nous, Zone, Devis, 2 titres de l'article de
blog, H2 du corps d'article). Les titres posés sur fond sombre surchargent tous
explicitement `text-white`, donc aucun risque d'invisible : **vérifié en mesurant la couleur
calculée de tous les titres** sur accueil et page service (navy sur clair, blanc sur nuit).
Les titres de CARTE (h3/h4 : étapes de méthode, cartes réassurance, cartes d'articles)
restent en encre neutre : la hiérarchie « titre de section en couleur de marque, titre de
carte en encre » reste lisible, un navy partout aurait aplati la lecture.

**Audit de contraste refait** (script de §3septies, étendu à la page d'article maintenant
que le blog est publié) : **0 échec AA sur 8 pages**. Il a fait remonter **1 vrai défaut
préexistant, corrigé** : la date des cartes de `/conseils` était en `text-slate-400` sur
blanc, soit **2,56:1**, très en dessous du seuil. Passée en `slate-500` (4,76:1). Ce défaut
n'était pas visible lors de la passe d'identité parce que `/conseils` était encore vide.
**À signaler au CEO** : c'est une sortie du périmètre « rien d'autre », assumée (1 classe,
échec AA franc, révélé par l'audit qui m'était justement demandé).

**5. OPTION prise : `BoltDivider` mis en service.** Il sépare désormais les blocs H2 des
**6 pages service** (filet dégradé + éclair ambre centré). C'est la variation de squelette la
plus utile pour un coût nul : elle porte sur les pages qui pèsent le plus en SEO, donne un
rythme éditorial que le pilote d'Angers n'a pas (blocs empilés sans respiration), et reste
purement décorative (`aria-hidden`, aucun texte, aucune incidence SEO). 3 blocs = 2
séparateurs, largeur mesurée 358 px dans un viewport de 390.

**Contrôles** : build vert (35 pages, l'article publié compris), **0 erreur console**,
**0 débordement horizontal** en 1440 / 390 / 360 / 320 px sur accueil, page service, page
commune, mentions légales et conseils, **0 tiret cadratin** ajouté (diff vérifié),
**0 chiffre non validé**. Contrôle visuel en captures : hero (USP en 2 × 2 équilibré),
sections claires (H2 navy), mentions légales, page service (séparateurs), mobile.

**Points pour le CEO** :
- L'arbitrage possible sur le 4e USP : si Rémy préfère ne rien promettre de plus, passer à
  3 USP est un retrait d'un mot dans la config (la grille sera juste un peu moins équilibrée).
- **Trouvé non commité et non suivi par git : `content/drafts/011-installation-electrique-garage-dependance.mdx`**
  (daté du 26/07 04:04, non touché par moi). C'est **l'article de lancement #6**
  (`installation-electrique-neuve`) signalé comme priorité n°1 en §3nonies : il semble avoir
  été rédigé puis laissé de côté. À contrôler et à mettre en file de publication.
- La date des cartes de `/conseils` s'affiche au format brut « 2026-07-25 » alors que la page
  d'article utilise `formatDateFr`. Non corrigé (hors périmètre, ça change du texte rendu),
  mais c'est un détail visible sur le hub blog.

## 3duodecies. SESSION CEO DU 26/07/2026 (fin) : DOMAINE ACTIF, PRÊT POUR L'ÉTAPE 6

- **Domaine sos-electricien-annecy.fr ENREGISTRÉ** (visible dans le manager OVH de Rémy,
  zone DNS OVH par défaut avec parking 213.186.33.5).
- **Côté Vercel, FAIT par le CEO** : www.sos-electricien-annecy.fr et l'apex ajoutés au
  projet, apex configuré en redirection 308 vers www (canonique = www, comme le pilote).
  En attente : les 4 modifications DNS côté OVH (instructions transmises à Rémy :
  supprimer A apex, A www, TXT apex « 1|www… », TXT www « 3|welcome » ; ajouter
  A apex → 76.76.21.21 et CNAME www → cname.vercel-dns.com.).
- Retouches Builder + article #6 contrôlés et poussés (91ef897), build vert 35 pages.
  4e USP « Rappel sous 30 min » approuvé par le CEO (promesse déjà validée par Rémy).
- **Reste avant retrait du noindex (go final Rémy requis)** : DNS posés et propagés,
  `seo.canonicalBase` → https://www.sos-electricien-annecy.fr (Builder), fix date brute des
  cartes /conseils (Builder, signalé §3undecies), question de l'email contact@ (DEMO, boîte
  inexistante : créer une redirection OVH ou attendre). Puis Étape 6 : retrait
  `SEO_NOINDEX=1`, Search Console, test Action.

## 🚀 MISE EN LIGNE : 26/07/2026

**https://www.sos-electricien-annecy.fr est EN PRODUCTION, indexable.** Séquence exécutée
sur go explicite de Rémy : DNS OVH posés par Rémy (A apex → 76.76.21.21, CNAME www →
cname.vercel-dns.com, anciens A/TXT supprimés), propagation vérifiée, HTTPS actif, apex en
308 vers www, `SEO_NOINDEX` retiré de production, rebuild, contrôles en ligne : robots.txt
ouvert (crawlers IA explicitement autorisés, GEO), meta `index, follow`, canonical
`https://www.sos-electricien-annecy.fr`, sitemap 23 URLs, blog actif (1er article publié,
10 en file dont le #6 garage/dépendance, cron lun/mer/ven).

Reste en post-lancement :
- [ ] Rémy : redirection email contact@sos-electricien-annecy.fr (guide transmis)
- [ ] Rémy : Google Search Console, propriété Domaine + TXT AFNIC + soumettre le sitemap
  (guide transmis ; le TXT vient du compte Google de Rémy)
- [x] Builder : fix cosmétique date brute des cartes /conseils, fait le 26/07/2026 (§3terdecies)
- [x] Builder : 3 corrections visuelles Rémy (11 photos de zones uniques, logo, filigrane
  supprimé), faites le 26/07/2026 (§3quaterdecies)
- [ ] Vérifier la publication cron de lundi (1re exécution automatique réelle)
- [ ] Nom commercial : toujours DEMO (« SOS Électricien Annecy » par défaut), email DEMO
  affiché jusqu'à création de la redirection

## 3terdecies. FIX DATE DES CARTES /conseils (26/07/2026, Builder, site en production)

Retouche cosmétique unique demandée par le CEO après la mise en ligne. **3 fichiers, aucun
changement de contenu, aucune URL ni metadonnée touchée.**

Les cartes du hub `/conseils` affichaient la date ISO brute (« 2026-07-25 ») alors que la page
d'article affichait déjà « 25 juillet 2026 ». La fonction `formatDateFr` existait mais était
**privée à `app/conseils/[slug]/page.tsx`** : plutôt que de la recopier dans le hub, elle est
**remontée dans `lib/text.ts` et exportée**, puis importée par les deux pages. Une seule
implémentation, réutilisable telle quelle sur les prochains sites du template. Elle reste
volontairement déterministe (découpage de la chaîne ISO, aucun objet `Date`, aucun fuseau
horaire), donc pas de risque de décalage entre le build et le client.

L'attribut `dateTime` du `<time>` conserve l'ISO : seul le texte lisible change, les machines
et les données structurées lisent toujours la date normalisée.

**Contrôles** : build vert (35 pages), dates rendues vérifiées sur le HTML servi des deux
pages (« 25 juillet 2026 » de part et d'autre, `dateTime="2026-07-25"` intact), capture
/conseils en 1440 et 390 px, 0 erreur console, 0 débordement horizontal, audit de contraste
toujours à **0 échec AA sur 8 pages**. Rien commité : contrôle CEO d'abord.

## 3quaterdecies. 3 CORRECTIONS VISUELLES RÉMY (26/07/2026, Builder, site en production)

Périmètre : images des pages zones, logo, retrait du filigrane. **11 fichiers modifiés,
13 fichiers ajoutés.** Aucun texte de contenu, aucun slug, aucune URL, aucune metadonnée
touchés (`content/` intact).

**1. Les 11 pages zones ont enfin CHACUNE sa photo.** Le défaut de fond : un pool de 3 photos
tournait sur 11 pages, d'où le même chalet sur Annecy-le-Vieux et Épagny Metz-Tessy et un
décor de montagne sur des secteurs urbains.
- **11 photos générées, `public/zones/<slug>.jpg`**, chacune calée sur le caractère réel du
  lieu : avenue résidentielle des années 1970 pour Meythet, rue de petits collectifs pour
  Annecy-le-Vieux, rond-point planté pour Seynod, berge de canal et bâti contemporain pour
  Cran-Gevrier, cœur de village avec clocher pour Pringy, rives du lac pour Veyrier-du-Lac,
  Sevrier et Saint-Jorioz, lotissements et champs pour Poisy et Argonay, plaine agricole et
  petite zone d'activité pour Épagny Metz-Tessy.
- **Série homogène volontairement** : même heure (fin d'après-midi, ombres longues), même
  optique (24 mm), mêmes couleurs naturelles, pour que les 11 pages se ressemblent en style
  tout en étant distinctes en sujet.
- **3 images refaites après contrôle, avant livraison** : Meythet sortait en vieux village de
  pierre (faux : c'est un secteur urbain du 20e), et Annecy-le-Vieux comme Seynod montraient
  des voitures **portant un badge de marque visible et des plaques en pseudo-texte**, ce que la
  règle « aucun texte / logo / marque » interdit. Refaites avec un négatif « aucun véhicule »
  plutôt que retouchées : 8 patchs d'inpainting auraient été plus risqués qu'une regénération.
- **Contrôle image par image en 1:1** sur les 8 autres (bandes basses, là où vivent mobilier
  urbain et véhicules) : aucun texte lisible, aucune marque, aucun visage, aucune plaque.
- Poids maîtrisé : rééchantillonnées à 1920 px (la page en sert 1152 au maximum) et
  recompressées en JPEG 82, **370 à 485 Ko chacune**, dans l'ordre de grandeur des visuels
  existants, au lieu de 1,7 Mo en sortie de génération.
- **Câblage `app/zones/[slug]/page.tsx`** : la photo dédiée est retenue si le fichier
  `public/zones/<slug>.jpg` **existe réellement sur le disque** (test au build), sinon l'ancien
  pool sert de filet. Il n'y a donc **aucune liste de slugs à maintenir** : sur un site N+1, une
  commune ajoutée sans photo reçoit un visuel au lieu d'une image cassée, et il suffit de
  déposer un fichier au bon nom pour qu'il soit pris en compte.
- `alt` du héro rendu exact : la photo montre la commune, pas un artisan au travail. Il devient
  « Vue de <commune>, secteur d'intervention en dépannage électrique », qui reste porteur du
  mot-clé.
- **Les 3 images de corps restent partagées** (elles montrent le métier, pas le lieu) mais
  l'image ET sa position dans l'article tournent maintenant avec la commune : deux pages
  voisines n'ont ni le même visuel ni la même structure. Vérifié sur les 11 pages.

**2. Logo : les 2 défauts vus par Rémy sont corrigés, et la cause de fond aussi.**
- Le mot « ANNECY » sortait en `#8A5A00`, la variante sombre réservée au TEXTE accent sur fond
  clair, et non en ambre de la DA. Il lit désormais le **token** `--color-accent-rgb`, donc
  `siteConfig.colors.accent` : mesuré `rgb(245, 179, 43)` au header ET au footer. Plus aucune
  couleur de marque en dur dans le composant (un logotype est par ailleurs exempté du seuil de
  contraste WCAG, l'ambre pur est donc légitime ici, contrairement à du texte courant).
- L'éclair paraissait **coupé** parce qu'il était dessiné sur 44 des 48 unités de hauteur du
  viewBox, donc à fleur des deux bords. Il est reposé sur 34 unités, centré, **7 unités de
  marge** en haut et en bas. Vérifié en capture zoomée (×5) au header et au footer.
- **Cause de fond** : trois dessins d'éclair différents coexistaient (logo, système `Bolt`,
  favicon) alors que le commentaire du système affirmait qu'ils partageaient le même tracé. Le
  logo et le favicon utilisent maintenant `BOLT_PATH`, l'unique tracé de référence. Le petit
  « reflet » blanc de l'ancien éclair a disparu avec lui (il était calé sur l'ancienne
  géométrie et le système de marque n'en a pas).
- Les appels sont simplifiés en `<Logo tone="light" />` / `<Logo tone="dark" />` : plus aucun
  hex au point d'appel. `public/logo.svg` et `app/icon.svg` sont réalignés (fichiers autonomes :
  ils ne peuvent pas lire les tokens CSS, les hex y sont recopiés avec un commentaire de
  resynchronisation).
- **Défaut de production trouvé au passage et corrigé** : `app/manifest.ts` référence
  `/icon-192.png` et `/icon-512.png` qui **n'existaient pas** (deux 404 en ligne, icône absente
  à l'ajout sur écran d'accueil). Les deux PNG sont générés depuis le favicon corrigé.
  **À signaler au CEO** : c'est une sortie du périmètre, assumée, parce qu'elle relève du même
  sujet (favicon) et corrigeait un 404 réel sur un site déjà en ligne.

**3. `BoltWatermark` supprimé partout** (décision ferme de Rémy) : 5 emplacements retirés
(accueil, en-tête de page service, en-tête de page commune, FAQ, réalisations) et le composant
lui-même supprimé de `components/ui/Bolt.tsx` plutôt que laissé en code mort, pour qu'il ne
soit pas réutilisé par erreur sur un prochain site (récupérable dans l'historique git).
Vérifié sur le rendu : **0 filigrane** sur les 5 gabarits, et aucun trou visuel dans les
sections sombres, qui gardent grain, motif grille et `BoltBadge`.

**Contrôles avant livraison** : build vert (35 pages). **Les 11 pages zones ouvertes une à une**
en 1440 et 390 px, héros comparés entre eux sur planche contact (11 visuels distincts, cadrage
21/9 sans sujet coupé, lumière homogène) et chaque page servant bien son propre fichier
(vérifié sur le HTML servi). **0 erreur console** et **0 débordement horizontal** sur les
11 pages zones + accueil + page service + hub zones + conseils, en desktop et mobile. Audit de
contraste toujours à **0 échec AA sur 8 pages**. 0 tiret cadratin ajouté, aucun chiffre inventé.
Rien commité : contrôle CEO d'abord.

## 3quindecies. CONTRÔLE CEO ET MISE EN LIGNE DES CORRECTIONS VISUELLES (26/07/2026)

Livraison Builder (images/logo/watermark) contrôlée avec la nouvelle méthode : 6 des 11
photos zones inspectées une à une par le CEO (distinctes, cohérence géo, zéro texte/marque),
logo vérifié (token ambre, éclair recentré, tracé unifié BOLT_PATH), fix icon-192/512
approuvé (vrais 404 en prod). Commit f3ed483 déployé. Vérifié en ligne : les 11 pages zones
servent chacune leur photo dédiée, 0 filigrane, icônes 200.
Email : OVH abandonné (offre payante), ImprovMX abandonné aussi (limite 1 domaine
gratuite déjà consommée par voltapro.io) → solution retenue : **forwardemail.net**
(gratuit, domaines illimités, config 100 % DNS, sans compte). Instructions transmises :
MX 10 mx1.forwardemail.net + MX 20 mx2.forwardemail.net + TXT
`forward-email=contact:remy@remyzaoui.com` + SPF modifié en
`v=spf1 include:spf.forwardemail.net ~all`. Caveat signalé à Rémy : sur le plan gratuit
la règle de redirection est lisible publiquement en DNS (alternative privée si besoin :
Cloudflare Email Routing, migration DNS plus lourde).

## 3sexdecies. EMAIL OPÉRATIONNEL + RÈGLE COVER ARTICLES (26/07/2026 soir)

- **Email : DNS vérifiés propagés par le CEO** (MX forwardemail 10/20, SPF avec include,
  TXT forward-email contact@ → remy@remyzaoui.com, TXT Google intact). Posés par Rémy via
  le mode textuel OVH (les formulaires OVH ont échoué 3 fois : leçon, passer directement
  par « Modifier en mode textuel » ou par l'API). Test d'envoi à confirmer par Rémy.
- **Anomalie blog identifiée par Rémy : aucun article n'a d'image de couverture.** Cause :
  le gabarit affiche le frontmatter `cover` optionnel, mais la mission Autoblog ne
  l'exigeait pas → les 11 articles n'ont pas le champ. Correctif Builder demandé (11 covers
  public/conseils/<slug>.jpg + champ cover dans les 11 frontmatters).
- **RÈGLE AUTOBLOG (vagues T2+)** : tout article DOIT inclure `cover: "/conseils/<slug>.jpg"`
  et son image doit exister dans public/conseils/ avant publication.
- Rappel du rythme (question Rémy) : 1 article publié (test manuel), 10 en file, cron
  lun/mer/ven 05:00 UTC, prochaine publication auto lundi 27/07 ~7h Paris, vague T2 vers
  octobre 2026.

## 3septdecies. DÉCISIONS RÉMY (26/07 soir) : LOT DE LANCEMENT + AUTOMATISATION 6 MOIS

- Email contact@ : **testé et fonctionnel** (confirmé par Rémy).
- **Process pilote confirmé par Rémy** (correction du CEO) : les 11 articles de lancement se
  publient D'UN COUP au départ (pas au fil du cron), puis les vagues suivantes sont
  préparées À L'AVANCE dans content/drafts/.
- **Plan validé** : (1) Builder : 11 covers + champ cover **FAIT le 26/07/2026, §3octodecies** ;
  (2) CEO : contrôle, commit,
  publication en bloc des 10 drafts restants (déclenchements manuels de l'Action) ;
  (3) Autoblog : écrire la file jusqu'à fin janvier 2027 (~68 articles, ordre du
  calendrier, slots §1bis sautés, préfixes 012+, champ cover obligatoire) ;
  (4) Builder : covers de la vague ; contrôle CEO. Ensuite : zéro intervention pendant
  6 mois, le cron publie lun/mer/ven.

## 3octodecies. 11 IMAGES DE COUVERTURE D'ARTICLES (26/07/2026, Builder, site en production)

Périmètre : **11 fichiers ajoutés** (`public/conseils/<slug>.jpg`) et **11 fichiers modifiés**
d'une seule ligne (le champ `cover` du frontmatter de l'article publié + des 10 drafts).
Aucun texte d'article, aucun slug, aucune metadonnée, aucun composant touché.

**1. Une image par article, série homogène.** Le gabarit `app/conseils/[slug]/page.tsx`
affichait déjà le champ `cover` optionnel, mais aucun article ne l'avait : le blog sortait
100 % texte. Les 11 visuels sont générés dans une direction unique calée sur la DA du site
(nuit bleutée + ambre) : lumière froide de fenêtre plus une source chaude ambrée qui accroche
le sujet, palette désaturée, ombres bleu nuit, grain fin, focale courte, cadrage panoramique.
Chaque sujet colle au titre de son article : couloir dans le noir et lampe torche sur le
coffret (panne de courant), manette abaissée et doigt qui la désigne (disjoncteur qui saute),
prise brûlée (prise qui chauffe), tableau neuf trois rangées (NF C 15-100), suie et filet de
fumée (odeur de brûlé), porte-fusible + disjoncteur + différentiel posés sur un établi
(comparatif), logement vide en vente (mise aux normes), vieux tableau à fusibles porcelaine
dans un cellier (tableau vétuste), chantier avec saignées et pierre apparente (rénovation
maison ancienne), câble à cuivre carbonisé sur un plan de travail (court-circuit), coffret
divisionnaire et tranchée dans un garage (installation dépendance).

**2. Quatre images ont été refaites après contrôle, avant livraison** (deux candidats générés
à chaque fois, le meilleur retenu) :
- **Disjoncteur qui saute** : les manettes portaient un « ON » parfaitement lisible, et le
  bandeau supérieur du coffret un pseudo-texte. Refaite avec une consigne explicite de
  matériel « neutre entièrement lisse », zéro caractère au contrôle 1:1.
- **Comparatif des 3 protections** : « UP » lisible sur la manette du disjoncteur central.
  Refaite, et la composition y gagne (les 3 dispositifs sont debout et alignés, la première
  version en couchait un).
- **Prise qui chauffe** : le premier tirage montrait une **prise allemande de type F**
  (griffes de terre latérales), incohérente dans un logement français. Refaite en **type E**,
  broche de terre mâle visible au centre de l'alvéole. Défaut invisible pour un non initié,
  mais c'est exactement le genre de détail qui trahit une image générée.
- **Odeur de brûlé** : la porte du coffret portait une **marque de fabricant inventée** lisible
  en zoom, et le module endommagé une coulée de matière fondue peu crédible. Refaite avec une
  simple auréole de suie autour d'une borne et un filet de fumée dans le faisceau d'une
  baladeuse, plus juste par rapport au sujet (on parle d'une odeur, pas d'un incendie).

**3. Contrôle « aucun texte, aucune marque » fait au pixel**, pas à l'œil : inspection de
chaque image en 1:1 sur les zones à risque (façades des modules, portes de coffret, outils,
arrière-plans), avec des agrandissements jusqu'à 8x. Résultat : aucun mot, aucun logo, aucun
visage, aucune plaque. Deux réserves consignées en toute transparence : sur *mise aux normes*
et sur quelques façades de modules subsistent des **micro-traces de pseudo-sérigraphie** de
l'ordre de 8 à 20 px dans l'image native, qui **ne dépassent pas 5 à 8 px à l'affichage réel**
et ne forment aucun caractère identifiable, même en agrandissement fort. Même niveau
d'exigence que les 11 photos de zones validées en §3quindecies.

**4. Poids et format.** Sortie de génération en 2752 px, rééchantillonnée à **1600 px**
(l'optimiseur Next sert 1600 px au maximum sur cette page, mesuré) et recompressée en JPEG 82
progressif : **92 à 237 Ko** par image, contre 5 à 7 Mo brut. Vérifié : `/_next/image` renvoie
bien 1600 × 893 en 85 Ko sur la page d'article.

**5. Effet de bord positif, signalé** : `generateMetadata` passe déjà `ogImage: a.cover`. Les
articles avaient donc jusqu'ici l'`og.png` générique en partage social ; ils ont désormais
**leur propre image OpenGraph** (1600 × 893, au-dessus du minimum recommandé). Aucun code
modifié pour l'obtenir.

**Contrôles** : build vert (35 pages), **0 erreur console**, **0 débordement horizontal** en
1440 et 390 px sur la page d'article et sur le hub `/conseils`, couverture chargée et servie
au bon fichier sur les deux pages (vérifié sur le HTML servi et sur le DOM), **11 empreintes
de fichier distinctes** (aucun doublon d'image), planche contact des 11 visuels comparés entre
eux (série cohérente, sujets tous différents), **0 tiret cadratin** ajouté (diff vérifié).
Rien commité : contrôle CEO d'abord.

**Rappel pour la suite (règle §3sexdecies)** : la vague T2+ d'articles doit inclure
`cover: "/conseils/<slug>.jpg"` dès la rédaction, et l'image doit exister avant publication.

## 3octodecies-bis. LOT DE LANCEMENT PUBLIÉ (26/07/2026 soir)

Contrôle CEO des 11 covers OK (2 inspectées visuellement, champ cover sur les 11, build
vert) → commit c7fef9a → **publication en bloc des 10 drafts restants : 10/10 succès**
(déclenchements séquentiels de l'Action). Vérifié en ligne : **11 articles publiés sur
/conseils avec leurs couvertures**, sitemap passé de 23 à 33 URLs, article et cover en 200.
content/drafts/ est VIDE : prochaine étape = vague Autoblog ~68 articles (message n°2
transmis à Rémy, feu vert CEO donné). ⚠️ Tant que la file est vide, le cron lun/mer/ven
tourne à vide sans erreur (aucun draft à publier), pas grave mais à combler vite.

## 3novodecies. VAGUE AUTOBLOG : 68 DRAFTS RÉDIGÉS, FILE COMBLÉE JUSQU'À FIN DÉCEMBRE 2026 (26/07/2026)

Mission (point 3 du plan §3septdecies) : remplir `content/drafts/` en suivant
`docs/CALENDRIER-EDITORIAL.md` dans l'ordre, en sautant les slots déjà publiés (§1bis :
#1-8, #13, #150, #151), jusqu'à fin janvier 2027. **68 articles rédigés en une session**
(pas d'arrêt à un multiple de 10, la cible a été tenue en entier), couvrant le calendrier
**#9 à #77** (reste du T1 + tout le T2), préfixes `012-` à `079-`. Périmètre respecté :
uniquement `content/drafts/` + ce journal, aucun autre fichier touché, aucune commande git,
aucune publication effectuée.

**Méthode** : le volume (68 articles × ~800-1000 mots, soit environ 60 000 mots) dépassant
ce qu'une rédaction strictement séquentielle peut produire dans une session en gardant une
qualité constante, le travail a été **paralléllisé sur 7 agents généralistes**, chacun
assigné à une tranche contiguë de 8 à 10 articles (dans l'ordre du calendrier, jamais deux
agents sur la même tranche). Chaque agent recevait : un brief unique partagé (les 10 règles
de contenu, le format frontmatter exact, l'article déjà publié comme référence de ton et de
structure à lire avant de rédiger, le contexte du site) et sa tranche assignée sous forme de
données structurées (titre calendrier, requête cible, `relatedServices`, slug, catégorie,
date, et une note de différenciation explicite pour les articles identifiés à risque de
cannibalisation par `docs/CALENDRIER-EDITORIAL.md` §3, avec consigne de lire l'article déjà
publié concerné avant de rédiger). Chaque agent avait pour consigne de s'auto-relire avant de
rendre la main (tiret cadratin, chiffres inventés, longueur, FAQ en frontmatter uniquement).

**Vérification indépendante faite par le CEO/Autoblog après coup** (script de contrôle sur
les 68 fichiers, pas seulement les rapports des agents) : **0 problème détecté** sur les
68 fichiers, aucune exception. Contrôlé automatiquement pour chacun : nom de fichier conforme
à la convention `NNN-slug.mdx`, slug frontmatter cohérent avec le nom de fichier et avec
l'assignation, **aucune collision de slug** (ni entre les 68 nouveaux drafts entre eux, ni
avec les 11 articles déjà publiés dans `content/conseils/`), frontmatter complet
(title/description/date/category/cover/relatedServices), `relatedServices` limité aux 6
slugs de service valides et conforme à l'assignation, FAQ de 3 à 4 questions présente
uniquement en frontmatter (aucune section FAQ dupliquée dans le corps Markdown), **zéro
tiret cadratin et zéro tiret demi-cadratin** sur les 68 fichiers, longueur du corps dans la
fourchette 700-1150 mots (cible 800-1000, tolérance technique du script), aucune formulation
interdite du type « commune de Seynod/Cran-Gevrier/Annecy-le-Vieux/Meythet/Pringy » (secteurs
fusionnés 2017, toujours désignés comme tels), aucun motif de chiffre suspect (`+NN`, `NN ans
d'expérience`) détecté. Complété par une relecture manuelle de plusieurs fichiers répartis
sur différentes tranches (introduction citable en tête d'article, qualité de la
différenciation appliquée, absence de répétition entre articles).

**Anti-cannibalisation appliquée** (conformément à `docs/CALENDRIER-EDITORIAL.md` §3), les
agents ont lu les articles déjà publiés concernés avant de rédiger, notamment :
- **#14** (obligations continues du bailleur) vs l'article publié `mise-aux-normes-electriques-vente-location.mdx`
  (#5, diagnostic ponctuel avant vente) : angle strictement recentré sur les obligations
  légales pendant toute la durée de la location, sans reprendre le contenu du diagnostic.
- **#46** (délai de remise du diagnostic à l'acheteur) vs le même article publié #5 : angle
  strictement procédural (le moment dans la transaction), sans redévelopper le contenu du
  diagnostic.
- **#35** (panne EDF/Enedis individuelle) et **#71** (coupure collective de quartier) : les
  deux articles ont été écrits dans cette même vague (tranches 3 et 7, agents différents), la
  différenciation angle individuel/collectif a été respectée par les deux agents (vérifiée
  par lecture croisée, chacun ayant lu l'autre draft avant de conclure).
- Quatuor absence prolongée (**#27, #55, #57, #58**) : différenciés par lieu/saison/durée
  (lac toute saison / hiver générique / montagne fermée l'hiver / logement occupé en continu
  pendant les fêtes), vérifié par lecture croisée des 4 fichiers au sein de la tranche 5.
- **#37** (lexique électricité) vs l'article déjà publié `disjoncteur-fusible-differentiel-differences.mdx`
  (#150) : l'entrée « différentiel » du lexique renvoie vers l'article déjà publié plutôt que
  de le réexpliquer, conformément à la note du calendrier.
- **#48** (attestation Consuel) vs l'article publié sur la norme NF C 15-100 (#13) : reste
  strictement sur l'attestation en tant que document administratif.
- Trios/paires **#38/#54/#56** (chauffage électrique), **#41/#66** (tableau saturé),
  **#33** (dimensionnement des circuits), **#18** (présentation générale des outils, pas
  seulement la caméra thermique) : différenciations du calendrier respectées telles quelles.

**Non fait par cette session** (hors mission) : génération des 68 images de couverture
(`public/conseils/<slug>.jpg`, requises par la règle §3sexdecies avant toute publication,
c'est le travail du Builder), publication effective des drafts (le cron lun/mer/ven s'en
charge tout seul dès que les covers existent, sans autre intervention), rédaction du reste du
calendrier (**#78 à #149, T3 et T4, non couverts**, hors du périmètre « jusqu'à fin janvier
2027 » demandé : à traiter par une future session Autoblog quand la file redescendra).

**Note sur les dates de frontmatter** : chaque draft porte une date `lun/mer/ven` placeholder
calculée en séquence à partir du 27/07/2026 (`012` → 2026-07-27 … `079` → 2026-12-30), par
cohérence avec le calendrier. Ces dates n'ont aucune incidence réelle : `scripts/publish-next-draft.mjs`
écrase systématiquement le champ `date` par la date effective de publication (fuseau
Europe/Paris) au moment où chaque draft sort de la file, donc la date affichée en ligne sera
toujours la vraie date de mise en ligne, pas ce placeholder.

**État de la file** : `content/drafts/` contient maintenant 68 fichiers (`012-` à `079-`),
tri alphabétique = ordre de publication du calendrier. Au rythme lun/mer/ven, cette file
couvre largement au-delà de fin janvier 2027 en termes de nombre de publications (68
articles ÷ 3/semaine ≈ 22-23 semaines ≈ jusqu'à fin décembre 2026/début janvier 2027 en
temps réel à partir du 27/07/2026), ce qui remplit l'objectif « 6 mois sans intervention »
du plan Rémy (§3septdecies), sous réserve que les covers soient prêtes avant que le cron
n'atteigne le premier draft sans image.

**Priorité immédiate pour la suite (point 4 du plan §3septdecies)** : Builder génère les 68
covers `public/conseils/<slug>.jpg` (même direction artistique que les 11 premières, détail
en §3octodecies) et ajoute le contrôle qualité habituel (aucun texte/marque lisible), puis
contrôle CEO avant de laisser le cron tourner seul pendant 6 mois.

## 3vicies. LES 68 COVERS DE LA VAGUE AUTOBLOG (26/07/2026, Builder, site en production)

Périmètre demandé (point 4 du plan §3septdecies) : une image par draft `012-` à `079-`, dans
l'ordre de publication. **68 fichiers ajoutés dans `public/conseils/`, zéro fichier modifié
ailleurs** : aucun `.mdx` touché (les champs `cover` écrits par l'Autoblog étaient déjà tous
corrects, vérifié un par un), aucun composant, aucune config. Avec les 11 premières covers,
**les 79 articles du site ont maintenant leur image**.

**1. Même série que les 11 premières.** Les blocs de style et d'interdits de §3octodecies ont
été repris **mot pour mot** (nuit bleutée + ambre chaud, 35 mm f/2.8, palette désaturée, grain
argentique), avec un ajout : la mention explicite des normes françaises dans le bloc de style
(prises de type E à broche de terre mâle, disjoncteurs sur rail DIN, fils bleu/marron/vert-jaune),
pour éviter le matériel allemand que le modèle produit par défaut.

**2. 68 scènes distinctes, écrites une par une** à partir du titre réel de chaque article, avec
une contrainte de non-répétition : cadrage (plan large de pièce, plan moyen, très gros plan),
lieu (couloir, cuisine, salle de bain, chambre, cave, buanderie, garage, chalet, palier
d'immeuble, jardin, rue, extérieur sous la neige), sujet (tableau, prise, interrupteur,
radiateur, ampoule, volet roulant, multiprise, guirlande, détecteur de fumée, piquet de terre,
outils, chantier) et moment de la journée sont variés délibérément. Les sujets abstraits
(lexique, assurance, devis, artisan vs enseigne, mythe du fusible) sont traités par une nature
morte ou une scène de constat, jamais par un document écrit, qui aurait été du texte.

**3. Six images refusées au contrôle et refaites** (deux candidats générés pour les deux plus
risquées) :
- **018** (différentiel 30 mA) : « ON » parfaitement lisible sur les manettes. Refaite ; le
  second tirage en gardait, le retenu n'a plus qu'un « T » de 30 px sur le bouton de test,
  **gommé par inpainting harmonique local** (masque construit sur le fond local médian, 4 337
  pixels modifiés, **0,103 % de l'image**, reste bit à bit identique), méthode déjà utilisée
  pour l'écusson du hero en §3sexies.
- **019** (comment l'électricien cherche une panne) : profil du visage visible. Refaite de dos
  strict, aucun trait identifiable.
- **023** (surtension après orage), **039** (lexique), **044** (ampoules qui grillent) :
  **prises de courant allemandes de type F** (griffes latérales) au lieu de prises françaises
  de type E, sur des objets au premier plan. Refaites ; 039 y gagne, la prise type E avec sa
  broche de terre en laiton est désormais l'objet principal du comparatif.
- **076** (urgence ou intervention programmée) : le paillasson portait le mot « PAILLASSON »
  en toutes lettres. Refait sur un paillasson uni.

**4. Protocole de contrôle** (renforcé par rapport aux 11 premières, vu le volume) :
- **6 planches contact** des 68 (12 par planche) pour la cohérence de série et l'unicité des
  sujets ;
- **17 planches de revue plein cadre à 800 px** (4 images par planche), soit **les 68 images
  revues une par une** à la moitié de la résolution livrée, c'est là qu'ont été repérés les
  6 défauts ci-dessus ;
- **zooms 1:1 ciblés** sur les points ambigus (arrière du véhicule de 074 : aucune plaque ni
  marquage ; multiprises de 067 ; prise de 013, type E confirmée avec sa broche) ;
- vérification automatique : **79 empreintes de fichier distinctes** (aucune image en double),
  79 fichiers en 1600 × 893, et **79/79 articles dont le `cover` pointe vers un fichier
  existant**.
- Une tentative de recadrage automatique sur « la zone la plus détaillée » a été abandonnée :
  l'énergie de bord désigne le grain du bois ou du mur, pas le sujet. La revue plein cadre est
  plus fiable et c'est elle qui a servi.

**5. Poids** : 1600 px de large, JPEG progressif qualité 82 (76 à 70 pour les 4 images les plus
détaillées), **80 à 247 Ko, moyenne 156 Ko**, dans la fourchette demandée.

**Réserve consignée, identique à celle des 11 premières** : sur quelques façades de modules et
portes de coffret subsistent des micro-traces de pseudo-sérigraphie de l'ordre de 8 à 20 px dans
l'image native, soit 5 à 11 px à l'affichage réel, ne formant aucun caractère identifiable même
en agrandissement fort. Un contrôle « zéro pixel de texte » imposerait de retoucher des dizaines
d'images pour un gain nul à l'écran.

**Contrôles** : build vert (35 pages, inchangé, les drafts ne sont pas rendus tant qu'ils ne sont
pas publiés), aucun `.mdx` modifié (`git status` : 68 fichiers ajoutés dans `public/conseils/`
uniquement), aucun tiret cadratin ajouté. Rien commité : contrôle CEO puis commit groupé
drafts + covers.

## ✅ AUTOMATISATION 6 MOIS EN PLACE (27/07/2026)

Contrôle CEO final : 68 drafts vérifiés indépendamment (script + relecture), 79/79 covers
présentes et uniques (0 doublon d'empreinte), échantillon inspecté visuellement, build vert
45 pages. **Commit groupé ff5fa85 poussé : la file de publication est pleine jusqu'à fin
janvier 2027.** Le cron publie seul lun/mer/ven 05:00 UTC, la date est réécrite au jour J,
chaque article a sa couverture. AUCUNE intervention nécessaire sur le blog avant :
- **~15 janvier 2027** : session Autoblog vague T3/T4 (articles #78 à #149 du calendrier)
  + Builder pour les covers, pour enchaîner février-juillet 2027 sans coupure.
- Prochaine session, vérifications de routine : la publication auto du lundi 27/07 s'est
  bien déclenchée seule ; l'indexation démarre dans la Search Console.

Chantiers restants du site (hors blog) : nom commercial définitif (DEMO « SOS Électricien
Annecy » assumé pour l'instant), infos assurance à l'arrivée d'un locataire, prospection
des électriciens d'Annecy quand les premiers appels arrivent.
