'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { useReveal } from '@/hooks/useReveal'
import PropertyCard from '@/components/PropertyCard'
import { featuredProperties } from '@/data/properties'
import locations from '@/data/locations'
import { featuredPosts } from '@/data/journal'

// ─── Static data ──────────────────────────────────────────────────────────────

const stats = [
  { label: 'Portfolio Size',   value: '142',     suffix: 'Listings'  },
  { label: 'Market Authority', value: 'PKR 2M+', suffix: 'Avg Value' },
  { label: 'Global Reach',     value: '38',      suffix: 'Countries' },
]

const testimonials = [
  {
    quote:  "Haven & Co didn't just find us a home — they found us a statement. Every detail of the process was handled with a level of discretion and taste we had never encountered before.",
    author: 'Isabelle R.',
    title:  'Private Collector, Geneva',
  },
  {
    quote:  "Three continents, five viewings, one perfect acquisition. The team's knowledge of off-market inventory is simply unmatched. We would not trust anyone else with a purchase of this magnitude.",
    author: 'Tariq A.',
    title:  'Managing Director, Dubai',
  },
  {
    quote:  "The Amalfi property we acquired through Haven & Co has become the crown jewel of our portfolio. Their eye for architectural significance is extraordinary.",
    author: 'Margaux & Henri L.',
    title:  'Art Patrons, Paris',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <FeaturedProperties />
      <PhilosophySection />
      <LocationsSection />
      <TestimonialsSection />
      <JournalSection />
    </>
  )
}

// ─── 1. Hero ──────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section style={{ position: 'relative', height: '100svh', width: '100%', overflow: 'hidden' }}>
      <div
        className="ken-burns"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.18), rgba(0,0,0,0.52)),
            url('https://lh3.googleusercontent.com/aida-public/AB6AXuBIP1hNge4gUj89DvZuDIDp2OhM37uoq7PqpE0yfhhd8It1wkDtsm94DB6tkLoz2O14l4-m5d2Ct-l2UXUs37-JFeXGo2SF5fFuXnObKbVTfULyfND5I176LVqwCWGmo9OdKGWD_cUhC86D5bvIL5U11VoGEZwjUqhqXqA7hdBdIDKkvfWgU6S4iNQXDCbfl9st5JMY3H7xinpDCbr94g3wbTonx7srdzlu-dR6lj44FWTocdrwbEzizc87N1boQANXotLuTnjocmA')
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div
        style={{
          position: 'relative',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 1.5rem',
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.6rem, 8vw, 6.5rem)',
            fontWeight: 300,
            lineHeight: 1.05,
            color: '#ffffff',
            maxWidth: '900px',
            marginBottom: '1.5rem',
            letterSpacing: '-0.01em',
          }}
        >
          Where Architecture Meets Aspiration
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
            fontWeight: 300,
            color: 'rgba(255,255,255,0.85)',
            letterSpacing: '0.06em',
            maxWidth: '460px',
            marginBottom: '2.75rem',
            lineHeight: 1.8,
          }}
        >
          Curating the world's most exceptional estates for the discerning visionary.
        </p>
        <Link href="/buy" className="hero-cta"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            fontWeight: 500,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'var(--color-forest)',
            backgroundColor: '#ffffff',
            padding: '1rem 2.75rem',
            display: 'inline-block',
          }}
        >
          Explore Collection
        </Link>
      </div>
    </section>
  )
}

// ─── 2. Stats Bar ─────────────────────────────────────────────────────────────

