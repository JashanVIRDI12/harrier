"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import CtaBand from "@/components/site/CtaBand";
import { AccentButton, GhostButton } from "@/components/site/Buttons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MARQUEE = [
  "Cross-Border Freight", "Real-Time Tracking", "Dedicated Fleet", "LTL & FTL",
  "Temperature Controlled", "24/7 Dispatch", "Safety Certified", "On-Time Delivery",
];

const CAPABILITIES = [
  { num: "01", title: "Precision Routing", desc: "AI-assisted planning that cuts deadhead miles and keeps every load on schedule.", dark: true },
  { num: "02", title: "Live Visibility", desc: "GPS telemetry and centralized fleet management at your fingertips.", dark: false },
  { num: "03", title: "Safety Intelligence", desc: "Dual-facing dash cams with AI distraction detection and proactive coaching.", dark: true },
  { num: "04", title: "Dedicated Partnership", desc: "Tailored capacity from dry van to refrigerated with white-glove dispatch.", dark: false },
];

const FLEET = [
  { src: "/truck1_v2.png", caption: "Long-Haul Fleet" },
  { src: "/truck2_v2.png", caption: "Regional Operations" },
  { src: "/truck3_v2.png", caption: "Specialized Cargo" },
];

const TESTIMONIALS = [
  { quote: "Harrier exceeded our expectations. The ROI in the first quarter alone justified the investment.", author: "Marcus Johnson", company: "Johnson Freight Co." },
  { quote: "We optimized routes, reduced fuel costs by 18%, and improved delivery times across the board.", author: "Sarah Chen", company: "Regional Logistics Plus" },
  { quote: "Best investment we've made for fleet operations. The support team is phenomenal.", author: "David Rivera", company: "Express Transport Group" },
];

const MANIFESTO = [
  "Every", "mile", "we", "drive", "carries", "a", "promise:", "your", "freight",
  "arrives", "exactly", "when", "and", "where", "it", "matters.",
];
const ACCENT_WORDS = new Set(["mile", "freight", "matters."]);

const NETWORK = [
  { city: "Toronto", detail: "Ontario hub, cross-border gateway" },
  { city: "Bolton", detail: "Greater Toronto operations center" },
  { city: "Truro", detail: "Atlantic Canada distribution" },
  { city: "Montreal", detail: "Quebec corridor coverage" },
];

