'use client'

import { useState } from 'react'
import { submitEnquiry } from '@/lib/supabase'

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <main style={{ display: 'flex', minHeight: '100svh', flexDirection: 'row' }} className="contact-layout">
      <PhotoPanel />
      <FormPanel />
    </main>
  )
}

// ─── Left: Editorial Photo ─────────────────────────────────────────────────────

function PhotoPanel() {
  return (
    <div
      className="contact-photo-panel"
      style={{
        position: 'sticky',
        top: 0,
        width: '50%',
        height: '100svh',
        flexShrink: 0,
        overflow: 'hidden',
      }}
    >
      {/* Photo */}
      <div
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuChJzM_NxDwPGrL0iw3XObcIghgqLOt8fpXJ6XWOCFZh4KhdpUdhznVNBX7jaC8N2Zl9U4PB5Pj0JRwQlUdWrvHqLUaLqH5jaWRc-VlcLNvkHPYayECF2p-jgGEnX5eQeHYRqKSqpBkCeZyp5KrrZckAt_G24PFWf7wfowMWOCYTVMuMvs8_q9Gjxd2NojP6tzShxzTvtPSYKq4lLp5yZJYFpS-IGCVqjKu8MhHFvZ174KSkW0cqytc7HvtIidTFJmXkz-hUdNlMwY')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Subtle overlay */}
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(28,43,30,0.08)' }} />

      {/* Bottom caption */}
      <div
        style={{
          position: 'absolute', bottom: '2.5rem', left: '2.5rem',
          color: '#ffffff', zIndex: 1,
        }}
      >
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)', marginBottom: '0.5rem' }}>
          Portfolio No. 42
        </p>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 300, fontStyle: 'italic', color: '#ffffff' }}>
          The Serenity Suite, London
        </h3>
      </div>
    </div>
  )
}

// ─── Right: Form Panel ────────────────────────────────────────────────────────

