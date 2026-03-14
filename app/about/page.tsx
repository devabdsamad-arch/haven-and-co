'use client'

import Link from 'next/link'
import { useReveal } from '@/hooks/useReveal'
import team from '@/data/team'

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      <HeroSection />
      <OurStory />
      <TeamSection />
      <PressSection />
      <CTASection />
    </>
  )
}

// ─── 1. Hero ──────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section style={{ position: 'relative', height: '70vh', width: '100%', overflow: 'hidden', minHeight: '420px' }}>
      <div
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: `linear-gradient(to bottom, rgba(28,43,30,0.4), rgba(28,43,30,0.72)),
            url('https://lh3.googleusercontent.com/aida-public/AB6AXuDCOJDEGQWcr3YIQZkU2THdK8bOXYMs3_fEitPT4Fqit9hdqxu38cGV3JIWH6wl1AcFQRQK3At_YHac69--Hl3JZoYUex6jWOCqyW2F5lVCY4UQjCzXpjE8BzsbqvWf14V4fyt-dqIvqAE9yTPv1Z9t203MTiQOb7sYLbXI2005rF8bGvIz7wSNihJfhBKzM3IfP1kB71SwZkEy5aGfMOb2bn5dxmlYZJX96gOxQYTVPicNIDcLk7LHASlgMmhe2WRwq7i-r6dXpFQ')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }}
      />
      <div
        style={{
          position: 'relative', height: '100%',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          textAlign: 'center', padding: '0 2rem',
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.8rem, 8vw, 6rem)',
            fontWeight: 400,
            color: '#ffffff',
            lineHeight: 1.0,
            letterSpacing: '0.02em',
            marginBottom: '1.25rem',
          }}
        >
          About Haven & Co
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
            fontWeight: 300,
            fontStyle: 'italic',
            color: 'rgba(255,255,255,0.85)',
            maxWidth: '560px',
            lineHeight: 1.75,
          }}
        >
          Defining the standard of global luxury real estate through unparalleled expertise and discretion.
        </p>
      </div>
    </section>
  )
}

// ─── 2. Our Story ─────────────────────────────────────────────────────────────

function OurStory() {
  const textRef = useReveal<HTMLDivElement>()
  const imgRef  = useReveal<HTMLDivElement>({ threshold: 0.1 })

  return (
    <section style={{ padding: '6rem 3rem', backgroundColor: 'var(--color-cream)' }}>
      <div
        style={{
          maxWidth: '1200px', margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '5rem',
          alignItems: 'center',
        }}
      >
        {/* Text — left */}
        <div ref={textRef} className="reveal" style={{ order: 1 }}>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.6rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 500 }}>
            Our Story
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 400,
              color: 'var(--color-forest)',
              lineHeight: 1.1,
              marginTop: '1rem',
              marginBottom: '2rem',
            }}
          >
            A Legacy of Discrete Excellence
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 300, color: 'var(--color-body)', lineHeight: 1.9 }}>
              Founded in 2008 by Julian Vane, Haven & Co. was established with a singular vision: to treat luxury real estate not as a transaction, but as a curated lifestyle experience. We believe that a home is more than an asset — it is a sanctuary.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 300, color: 'var(--color-body)', lineHeight: 1.9 }}>
              Over the past decade, we have grown from a boutique agency in New York to a global powerhouse with representatives in London, Dubai, and Hong Kong. Our approach remains rooted in the same principles: absolute integrity, hyper-local expertise, and a network that reaches the world's most discerning individuals.
            </p>
          </div>

          {/* Founder signature */}
          <div
            style={{
              marginTop: '2rem', paddingTop: '1.5rem',
              borderTop: '1px solid var(--color-border)',
            }}
          >
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 500, color: 'var(--color-forest)' }}>
              Julian Vane
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 300, color: 'rgba(28,43,30,0.5)', marginTop: '0.2rem' }}>
              Founding Partner & CEO
            </p>
          </div>
        </div>

        {/* Portrait — right */}
        <div ref={imgRef} className="reveal" style={{ order: 2, transitionDelay: '150ms' }}>
          <div
            style={{
              aspectRatio: '4/5',
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBXx49CkMJi7P1_TtQea7mGkgW5Iyykv6Z9Sgq1txkD1CHARdFoGZrEkemVwVhCLhxVgxyAovomDc-wZ6m_KlERSnI_MJLZSrneb5xieA92ktiWEhkldsNdSVya7gm0_tyuxJPMXl3HmDXegJvqBjbY8xAtjtswGGMYOv5hWsBB59fgijjs_h31OvuQm_Ft3lrrcnVWdmI6OfU8GQtGZj-6PAug6Lt-HVI9N72snJ19yT5fNOg9-XmJ6j-QmlGrTEZQJJHwYh_aelQ')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center top',
              boxShadow: '0 24px 80px rgba(28,43,30,0.14)',
            }}
          />
        </div>
      </div>
    </section>
  )
}

// ─── 3. Team ──────────────────────────────────────────────────────────────────

function TeamSection() {
  const headRef = useReveal<HTMLDivElement>()

  return (
    <section style={{ backgroundColor: 'var(--color-cream-dark)', padding: '6rem 3rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div ref={headRef} className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              fontWeight: 400,
              color: 'var(--color-forest)',
              letterSpacing: '0.05em',
            }}
          >
            Our Elite Partners
          </h2>
          <div style={{ width: '3rem', height: '1px', backgroundColor: 'var(--color-gold)', margin: '1rem auto 0' }} />
        </div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '2rem',
          }}
        >
          {team.map((member, i) => (
            <TeamCard key={member.id} member={member} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TeamCard({ member, delay }: { member: typeof team[0]; delay: number }) {
  const ref = useReveal<HTMLDivElement>({ threshold: 0.08 })

  return (
    <div
      ref={ref}
      className="reveal"
      style={{
        transitionDelay: `${delay}ms`,
        backgroundColor: 'var(--color-white)',
        overflow: 'hidden',
        boxShadow: '0 2px 20px rgba(28,43,30,0.06)',
        transition: 'box-shadow 0.3s ease, transform 0.3s ease',
      }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 40px rgba(28,43,30,0.14)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 20px rgba(28,43,30,0.06)'; e.currentTarget.style.transform = 'translateY(0)' }}
    >
      {/* Portrait */}
      <div style={{ aspectRatio: '3/4', overflow: 'hidden' }}>
        <div
          className="property-card-img"
          style={{
            width: '100%', height: '100%',
            backgroundImage: `url('${member.image}')`,
            backgroundSize: 'cover', backgroundPosition: 'center top',
          }}
        />
      </div>

      {/* Info */}
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 400, color: 'var(--color-forest)', marginBottom: '0.3rem' }}>
          {member.name}
        </h3>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(28,43,30,0.5)', fontWeight: 500, marginBottom: '1rem' }}>
          {member.title}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.7rem', color: 'var(--color-gold)' }}>◎</span>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 300, fontStyle: 'italic', color: 'rgba(28,43,30,0.5)' }}>
            {member.specialisms.join(', ')}
          </p>
        </div>
      </div>
    </div>
  )
}

// ─── 4. Press Logos ───────────────────────────────────────────────────────────

function PressSection() {
  const ref = useReveal<HTMLElement>()

  const logos = [
    { name: 'Forbes',               style: { fontWeight: 900, letterSpacing: '-0.02em' } },
    { name: 'Architectural Digest', style: { fontFamily: 'Georgia, serif', fontWeight: 700, letterSpacing: '0.02em' } },
    { name: 'VOGUE',                style: { fontWeight: 900, fontStyle: 'italic', letterSpacing: '0.06em' } },
    { name: 'Robb Report',          style: { fontWeight: 700, letterSpacing: '0.02em' } },
    { name: 'WSJ',                  style: { fontFamily: 'monospace', fontWeight: 700, letterSpacing: '0.05em' } },
  ]

  return (
    <section
      ref={ref}
      className="reveal"
      style={{
        padding: '5rem 3rem',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-cream)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.6rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            fontStyle: 'italic',
            color: 'rgba(28,43,30,0.35)',
            marginBottom: '3rem',
          }}
        >
          Recognised by the World's Best
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '3rem 4rem',
            opacity: 0.5,
            transition: 'opacity 0.6s ease',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '0.5')}
        >
          {logos.map(logo => (
            <span
              key={logo.name}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
                color: 'var(--color-forest)',
                ...logo.style,
              }}
            >
              {logo.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── 5. CTA ───────────────────────────────────────────────────────────────────

function CTASection() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      className="reveal"
      style={{
        backgroundColor: 'var(--color-forest)',
        padding: '7rem 3rem',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.4rem, 6vw, 4rem)',
            fontWeight: 400,
            color: 'var(--color-cream)',
            lineHeight: 1.05,
            marginBottom: '1.5rem',
          }}
        >
          Begin Your Journey
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            fontWeight: 300,
            fontStyle: 'italic',
            color: 'rgba(247,245,240,0.7)',
            lineHeight: 1.75,
            marginBottom: '3rem',
          }}
        >
          Our private advisors are ready to guide you through the most exclusive portfolios in the world.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
          <Link
            href="/contact"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.7rem', fontWeight: 500,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--color-forest)',
              backgroundColor: 'var(--color-cream)',
              padding: '1.1rem 2.5rem',
              display: 'inline-block',
              transition: 'background-color 0.3s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-gold)')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--color-cream)')}
          >
            Request Private Viewing
          </Link>

          <Link
            href="/buy"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.7rem', fontWeight: 500,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--color-cream)',
              backgroundColor: 'transparent',
              border: '1px solid rgba(247,245,240,0.4)',
              padding: '1.1rem 2.5rem',
              display: 'inline-block',
              transition: 'border-color 0.3s ease, background-color 0.3s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-cream)'; e.currentTarget.style.backgroundColor = 'rgba(247,245,240,0.08)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(247,245,240,0.4)'; e.currentTarget.style.backgroundColor = 'transparent' }}
          >
            Global Locations
          </Link>
        </div>
      </div>
    </section>
  )
}