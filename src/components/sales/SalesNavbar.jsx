import { useEffect, useState } from 'react'
import './SalesNavbar.css'

/**
 * SalesNavbar — Premium sticky navbar for the personalized sales page.
 * Single CTA: "Build My Pipeline →" anchors to the offer section.
 */
export default function SalesNavbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`snav${scrolled ? ' snav--scrolled' : ''}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="snav__inner">
        <a href="/" className="snav__logo" aria-label="Voxora home">
          VOXORA
        </a>
        <a
          href="#offer"
          className="snav__cta"
          aria-label="Build my pipeline"
        >
          Build My Pipeline →
        </a>
      </div>
    </nav>
  )
}
