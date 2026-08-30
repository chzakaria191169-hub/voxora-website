import './index.css'
import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import Problem    from './components/Problem'
import Solution   from './components/Solution'
import Engine     from './components/Engine'
import Comparison from './components/Comparison'
import Dashboard  from './components/Dashboard'
import Closing    from './components/Closing'

function App() {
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

export default App
