'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useReveal } from '@/hooks/useReveal'
import properties, { allCities, allTypes, type Property } from '@/data/properties'

const PAGE_SIZE  = 6
const PRICE_MAX  = 1200000000

type Filters = {
  location: string
  type:     string
  maxPrice: number
  beds:     number
  search:   string
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function BuyPage() {
  const [filters, setFilters] = useState<Filters>({
    location: '', type: '', maxPrice: PRICE_MAX, beds: 0, search: '',
  })
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => properties.filter(p => {
    if (filters.location && p.city !== filters.location)                          return false
    if (filters.type     && p.type !== filters.type)                              return false
    if (p.priceRaw > filters.maxPrice)                                            return false
    if (filters.beds > 0 && p.beds < filters.beds)                               return false
    if (filters.search && !p.name.toLowerCase().includes(filters.search.toLowerCase()) &&
        !p.location.toLowerCase().includes(filters.search.toLowerCase()))         return false
    return true
  }), [filters])

  const visible = filtered.slice(0, page * PAGE_SIZE)
  const hasMore = visible.length < filtered.length

  const set = <K extends keyof Filters>(key: K, val: Filters[K]) => {
    setFilters(f => ({ ...f, [key]: val }))
    setPage(1)
  }

  return (
    <>
      <HeroSection filters={filters} set={set} />
      <GridSection
        filtered={filtered}
        visible={visible}
        hasMore={hasMore}
        onLoadMore={() => setPage(p => p + 1)}
      />
    </>
  )
}

// ─── Hero + Search Bar ────────────────────────────────────────────────────────

function HeroSection({
  filters,
  set,
}: {
  filters: Filters
  set: <K extends keyof Filters>(key: K, val: Filters[K]) => void
}) {
  return (
    <section
      style={{
        backgroundColor: 'var(--color-cream-dark)',
        paddingTop: '9rem',
        paddingBottom: '6rem',
        paddingLeft: '2rem',
        paddingRight: '2rem',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
            fontWeight: 300,
            color: 'var(--color-forest)',
            lineHeight: 1.05,
            letterSpacing: '-0.01em',
            marginBottom: '1.25rem',
          }}
        >
          Find Your Forever Home.
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
            fontWeight: 300,
            color: 'rgba(28,43,30,0.65)',
            lineHeight: 1.8,
            maxWidth: '440px',
            margin: '0 auto 3.5rem',
          }}
        >
          Discover curated luxury properties tailored to your unique lifestyle and aesthetic.
        </p>
      </div>

      {/* Floating search bar */}
      <div
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          backgroundColor: 'var(--color-white)',
          boxShadow: '0 8px 40px rgba(28,43,30,0.12)',
          borderRadius: '4px',
          padding: '0.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem',
          alignItems: 'stretch',
        }}
      >
        {/* Location */}
        <FilterSelect
          label="Location"
          value={filters.location}
          onChange={v => set('location', v)}
        >
          <option value="">Location</option>
          {allCities.map(c => <option key={c} value={c}>{c}</option>)}
        </FilterSelect>

        {/* Type */}
        <FilterSelect
          label="Property Type"
          value={filters.type}
          onChange={v => set('type', v)}
        >
          <option value="">Property Type</option>
          {allTypes.map(t => <option key={t} value={t}>{t}</option>)}
        </FilterSelect>

        {/* Price */}
        <FilterSelect
          label="Price Range"
          value={String(filters.maxPrice)}
          onChange={v => set('maxPrice', Number(v))}
        >
          <option value={PRICE_MAX}>Price Range</option>
          <option value={400000000}>Up to PKR 400M</option>
          <option value={600000000}>Up to PKR 600M</option>
          <option value={800000000}>Up to PKR 800M</option>
          <option value={1000000000}>Up to PKR 1B</option>
        </FilterSelect>

        {/* Beds */}
        <FilterSelect
          label="Bedrooms"
          value={String(filters.beds)}
          onChange={v => set('beds', Number(v))}
        >
          <option value={0}>Bedrooms</option>
          {[3, 4, 5, 6, 7].map(n => <option key={n} value={n}>{n}+ Beds</option>)}
        </FilterSelect>

        {/* Search input */}
        <input
          type="text"
          placeholder="Search city or property..."
          value={filters.search}
          onChange={e => set('search', e.target.value)}
          style={{
            flex: '1 1 160px',
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            fontWeight: 300,
            color: 'var(--color-forest)',
            backgroundColor: 'var(--color-cream)',
            border: 'none',
            borderRadius: '2px',
            padding: '0.75rem 1rem',
            outline: 'none',
            minWidth: '150px',
          }}
        />

        {/* Search button */}
        <button
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.68rem',
            fontWeight: 500,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#fff',
            backgroundColor: 'var(--color-gold)',
            border: 'none',
            borderRadius: '2px',
            padding: '0.75rem 1.75rem',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            transition: 'background-color 0.25s ease',
          }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-forest)')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--color-gold)')}
        >
          Search
        </button>
      </div>
    </section>
  )
}

