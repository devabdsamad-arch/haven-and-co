'use client'

import Link from 'next/link'
import { useReveal } from '@/hooks/useReveal'
import type { Property } from '@/data/properties'

type Props = {
  property:    Property
  delay?:      number
  /** 'portrait' = 3/4 ratio (homepage), 'landscape' = 4/3 ratio (buy page grid) */
  aspect?:     'portrait' | 'landscape'
  /** Show bed/bath/sqft stats below the price */
  showStats?:  boolean
}

export default function PropertyCard({
  property,
  delay    = 0,
  aspect   = 'portrait',
  showStats = false,
}: Props) {
  const ref = useReveal<HTMLDivElement>({ threshold: 0.08 })

  const aspectRatio = aspect === 'portrait' ? '3 / 4' : '4 / 3'

  return (
    <div
      ref={ref}
      className="reveal property-card"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <Link href={`/properties/${property.id}`} style={{ display: 'block' }}>

        {/* Image */}
        <div style={{ overflow: 'hidden', aspectRatio, marginBottom: '1.25rem', position: 'relative' }}>
          <div
            className="property-card-img"
            style={{
              width: '100%',
              height: '100%',
              backgroundImage: `url('${property.image}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />

          {/* Status badge */}
          {property.status !== 'For Sale' && (
            <span
              style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                fontFamily: 'var(--font-body)',
                fontSize: '0.6rem',
                fontWeight: 500,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--color-cream)',
                backgroundColor: 'var(--color-gold)',
                padding: '0.3rem 0.75rem',
              }}
            >
              {property.status}
            </span>
          )}
        </div>

        {/* Name */}
        <h3
          className="property-card-link-line"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.2rem',
            fontWeight: 400,
            color: 'var(--color-forest)',
            marginBottom: '0.3rem',
            display: 'inline-block',
            lineHeight: 1.2,
          }}
        >
          {property.name}
        </h3>

        {/* Location */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.68rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(74,74,74,0.55)',
            marginBottom: showStats ? '0.65rem' : '0.65rem',
            display: 'block',
          }}
        >
          {property.location}
        </p>

        {/* Price */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            fontWeight: 500,
            color: 'var(--color-gold)',
            marginBottom: showStats ? '1rem' : 0,
          }}
        >
          {property.price}
        </p>

        {/* Stats row — optional */}
        {showStats && (
          <div
            style={{
              display: 'flex',
              gap: '1.5rem',
              paddingTop: '0.85rem',
              borderTop: '1px solid var(--color-border)',
            }}
          >
            {[
              { label: 'Beds',  value: property.beds },
              { label: 'Baths', value: property.baths },
              { label: 'Sq Ft', value: property.sqft.toLocaleString() },
            ].map(stat => (
              <div key={stat.label}>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    color: 'var(--color-forest)',
                    lineHeight: 1,
                    marginBottom: '0.2rem',
                  }}
                >
                  {stat.value}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.6rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'rgba(74,74,74,0.45)',
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </Link>
    </div>
  )
}