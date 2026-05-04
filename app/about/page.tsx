"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "../home-glass.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function AboutPage() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.set(".hero-title-word", { autoAlpha: 0, y: 100, rotateX: -45 });
    gsap.set(".hero-desc", { autoAlpha: 0, y: 40 });
    gsap.set(".hero-badge", { autoAlpha: 0, scale: 0.5 });
    gsap.set(".hero-line-x", { scaleX: 0 });
    gsap.set(".gsap-slide-up", { autoAlpha: 0, y: 80 });
    gsap.set(".gsap-fade", { autoAlpha: 0, y: 40 });

    const tl = gsap.timeline({ delay: 0.1 });
    tl.to(".hero-line-x", { scaleX: 1, duration: 1.2, ease: "power4.inOut", transformOrigin: "center" })
      .to(".hero-badge", { autoAlpha: 1, scale: 1, duration: 0.8, ease: "back.out(2)" }, "-=0.8")
      .to(".hero-title-word", { autoAlpha: 1, y: 0, rotateX: 0, duration: 1.2, stagger: 0.1, ease: "power4.out" }, "-=0.6")
      .to(".hero-desc", { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.8");

    gsap.to(".hero-float", { y: -15, duration: 4, ease: "sine.inOut", yoyo: true, repeat: -1 });

    ScrollTrigger.batch(".gsap-slide-up", {
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.15, ease: "power4.out", overwrite: true }),
      start: "top 85%", once: true
    });
    ScrollTrigger.batch(".gsap-fade", {
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.15, ease: "power3.out", overwrite: true }),
      start: "top 85%", once: true
    });
  }, { scope: container });

  return (
    <div ref={container} className="home-glass-wrapper" style={{ minHeight: '100vh' }}>

      {/* ─── HERO ─── */}
      <section style={{ minHeight: '75vh', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '180px 5vw 100px', overflow: 'hidden' }}>
        <div className="home-ambient-bg" style={{ position: 'absolute', inset: 0, zIndex: -2 }}>
          <div className="home-blob" style={{ width: '80vw', height: '80vw', background: 'var(--red)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.12 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 0%, #030303 85%)', zIndex: -1 }} />
        </div>

        <div style={{ width: '100%', maxWidth: '1000px', position: 'relative', zIndex: 10, textAlign: 'center' }}>
          <div className="hero-line-x" style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(107,47,160,0.5), transparent)', width: '100%', marginBottom: '40px', visibility: 'hidden' }} />
          <div className="glass-badge hero-badge hero-float" style={{ margin: '0 auto 40px', background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(107,47,160,0.3)', visibility: 'hidden' }}>
            <div className="glass-badge-dot" /> ABOUT HARRIER TRANSPORT
          </div>

          <h1 className="display" style={{ fontSize: 'clamp(2.5rem, 8vw, 7rem)', lineHeight: 0.9, margin: '0 0 32px', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px', perspective: '1000px' }}>
            <span className="text-white hero-title-word" style={{ display: 'inline-block', visibility: 'hidden' }}>LOGISTICS</span>
            <span className="text-white hero-title-word" style={{ display: 'inline-block', visibility: 'hidden' }}>YOU CAN</span>
            <span className="text-white hero-title-word" style={{ display: 'inline-block', visibility: 'hidden' }}>DEPEND</span>
            <span className="text-gradient-red hero-title-word" style={{ display: 'inline-block', visibility: 'hidden' }}>ON.</span>
          </h1>

          <p className="mono hero-desc" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.15rem', margin: '0 auto', lineHeight: 1.8, textTransform: 'none', letterSpacing: 'normal', maxWidth: '700px', visibility: 'hidden' }}>
            With over 5 years of experience in transportation, Harrier Transport delivers reliable, on-time freight solutions built on consistency and accountability.
          </p>
        </div>
      </section>

      {/* ─── MISSION ─── */}
      <section style={{ padding: '80px 5vw 160px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          
          {/* Video */}
          <div className="gsap-slide-up" style={{ visibility: 'hidden' }}>
            <div style={{ borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)', height: '550px', position: 'relative' }}>
              <video src="/vid3.mp4" autoPlay loop muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent 50%, rgba(3,3,3,0.5) 100%)' }} />
            </div>
          </div>

          {/* Text */}
          <div className="gsap-slide-up" style={{ visibility: 'hidden' }}>
            <div className="glass-badge" style={{ marginBottom: '24px' }}><div className="glass-badge-dot" /> OUR MISSION</div>
            <h2 className="display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#fff', marginBottom: '32px', lineHeight: 0.95 }}>
              OPERATIONAL EXPERTISE <span className="text-gradient-red">THAT DELIVERS.</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '24px', fontFamily: "'Inter', sans-serif", fontWeight: 400 }}>
              We focus on what matters most in logistics: consistent execution, on-time delivery, and clear communication. Every shipment is handled with structure and accountability.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', lineHeight: 1.8, fontFamily: "'Inter', sans-serif", fontWeight: 400 }}>
              Our team is built on experience, discipline, and responsibility. From dispatch to delivery, we ensure your freight is managed carefully, safely, and delivered exactly as promised.
            </p>
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section style={{ padding: '0 5vw 160px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div className="gsap-fade" style={{ textAlign: 'center', visibility: 'hidden', marginBottom: '64px' }}>
            <div className="glass-badge" style={{ margin: '0 auto' }}><div className="glass-badge-dot" /> BY THE NUMBERS</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
            {[
              { val: "5+", lbl: "YEARS EXPERIENCE", sub: "In the field" },
              { val: "11K", lbl: "TOTAL SHIPMENTS", sub: "Delivered on time" },
              { val: "10M", lbl: "MILES DRIVEN", sub: "Across Canada" },
              { val: "24/7", lbl: "DISPATCH SUPPORT", sub: "Always operational" },
            ].map((s, i) => (
              <div key={i} className="gsap-fade" style={{
                visibility: 'hidden',
                padding: '48px 32px',
                textAlign: 'center',
                borderRadius: '16px',
                background: 'rgba(15,15,15,0.6)',
                border: '1px solid rgba(255,255,255,0.05)',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.3s ease, border-color 0.3s ease',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(107,47,160,0.25)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.05)'; }}
              >
                <div style={{ position: 'absolute', top: 0, left: '20%', right: '20%', height: 2, background: 'linear-gradient(90deg, transparent, var(--red), transparent)', borderRadius: 2 }} />
                <p className="display text-gradient-red" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', lineHeight: 1, margin: '0 0 12px' }}>{s.val}</p>
                <p className="mono" style={{ fontSize: '0.75rem', letterSpacing: '2px', color: '#fff', fontWeight: 700, marginBottom: '6px' }}>{s.lbl}</p>
                <p className="mono" style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', textTransform: 'none', letterSpacing: 'normal' }}>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