export default function HomePage() {
  const container = useRef<HTMLDivElement>(null);
  const [testimonial, setTestimonial] = useState(0);
  const quoteRef = useRef<HTMLParagraphElement>(null);

  const switchQuote = useCallback((i: number) => {
    if (i === testimonial || !quoteRef.current) return;
    gsap.timeline()
      .to(quoteRef.current, { opacity: 0, y: 14, duration: 0.3, ease: "power2.in", onComplete: () => setTestimonial(i) })
      .to(quoteRef.current, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" });
  }, [testimonial]);

  useGSAP(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(".hero-line, .hero-fade, .home-manifesto__word", { clearProps: "all", opacity: 1, y: 0, yPercent: 0 });
      return;
    }

    gsap.set(".hero-line", { yPercent: 110 });
    gsap.set(".hero-fade", { opacity: 0, y: 24 });
    gsap.set(".home-hero__frame", { opacity: 0, scale: 0.94 });

    gsap.timeline({ delay: 0.1 })
      .to(".hero-line", { yPercent: 0, duration: 1.05, stagger: 0.1, ease: "power4.out" })
      .to(".hero-fade", { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" }, "-=0.55")
      .to(".home-hero__frame", { opacity: 1, scale: 1, duration: 1, ease: "power3.out" }, "-=0.7");

    const track = container.current?.querySelector(".marquee__track");
    if (track) {
      const w = (track as HTMLElement).scrollWidth / 2;
      gsap.to(track, { x: -w, duration: 28, ease: "none", repeat: -1 });
    }

    const words = gsap.utils.toArray<HTMLElement>(".home-manifesto__word");
    ScrollTrigger.create({
      trigger: ".home-manifesto",
      start: "top top",
      end: "+=110%",
      pin: ".home-manifesto__inner",
      scrub: 0.7,
      onUpdate: (self) => {
        const n = Math.floor(self.progress * words.length);
        words.forEach((w, i) => w.classList.toggle("is-active", i <= n));
      },
    });

    const hTrack = container.current?.querySelector(".h-track");
    const hWrap = container.current?.querySelector(".h-track-wrap");
    if (hTrack && hWrap) {
      const dist = (hTrack as HTMLElement).scrollWidth - (hWrap as HTMLElement).offsetWidth;
      if (dist > 0) {
        gsap.to(hTrack, {
          x: -dist, ease: "none",
          scrollTrigger: { trigger: ".home-cap", start: "top 18%", end: () => `+=${dist}`, pin: true, scrub: 1, invalidateOnRefresh: true },
        });
      }
    }

    const cards = gsap.utils.toArray<HTMLElement>(".home-fleet-card");
    if (cards.length === 3) {
      ScrollTrigger.create({
        trigger: ".home-fleet-stack",
        start: "top 72%",
        end: "bottom 28%",
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress;
          gsap.set(cards[0], { x: -p * 120, rotation: -3 - p * 3 });
          gsap.set(cards[1], { y: -p * 32 });
          gsap.set(cards[2], { x: p * 120, rotation: 3 + p * 3 });
        },
      });
    }

    gsap.to(".home-network-route", {
      strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut",
      scrollTrigger: { trigger: ".home-network-map", start: "top 78%", once: true },
    });
    gsap.to(".home-network-node", {
      opacity: 1, duration: 0.45, stagger: 0.15, ease: "power3.out",
      scrollTrigger: { trigger: ".home-network-map", start: "top 75%", once: true },
    });

    ScrollTrigger.batch(".reveal", {
      start: "top 88%", once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", overwrite: true }),
    });
    gsap.set(".reveal", { opacity: 0, y: 40 });
  }, { scope: container });

  return (
    <PageShell ref={container}>
      {/* HERO */}
      <section className="page-hero page-hero--editorial" aria-label="Introduction">
        <div className="shell" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(2rem,5vw,4rem)", alignItems: "end", width: "100%" }}>
          <div>
            <p className="eyebrow hero-fade">Est. 2017 · North American Freight</p>
            <h1 className="display-title page-hero__title">
              <span className="hero-line-wrap"><span className="hero-line">Freight moved</span></span>
              <span className="hero-line-wrap"><span className="hero-line">with <em>purpose.</em></span></span>
            </h1>
            <p className="lead hero-fade">
              Harrier Transport delivers premium fleet logistics across Canada and beyond. Real-time visibility, uncompromising safety, and dispatch teams that treat your cargo like their own.
            </p>
            <div className="page-hero__actions hero-fade">
              <AccentButton href="/contact">Start a shipment <ArrowUpRight size={17} /></AccentButton>
              <GhostButton href="/services">Explore services <ArrowRight size={17} /></GhostButton>
            </div>
          </div>
          <div className="page-hero__frame home-hero__frame">
            <Image src="/truck1_v2.png" alt="Harrier Transport fleet" fill priority sizes="(max-width:900px) 90vw, 44vw" />
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...MARQUEE, ...MARQUEE].map((item, i) => (
            <span key={i} className="marquee__item">{item}</span>
          ))}
        </div>
      </div>

      {/* MANIFESTO */}
      <section className="home-manifesto section--grey" aria-label="Our promise">
        <div className="shell home-manifesto__inner">
          <div className="home-manifesto__index" aria-hidden="true">01</div>
          <p className="home-manifesto__text">
            {MANIFESTO.map((w, i) => (
              <span key={i} className={`home-manifesto__word${ACCENT_WORDS.has(w) ? " is-accent" : ""}${i === 0 ? " is-active" : ""}`}>{w}</span>
            ))}
          </p>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="home-cap section" aria-label="Capabilities">
        <div className="shell reveal" style={{ marginBottom: "2.5rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>What we deliver</p>
          <h2 className="section-title">Built for operators who refuse to compromise</h2>
        </div>
        <div className="h-track-wrap">
          <div className="h-track">
            {CAPABILITIES.map((c) => (
              <article key={c.num} className={`h-panel panel${c.dark ? " panel--dark" : ""}`} style={{ position: "relative" }}>
                <p className="panel__index">{c.num}</p>
                <h3 className="panel__title">{c.title}</h3>
                <p>{c.desc}</p>
                <div className="panel__bar" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FLEET */}
      <section className="section section--grey" aria-label="Fleet">
        <div className="shell split reveal">
          <div>
            <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>The fleet</p>
            <h2 className="section-title">Machinery in motion, managed with care</h2>
            <p className="lead" style={{ marginTop: "1.25rem" }}>
              From long-haul corridors to regional last-mile, every vehicle is tracked, maintained, and crewed by professionals.
            </p>
          </div>
          <div className="home-fleet-stack">
            {FLEET.map((f, i) => (
              <div key={i} className="home-fleet-card">
                <Image src={f.src} alt={f.caption} fill sizes="30vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="section section--ink" aria-label="Testimonials">
        <div className="shell reveal" style={{ maxWidth: 820, marginInline: "auto", textAlign: "center" }}>
          <p className="eyebrow" style={{ marginBottom: "1.5rem" }}>Client voices</p>
          <blockquote>
            <p ref={quoteRef} className="home-proof-quote">&ldquo;{TESTIMONIALS[testimonial].quote}&rdquo;</p>
          </blockquote>
          <p style={{ fontSize: "0.82rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ember)", marginBottom: "0.3rem" }}>
            {TESTIMONIALS[testimonial].author}
          </p>
          <p style={{ color: "rgba(253,252,255,0.5)", fontSize: "0.92rem" }}>{TESTIMONIALS[testimonial].company}</p>
          <div style={{ display: "flex", justifyContent: "center", gap: "0.65rem", marginTop: "2rem" }} role="tablist" aria-label="Select testimonial">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === testimonial}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => switchQuote(i)}
                style={{
                  width: 8, height: 8, borderRadius: "50%", padding: 0,
                  background: i === testimonial ? "var(--ember)" : "transparent",
                  border: `1px solid ${i === testimonial ? "var(--ember)" : "rgba(255,255,255,0.3)"}`,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* NETWORK */}
      <section className="section" aria-label="Coverage">
        <div className="shell split reveal">
          <div>
            <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>Where we operate</p>
            <h2 className="section-title">Connected corridors across the continent</h2>
            <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: 0 }}>
              {NETWORK.map((n) => (
                <div key={n.city} style={{ display: "flex", gap: "1rem", padding: "1rem 0", borderBottom: "1px solid var(--line)" }}>
                  <strong style={{ minWidth: "5rem", color: "var(--purple-deep)" }}>{n.city}</strong>
                  <span style={{ color: "var(--grey-600)", fontSize: "0.95rem" }}>{n.detail}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="home-network-map" aria-hidden="true">
            <svg viewBox="0 0 400 400" fill="none">
              <circle cx="200" cy="200" r="150" stroke="var(--line)" strokeWidth="1" />
              <path className="home-network-route" d="M 120 180 Q 160 120 200 140 T 280 160 Q 300 200 260 260 Q 200 300 140 240 Q 100 200 120 180" />
              <circle className="home-network-node" cx="120" cy="180" r="5" />
              <circle className="home-network-node" cx="200" cy="140" r="5" />
              <circle className="home-network-node" cx="280" cy="160" r="5" />
              <circle className="home-network-node" cx="260" cy="260" r="5" />
              <circle className="home-network-node" cx="140" cy="240" r="7" />
            </svg>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Ready when you are"
        title={<>Let&apos;s move your next <em>load.</em></>}
        lead="Join the operators who've modernized freight operations with Harrier Transport."
        ctaLabel={<>Request a quote <ArrowUpRight size={17} /></>}
      />
    </PageShell>
  );
}
