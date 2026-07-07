"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <footer className={`site-footer${isHome ? " site-footer--light" : ""}`}>
      {!isHome && (
        <>
          <div style={{ position: 'absolute', top: '-30%', right: '-10%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
          <div className="container" style={{ marginBottom: '100px', position: 'relative', zIndex: 2 }}>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '40px', flexWrap: 'wrap',
              padding: '64px 72px', borderRadius: '24px',
              background: 'linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(167,139,250,0.06) 100%)',
              border: '1px solid rgba(124,58,237,0.2)',
            }}>
              <div style={{ maxWidth: '580px' }}>
                <p className="mono" style={{ color: 'var(--purple-light)', marginBottom: '12px' }}>READY TO MOVE?</p>
                <h3 className="display" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#fff', lineHeight: 0.95 }}>
                  GET A FREIGHT QUOTE IN MINUTES.
                </h3>
              </div>
              <Link href="/contact" className="btn-primary" style={{ flexShrink: 0 }}>
                START HERE <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </>
      )}

      {/* Grid */}
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: '60px', marginBottom: '80px' }}>

          {/* Brand */}
          <div>
            <Link href="/" style={{ display: 'block', marginBottom: '24px' }}>
              <Image src="/1Artboard 1.png" alt="Harrier Transport" width={300} height={40} style={{ objectFit: 'contain', objectPosition: 'left', filter: isHome ? 'none' : 'brightness(0) invert(1)' }} />
            </Link>
            <p style={{ fontSize: '0.92rem', color: isHome ? 'rgba(28,23,20,0.55)' : 'rgba(255,255,255,0.5)', lineHeight: 1.8, marginBottom: '24px' }}>
              From local hauls to long-distance freight — every shipment tracked, managed, and delivered with precision.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
              <span className="mono" style={{ fontSize: '0.7rem', color: isHome ? 'rgba(28,23,20,0.4)' : 'rgba(255,255,255,0.35)' }}>ALL SYSTEMS OPERATIONAL</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="mono" style={{ color: 'rgba(255,255,255,0.3)', marginBottom: '24px' }}>SERVICES</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {["Dry Van", "Refrigerated", "Dedicated Fleet", "LTL Trucking", "Long Haul", "All Services"].map(s => (
                <Link key={s} href="/services" style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', transition: 'color 0.25s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--purple-light)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                >{s}</Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <p className="mono" style={{ color: 'rgba(255,255,255,0.3)', marginBottom: '24px' }}>COMPANY</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[{ l: "About Us", h: "/about" }, { l: "Safety", h: "/safety" }, { l: "Contact", h: "/contact" }].map(s => (
                <Link key={s.l} href={s.h} style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', transition: 'color 0.25s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--purple-light)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                >{s.l}</Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="mono" style={{ color: 'rgba(255,255,255,0.3)', marginBottom: '24px' }}>CONTACT</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ width: 36, height: 36, borderRadius: '10px', background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Phone size={14} color="var(--purple-light)" />
                </div>
                <div>
                  <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '1px', marginBottom: '4px', textTransform: 'uppercase' }}>Dispatch</p>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)' }}>(902) 403-0112</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ width: 36, height: 36, borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MapPin size={14} color="rgba(255,255,255,0.4)" />
                </div>
                <div>
                  <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '1px', marginBottom: '4px', textTransform: 'uppercase' }}>HQ</p>
                  <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>Bolton, ON<br />Truro, NS</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '1px' }}>
            © {new Date().getFullYear()} HARRIER TRANSPORT INC. ALL RIGHTS RESERVED.
          </p>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '2px' }}>EST. 2017</span>
            <div style={{ width: 1, height: 14, background: 'rgba(255,255,255,0.1)' }} />
            <span style={{ fontSize: '0.72rem', color: 'var(--purple-light)', letterSpacing: '2px', opacity: 0.6 }}>HARRIER TRANSPORT</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
