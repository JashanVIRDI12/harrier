"use client";
import Link from "next/link";
import { ArrowUpRight, Phone, MapPin } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="footer">
      {/* Ambient glow */}
      <div style={{ position: 'absolute', top: '-20vw', right: '-10vw', width: '55vw', height: '55vw', background: 'var(--red)', borderRadius: '50%', filter: 'blur(120px)', opacity: 0.1, pointerEvents: 'none', zIndex: 0 }} />

      {/* ── CTA BANNER ── */}
      <div className="container" style={{ position: 'relative', zIndex: 10, marginBottom: '100px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: '40px', flexWrap: 'wrap',
          padding: '64px 80px',
          borderRadius: '20px',
          background: 'rgba(107,47,160,0.08)',
          border: '1px solid rgba(107,47,160,0.2)',
          backdropFilter: 'blur(16px)',
        }}>
          <div style={{ maxWidth: '580px' }}>
            <p className="mono" style={{ fontSize: '0.75rem', letterSpacing: '3px', color: 'rgba(200,160,240,0.8)', marginBottom: '16px' }}>READY TO MOVE?</p>
            <h3 className="display" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 0.9, color: '#fff', margin: 0 }}>
              GET A FREIGHT QUOTE IN <span className="text-gradient-red">MINUTES.</span>
            </h3>
          </div>
          <Link href="/contact" className="glass-btn" style={{ flexShrink: 0 }}>
            START HERE <ArrowUpRight />
          </Link>
        </div>
      </div>

      {/* ── MAIN FOOTER GRID ── */}
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: '64px', marginBottom: '80px', flexWrap: 'wrap' }}>

          {/* Brand col */}
          <div>
            <Link href="/" style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '28px' }}>
              <Image
                src="/1Artboard 1.png"
                alt="Harrier Transport Logo"
                width={400}
                height={54}
                style={{ objectFit: 'contain', objectPosition: 'left', filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.08))' }}
              />
            </Link>
            <p className="mono" style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.9, textTransform: 'none', letterSpacing: 'normal', marginBottom: '28px' }}>
              From local hauls to long-distance freight — every shipment tracked, managed, and delivered with precision.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
              <span className="mono" style={{ fontSize: '0.72rem', letterSpacing: '2px', color: 'rgba(255,255,255,0.4)' }}>ALL SYSTEMS OPERATIONAL</span>
            </div>
          </div>

          {/* Services col */}
          <div>
            <p className="mono" style={{ fontSize: '0.7rem', letterSpacing: '3px', color: 'rgba(255,255,255,0.3)', marginBottom: '28px' }}>SERVICES</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { label: 'DRY VAN', href: '/services/dry-van' },
                { label: 'REFRIGERATED', href: '/services/refrigerated' },
                { label: 'DEDICATED FLEET', href: '/services/dedicated' },
                { label: 'LTL TRUCKING', href: '/services/ltl-trucking' },
                { label: 'LONG HAUL', href: '/services/long-haul-trucking' },
                { label: 'ALL SERVICES', href: '/services' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="mono" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', transition: 'color 0.25s', display: 'flex', alignItems: 'center', gap: '6px', textTransform: 'none', letterSpacing: 'normal' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'rgba(200,160,240,0.9)') }
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)') }
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company col */}
          <div>
            <p className="mono" style={{ fontSize: '0.7rem', letterSpacing: '3px', color: 'rgba(255,255,255,0.3)', marginBottom: '28px' }}>COMPANY</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Safety', href: '/safety' },
                { label: 'Contact', href: '/contact' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="mono" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', transition: 'color 0.25s', textTransform: 'none', letterSpacing: 'normal' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'rgba(200,160,240,0.9)') }
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)') }
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact col */}
          <div>
            <p className="mono" style={{ fontSize: '0.7rem', letterSpacing: '3px', color: 'rgba(255,255,255,0.3)', marginBottom: '28px' }}>CONTACT</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <a href="tel:902-403-0112" style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', color: 'rgba(255,255,255,0.6)', transition: 'color 0.25s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
              >
                <div style={{ width: 38, height: 38, borderRadius: '10px', background: 'rgba(107,47,160,0.15)', border: '1px solid rgba(107,47,160,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Phone size={16} color="var(--red)" />
                </div>
                <div>
                  <p className="mono" style={{ fontSize: '0.7rem', letterSpacing: '1px', color: 'rgba(255,255,255,0.3)', marginBottom: '4px' }}>DIRECT LINE</p>
                  <p className="mono" style={{ fontSize: '0.95rem', textTransform: 'none', letterSpacing: 'normal' }}>(902) 403-0112</p>
                </div>
              </a>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ width: 38, height: 38, borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MapPin size={16} color="rgba(255,255,255,0.4)" />
                </div>
                <div>
                  <p className="mono" style={{ fontSize: '0.7rem', letterSpacing: '1px', color: 'rgba(255,255,255,0.3)', marginBottom: '4px' }}>HEADQUARTERS</p>
                  <p className="mono" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', textTransform: 'none', letterSpacing: 'normal', lineHeight: 1.7 }}>Bolton, ON<br/>Truro, NS</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── BOTTOM BAR ── */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <p className="mono" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '1px' }}>
            © {new Date().getFullYear()} HARRIER TRANSPORT INC. ALL RIGHTS RESERVED.
          </p>
          <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '2px' }}>EST. 2017</span>
            <div style={{ width: 1, height: 16, background: 'rgba(255,255,255,0.1)' }} />
            <span className="mono" style={{ fontSize: '0.72rem', color: 'rgba(200,160,240,0.5)', letterSpacing: '2px' }}>HARRIER TRANSPORT</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