function FormPanel() {
  const [form, setForm]   = useState({ name: '', email: '', phone: '', interest: 'General' as const, message: '' })
  const [sent, setSent]   = useState(false)
  const [error, setError] = useState('')

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      await submitEnquiry(form)
      setSent(true)
    } catch {
      setError('Something went wrong. Please try again or email us directly.')
    }
  }

  // Shared underline input style
  const fieldStyle = {
    width: '100%',
    fontFamily: 'var(--font-body)',
    fontSize: '0.92rem',
    fontWeight: 300,
    color: 'var(--color-forest)',
    backgroundColor: 'transparent',
    border: 'none',
    borderBottom: '1px solid rgba(28,43,30,0.18)',
    padding: '0.75rem 0',
    outline: 'none',
    transition: 'border-color 0.2s ease',
    appearance: 'none' as const,
  }

  const labelStyle = {
    fontFamily: 'var(--font-body)',
    fontSize: '0.6rem',
    letterSpacing: '0.22em',
    textTransform: 'uppercase' as const,
    color: 'rgba(28,43,30,0.45)',
    fontWeight: 500,
    display: 'block',
    marginBottom: '0.25rem',
  }

  return (
    <div
      className="contact-form-panel"
      style={{
        width: '50%',
        minHeight: '100svh',
        backgroundColor: '#F2F0EB',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8rem 4rem 5rem',
      }}
    >
      <div style={{ width: '100%', maxWidth: '520px' }}>

        {/* Heading */}
        <div style={{ marginBottom: '3rem' }}>
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.8rem, 5vw, 4.5rem)',
              fontWeight: 400,
              color: 'var(--color-forest)',
              lineHeight: 1.05,
              marginBottom: '1.25rem',
            }}
          >
            Get In Touch
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              fontWeight: 300,
              color: 'rgba(28,43,30,0.65)',
              lineHeight: 1.75,
              maxWidth: '400px',
            }}
          >
            From first enquiry to final acquisition, we're here to guide every step of your journey.
          </p>
        </div>

        {/* Success state */}
        {sent ? (
          <div style={{ padding: '3rem 0' }}>
            <span style={{ display: 'block', width: '2rem', height: '1px', backgroundColor: 'var(--color-gold)', marginBottom: '1.5rem' }} />
            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 400, fontStyle: 'italic', color: 'var(--color-forest)', marginBottom: '0.75rem' }}>
              Thank you for reaching out.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 300, color: 'rgba(28,43,30,0.6)', lineHeight: 1.7 }}>
              A member of our team will be in touch within one business day.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            {/* Row 1: Name + Email */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }} className="form-row">
              <div>
                <label style={labelStyle}>Name</label>
                <input
                  required type="text" placeholder="Your full name"
                  value={form.name} onChange={set('name')}
                  style={fieldStyle}
                  onFocus={e  => (e.currentTarget.style.borderBottomColor = 'var(--color-forest)')}
                  onBlur={e   => (e.currentTarget.style.borderBottomColor = 'rgba(28,43,30,0.18)')}
                />
              </div>
              <div>
                <label style={labelStyle}>Email</label>
                <input
                  required type="email" placeholder="email@example.com"
                  value={form.email} onChange={set('email')}
                  style={fieldStyle}
                  onFocus={e  => (e.currentTarget.style.borderBottomColor = 'var(--color-forest)')}
                  onBlur={e   => (e.currentTarget.style.borderBottomColor = 'rgba(28,43,30,0.18)')}
                />
              </div>
            </div>

            {/* Row 2: Phone + Interest */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }} className="form-row">
              <div>
                <label style={labelStyle}>Phone</label>
                <input
                  type="tel" placeholder="+44 (0) 20 0000 0000"
                  value={form.phone} onChange={set('phone')}
                  style={fieldStyle}
                  onFocus={e  => (e.currentTarget.style.borderBottomColor = 'var(--color-forest)')}
                  onBlur={e   => (e.currentTarget.style.borderBottomColor = 'rgba(28,43,30,0.18)')}
                />
              </div>
              <div>
                <label style={labelStyle}>Interest</label>
                <select
                  value={form.interest} onChange={set('interest')}
                  style={{
                    ...fieldStyle,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%231C2B1E'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 0 center',
                    backgroundSize: '8px',
                    paddingRight: '1.25rem',
                    cursor: 'pointer',
                  }}
                  onFocus={e  => (e.currentTarget.style.borderBottomColor = 'var(--color-forest)')}
                  onBlur={e   => (e.currentTarget.style.borderBottomColor = 'rgba(28,43,30,0.18)')}
                >
                  <option value="Buy">Buy a Property</option>
                  <option value="Rent">Rent a Property</option>
                  <option value="Valuation">Property Valuation</option>
                  <option value="General">General Enquiry</option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div>
              <label style={labelStyle}>Message</label>
              <textarea
                placeholder="Tell us about your requirements"
                rows={4}
                value={form.message} onChange={set('message')}
                style={{ ...fieldStyle, resize: 'none' }}
                onFocus={e  => (e.currentTarget.style.borderBottomColor = 'var(--color-forest)')}
                onBlur={e   => (e.currentTarget.style.borderBottomColor = 'rgba(28,43,30,0.18)')}
              />
            </div>

            {/* Error */}
            {error && (
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: '#b00', fontWeight: 300 }}>
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.7rem', fontWeight: 500,
                letterSpacing: '0.22em', textTransform: 'uppercase',
                color: '#fff', backgroundColor: 'var(--color-forest)',
                border: 'none', padding: '1.2rem 3rem',
                cursor: 'pointer', alignSelf: 'flex-start',
                transition: 'background-color 0.3s ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-gold)')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--color-forest)')}
            >
              Send Enquiry
            </button>
          </form>
        )}

        {/* Contact details row */}
        <div
          style={{
            display: 'flex', flexWrap: 'wrap', gap: '2.5rem',
            marginTop: '3.5rem', paddingTop: '2.5rem',
            borderTop: '1px solid rgba(28,43,30,0.1)',
          }}
        >
          <div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(28,43,30,0.4)', fontWeight: 500, marginBottom: '0.75rem' }}>
              Visit Our Studio
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.88rem', fontWeight: 300, color: 'var(--color-forest)', lineHeight: 1.8 }}>
              124 Mayfair Gardens<br />
              London, W1K 2BN<br />
              United Kingdom
            </p>
          </div>

          <div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(28,43,30,0.4)', fontWeight: 500, marginBottom: '0.75rem' }}>
              Contact Details
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.88rem', fontWeight: 300, color: 'var(--color-forest)', lineHeight: 1.8 }}>
              hello@havenandco.com<br />
              +44 (0) 20 7946 0123
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}