function StatsBar() {
  const ref = useReveal<HTMLElement>()
  return (
    <section ref={ref} className="reveal"
      style={{ backgroundColor: 'var(--color-forest)', padding: '3.5rem 2rem' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
        {stats.map((s, i) => (
          <div key={s.label} style={{ flex: '1 1 180px', borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.1)' : 'none', paddingLeft: i > 0 ? '2.5rem' : '0' }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.6rem', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 500, marginBottom: '0.6rem' }}>
              {s.label}
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', fontWeight: 300, color: 'var(--color-cream)', lineHeight: 1 }}>
              {s.value}{' '}
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontStyle: 'italic', color: 'rgba(201,169,110,0.55)', fontWeight: 300 }}>
                {s.suffix}
              </span>
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── 3. Featured Properties ───────────────────────────────────────────────────

function FeaturedProperties() {
  const headRef = useReveal<HTMLDivElement>()
  return (
    <section style={{ padding: '6rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div ref={headRef} className="reveal"
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem', flexWrap: 'wrap', gap: '1rem' }}
      >
        <div>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 500 }}>
            The Collection
          </span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.9rem, 4vw, 3rem)', fontWeight: 400, color: 'var(--color-forest)', marginTop: '0.6rem', lineHeight: 1.1 }}>
            Featured Estates
          </h2>
        </div>
        <Link href="/buy" style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 500, color: 'var(--color-forest)', borderBottom: '2px solid var(--color-gold)', paddingBottom: '3px' }}>
          View All Properties
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2.5rem' }}>
        {featuredProperties.map((p, i) => (
          <PropertyCard key={p.id} property={p} delay={i * 120} aspect="portrait" />
        ))}
      </div>
    </section>
  )
}

// ─── 4. Philosophy ────────────────────────────────────────────────────────────

function PhilosophySection() {
  const imgRef  = useReveal<HTMLDivElement>({ threshold: 0.1 })
  const textRef = useReveal<HTMLDivElement>()
  return (
    <section style={{ backgroundColor: 'var(--color-cream-dark)', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '5rem', alignItems: 'center' }}>
        <div ref={imgRef} className="reveal" style={{ position: 'relative' }}>
          <div style={{
            aspectRatio: '4/5',
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAVk2ugK7heOXI4q8K25JxOykur_mbAmbQ4M3HDKdcQowFNiVTaArcluUKHSKI0piTpLzBlvYnKi7vIDTHABcFHHNC7RuFMqEgb99uMl-qcz7aWyMekblbUh1Ea71LFfeRZk6VPKk0FJ3k1ljJPuX2_jE_gsFTMs_eZhgRIRMO0aAfzn6IWrd3FDiQxUiAKI67YfpmOfA8yt64bu40W2fSAe0fyP9KEb6BOeaK5w3XEoC8UxZG0u1CSHvDbanAyD9GuFxzJwpep6fU')`,
            backgroundSize: 'cover', backgroundPosition: 'center top', position: 'relative', zIndex: 1,
          }} />
          <div style={{ position: 'absolute', bottom: '-1.5rem', right: '-1.5rem', width: '100%', height: '100%', border: '2px solid rgba(201,169,110,0.3)', zIndex: 0, pointerEvents: 'none' }} />
        </div>

        <div ref={textRef} className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', transitionDelay: '150ms' }}>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 500 }}>
            Our Philosophy
          </span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3.4rem)', fontWeight: 400, color: 'var(--color-forest)', lineHeight: 1.1 }}>
            We curate legacies, not just properties.
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.93rem', fontWeight: 300, color: 'var(--color-body)', lineHeight: 1.85 }}>
            Founded on the principles of discretion, architectural excellence, and
            unwavering service, Haven & Co connects the world's most discerning buyers
            with homes that are works of art. Our agents are advisors first, leveraging
            global networks to ensure your next acquisition is a masterpiece.
          </p>
          <Link href="/about" className="philosophy-cta"
            style={{
              fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 500,
              letterSpacing: '0.22em', textTransform: 'uppercase',
              color: 'var(--color-cream)', backgroundColor: 'var(--color-forest)',
              padding: '1rem 2.5rem', display: 'inline-block', alignSelf: 'flex-start', marginTop: '0.5rem',
            }}
          >
            Meet Our Partners
          </Link>
        </div>
      </div>
    </section>
  )
}

// ─── 5. Locations ─────────────────────────────────────────────────────────────

