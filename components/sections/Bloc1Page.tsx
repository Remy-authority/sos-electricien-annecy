import type React from 'react'
import { Fragment } from 'react'
import { getImageProps } from 'next/image'
import { LeadForm } from '@/components/ui/LeadForm'
import NetteteApresChargement from '@/components/ui/NetteteApresChargement'
import { siteConfig } from '@/config/site.config'
import { largeurEnEm } from '@/lib/largeur-titre'
import { deuxLignes } from '@/lib/bloc1-pages'

/**
 * Bloc 1 des pages zones, prestations et Tarifs (chantier du 02/12/2026, Rémy 30/11/2026 : « le
 * bloc 1 de l'accueil, avec le formulaire en haut, partout »). Le même écran 1 que l'accueil
 * (HeroTableau), sans le film au défilement ni les boutons : LA photo de la page en plein cadre,
 * sur-titre, H1 en deux lignes, une phrase de la page, le formulaire court (#R84).
 *
 * Ordinateur : texte à gauche, formulaire à droite, centrés dans la hauteur. Téléphone et tablette :
 * la photo couvre tout le premier écran, texte puis formulaire centrés entre l'en-tête et la barre
 * du bas (#R70). Un seul formulaire dans le bloc (`hero-`), celui du bas de page reste `devis-`.
 *
 * Photo nette (#R70) : ordinateur, le tirage de 2 880 px ; téléphone, une version légère d'abord
 * (vitesse mobile, #R68), puis la nette (~2 700 px) dès la fin du chargement.
 */

/** GIF transparent de 1 px : la source « rien à charger » des <picture> ci-dessous. */
const RIEN = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

const TAILLES = {
  ordi: '2880px',
  telephone: '(min-width: 768px) 1300px, 900px',
  telephoneLeger: '(min-width: 768px) 640px, 440px',
}

const VOILE_ORDI =
  'linear-gradient(90deg,rgb(var(--color-dark-rgb)/0.74) 0%,rgb(var(--color-dark-rgb)/0.62) 28%,rgb(var(--color-dark-rgb)/0.3) 46%,rgb(var(--color-dark-rgb)/0.14) 58%,rgb(var(--color-dark-rgb)/0.42) 72%,rgb(var(--color-dark-rgb)/0.6) 100%)'
const VOILE_TELEPHONE =
  'radial-gradient(ellipse 95% 42% at 50% 34%,rgb(var(--color-dark-rgb)/0.42) 0%,rgb(var(--color-dark-rgb)/0.16) 64%,rgb(var(--color-dark-rgb)/0) 100%),linear-gradient(180deg,rgb(var(--color-dark-rgb)/0.66) 0%,rgb(var(--color-dark-rgb)/0.5) 40%,rgb(var(--color-dark-rgb)/0.3) 70%,rgb(var(--color-dark-rgb)/0.5) 100%)'

export function Photo({ format, src, alt }: { format: 'telephone' | 'ordi'; src: string; alt: string }) {
  const tel = format === 'telephone'
  const { props } = getImageProps({
    src,
    alt,
    fill: true,
    priority: true,
    sizes: tel ? TAILLES.telephoneLeger : TAILLES.ordi,
    quality: 80,
  })
  return (
    <picture>
      <source media={tel ? '(min-width: 1024px)' : '(max-width: 1023px)'} srcSet={RIEN} />
      {/* eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element */}
      <img {...props} className="object-cover" data-tailles-nettes={tel ? TAILLES.telephone : undefined} />
    </picture>
  )
}

export interface Bloc1PageProps {
  /** Le H1 de la page, mot pour mot ; coupé en deux lignes insécables. */
  h1: string
  /** Mot du titre mis en couleur (la commune, ou Annecy). */
  motAccent: string
  phrase: string
  /** Nom du fichier dans public/bloc1/{ordi,tel}/. */
  photo: string
  alt: string
  /** Fil d'Ariane posé en haut de la photo, hors du centrage du bloc (#R70). */
  ariane?: React.ReactNode
  /** Sur-titre ; par défaut la disponibilité, comme à l'accueil. */
  surtitre?: string
}

