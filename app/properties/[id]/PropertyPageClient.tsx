'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useReveal } from '@/hooks/useReveal'
import type { Property } from '@/data/properties'

// ─── Page Client ──────────────────────────────────────────────────────────────

export default function PropertyPageClient({
  property,
  similar,
}: {
  property: Property
  similar:  Property[]
}) {
  return (
    <>
      <HeroSection property={property} />
      <ContentSection property={property} />
      <SimilarProperties properties={similar} />
    </>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function HeroSection({ property }: { property: Property }) {
  return (
    <section style={{ position: 'relative', height: '100svh', width: '100%', overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('${property.image}')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(28,43,30,0.85) 0%, rgba(28,43,30,0.2) 50%, transparent 100%)' }} />

      <div
        style={{
          position: 'absolute', bottom: '3.5rem', left: 0, right: 0,
          maxWidth: '1200px', margin: '0 auto', padding: '0 3rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          flexWrap: 'wrap', gap: '1.5rem',
        }}
      >
        <div>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 500 }}>
            Exclusively Listed
          </span>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.4rem, 6vw, 5rem)', fontWeight: 300, color: '#ffffff', lineHeight: 1.05, marginTop: '0.5rem' }}>
            {property.name}
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 300, color: 'rgba(255,255,255,0.75)', marginTop: '0.5rem' }}>
            {property.location}
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 300, color: 'var(--color-gold)', lineHeight: 1 }}>
            {property.price}
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginTop: '0.4rem' }}>
            Listing Price
          </p>
        </div>
      </div>
    </section>
  )
}

// ─── Main Content ─────────────────────────────────────────────────────────────

function ContentSection({ property }: { property: Property }) {
  const [activeTab, setActiveTab] = useState<'overview' | 'amenities'>('overview')

  return (
    <section style={{ backgroundColor: 'var(--color-cream)', padding: '5rem 3rem' }}>
      <div
        className="property-content-grid"
        style={{
          maxWidth: '1200px', margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 2fr) minmax(280px, 1fr)',
          gap: '4rem',
          alignItems: 'start',
        }}
      >
        {/* Left column */}
        <div>
          <Gallery property={property} />
          <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
          {activeTab === 'overview'  && <Overview  property={property} />}
          {activeTab === 'amenities' && <Amenities property={property} />}
        </div>

        {/* Sticky sidebar */}
        <aside style={{ position: 'sticky', top: '6rem' }}>
          <EnquirySidebar property={property} />
        </aside>
      </div>
    </section>
  )
}

// ─── Gallery ─────────────────────────────────────────────────────────────────