function LocationsSection() {
  const headRef  = useReveal<HTMLDivElement>()
  const scrollRef = useRef<HTMLDivElement>(null)
  const scroll = (dir: 'left' | 'right') =>
    scrollRef.current?.scrollBy({ left: dir === 'right' ? 320 : -320, behavior: 'smooth' })

  return (
    <section style={{ padding: '6rem 0 6rem 2rem', overflow: 'hidden' }}>
      <div ref={headRef} className="reveal"
        style={{ maxWidth: '1200px', margin: '0 auto 3rem', paddingRight: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}
      >
        <div>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 500 }}>
            Global Presence
          </span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.9rem, 4vw, 3rem)', fontWeight: 400, color: 'var(--color-forest)', marginTop: '0.6rem' }}>
            Prime Locations
          </h2>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {(['‹', '›'] as const).map((ch, i) => (
            <button key={i} onClick={() => scroll(i === 0 ? 'left' : 'right')}
              aria-label={i === 0 ? 'Previous' : 'Next'} className="loc-chevron"
              style={{ width: '3rem', height: '3rem', borderRadius: '50%', border: '1px solid rgba(28,43,30,0.2)', background: 'transparent', fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--color-forest)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {ch}
            </button>
          ))}
        </div>
      </div>

      <div ref={scrollRef} className="locations-row" style={{ paddingRight: '2rem', paddingBottom: '1rem' }}>
        {locations.map(loc => (
          <Link key={loc.city} href={loc.href} className="location-card"
            style={{ minWidth: 'clamp(220px, 26vw, 300px)', position: 'relative', display: 'block' }}
          >
            <div style={{ aspectRatio: '4/5', overflow: 'hidden' }}>
              <div style={{ width: '100%', height: '100%', backgroundImage: `url('${loc.image}')`, backgroundSize: 'cover', backgroundPosition: 'center', transition: 'transform 1s ease' }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.08)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
              />
            </div>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,20,12,0.95) 0%, rgba(10,20,12,0.4) 45%, transparent 70%)' }} />
            <div style={{ position: 'absolute', bottom: '1.4rem', left: '1.4rem', color: '#ffffff', textShadow: '0 1px 8px rgba(0,0,0,0.6)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 400, marginBottom: '0.25rem', color: '#ffffff' }}>
                {loc.city}
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.85)' }}>
                {String(loc.count).padStart(2, '0')} Active Properties
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

// ─── 6. Testimonials ─────────────────────────────────────────────────────────

function TestimonialsSection() {
  const ref = useReveal<HTMLElement>()
  return (
    <section ref={ref} className="reveal" style={{ backgroundColor: 'var(--color-cream-dark)', padding: '7rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto 5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <span style={{ display: 'block', width: '2.5rem', height: '1px', backgroundColor: 'var(--color-gold)', flexShrink: 0 }} />
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 500 }}>
          Client Stories
        </span>
      </div>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '4rem' }}>
        {testimonials.map((t, i) => (
          <TestimonialCard key={i} testimonial={t} delay={i * 150} />
        ))}
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial, delay }: { testimonial: typeof testimonials[0]; delay: number }) {
  const ref = useReveal<HTMLDivElement>({ threshold: 0.1 })
  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms`, display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      <span style={{ fontFamily: 'var(--font-heading)', fontSize: '5rem', lineHeight: 0.6, color: 'var(--color-gold)', opacity: 0.45, display: 'block', userSelect: 'none' }}>
        &ldquo;
      </span>
      <p style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1rem, 1.8vw, 1.25rem)', fontWeight: 400, fontStyle: 'italic', color: 'var(--color-forest)', lineHeight: 1.7 }}>
        {testimonial.quote}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ display: 'block', width: '1.5rem', height: '1px', backgroundColor: 'var(--color-gold)', flexShrink: 0 }} />
        <div>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 500, color: 'var(--color-forest)', letterSpacing: '0.04em' }}>{testimonial.author}</p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 300, color: 'rgba(28,43,30,0.5)', letterSpacing: '0.06em', marginTop: '0.2rem' }}>{testimonial.title}</p>
        </div>
      </div>
    </div>
  )
}

// ─── 7. Journal ───────────────────────────────────────────────────────────────

function JournalSection() {
  const headRef = useReveal<HTMLDivElement>()
  return (
    <section style={{ backgroundColor: 'var(--color-cream)', padding: '7rem 2rem' }}>
      <div ref={headRef} className="reveal"
        style={{ maxWidth: '1200px', margin: '0 auto 4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}
      >
        <div>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 500 }}>
            The Journal
          </span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 400, color: 'var(--color-forest)', marginTop: '0.75rem' }}>
            Perspectives & Intelligence
          </h2>
        </div>
        <Link href="/journal" style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-forest)', borderBottom: '1px solid var(--color-gold)', paddingBottom: '3px' }}>
          View All Articles
        </Link>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem' }}>
        {featuredPosts.map((post, i) => (
          <JournalCard key={post.id} post={post} delay={i * 120} />
        ))}
      </div>
    </section>
  )
}

function JournalCard({ post, delay }: { post: typeof featuredPosts[0]; delay: number }) {
  const ref = useReveal<HTMLAnchorElement>({ threshold: 0.1 })
  return (
    <a ref={ref} href={`/journal/${post.id}`} className="reveal property-card"
      style={{ display: 'block', cursor: 'pointer', transitionDelay: `${delay}ms` }}
    >
      <div style={{ overflow: 'hidden', marginBottom: '1.5rem', aspectRatio: '16/10' }}>
        <div className="property-card-img" style={{ width: '100%', height: '100%', backgroundImage: `url('${post.image}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 500 }}>
          {post.category}
        </span>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', color: 'rgba(28,43,30,0.4)', fontWeight: 300 }}>
          {post.date}
        </span>
      </div>
      <h3 className="property-card-link-line"
        style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.05rem, 2vw, 1.3rem)', fontWeight: 400, color: 'var(--color-forest)', lineHeight: 1.35, display: 'inline-block' }}
      >
        {post.title}
      </h3>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 400, letterSpacing: '0.1em', color: 'var(--color-gold)', marginTop: '1.1rem', textTransform: 'uppercase' }}>
        Read Article →
      </p>
    </a>
  )
}