export default function Bloc1Page({ h1, motAccent, phrase, photo, alt, ariane, surtitre }: Bloc1PageProps) {
  const lignes = deuxLignes(h1, largeurEnEm)
  /* Taille du titre : la ligne la plus longue remplit 95 % de la colonne au plus (cqi), plafonnée
     comme le titre de l'accueil ; deux lignes jamais coupées de 320 à 1 920 px (#R70). */
  const taille = `${Math.floor(950 / Math.max(...lignes.map(largeurEnEm))) / 10}cqi`
  const accent = (ligne: string) => {
    const i = ligne.indexOf(motAccent)
    const insecable = (s: string) => s.replace(/ /g, ' ')
    if (i < 0) return insecable(ligne)
    return (
      <>
        {insecable(ligne.slice(0, i))}
        <span className="text-accent">{insecable(motAccent)}</span>
        {insecable(ligne.slice(i + motAccent.length))}
      </>
    )
  }

  return (
    <section id="top" aria-labelledby="titre-hero" className="relative isolate overflow-hidden bg-dark">
      {/* Téléphone et tablette : la bande de la photo centrée sur le sujet. */}
      <div className="pointer-events-none absolute inset-0 -z-10 lg:hidden" aria-hidden="true">
        <Photo format="telephone" src={`/bloc1/tel/${photo}.webp`} alt={alt} />
        <NetteteApresChargement />
        <div className="absolute inset-0" style={{ backgroundImage: VOILE_TELEPHONE }} />
      </div>
      {/* Ordinateur : la photo entière, sombre sous le texte et sous le formulaire. */}
      <div className="pointer-events-none absolute inset-0 -z-10 hidden lg:block" aria-hidden="true">
        <Photo format="ordi" src={`/bloc1/ordi/${photo}.webp`} alt={alt} />
        <div className="absolute inset-0" style={{ backgroundImage: VOILE_ORDI }} />
      </div>

      {ariane && <div className="absolute inset-x-0 top-0 z-10 [text-shadow:0_1px_6px_rgb(0_0_0/0.6)]">{ariane}</div>}
      <div className={`mx-auto grid min-h-[max(calc(100svh-64px),520px)] w-full grid-cols-[minmax(0,1fr)] content-center px-4 pb-[66px] ${ariane ? 'pt-11' : 'pt-4'} sm:px-8 md:min-h-[max(calc(100svh-64px),620px)] md:py-8 lg:min-h-[max(calc(100vh-64px),640px)] lg:max-w-7xl lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)_25rem] lg:content-stretch lg:gap-x-8 lg:px-10 lg:py-12`}>
        <div className="flex flex-col items-center text-center [container-type:inline-size] lg:col-start-1 lg:row-start-1 lg:items-start lg:justify-center lg:text-left">
          <p className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-accent [text-shadow:0_1px_8px_rgb(0_0_0/0.5)] max-md:[@media(max-height:700px)]:hidden lg:text-[13px]">
            <span className="bt-veille h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {surtitre ?? `Dépannage ${siteConfig.availability}`}
          </p>
          {/* data-lie : les deux lignes sont déjà insécables ; sans lui, DerniersMotsLies change
              l'espace entre les deux blocs en insécable, qui fait une ligne vide de plus. */}
          <h1
            id="titre-hero"
            data-lie=""
            style={{ '--t': taille } as React.CSSProperties}
            className="mt-3 whitespace-nowrap font-display text-[length:min(var(--t),8.6vw,2.6rem)] font-medium leading-[1.06] tracking-tight text-white [text-shadow:0_2px_18px_rgb(0_0_0/0.45)] sm:text-[length:min(var(--t),3rem)] lg:mt-4 lg:text-[length:min(var(--t),3.1vw,3.4rem)]"
          >
            <span className="block">{accent(lignes[0])}</span> <span className="block">{accent(lignes[1])}</span>
          </h1>
          <p className="mt-3 max-w-[23rem] text-[length:min(4.6cqi,15px)] leading-relaxed text-white/90 [text-shadow:0_1px_10px_rgb(0_0_0/0.55)] [text-wrap:balance] sm:max-w-md sm:text-base lg:mt-5 lg:max-w-[28rem] lg:text-[clamp(16px,1.2vw,17.5px)]">
            {/* Un mot à trait d'union ne se coupe jamais (« NF C 15-100 ») : les polices n'ont pas
                le trait d'union insécable, d'où le bloc insécable. */}
            {phrase.split(' ').map((mot, i) => (
              <Fragment key={i}>
                {i > 0 && ' '}
                {mot.includes('-') ? <span className="whitespace-nowrap">{mot}</span> : mot}
              </Fragment>
            ))}
          </p>
        </div>
        <div
          id="formulaire"
          className="mx-auto mt-5 w-full max-w-md scroll-mt-20 [@media(max-height:620px)]:mt-3 md:mt-7 lg:col-start-3 lg:row-start-1 lg:mt-0 lg:flex lg:max-w-none lg:flex-col lg:justify-center"
        >
          <LeadForm ecran1 idPrefix="hero-" />
        </div>
      </div>
      <style>{`@keyframes bt-veille{0%,100%{opacity:1}50%{opacity:.35}}.bt-veille{animation:bt-veille 1.6s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.bt-veille{animation:none}}`}</style>
    </section>
  )
}
