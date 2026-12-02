import type React from 'react'
import { Photo } from '@/components/sections/Bloc1Page'
import NetteteApresChargement from '@/components/ui/NetteteApresChargement'

/**
 * Bloc 1 des articles publiés à partir du 03/12/2026 (#R89, Rémy 02/12/2026, modèle sprinkeo.be) :
 * photo plein cadre de la prestation, fil d'Ariane, catégorie, titre, description, date et temps
 * de lecture. PAS de formulaire ici : le lecteur vient chercher une réponse, le formulaire est posé
 * au milieu de l'article (components/ui/FormulaireArticle.tsx). Bloc moins haut que celui des
 * pages, pour que le texte arrive vite.
 *
 * Photo : au téléphone et à la tablette, celle de la prestation liée (public/bloc1/tel, nette en
 * densité 3, même passage léger puis net que les pages) ; sur ordinateur, la couverture de l'article.
 */
const VOILE =
  'linear-gradient(180deg,rgb(var(--color-dark-rgb)/0.7) 0%,rgb(var(--color-dark-rgb)/0.58) 45%,rgb(var(--color-dark-rgb)/0.72) 100%)'
const VOILE_ORDI =
  'linear-gradient(96deg,rgb(var(--color-dark-rgb)/0.8) 0%,rgb(var(--color-dark-rgb)/0.7) 45%,rgb(var(--color-dark-rgb)/0.35) 68%,rgb(var(--color-dark-rgb)/0.15) 85%)'
const OMBRE = '[text-shadow:0_1px_2px_rgb(0_0_0/0.5),0_0_18px_rgb(0_0_0/0.4)]'

export default function ArticleHero({
  categorie,
  titre,
  description,
  meta,
  photoTel,
  couverture,
  alt,
  ariane,
}: {
  categorie: string
  titre: string
  description: string
  meta: React.ReactNode
  /** Nom du fichier dans public/bloc1/tel/ (la prestation liée). */
  photoTel: string
  /** Couverture de l'article (ordinateur) ; à défaut, la photo de la prestation. */
  couverture?: string
  alt: string
  ariane: React.ReactNode
}) {
  return (
    <section id="top" aria-labelledby="titre-article" className="relative isolate overflow-hidden bg-dark">
      <div className="pointer-events-none absolute inset-0 -z-10 lg:hidden" aria-hidden="true">
        <Photo format="telephone" src={`/bloc1/tel/${photoTel}.webp`} alt={alt} />
        <NetteteApresChargement />
        <div className="absolute inset-0" style={{ backgroundImage: VOILE }} />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 hidden lg:block" aria-hidden="true">
        <Photo format="ordi" src={couverture ?? `/bloc1/ordi/${photoTel}.webp`} alt={alt} />
        <div className="absolute inset-0" style={{ backgroundImage: VOILE_ORDI }} />
      </div>

      <div className="mx-auto flex min-h-[68svh] w-full max-w-7xl items-center px-4 pb-12 pt-6 sm:px-8 lg:min-h-[540px] lg:px-10 lg:pb-16 lg:pt-8">
        <div className="mx-auto w-full max-w-3xl text-center lg:mx-0 lg:text-left">
          <div className={OMBRE}>{ariane}</div>
          <p className={`mt-6 text-[12px] font-semibold uppercase tracking-[0.16em] text-accent lg:mt-8 lg:text-[13px] ${OMBRE}`}>
            {categorie}
          </p>
          <h1
            id="titre-article"
            className={`mt-3 font-display text-[1.75rem] font-medium leading-[1.1] tracking-tight text-white [text-wrap:balance] sm:text-4xl lg:text-5xl ${OMBRE}`}
          >
            {titre}
          </h1>
          <p className={`mx-auto mt-5 max-w-2xl text-[15px] leading-[1.55] text-white/90 [text-wrap:balance] sm:text-lg lg:mx-0 ${OMBRE}`}>
            {description}
          </p>
          <p className={`mt-5 text-sm text-white/75 ${OMBRE}`}>{meta}</p>
        </div>
      </div>
    </section>
  )
}
