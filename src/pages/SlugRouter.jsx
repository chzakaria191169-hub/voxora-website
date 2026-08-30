/**
 * SlugRouter.jsx
 * ─────────────────────────────────────────────────────────────
 * Smart router for /:slug
 *
 * Priority:
 *  1. If slug matches a known prospect → PersonalizedSalesPage
 *  2. If slug matches a known niche    → NichePage (existing)
 *  3. If slug is unknown               → PersonalizedSalesPage
 *                                        with default fallback prospect
 *                                        (instead of a hard redirect)
 *
 * This design:
 *  - Preserves all existing niche pages (healthcare, it, finance, etc.)
 *  - Adds the new personalized prospect pages cleanly
 *  - Shows a sensible branded fallback for cold email links with
 *    unrecognized slugs (avoids a jarring redirect to the homepage)
 * ─────────────────────────────────────────────────────────────
 */

import { useParams } from 'react-router-dom'
import { getNiche }          from '../data/niches'
import { getProspect, isKnownProspect } from '../data/prospects'

// Existing niche components (untouched)
import NicheTopBar   from '../components/niche/NicheTopBar'
import NicheHero     from '../components/niche/NicheHero'
import NicheProblem  from '../components/niche/NicheProblem'
import NicheSolution from '../components/niche/NicheSolution'
import NicheClosing  from '../components/niche/NicheClosing'

// New personalized sales page
import PersonalizedSalesPage from './PersonalizedSalesPage'

function NichePageInline({ niche }) {
  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <NicheTopBar niche={niche} />
      <NicheHero    niche={niche} />
      <NicheProblem niche={niche} />
      <NicheSolution niche={niche} />
      <NicheClosing  niche={niche} />
    </div>
  )
}

export default function SlugRouter() {
  const { slug } = useParams()
  const normalSlug = slug?.toLowerCase() ?? ''

  // 1. Personalized prospect page
  if (isKnownProspect(normalSlug)) {
    const prospect = getProspect(normalSlug)
    return <PersonalizedSalesPage prospect={prospect} />
  }

  // 2. Existing niche page (healthcare, it, finance, legal, skilled-trades, etc.)
  const niche = getNiche(normalSlug)
  if (niche) {
    return <NichePageInline niche={niche} />
  }

  // 3. Fallback — show the generic personalized sales page
  //    (useful for cold email links that haven't been set up yet)
  const fallback = getProspect(null)
  return <PersonalizedSalesPage prospect={fallback} />
}
