"use client";
import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";
import "../home-glass.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ContactPage() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.set(".hero-anim", { autoAlpha: 0, y: 50 });
    gsap.set(".form-field", { autoAlpha: 0, x: -30 });
    gsap.set(".contact-info", { autoAlpha: 0, x: 50 });

    gsap.timeline({ delay: 0.1 })
      .to(".hero-anim", { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1, ease: "power3.out" });

    ScrollTrigger.batch(".form-field", {
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, x: 0, duration: 0.8, stagger: 0.1, ease: "back.out(1.2)" }),
      start: "top 85%", once: true
    });
    ScrollTrigger.batch(".contact-info", {
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, x: 0, duration: 0.8, stagger: 0.1, ease: "back.out(1.2)" }),
      start: "top 85%", once: true
    });
  }, { scope: container });

  return (
    <div ref={container} className="home-glass-wrapper" style={{ minHeight: '100vh' }}>

      {/* ─── HERO ─── */}
      <section style={{ minHeight: '50vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: '160px 5vw 60px' }}>
        <div className="home-ambient-bg" style={{ position: 'absolute', inset: 0, zIndex: -2 }}>
          <div className="home-blob" style={{ background: 'var(--red)', opacity: 0.12, top: '-20vw', right: '-10vw', width: '60vw', height: '60vw', animation: 'none', filter: 'blur(120px)' }} />
        </div>

        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', maxWidth: '800px' }}>
          <div className="glass-badge hero-anim" style={{ marginBottom: '24px', background: 'rgba(0,0,0,0.5)', visibility: 'hidden' }}>
            <div className="glass-badge-dot" /> GET IN TOUCH
          </div>
          <h1 className="display hero-anim" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', lineHeight: 1, margin: '0 0 20px', visibility: 'hidden' }}>
            CONTACT <span className="text-gradient-red">HARRIER.</span>
          </h1>
          <p className="mono hero-anim" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1rem', margin: '0 auto', lineHeight: 1.8, textTransform: 'none', letterSpacing: 'normal', maxWidth: '600px', visibility: 'hidden' }}>
            Reach out to our team for freight quotes, service inquiries, or partnership discussions. We respond within 24 hours.
          </p>
        </div>
      </section>

      {/* ─── FORM + INFO ─── */}
      <section className="container mx-auto" style={{ padding: '40px 5vw 160px', maxWidth: '1400px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '64px', alignItems: 'start' }}>

          {/* LEFT: Form */}
          <div className="glass-panel" style={{ flex: '1.6 1 600px', padding: '64px', background: 'rgba(10,10,10,0.6)', border: '1px solid rgba(255,255,255,0.07)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'relative', zIndex: 10 }}>
              <h2 className="display form-field" style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: '#fff', marginBottom: '12px', lineHeight: 1, visibility: 'hidden' }}>
                SEND A <span className="text-gradient-red">MESSAGE.</span>
              </h2>
              <p className="form-field" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.92rem', lineHeight: 1.8, marginBottom: '36px', fontFamily: "'Inter', sans-serif", visibility: 'hidden' }}>
                A representative will get back to you within 24 hours.
              </p>

              <form style={{ display: 'flex', flexDirection: 'column', gap: '28px' }} onSubmit={(e) => e.preventDefault()}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '28px' }}>
                  <div className="form-field" style={{ display: 'flex', flexDirection: 'column', gap: '8px', visibility: 'hidden' }}>
                    <label className="mono text-red" style={{ fontSize: '0.72rem', fontWeight: 'bold', letterSpacing: '1px' }}>FIRST NAME</label>
                    <input type="text" required className="glass-input" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '14px 16px', color: '#fff', outline: 'none', fontFamily: 'inherit', borderRadius: '8px' }} />
                  </div>
                  <div className="form-field" style={{ display: 'flex', flexDirection: 'column', gap: '8px', visibility: 'hidden' }}>
                    <label className="mono text-red" style={{ fontSize: '0.72rem', fontWeight: 'bold', letterSpacing: '1px' }}>LAST NAME</label>
                    <input type="text" required className="glass-input" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '14px 16px', color: '#fff', outline: 'none', fontFamily: 'inherit', borderRadius: '8px' }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '28px' }}>
                  <div className="form-field" style={{ display: 'flex', flexDirection: 'column', gap: '8px', visibility: 'hidden' }}>
                    <label className="mono text-red" style={{ fontSize: '0.72rem', fontWeight: 'bold', letterSpacing: '1px' }}>EMAIL</label>
                    <input type="email" required className="glass-input" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '14px 16px', color: '#fff', outline: 'none', fontFamily: 'inherit', borderRadius: '8px' }} />
                  </div>
                  <div className="form-field" style={{ display: 'flex', flexDirection: 'column', gap: '8px', visibility: 'hidden' }}>
                    <label className="mono text-red" style={{ fontSize: '0.72rem', fontWeight: 'bold', letterSpacing: '1px' }}>PHONE</label>
                    <input type="tel" required className="glass-input" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '14px 16px', color: '#fff', outline: 'none', fontFamily: 'inherit', borderRadius: '8px' }} />
                  </div>
                </div>

                <div className="form-field" style={{ display: 'flex', flexDirection: 'column', gap: '8px', visibility: 'hidden' }}>
                  <label className="mono text-red" style={{ fontSize: '0.72rem', fontWeight: 'bold', letterSpacing: '1px' }}>SERVICE REQUIRED</label>
                  <input type="text" placeholder="Dry Van, Refrigerated, Dedicated..." className="glass-input" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '14px 16px', color: '#fff', outline: 'none', fontFamily: 'inherit', borderRadius: '8px' }} />
                </div>

                <div className="form-field" style={{ display: 'flex', flexDirection: 'column', gap: '8px', visibility: 'hidden' }}>
                  <label className="mono text-red" style={{ fontSize: '0.72rem', fontWeight: 'bold', letterSpacing: '1px' }}>MESSAGE</label>
                  <textarea rows={4} required placeholder="Describe your shipment details..." className="glass-input" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '14px 16px', color: '#fff', outline: 'none', fontFamily: 'inherit', borderRadius: '8px', resize: 'vertical' }} />
                </div>

                <button type="submit" className="glass-btn form-field" style={{ alignSelf: 'flex-start', marginTop: '8px', visibility: 'hidden' }}>
                  SEND MESSAGE <ArrowUpRight size={18} />
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT: Contact Info */}
          <div style={{ flex: '1 1 320px', padding: '20px 0' }}>
            <div className="glass-badge contact-info" style={{ marginBottom: '40px', visibility: 'hidden' }}>
              <div className="glass-badge-dot" /> CONTACT INFO
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { icon: <Phone size={20} color="var(--red)" />, label: 'DISPATCH', title: '902-403-0112', sub: 'dispatch@harriertransport.com', accent: true },
                { icon: <Mail size={20} color="rgba(200,160,240,0.8)" />, label: 'SAFETY & MAINTENANCE', title: 'EXT: 102', sub: 'safety@harriertransport.com', accent: false },
                { icon: <Mail size={20} color="rgba(200,160,240,0.8)" />, label: 'GENERAL INQUIRIES', title: 'EXT: 103', sub: 'info@harriertransport.com', accent: false },
                { icon: <Mail size={20} color="rgba(200,160,240,0.8)" />, label: 'ACCOUNTING', title: 'EXT: 104', sub: 'accounting@harriertransport.com', accent: false },
              ].map((item, i) => (
                <div key={i} className="contact-info" style={{
                  visibility: 'hidden',
                  display: 'flex', gap: '16px', alignItems: 'flex-start',
                  padding: '20px 24px', borderRadius: '14px',
                  background: item.accent ? 'rgba(107,47,160,0.08)' : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${item.accent ? 'rgba(107,47,160,0.2)' : 'rgba(255,255,255,0.05)'}`,
                  transition: 'transform 0.25s ease',
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; }}
                >
                  <div style={{ width: 42, height: 42, borderRadius: '10px', flexShrink: 0, background: item.accent ? 'rgba(107,47,160,0.15)' : 'rgba(255,255,255,0.04)', border: `1px solid ${item.accent ? 'rgba(107,47,160,0.3)' : 'rgba(255,255,255,0.07)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="mono" style={{ fontSize: '0.65rem', letterSpacing: '2px', color: 'var(--red)', marginBottom: '4px', fontWeight: 700 }}>{item.label}</p>
                    <p className="display" style={{ fontSize: item.accent ? '1.8rem' : '1.4rem', color: '#fff', lineHeight: 1, marginBottom: '4px' }}>{item.title}</p>
                    <p className="mono" style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.78rem', textTransform: 'none', letterSpacing: 'normal' }}>{item.sub}</p>
                  </div>
                </div>
              ))}

              {/* Terminals */}
              <div className="contact-info" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '8px', visibility: 'hidden' }}>
                {[
                  { city: 'TORONTO', address: '365 Healey Road, Unit 19\nBolton, ON L7E 5C1' },
                  { city: 'TRURO', address: '415 Willow Street\nTruro, NS B2N 6T2' },
                ].map(t => (
                  <div key={t.city} style={{ padding: '20px', borderRadius: '14px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                      <MapPin size={14} color="var(--red)" />
                      <span className="mono" style={{ fontSize: '0.65rem', letterSpacing: '2px', color: 'var(--red)', fontWeight: 700 }}>{t.city}</span>
                    </div>
                    <p className="mono" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', textTransform: 'none', letterSpacing: 'normal', lineHeight: 1.7, whiteSpace: 'pre-line' }}>{t.address}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
