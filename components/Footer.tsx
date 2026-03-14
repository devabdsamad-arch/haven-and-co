'use client'

import Link from 'next/link'

const footerLinks = {
  Properties: [
    { label: 'Buy',        href: '/buy' },
    { label: 'Rent',       href: '/rent' },
    { label: 'New Builds', href: '/new-builds' },
  ],
  Company: [
    { label: 'About',   href: '/about' },
    { label: 'Journal', href: '/journal' },
    { label: 'Contact', href: '/contact' },
  ],
  Locations: [
    { label: 'London',       href: '/buy?location=london' },
    { label: "Côte d'Azur",  href: '/buy?location=cote-dazur' },
    { label: 'Amalfi Coast', href: '/buy?location=amalfi' },
    { label: 'Dubai',        href: '/buy?location=dubai' },
  ],
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        backgroundColor: 'var(--color-forest)',
        color: 'var(--color-cream)',
        padding: '5rem 3rem 2.5rem',
      }}
    >
      {/* Top grid */}
      <div className="footer-grid" style={{ paddingBottom: '4rem', borderBottom: '1px solid rgba(247,245,240,0.12)' }}>

        {/* Brand col */}
        <div>
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.6rem',
              fontWeight: 400,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--color-cream)',
              marginBottom: '1.25rem',
            }}
          >
            Haven & Co
          </p>
          <span style={{ display: 'block', width: '2rem', height: '1px', backgroundColor: 'var(--color-gold)', marginBottom: '1.25rem' }} />
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.85rem',
              fontWeight: 300,
              lineHeight: 1.8,
              color: 'rgba(247,245,240,0.6)',
              maxWidth: '22rem',
            }}
          >
            Exceptional homes for exceptional people. We represent the world's
            finest penthouses, private villas, and waterfront estates.
          </p>

          <div style={{ marginTop: '2rem' }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '0.6rem', fontWeight: 400 }}>
              Enquiries
            </p>
            <a href="mailto:hello@havenandco.com" style={{ display: 'block', fontSize: '0.85rem', color: 'rgba(247,245,240,0.7)', fontWeight: 300, marginBottom: '0.3rem' }}>
              hello@havenandco.com
            </a>
            <a href="tel:+442071234567" style={{ display: 'block', fontSize: '0.85rem', color: 'rgba(247,245,240,0.7)', fontWeight: 300 }}>
              +44 207 123 4567
            </a>
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.7rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--color-gold)',
                marginBottom: '1.4rem',
                fontWeight: 400,
              }}
            >
              {heading}
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {links.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '2rem',
          flexWrap: 'wrap',
          gap: '0.75rem',
        }}
      >
        <p style={{ fontSize: '0.72rem', color: 'rgba(247,245,240,0.35)', letterSpacing: '0.06em' }}>
          © {year} Haven & Co. All rights reserved.
        </p>
        <p style={{ fontSize: '0.72rem', color: 'rgba(247,245,240,0.35)', letterSpacing: '0.06em', fontStyle: 'italic', fontFamily: 'var(--font-heading)' }}>
          Exceptional Homes for Exceptional People.
        </p>
      </div>
    </footer>
  )
}