function FilterSelect({
  label,
  value,
  onChange,
  children,
}: {
  label:    string
  value:    string
  onChange: (v: string) => void
  children: React.ReactNode
}) {
  return (
    <div style={{ position: 'relative', flex: '1 1 120px' }}>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        aria-label={label}
        style={{
          width: '100%',
          height: '100%',
          fontFamily: 'var(--font-body)',
          fontSize: '0.8rem',
          fontWeight: 300,
          color: value ? 'var(--color-forest)' : 'rgba(28,43,30,0.5)',
          backgroundColor: 'var(--color-cream)',
          border: 'none',
          borderRadius: '2px',
          padding: '0.75rem 2rem 0.75rem 1rem',
          appearance: 'none',
          WebkitAppearance: 'none',
          cursor: 'pointer',
          outline: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23C9A96E'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 0.75rem center',
          backgroundSize: '8px',
        }}
      >
        {children}
      </select>
    </div>
  )
}

// ─── Property Grid ────────────────────────────────────────────────────────────

function GridSection({
  filtered,
  visible,
  hasMore,
  onLoadMore,
}: {
  filtered:   Property[]
  visible:    Property[]
  hasMore:    boolean
  onLoadMore: () => void
}) {
  const headRef = useReveal<HTMLDivElement>()

  return (
    <section
      style={{
        backgroundColor: 'var(--color-cream)',
        padding: '5rem 3rem 7rem',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header row */}
        <div
          ref={headRef}
          className="reveal"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '3.5rem',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 500 }}>
              Featured Collection
            </span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 400, color: 'var(--color-forest)', marginTop: '0.5rem' }}>
              Exquisite Residences
            </h2>
          </div>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'rgba(28,43,30,0.45)', letterSpacing: '0.06em' }}>
            Showing <strong style={{ color: 'var(--color-forest)', fontWeight: 500 }}>{visible.length}</strong> of <strong style={{ color: 'var(--color-forest)', fontWeight: 500 }}>{filtered.length}</strong> properties
          </p>
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '6rem 0' }}>
            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 400, color: 'var(--color-forest)', fontStyle: 'italic', marginBottom: '1rem' }}>
              No properties match your search.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 300, color: 'var(--color-body)' }}>
              Try adjusting your filters or{' '}
              <Link href="/contact" style={{ color: 'var(--color-gold)', borderBottom: '1px solid var(--color-gold)' }}>
                speak with an advisor
              </Link>{' '}
              about off-market listings.
            </p>
          </div>
        )}

        {/* Grid */}
        {filtered.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '3.5rem 2.5rem',
            }}
          >
            {visible.map((p, i) => (
              <BuyPropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        )}

        {/* Load More */}
        {hasMore && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '5rem' }}>
            <button
              onClick={onLoadMore}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.7rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--color-gold)',
                backgroundColor: 'transparent',
                border: '1px solid var(--color-gold)',
                padding: '1.1rem 3.5rem',
                cursor: 'pointer',
                transition: 'background-color 0.3s ease, color 0.3s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--color-gold)'; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--color-gold)' }}
            >
              Load More Properties
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

