import type { Metadata } from 'next'
import { decouperParagraphe } from '@/lib/text'
import { Fragment, type ReactNode } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getZone, getZones, getServices, type Zone } from '@/lib/content'
import { buildMetadata, zoneJsonLd, jsonLdScript } from '@/lib/seo'
import { siteConfig } from '@/config/site.config'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import Faq from '@/components/ui/Faq'
import CtaBanner from '@/components/ui/CtaBanner'
import Bloc1Page from '@/components/sections/Bloc1Page'
import Prestations from '@/components/sections/Prestations'
import { BLOC1_ZONES } from '@/lib/bloc1-pages'
import { PrixBloc } from '@/components/ui/ServiceBlock'
import ZoneSchema, { zoneSchemaKeys } from '@/components/schemas/ZoneSchema'

export const dynamicParams = false

export function generateStaticParams() {
  return getZones().map((z) => ({ slug: z.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const z = getZone(params.slug)
  if (!z) return {}
  return buildMetadata({ title: z.metaTitle, description: z.metaDescription, path: `/zones/${z.slug}` })
}

// ── Visuels de page commune ───────────────────────────────────────────────────
// Bloc 1 : LA photo de la prestation, public/bloc1/{ordi,tel}/<slug>.webp (02/12/2026).
// Visuel de corps : `bodyImage` du JSON (contrat du 25/09/2026). Le pool ci-dessous n'est
// plus qu'un FILET DE SÉCURITÉ du template : une commune ajoutée sans visuel reçoit tout
// de même une image au lieu d'une image cassée.
const BODY_POOL = [
  { src: '/zones/zone-tableau.jpg', alt: 'Électricien testant un tableau électrique dans une maison individuelle', caption: 'Chaque circuit du tableau électrique est testé avant d’identifier la cause de la panne.' },
  { src: '/zones/zone-diagnostic.jpg', alt: 'Contrôle d’une prise électrique avec un testeur', caption: 'Un diagnostic précis évite de multiplier les interventions au hasard.' },
  { src: '/zones/zone-cablage.jpg', alt: 'Câblage électrique posé dans une gaine murale', caption: 'Chaque circuit est reposé selon un plan de câblage adapté à l’usage de la pièce.' },
]

export default function ZonePage({ params }: { params: { slug: string } }) {
  const zone = getZone(params.slug)
  if (!zone) notFound()

  const zones = getZones()
  const idx = Math.max(0, zones.findIndex((z) => z.slug === zone.slug))
  const heroAlt = zone.imageAlt || `Vue de ${zone.name}, secteur d'intervention en dépannage électrique`

  const pool = BODY_POOL[idx % BODY_POOL.length]
  const body = zone.bodyImage
    ? { src: zone.bodyImage, alt: zone.bodyImageAlt || `Électricien au travail à ${zone.name}`, caption: zone.bodyImageCaption }
    : pool

  const allServices = getServices()

  // Communes voisines : slug de content/zones (contrat), ou nom (anciens JSON). Une
  // entrée qui ne correspond à aucune page n'est pas affichée (jamais de lien mort).
  const neighbours = zone.neighbours
    .map((n) => zones.find((z) => z.slug === n || z.name.toLowerCase() === n.toLowerCase()))
    .filter((z): z is Zone => Boolean(z) && z!.slug !== zone.slug)

  // ── Rythme (Rémy 23/09/2026, repris le 02/12/2026) : jamais plus de 2 blocs de texte
  // d'affilée sans visuel. L'intro, désormais en texte ouvert sous les prestations, compte
  // comme le 1er bloc : la photo de corps vient après le bloc 1, le schéma sourcé après le
  // bloc 3, le second schéma après le bloc 5 ; ceux qui n'ont pas trouvé leur place suivent
  // le dernier bloc.
  const schemaKeys = zoneSchemaKeys(zone.slug)
  const visuals: { key: string; node: ReactNode }[] = [
    { key: 'photo', node: <BodyFigure {...body} /> },
    ...schemaKeys.map((k) => ({ key: `schema-${k}`, node: <ZoneSchema schema={k} zoneSlug={zone.slug} /> })),
  ]
  let nextVisual = 0
  const blocks = zone.blocks ?? []
  const afterBlock: ReactNode[][] = blocks.map(() => [])
  blocks.forEach((_, i) => {
    if (i % 2 !== 0 || nextVisual >= visuals.length) return
    const v = visuals[nextVisual]
    afterBlock[i].push(<Fragment key={v.key}>{v.node}</Fragment>)
    nextVisual++
  })
  const trailing = visuals.slice(nextVisual)
  const bloc1 = BLOC1_ZONES[zone.slug]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(zoneJsonLd(zone)) }}
      />
      {/* ── Bloc 1 de l'accueil (02/12/2026) : LA photo de la prestation, le titre, une phrase
          de la commune, le formulaire court en haut. ── */}
      <Bloc1Page
        h1={zone.h1}
        motAccent={zone.name}
        phrase={bloc1?.phrase ?? zone.metaDescription}
        photo={zone.slug}
        alt={bloc1?.alt ?? heroAlt}
        ariane={
          <Breadcrumbs
            tone="dark"
            className="mx-auto w-full px-4 pt-3 sm:px-8 lg:max-w-7xl lg:px-10 max-lg:[&_ol]:justify-center"
            items={[
              { name: 'Accueil', path: '/' },
              { name: 'Zones', path: '/zones' },
              { name: zone.name, path: `/zones/${zone.slug}` },
            ]}
          />
        }
      />

      {/* Les prestations en cartes fixes, chacune mène à sa page. */}
      <Prestations
        services={allServices}
        surtitre={`${zone.name} (${zone.postalCode}) · ${siteConfig.region}`}
        titre={
          <>
            Nos prestations à <span className="accent-serif text-accent">{zone.name}</span>
          </>
        }
      />

      <article className="container-site section">
        <div className="prose-content mx-auto max-w-3xl text-center lg:text-left">
          {/* Réponse courte factuelle « citable » (GEO), en texte ouvert. */}
          <div className="text-lg text-slate-700 [&>p:first-child]:mt-0">
            {decouperParagraphe(zone.intro).map((t) => (
              <p key={t.slice(0, 40)}>{t}</p>
            ))}
          </div>
          {blocks.map((b, i) => (
            <Fragment key={b.heading}>
              <section>
                <h2>{b.heading}</h2>
                {decouperParagraphe(b.body).map((t) => (
                  <p key={t.slice(0, 40)}>{t}</p>
                ))}
              </section>
              {afterBlock[i]}
            </Fragment>
          ))}
          {trailing.map((v) => (
            <Fragment key={v.key}>{v.node}</Fragment>
          ))}
        </div>

        <div className="mx-auto max-w-3xl">
          <PrixBloc
            heading={<>Tarifs d&apos;un électricien à <span className="whitespace-nowrap">{zone.name}</span></>}
            phrase={zone.prixPhrase}
          />

          {neighbours.length > 0 && (
            <nav aria-label="Communes voisines" className="mt-10 text-center lg:text-left">
              <h2 className="text-xl">Communes voisines</h2>
              <ul className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
                {neighbours.map((n) => (
                  <li key={n.slug}>
                    <Link href={`/zones/${n.slug}`} className="inline-flex rounded-[3px] border border-slate-300 px-3 py-1.5 text-sm hover:border-primary hover:text-primary">
                      {n.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {zone.sources && zone.sources.length > 0 && (
            <div className="mt-10 border-t border-slate-200 pt-4 text-center text-xs text-slate-500 lg:text-left">
              <p className="font-semibold uppercase tracking-wider">Sources</p>
              <ul className="mt-2 space-y-1">
                {zone.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="nofollow noopener" className="underline underline-offset-2 hover:text-primary">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>

      <Faq items={zone.faq} />
      <CtaBanner title={`Panne électrique à ${zone.name} ?`} accentWord={zone.name} />
    </>
  )
}

/** Photo de corps en pleine colonne, légende dessous. */
function BodyFigure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="mt-8">
      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-card border border-slate-200 shadow-sm">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 768px, 100vw"
          className="object-cover"
          loading="lazy"
        />
      </div>
      {caption && <figcaption className="mt-2 text-sm text-slate-500">{caption}</figcaption>}
    </figure>
  )
}
