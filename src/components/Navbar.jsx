import { useState, useEffect } from 'react'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar-inner">
        <a href="#" className="navbar-logo">
          VOXORA
        </a>
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@voxora.team&su=Founding%20Partner%20Program%20Application"
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-cta"
        >
          Apply to Founding Partner Program
          <span className="navbar-cta-arrow">→</span>
        </a>
      </div>
    </nav>
  )
}
