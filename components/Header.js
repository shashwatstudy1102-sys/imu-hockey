'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/team', label: 'Team' },
  { href: '/awards', label: 'Awards' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about-hockey', label: 'The Game' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="real-stick-header">
      <div className="real-stick-stage">
        {/* Realistic Field Hockey Stick Image */}
        <img
          src="/hockey-stick-nav.png"
          alt=""
          className="real-stick-img"
          aria-hidden="true"
        />

        {/* Overlay Controls Mapped Along the Grip, Bowed Shaft & Hook */}
        <div className="real-stick-overlay">
          {/* Brand on the Wrapped Grip (Left) */}
          <Link
            href="/"
            className="real-stick-brand"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src="/dmet-logo.png"
              alt="IMU Kolkata Hockey Crest"
              className="real-stick-logo"
            />
            <div className="real-stick-brand-text">
              <span className="real-stick-uni">INDIAN MARITIME UNIVERSITY</span>
              <span className="real-stick-title">KOLKATA CAMPUS HOCKEY</span>
              <span className="real-stick-sub">Erstwhile DMET &bull; Erstwhile MERI</span>
            </div>
          </Link>

          {/* Navigation Links Along the Bowed Composite Shaft */}
          <nav
            className={`real-stick-nav ${menuOpen ? 'is-open' : ''}`}
            aria-label="Main Navigation"
          >
            <ul className="real-stick-links">
              {NAV_LINKS.map((item) => {
                const isActive = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`real-stick-link ${isActive ? 'active' : ''}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span>{item.label}</span>
                      <span className="real-ball-dot" aria-hidden="true" />
                    </Link>
                  </li>
                )
              })}
            </ul>

            <Link
              href="/login"
              className="real-stick-login-mobile"
              onClick={() => setMenuOpen(false)}
            >
              Admin Login
            </Link>
          </nav>

          {/* Admin CTA Nestled at the Upturned Hook (Right) */}
          <Link href="/login" className="real-stick-login">
            Admin Login
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="real-stick-toggle"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}