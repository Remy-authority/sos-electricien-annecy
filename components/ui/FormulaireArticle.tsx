import { LeadForm } from '@/components/ui/LeadForm'
import { choisirEncart } from '@/components/ui/EncartArticle'

/**
 * Formulaire court posé AU MILIEU des articles publiés à partir du 03/12/2026 (#R89, Rémy
 * 02/12/2026), avant la troisième partie (la deuxième s'il n'y en a que deux). Même formulaire que
 * partout (`tasks/regle-formulaire.md`, champs et envoi intouchables) ; `idPrefix="article-"` évite
 * les `id` en double avec celui du bas de page (`devis-`). La phrase est celle de l'encart adapté au
 * sujet (components/ui/EncartArticle.tsx), aucun texte neuf.
 */
export default function FormulaireArticle({ slug, titre }: { slug: string; titre: string }) {
  const e = choisirEncart(slug, titre)
  return (
    <aside
      id="demande-article"
      aria-label="Demande de devis"
      className="mx-auto my-12 max-w-5xl scroll-mt-24 rounded-[3px] bg-light p-6 sm:p-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center lg:gap-10"
    >
      <div className="text-center lg:text-left">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent-deep">Votre projet</p>
        <p className="mt-3 font-display text-2xl font-bold leading-snug text-slate-900 [text-wrap:balance] sm:text-3xl">
          {e.titre}
        </p>
        <p className="mt-3 text-slate-600 [text-wrap:balance]">{e.texte}</p>
      </div>
      <div className="mx-auto mt-6 max-w-md lg:mx-0 lg:mt-0 lg:max-w-none">
        <LeadForm idPrefix="article-" />
      </div>
    </aside>
  )
}
