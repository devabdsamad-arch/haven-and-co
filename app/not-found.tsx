import Link from 'next/link'

export default function NotFound() {
  const cards = [
    {
      icon: '⌂',
      title: 'New Developments',
      desc: 'Explore our latest architectural masterpieces.',
      href: '/buy',
    },
    {
      icon: '▦',
      title: 'Urban Collection',
      desc: 'Luxury residences in the heart of the city.',
      href: '/buy',
    },
    {
      icon: '◈',
      title: 'Private Estates',
      desc: 'Expansive properties for ultimate seclusion.',
      href: '/buy',
    },
  ]

  return (
    <>
      <style>{`
        .nf-return-link {
          font-family: var(--font-body);
          font-size: 1rem;
          font-weight: 400;
          color: var(--color-gold);
          letter-spacing: 0.04em;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          border-bottom: 1px solid transparent;
          padding-bottom: 2px;
          transition: border-color 0.25s ease;
        }
        .nf-return-link:hover {
          border-bottom-color: var(--color-gold);
        }
        .nf-card {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          padding: 1.75rem;
          border: 1px solid rgba(28,43,30,0.08);
          background-color: rgba(255,255,255,0.55);
          backdrop-filter: blur(8px);
          text-decoration: none;
          transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
        }
        .nf-card:hover {
          border-color: var(--color-gold);
          box-shadow: 0 8px 32px rgba(28,43,30,0.08);
          transform: translateY(-2px);
        }
      `}</style>

      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100svh',
          backgroundColor: 'var(--color-cream)',
          padding: '8rem 2rem 4rem',
          overflow: 'hidden',
          textAlign: 'center',
        }}
      >
        {/* Giant 404 watermark */}
        <span
          aria-hidden
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -54%)',
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(160px, 30vw, 320px)',
            fontWeight: 300,
            fontStyle: 'italic',
            lineHeight: 1,
            color: 'rgba(28,43,30,0.055)',
            userSelect: 'none',
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          404
        </span>

        {/* Main content */}
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '560px' }}>
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 400,
              color: 'var(--color-forest)',
              lineHeight: 1.2,
              marginBottom: '1.5rem',
            }}
          >
            This property seems
            <br />
            to have sold.
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              fontWeight: 300,
              color: 'rgba(28,43,30,0.55)',
              lineHeight: 1.8,
              maxWidth: '400px',
              margin: '0 auto 2.5rem',
            }}
          >
            We apologize, but the page you are looking for has been moved or is no longer available in our active portfolio.
          </p>

          <Link href="/buy" className="nf-return-link">
            Return to listings →
          </Link>
        </div>

        {/* Suggestion cards */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem',
            width: '100%',
            maxWidth: '860px',
            marginTop: '5rem',
          }}
        >
          {cards.map(card => (
            <Link key={card.title} href={card.href} className="nf-card">
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.4rem',
                  color: 'var(--color-gold)',
                  marginBottom: '0.25rem',
                  lineHeight: 1,
                }}
              >
                {card.icon}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.65rem',
                  fontWeight: 500,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--color-forest)',
                }}
              >
                {card.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.82rem',
                  fontWeight: 300,
                  color: 'rgba(28,43,30,0.55)',
                  lineHeight: 1.6,
                }}
              >
                {card.desc}
              </p>
            </Link>
          ))}
        </div>

        {/* Footer line */}
        <p
          style={{
            position: 'relative',
            zIndex: 1,
            marginTop: '5rem',
            fontFamily: 'var(--font-body)',
            fontSize: '0.65rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'rgba(28,43,30,0.3)',
          }}
        >
          © {new Date().getFullYear()} Haven & Co. Real Estate Excellence
        </p>
      </div>
    </>
  )
}