// ─── Buy Property Card (matches mockup style) ─────────────────────────────────

function BuyPropertyCard({ property, index }: { property: Property; index: number }) {
  const ref = useReveal<HTMLDivElement>({ threshold: 0.08 })

  return (
    <div
      ref={ref}
      className="reveal"
      style={{ transitionDelay: `${(index % PAGE_SIZE) * 80}ms` }}
    >
      <Link href={`/properties/${property.id}`} style={{ display: 'block' }}>

        {/* Image */}
        <div style={{ position: 'relative', aspectRatio: '4/5', overflow: 'hidden', marginBottom: '1.25rem' }}>
          <div
            className="property-card-img"
            style={{
              width: '100%', height: '100%',
              backgroundImage: `url('${property.image}')`,
              backgroundSize: 'cover', backgroundPosition: 'center',
            }}
          />

          {/* Exclusive / status badge */}
          {property.featured && (
            <div style={{
              position: 'absolute', top: '1rem', right: '1rem',
              backgroundColor: 'rgba(247,245,240,0.92)',
              fontFamily: 'var(--font-body)', fontSize: '0.58rem',
              fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--color-forest)', padding: '0.35rem 0.75rem',
            }}>
              Exclusive
            </div>
          )}
          {property.status !== 'For Sale' && (
            <div style={{
              position: 'absolute', top: '1rem', left: '1rem',
              backgroundColor: 'var(--color-gold)',
              fontFamily: 'var(--font-body)', fontSize: '0.58rem',
              fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase',
              color: '#fff', padding: '0.35rem 0.75rem',
            }}>
              {property.status}
            </div>
          )}
        </div>

        {/* Name */}
        <h3
          className="property-card-link-line"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
            fontWeight: 400,
            color: 'var(--color-forest)',
            marginBottom: '0.35rem',
            display: 'inline-block',
            lineHeight: 1.2,
          }}
        >
          {property.name}
        </h3>

        {/* Location */}
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 300,
          color: 'rgba(28,43,30,0.5)', letterSpacing: '0.06em', marginBottom: '0.65rem',
          display: 'flex', alignItems: 'center', gap: '0.3rem',
        }}>
          <svg width="10" height="13" viewBox="0 0 10 13" fill="none" style={{ flexShrink: 0, opacity: 0.5 }}>
            <path d="M5 0C2.24 0 0 2.24 0 5c0 3.75 5 8 5 8s5-4.25 5-8c0-2.76-2.24-5-5-5zm0 6.5A1.5 1.5 0 1 1 5 3.5a1.5 1.5 0 0 1 0 3z" fill="currentColor"/>
          </svg>
          {property.location}
        </p>

        {/* Price */}
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '1.1rem', fontWeight: 500,
          color: 'var(--color-gold)', marginBottom: '1rem',
        }}>
          {property.price}
        </p>

        {/* Stats row */}
        <div style={{
          display: 'flex', gap: '1.25rem',
          paddingTop: '0.85rem',
          borderTop: '1px solid var(--color-border)',
        }}>
          {[
            { icon: '🛏', label: `${property.beds} Beds` },
            { icon: '🛁', label: `${property.baths} Baths` },
            { icon: '⬛', label: `${property.sqft.toLocaleString()} sqft` },
          ].map(s => (
            <span key={s.label} style={{
              fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 300,
              color: 'rgba(28,43,30,0.5)', display: 'flex', alignItems: 'center', gap: '0.3rem',
            }}>
              {s.label}
            </span>
          ))}
        </div>
      </Link>
    </div>
  )
}