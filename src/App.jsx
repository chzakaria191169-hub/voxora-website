import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import Problem    from './components/Problem'
import Solution   from './components/Solution'
import Engine     from './components/Engine'
import Comparison from './components/Comparison'
import Dashboard  from './components/Dashboard'
import Closing    from './components/Closing'
import AdminPage  from './pages/AdminPage'
import SlugRouter from './pages/SlugRouter'

// ─── Main homepage — unchanged ───────────────────────────────
function MainSite() {
  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Engine />
      <Comparison />
      <Dashboard />
      <Closing />
    </div>
  )
}

// ─── Routing ─────────────────────────────────────────────────
// /            → Homepage (unchanged)
// /admin       → Admin panel (unchanged)
// /:slug       → SlugRouter:
//                 known prospect → PersonalizedSalesPage
//                 known niche   → NichePage (existing)
//                 unknown       → Fallback sales page
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"      element={<MainSite />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/:slug" element={<SlugRouter />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
