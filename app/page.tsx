"use client";
import { useRef, useEffect } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ShieldCheck, Truck, Clock } from "lucide-react";
import "./home-glass.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Home() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.set(".gsap-reveal", { autoAlpha: 0, y: 60 });
    gsap.set(".hero-anim", { autoAlpha: 0, y: 50 });
    gsap.set(".hero-scale", { autoAlpha: 0, scale: 0.95 });
    gsap.set(".hero-stat", { autoAlpha: 0, y: 30 });

    const tl = gsap.timeline({ delay: 0.2 });
    tl.to(".hero-anim-1", { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" })
      .to(".hero-anim-2", { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.15, ease: "power3.out" }, "-=0.6")
      .to(".hero-anim-3", { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
      .to(".hero-scale", { autoAlpha: 1, scale: 1, duration: 0.7, ease: "back.out(1.5)" }, "-=0.5")
      .to(".hero-stat", { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" }, "-=0.4");

    ScrollTrigger.batch(".gsap-reveal", {
      onEnter: (elements) => {
        gsap.to(elements, { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.15, ease: "power3.out", overwrite: true });
      },
      start: "top 85%",
      once: true
    });

    gsap.utils.toArray('.glass-parallax').forEach((el: any) => {
      gsap.to(el, { y: -60, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1.5 } });
    });
  }, { scope: container });

  useEffect(() => {
    const cards = document.querySelectorAll(".glass-card");
    const handleMouseMove = (e: MouseEvent) => {
      cards.forEach((card) => {
        const rect = (card as HTMLElement).getBoundingClientRect();
        (card as HTMLElement).style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        (card as HTMLElement).style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={container} className="home-glass-wrapper">

      {/* ─── HERO ─── */}
      <section style={{ minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'flex-end', overflow: 'hidden', padding: '140px 5vw 80px' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: -3 }}>
          <video src="/vid1.mp4" autoPlay loop muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.15)' }} />
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(3,3,3,0.3) 0%, rgba(3,3,3,0.5) 50%, #030303 100%)', zIndex: -2 }} />

        <div style={{ position: 'relative', zIndex: 20, width: '100%', maxWidth: '1400px', margin: '0 auto' }}>
          {/* Accent line + badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '40px' }}>
            <div className="hero-anim hero-anim-1" style={{ visibility: 'hidden', width: '64px', height: '2px', background: 'var(--red)' }} />
            <div className="glass-badge hero-anim hero-anim-1" style={{ visibility: 'hidden', margin: 0, background: 'rgba(0,0,0,0.6)' }}>
              <div className="glass-badge-dot" /> HARRIER TRANSPORT
            </div>
          </div>

          {/* Headline */}
          <h1 className="display" style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)', lineHeight: 0.95, margin: '0 0 40px', maxWidth: '900px' }}>
            <span className="text-white hero-anim hero-anim-2" style={{ visibility: 'hidden', display: 'block' }}>FREIGHT</span>
            <span className="text-white hero-anim hero-anim-2" style={{ visibility: 'hidden', display: 'block' }}>DONE</span>
            <span className="text-gradient-red hero-anim hero-anim-2" style={{ visibility: 'hidden', display: 'block' }}>RIGHT.</span>
          </h1>

          {/* Sub + CTA row */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '48px', flexWrap: 'wrap', marginBottom: '64px' }}>
            <p className="hero-anim hero-anim-3" style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.75)', maxWidth: '480px', lineHeight: 1.8, visibility: 'hidden', fontFamily: "'Inter', sans-serif", fontWeight: 400 }}>
              Harrier Transport delivers fast, dependable freight solutions across Canada. Every shipment handled with precision and accountability.
            </p>
            <div className="hero-scale" style={{ visibility: 'hidden' }}>
              <Link href="/contact" className="glass-btn" style={{ boxShadow: '0 15px 40px rgba(107,47,160,0.4)' }}>
                GET QUOTE <ArrowUpRight />
              </Link>
            </div>
          </div>

          {/* Inline Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '40px' }}>
            {[
              { v: "5+", l: "YEARS OPERATING" },
              { v: "11K+", l: "SHIPMENTS COMPLETED" },
              { v: "10M+", l: "MILES DRIVEN" },
              { v: "24/7", l: "DISPATCH SUPPORT" },
            ].map((s, i) => (
              <div key={i} className="hero-stat" style={{ visibility: 'hidden', textAlign: 'center', padding: '0 16px', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
                <p className="display text-gradient-red" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1, marginBottom: '8px' }}>{s.v}</p>
                <p className="mono" style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '2px' }}>{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MARQUEE ─── */}
      <div className="marquee-glass gsap-reveal" style={{ visibility: 'hidden' }}>
        <div className="marquee-glass-inner">
          {Array(4).fill(0).map((_, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
              <div className="marquee-glass-item">SEAMLESS DELIVERIES</div>
              <div className="marquee-glass-dot" />
              <div className="marquee-glass-item"><span className="outline">DIVERSE FLEET</span></div>
              <div className="marquee-glass-dot" />
              <div className="marquee-glass-item">CARGO PROTECTION</div>
              <div className="marquee-glass-dot" />
            </div>
          ))}
        </div>
      </div>

      {/* ─── WHY HARRIER — Editorial 2-Column ─── */}
      <section style={{ padding: '160px 5vw', position: 'relative' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div className="gsap-reveal" style={{ visibility: 'hidden', marginBottom: '80px' }}>
            <div className="glass-badge"><div className="glass-badge-dot" /> WHY HARRIER</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
            {/* Left — Image */}
            <div className="gsap-reveal glass-parallax" style={{ visibility: 'hidden' }}>
              <div style={{ borderRadius: '24px', overflow: 'hidden', position: 'relative', border: '1px solid rgba(255,255,255,0.08)', height: '600px' }}>
                <video src="/vid3.mp4" autoPlay loop muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(3,3,3,0.7) 0%, transparent 60%)' }} />
              </div>
            </div>

            {/* Right — Stacked text blocks */}
            <div>
              <h2 className="display gsap-reveal" style={{ visibility: 'hidden', fontSize: 'clamp(3rem, 5vw, 4.5rem)', lineHeight: 0.95, marginBottom: '48px' }}>
                BUILT FOR EVERY DISTANCE. TRUSTED FOR EVERY <span className="text-gradient-red">LOAD.</span>
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                {[
                  { icon: Truck, title: "DIVERSE FLEET", desc: "A flexible fleet designed to handle every type of freight. We match the right vehicle to your shipment for maximum efficiency." },
                  { icon: Clock, title: "ON-TIME DELIVERY", desc: "Disciplined operations and proactive coordination ensure your shipments arrive exactly when expected." },
                  { icon: ShieldCheck, title: "CARGO PROTECTION", desc: "Strict safety protocols at every stage. From pickup to delivery, your cargo is handled with complete accountability." },
                ].map((item, i) => (
                  <div key={i} className="gsap-reveal" style={{ visibility: 'hidden', display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
                    <div style={{ width: 52, height: 52, borderRadius: '14px', background: 'rgba(107,47,160,0.1)', border: '1px solid rgba(107,47,160,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <item.icon size={24} color="var(--red)" />
                    </div>
                    <div>
                      <h3 className="display" style={{ fontSize: '1.4rem', marginBottom: '8px', color: '#fff' }}>{item.title}</h3>
                      <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, fontFamily: "'Inter', sans-serif", fontWeight: 400 }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="gsap-reveal" style={{ padding: '0 5vw 160px', visibility: 'hidden' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div className="glass-panel glass-parallax" style={{ padding: '100px 40px', textAlign: 'center', border: '1px solid rgba(107,47,160,0.2)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(107,47,160,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <div className="glass-badge" style={{ margin: '0 auto 24px' }}>
              <div className="glass-badge-dot" /> LET&rsquo;S GET MOVING
            </div>
            <h2 className="display" style={{ fontSize: 'clamp(3.5rem, 7vw, 5.5rem)', marginBottom: '24px', position: 'relative' }}>
              READY TO SHIP? <span className="text-gradient-red">LET&rsquo;S TALK.</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: '48px', maxWidth: '560px', margin: '0 auto 48px', lineHeight: 1.8, fontFamily: "'Inter', sans-serif", fontWeight: 400 }}>
              Work with a logistics partner that values speed, reliability, and clear communication.
            </p>
            <Link href="/contact" className="glass-btn">
              GET FREIGHT QUOTE <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
