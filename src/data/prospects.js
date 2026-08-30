/**
 * VOXORA — Prospect Data Layer
 * ─────────────────────────────────────────────────────────────
 * Architecture: Scalable data-driven personalization
 *
 * Each prospect entry powers a personalized sales page at:
 *   voxora.agency/:slug
 *
 * To add a new prospect: add one object to the PROSPECTS map.
 * Future: connect to Google Sheets / API / n8n / CRM without
 *         rebuilding the page — just swap the data source here.
 * ─────────────────────────────────────────────────────────────
 */

/**
 * @typedef {Object} Prospect
 * @property {string} slug           - URL slug (e.g. "buildright-staffing")
 * @property {string} company        - Company name (e.g. "BuildRight Staffing")
 * @property {string} firstName      - Decision-maker first name (e.g. "John")
 * @property {string} city           - City (e.g. "Denver")
 * @property {string} state          - State abbreviation (e.g. "CO")
 * @property {string[]} services     - Trades offered (e.g. ["Electricians","Welders"])
 * @property {string} [targetMarket] - Target market description
 * @property {string} [industry]     - Industry sub-label
 */

/** @type {Object.<string, Prospect>} */
export const PROSPECTS = {

  // ─── الرابط الثابت الدائم ─────────────────────────────────
  // voxora.agency/client ← هذا الرابط لا يتغير أبداً
  // فقط البيانات بداخله تتغير عند كل عميل جديد
  'client': {
    slug:        'client',
    company:     'BuildRight Staffing',
    firstName:   'John',
    city:        'Denver',
    state:       'CO',
    services:    ['Electricians', 'Welders', 'Plumbers', 'HVAC Technicians'],
    targetMarket: 'Commercial construction & industrial contractors across Colorado',
    industry:    'Skilled Trades Staffing',
  },

  'buildright-staffing': {

    slug:        'buildright-staffing',
    company:     'BuildRight Staffing',
    firstName:   'John',
    city:        'Denver',
    state:       'CO',
    services:    ['Electricians', 'Welders', 'Plumbers', 'HVAC Technicians'],
    targetMarket: 'Commercial construction & industrial contractors across Colorado',
    industry:    'Skilled Trades Staffing',
  },

  'elite-skilled-staffing': {
    slug:        'elite-skilled-staffing',
    company:     'Elite Skilled Staffing',
    firstName:   'Maria',
    city:        'Houston',
    state:       'TX',
    services:    ['Pipefitters', 'Welders', 'Millwrights', 'Electricians'],
    targetMarket: 'Petrochemical, refinery & industrial plant contractors in Texas',
    industry:    'Skilled Trades Staffing',
  },

  'abc-trades': {
    slug:        'abc-trades',
    company:     'ABC Trades',
    firstName:   'James',
    city:        'Phoenix',
    state:       'AZ',
    services:    ['Electricians', 'HVAC Technicians', 'Carpenters'],
    targetMarket: 'Commercial construction contractors across Arizona',
    industry:    'Skilled Trades Staffing',
  },

}

// ─── Default fallback for unknown slugs ──────────────────────
/** @type {Prospect} */
export const DEFAULT_PROSPECT = {
  slug:        'skilled-trades',
  company:     'Your Staffing Agency',
  firstName:   'there',
  city:        'your market',
  state:       '',
  services:    ['Electricians', 'Welders', 'Plumbers', 'HVAC Technicians', 'Pipefitters'],
  targetMarket: 'Commercial construction & industrial contractors',
  industry:    'Skilled Trades Staffing',
}

// ─── Helpers ──────────────────────────────────────────────────
/**
 * Returns the prospect for a given slug, or the default fallback.
 * Never returns null/undefined.
 * @param {string} slug
 * @returns {Prospect}
 */
export function getProspect(slug) {
  if (!slug) return DEFAULT_PROSPECT
  return PROSPECTS[slug.toLowerCase()] ?? DEFAULT_PROSPECT
}

/** @returns {boolean} */
export function isKnownProspect(slug) {
  return Boolean(slug && PROSPECTS[slug.toLowerCase()])
}

export const PROSPECT_SLUGS = Object.keys(PROSPECTS)
