import Link from 'next/link'
import { breadcrumbJsonLd, jsonLdScript } from '@/lib/seo'

/**
 * Breadcrumbs, fil d'Ariane sur les pages profondes (services, zones, articles)
 * + JSON-LD BreadcrumbList. `items` = liste ordonnée (dernier = page courante).
 */
export default function Breadcrumbs({
  items,
  tone = 'light',
  className = 'container-site pt-4',
}: {
  items: { name: string; path: string }[]
  /** `dark` quand le fil est posé sur un en-tête nuit (pages service et commune). */
  tone?: 'light' | 'dark'
  /** Placement ; posé sur la photo du bloc 1, le fil suit la grille du bloc. */
  className?: string
}) {
  const dark = tone === 'dark'
  return (
    <nav
      aria-label="Fil d'Ariane"
      className={`${className} text-sm ${dark ? 'text-slate-400' : 'text-slate-500'}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd(items)) }}
      />
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={i} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={dark ? 'text-slate-200' : 'text-slate-700'}>
                  {item.name}
                </span>
              ) : (
                <>
                  <Link
                    href={item.path}
                    className={dark ? 'text-slate-400 hover:text-accent' : 'hover:underline'}
                  >
                    {item.name}
                  </Link>
                  <span aria-hidden="true">›</span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
