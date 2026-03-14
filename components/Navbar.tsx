'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

const leftLinks  = [
  { label: 'Buy',   href: '/buy' },
  { label: 'About', href: '/about' },
]
const rightLinks = [
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
]
const allLinks = [...leftLinks, ...rightLinks]

// Pages with a dark/image hero where nav should start white
const DARK_HERO_PAGES = ['/about']

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const pathname = usePathname()

  const isDarkHero = DARK_HERO_PAGES.includes(pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // On homepage: white until scrolled. On all other pages: forest always (cream once scrolled)
  const fg = scrolled || menuOpen
    ? 'var(--color-cream)'
    : isDarkHero
      ? '#ffffff'
      : 'var(--color-forest)'

  return (
    <>
      <header className={`navbar fixed top-0 left-0 right-0 z-50 ${scrolled ? 'scrolled' : ''}`}>
        <nav
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            padding: '1.5rem 3rem',
          }}
          className="nav-inner"
        >
          {/* Left links — desktop */}
          <ul className="nav-side-links" style={{ display: 'flex', gap: '2.5rem', listStyle: 'none', justifyContent: 'flex-start' }}>
            {leftLinks.map(link => (
              <li key={link.href}>
                <NavLink href={link.href} fg={fg} scrolled={scrolled} isDarkHero={isDarkHero}>{link.label}</NavLink>
              </li>
            ))}
          </ul>

          {/* Centred wordmark */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.35rem',
              fontWeight: 400,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: fg,
              transition: 'color 0.4s ease',
              whiteSpace: 'nowrap',
            }}
          >
            Haven & Co
          </Link>

          {/* Right links — desktop */}
          <ul className="nav-side-links" style={{ display: 'flex', gap: '2.5rem', listStyle: 'none', justifyContent: 'flex-end' }}>
            {rightLinks.map(link => (
              <li key={link.href}>
                <NavLink href={link.href} fg={fg} scrolled={scrolled} isDarkHero={isDarkHero}>{link.label}</NavLink>
              </li>
            ))}
          </ul>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="nav-hamburger"
            style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: '4px',
              display: 'none', flexDirection: 'column', gap: '5px', justifySelf: 'flex-end',
            }}
          >
            {[
              menuOpen ? 'translateY(6px) rotate(45deg)' : 'none',
              null,
              menuOpen ? 'translateY(-6px) rotate(-45deg)' : 'none',
            ].map((transform, i) =>
              transform !== null ? (
                <span key={i} style={{ display: 'block', width: '22px', height: '1px', backgroundColor: fg, transition: 'transform 0.3s ease', transform }} />
              ) : (
                <span key={i} style={{ display: 'block', width: '22px', height: '1px', backgroundColor: fg, transition: 'opacity 0.3s ease', opacity: menuOpen ? 0 : 1 }} />
              )
            )}
          </button>
        </nav>

        {/* Gold accent line — only on dark hero pages */}
        <div
          style={{
            height: '1px',
            background: 'linear-gradient(to right, transparent, var(--color-gold), transparent)',
            opacity: isDarkHero && !scrolled && !menuOpen ? 0.4 : 0,
            transition: 'opacity 0.4s ease',
          }}
        />
      </header>

      {/* Mobile drawer */}
      <div
        style={{
          position: 'fixed', inset: 0, zIndex: 40,
          backgroundColor: 'var(--color-forest)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2.5rem',
          transform: menuOpen ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform 0.45s cubic-bezier(0.77,0,0.175,1)',
          pointerEvents: menuOpen ? 'all' : 'none',
        }}
      >
        {allLinks.map((link, i) => (
          <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
            style={{
              fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 8vw, 3rem)',
              fontWeight: 400, color: 'var(--color-cream)', letterSpacing: '0.1em',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(16px)',
              transition: `opacity 0.4s ease ${i * 80 + 200}ms, transform 0.4s ease ${i * 80 + 200}ms`,
            }}
          >
            {link.label}
          </Link>
        ))}
        <div style={{ height: '1px', width: '3rem', backgroundColor: 'var(--color-gold)', opacity: 0.4, marginTop: '0.5rem' }} />
        <a href="mailto:hello@havenandco.com"
          style={{
            fontFamily: 'var(--font-body)', fontSize: '0.8rem', letterSpacing: '0.12em',
            color: 'rgba(247,245,240,0.45)', fontWeight: 300,
            opacity: menuOpen ? 1 : 0,
            transition: `opacity 0.4s ease ${allLinks.length * 80 + 250}ms`,
          }}
        >
          hello@havenandco.com
        </a>
      </div>
    </>
  )
}

function NavLink({
  href, children, fg, scrolled, isDarkHero,
}: {
  href: string; children: React.ReactNode
  fg: string; scrolled: boolean; isDarkHero: boolean
}) {
  return (
    <Link href={href} className="nav-link"
      style={{
        fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 400,
        letterSpacing: '0.14em', textTransform: 'uppercase',
        color: fg,
        transition: 'color 0.4s ease',
        position: 'relative', paddingBottom: '3px',
      }}
    >
      {children}
      <span className="nav-underline"
        style={{
          position: 'absolute', bottom: 0, left: 0,
          width: '0%', height: '1px',
          backgroundColor: scrolled ? 'var(--color-gold)' : isDarkHero ? 'rgba(255,255,255,0.7)' : 'var(--color-gold)',
          transition: 'width 0.35s ease',
        }}
      />
    </Link>
  )
}