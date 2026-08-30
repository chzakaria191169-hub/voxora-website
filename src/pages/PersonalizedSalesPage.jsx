/**
 * PersonalizedSalesPage.jsx
 * ─────────────────────────────────────────────────────────────
 * Route: /:companySlug (when slug matches a known prospect)
 *
 * Assembles all 12 sections into the complete personalized
 * sales experience for Skilled Trades Staffing agencies.
 *
 * Section order:
 *  0. ProspectContextBar  — "Prepared specifically for..."
 *  1. SalesNavbar         — Sticky nav, single CTA
 *  2. SalesHero           — Personalized headline + Canvas
 *  3. StaffingProblem     — 3 pain cards (pipeline bottleneck)
 *  4. PipelineArchitecture — 6-stage system explanation
 *  5. CommandCenter       — Dashboard visual (illustrative)
 *  6. UnitEconomics       — Transparent ROI model
 *  7. OfferCard           — $297/mo · $148 to start
 *  8. DeploymentRoadmap   — 14-day timeline
 *  9. InfrastructureAndComparison — Trust + table
 * 10. SalesFAQ            — 7 executive-level Q&As
 * 11. FinalCTA + Footer   — Personalized close
 * ─────────────────────────────────────────────────────────────
 */

import ProspectContextBar        from '../components/sales/ProspectContextBar'
import SalesNavbar               from '../components/sales/SalesNavbar'
import SalesHero                 from '../components/sales/SalesHero'
import StaffingProblem           from '../components/sales/StaffingProblem'
import PipelineArchitecture      from '../components/sales/PipelineArchitecture'
import CommandCenter             from '../components/sales/CommandCenter'
import UnitEconomics             from '../components/sales/UnitEconomics'
import OfferCard                 from '../components/sales/OfferCard'
import DeploymentRoadmap         from '../components/sales/DeploymentRoadmap'
import InfrastructureAndComparison from '../components/sales/InfrastructureAndComparison'
import SalesFAQ                  from '../components/sales/SalesFAQ'
import FinalCTA                  from '../components/sales/FinalCTA'

/**
 * @param {Object} props
 * @param {import('../data/prospects').Prospect} props.prospect
 */
export default function PersonalizedSalesPage({ prospect }) {
  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      {/* ── 0. Top context bar: "Prepared for John · BuildRight Staffing · Denver, CO" */}
      <ProspectContextBar prospect={prospect} />

      {/* ── 1. Sticky navbar with single CTA */}
      <SalesNavbar />

      {/* ── 2. Hero: personalized headline + live canvas */}
      <SalesHero prospect={prospect} />

      {/* ── 3. Problem diagnosis: 3 pain cards */}
      <StaffingProblem />

      {/* ── 4. The system: 6 pipeline stages */}
      <PipelineArchitecture />

      {/* ── 5. Command Center: dashboard visual */}
      <CommandCenter prospect={prospect} />

      {/* ── 6. Unit economics: transparent, labeled illustrative */}
      <UnitEconomics />

      {/* ── 7. The offer: $297/mo · $148 to start */}
      <OfferCard prospect={prospect} />

      {/* ── 8. 14-day deployment roadmap */}
      <DeploymentRoadmap />

      {/* ── 9. Infrastructure + Comparison table */}
      <InfrastructureAndComparison />

      {/* ── 10. FAQ: 7 direct answers */}
      <SalesFAQ />

      {/* ── 11. Final CTA + Footer */}
      <FinalCTA prospect={prospect} />
    </div>
  )
}