function Gallery({ property }: { property: Property }) {
  const images = [property.image, ...property.gallery]

  return (
    <div style={{ marginBottom: '3rem' }}>
      <div
        className="property-gallery"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gridTemplateRows: '1fr 1fr',
          gap: '0.75rem',
          height: '520px',
        }}
      >
        {/* Large left — spans 2 rows */}
        <div style={{ gridRow: '1 / 3', overflow: 'hidden' }}>
          <div
            style={{ width: '100%', height: '100%', backgroundImage: `url('${images[0]}')`, backgroundSize: 'cover', backgroundPosition: 'center', transition: 'transform 0.7s ease' }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          />
        </div>

        {/* Top right */}
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{ width: '100%', height: '100%', backgroundImage: `url('${images[1] || images[0]}')`, backgroundSize: 'cover', backgroundPosition: 'center', transition: 'transform 0.7s ease' }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          />
        </div>

        {/* Bottom right — split into two small tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <div style={{ overflow: 'hidden' }}>
            <div
              style={{ width: '100%', height: '100%', backgroundImage: `url('${images[2] || images[0]}')`, backgroundSize: 'cover', backgroundPosition: 'center', transition: 'transform 0.7s ease' }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
            />
          </div>
          {/* Last tile with +N overlay */}
          <div style={{ position: 'relative', overflow: 'hidden' }}>
            <div style={{ width: '100%', height: '100%', backgroundImage: `url('${images[3] || images[0]}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            {images.length > 4 && (
              <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(28,43,30,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 500, letterSpacing: '0.1em', color: '#fff' }}>
                  +{images.length - 4} Photos
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────

function Tabs({
  activeTab,
  setActiveTab,
}: {
  activeTab:    string
  setActiveTab: (t: 'overview' | 'amenities') => void
}) {
  return (
    <div style={{ borderBottom: '1px solid var(--color-border)', display: 'flex', gap: '2.5rem', marginBottom: '2.5rem' }}>
      {(['overview', 'amenities'] as const).map(tab => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          style={{
            fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 500,
            letterSpacing: '0.16em', textTransform: 'uppercase',
            color: activeTab === tab ? 'var(--color-forest)' : 'rgba(28,43,30,0.4)',
            background: 'none', border: 'none',
            borderBottom: activeTab === tab ? '2px solid var(--color-forest)' : '2px solid transparent',
            paddingBottom: '1rem', cursor: 'pointer',
            transition: 'color 0.2s ease',
          }}
        >
          {tab.charAt(0).toUpperCase() + tab.slice(1)}
        </button>
      ))}
    </div>
  )
}

// ─── Overview ─────────────────────────────────────────────────────────────────

function Overview({ property }: { property: Property }) {
  const ref = useReveal<HTMLDivElement>()
  return (
    <div ref={ref} className="reveal">
      <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 400, color: 'var(--color-forest)', marginBottom: '1.5rem' }}>
        Unparalleled Luxury & Design
      </h2>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 300, color: 'var(--color-body)', lineHeight: 1.9, marginBottom: '2.5rem' }}>
        {property.description}
      </p>

      <div
        style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: '1rem', backgroundColor: 'var(--color-cream-dark)', padding: '2rem',
        }}
      >
        {[
          { label: 'Bedrooms',  value: property.beds },
          { label: 'Bathrooms', value: property.baths },
          { label: 'Sq Ft',     value: property.sqft.toLocaleString() },
          { label: 'Type',      value: property.type },
          { label: 'Status',    value: property.status },
          { label: 'Location',  value: property.city },
        ].map(d => (
          <div key={d.label}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.58rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 500, marginBottom: '0.35rem' }}>
              {d.label}
            </p>
            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 400, color: 'var(--color-forest)' }}>
              {d.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Amenities ────────────────────────────────────────────────────────────────

function Amenities({ property }: { property: Property }) {
  const ref  = useReveal<HTMLDivElement>()
  const half = Math.ceil(property.amenities.length / 2)

  return (
    <div ref={ref} className="reveal">
      <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 400, color: 'var(--color-forest)', marginBottom: '2rem' }}>
        Property Amenities
      </h2>
      <div
        className="amenities-grid"
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', backgroundColor: 'var(--color-cream-dark)', padding: '2rem' }}
      >
        {[property.amenities.slice(0, half), property.amenities.slice(half)].map((col, ci) => (
          <ul key={ci} style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {col.map(a => (
              <li key={a} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ display: 'block', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--color-gold)', flexShrink: 0 }} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.88rem', fontWeight: 300, color: 'var(--color-body)' }}>{a}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

// ─── Enquiry Sidebar ──────────────────────────────────────────────────────────

function EnquirySidebar({ property }: { property: Property }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const inputStyle = {
    width: '100%', fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 300,
    color: 'var(--color-forest)', backgroundColor: 'var(--color-cream)',
    border: '1px solid var(--color-border)', padding: '0.75rem 1rem',
    outline: 'none', boxSizing: 'border-box' as const,
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const { submitEnquiry } = await import('@/lib/supabase')
      await submitEnquiry({ ...form, interest: 'Buy', property_id: property.id })
      setSent(true)
    } catch (err) { console.error(err) }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Price + stats card */}
      <div style={{ border: '1px solid var(--color-border)', backgroundColor: '#fff', padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', marginBottom: '1.5rem' }}>
          <div>
            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 400, color: 'var(--color-forest)' }}>{property.price}</p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'rgba(28,43,30,0.45)', marginTop: '0.25rem' }}>Listing Price</p>
          </div>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.6rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--color-gold)', backgroundColor: 'rgba(201,169,110,0.1)', padding: '0.3rem 0.7rem', fontWeight: 500 }}>
            {property.status}
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', marginBottom: '1.5rem' }}>
          {[
            { label: 'Beds',  value: property.beds },
            { label: 'Baths', value: property.baths },
            { label: 'Sqft',  value: `${(property.sqft / 1000).toFixed(1)}k` },
          ].map((s, i) => (
            <div key={s.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', borderRight: i < 2 ? '1px solid var(--color-border)' : 'none', padding: '0.5rem 0' }}>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 400, color: 'var(--color-forest)', lineHeight: 1 }}>{s.value}</p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(28,43,30,0.4)', marginTop: '0.3rem' }}>{s.label}</p>
            </div>
          ))}
        </div>

        <Link
          href="/contact"
          style={{ display: 'block', textAlign: 'center', fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--color-cream)', backgroundColor: 'var(--color-forest)', padding: '1rem', transition: 'background-color 0.25s ease' }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-gold)')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--color-forest)')}
        >
          Schedule a Viewing
        </Link>
      </div>

      {/* Enquiry form */}
      <div style={{ border: '1px solid var(--color-border)', backgroundColor: '#fff', padding: '2rem' }}>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 500, marginBottom: '1.25rem' }}>
          Request Information
        </p>

        {sent ? (
          <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontStyle: 'italic', color: 'var(--color-forest)', textAlign: 'center', padding: '1.5rem 0' }}>
            Thank you. We'll be in touch shortly.
          </p>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {[
              { key: 'name',    placeholder: 'Your name',         type: 'text',  required: true  },
              { key: 'email',   placeholder: 'Email address',     type: 'email', required: true  },
              { key: 'phone',   placeholder: 'Phone (optional)',   type: 'text',  required: false },
            ].map(f => (
              <input
                key={f.key}
                type={f.type}
                required={f.required}
                placeholder={f.placeholder}
                value={form[f.key as keyof typeof form]}
                onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                style={inputStyle}
                onFocus={e  => (e.currentTarget.style.borderColor = 'var(--color-gold)')}
                onBlur={e   => (e.currentTarget.style.borderColor = 'var(--color-border)')}
              />
            ))}
            <textarea
              placeholder="Message"
              rows={3}
              value={form.message}
              onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
              style={{ ...inputStyle, resize: 'vertical' }}
              onFocus={e => (e.currentTarget.style.borderColor = 'var(--color-gold)')}
              onBlur={e  => (e.currentTarget.style.borderColor = 'var(--color-border)')}
            />
            <button
              type="submit"
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#fff', backgroundColor: 'var(--color-gold)', border: 'none', padding: '1rem', cursor: 'pointer', marginTop: '0.25rem', transition: 'background-color 0.25s ease' }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-forest)')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--color-gold)')}
            >
              Send Enquiry
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

// ─── Similar Properties ───────────────────────────────────────────────────────

function SimilarProperties({ properties }: { properties: Property[] }) {
  const ref = useReveal<HTMLElement>()
  if (!properties.length) return null

  return (
    <section ref={ref} className="reveal" style={{ backgroundColor: 'var(--color-cream-dark)', padding: '6rem 3rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 400, color: 'var(--color-forest)' }}>
              Similar Properties
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 300, color: 'rgba(28,43,30,0.5)', marginTop: '0.35rem' }}>
              Hand-picked estates for your consideration
            </p>
          </div>
          <Link href="/buy" style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-forest)', borderBottom: '1px solid var(--color-gold)', paddingBottom: '3px' }}>
            View all properties
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
          {properties.map((p, i) => (
            <SimilarCard key={p.id} property={p} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SimilarCard({ property, delay }: { property: Property; delay: number }) {
  const ref = useReveal<HTMLDivElement>({ threshold: 0.1 })
  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>
      <Link href={`/properties/${property.id}`} style={{ display: 'block' }}>
        <div style={{ aspectRatio: '4/3', overflow: 'hidden', marginBottom: '1.25rem' }}>
          <div className="property-card-img" style={{ width: '100%', height: '100%', backgroundImage: `url('${property.image}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        </div>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 500, color: 'var(--color-gold)', marginBottom: '0.35rem' }}>{property.price}</p>
        <h3 className="property-card-link-line" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontWeight: 400, color: 'var(--color-forest)', display: 'inline-block', marginBottom: '0.5rem' }}>
          {property.name}
        </h3>
        <div style={{ display: 'flex', gap: '1rem', paddingTop: '0.6rem', borderTop: '1px solid var(--color-border)' }}>
          {[`${property.beds} Beds`, `${property.baths} Baths`, `${property.sqft.toLocaleString()} sqft`].map(s => (
            <span key={s} style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', fontWeight: 300, color: 'rgba(28,43,30,0.45)' }}>{s}</span>
          ))}
        </div>
      </Link>
    </div>
  )
}