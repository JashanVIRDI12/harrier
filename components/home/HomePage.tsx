"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MARQUEE_ITEMS = [
  "Cross-Border Freight",
  "Real-Time Tracking",
  "Dedicated Fleet",
  "LTL & FTL",
  "Temperature Controlled",
  "24/7 Dispatch",
  "Safety Certified",
  "On-Time Delivery",
];

const CAPABILITIES = [
  {
    num: "01",
    title: "Precision Routing",
    desc: "AI-assisted route planning that cuts deadhead miles and keeps every load on schedule across North America.",
  },
  {
    num: "02",
    title: "Live Visibility",
    desc: "GPS telemetry and centralized fleet management give you exact coordinates the moment you need them.",
  },
  {
    num: "03",
    title: "Safety Intelligence",
    desc: "Dual-facing dash cams with AI distraction detection. Proactive coaching, not reactive damage control.",
  },
  {
    num: "04",
    title: "Dedicated Partnership",
    desc: "From dry van to refrigerated, we tailor capacity to your freight profile with white-glove dispatch support.",
  },
];

const FLEET_IMAGES = [
  { src: "/truck1_v2.png", caption: "Long-Haul Fleet" },
  { src: "/truck2_v2.png", caption: "Regional Operations" },
  { src: "/truck3_v2.png", caption: "Specialized Cargo" },
];

const TESTIMONIALS = [
  {
    quote:
      "Harrier exceeded our expectations. The ROI in the first quarter alone justified the investment. Absolutely outstanding.",
    author: "Marcus Johnson",
    company: "Johnson Freight Co.",
  },
  {
    quote:
      "The analytics dashboard is incredible. We optimized routes, reduced fuel costs by 18%, and improved delivery times.",
    author: "Sarah Chen",
    company: "Regional Logistics Plus",
  },
  {
    quote:
      "Best investment we've made for fleet operations. The support team is phenomenal and the platform keeps improving.",
    author: "David Rivera",
    company: "Express Transport Group",
  },
];

const NETWORK_POINTS = [
  { city: "Toronto", detail: "Ontario hub, cross-border gateway" },
  { city: "Bolton", detail: "Greater Toronto operations center" },
  { city: "Truro", detail: "Atlantic Canada distribution" },
  { city: "Montreal", detail: "Quebec corridor coverage" },
];

const MANIFESTO_WORDS = [
  { text: "Every", accent: false },
  { text: "mile", accent: true },
  { text: "we", accent: false },
  { text: "drive", accent: false },
  { text: "carries", accent: false },
  { text: "a", accent: false },
  { text: "promise:", accent: false },
  { text: "your", accent: false },
  { text: "freight", accent: true },
  { text: "arrives", accent: false },
  { text: "exactly", accent: false },
  { text: "when", accent: false },
  { text: "and", accent: false },
  { text: "where", accent: false },
  { text: "it", accent: false },
  { text: "matters.", accent: true },
];

export default function HomePage() {
  const container = useRef<HTMLDivElement>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const quoteRef = useRef<HTMLParagraphElement>(null);

  const switchTestimonial = useCallback((index: number) => {
    if (index === activeTestimonial || !quoteRef.current) return;
    const tl = gsap.timeline();
    tl.to(quoteRef.current, {
      opacity: 0,
      y: 16,
      duration: 0.35,
      ease: "power2.in",
      onComplete: () => setActiveTestimonial(index),
    }).to(quoteRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: "power3.out",
    });
  }, [activeTestimonial]);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) {
        gsap.set(".line-inner, .home-hero-lead, .home-hero-actions, .home-hero-frame, .home-hero-scroll", {
          opacity: 1,
          transform: "none",
        });
        gsap.set(".word", { opacity: 1 });
        return;
      }

      // Hero load sequence
      const heroTl = gsap.timeline({ delay: 0.15 });
      heroTl
        .to(".line-inner", {
          y: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: "power4.out",
        })
        .to(
          ".home-hero-lead",
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
          "-=0.5"
        )
        .to(
          ".home-hero-actions",
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.6"
        )
        .to(
          ".home-hero-frame",
          { opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" },
          "-=0.9"
        )
        .to(
          ".home-hero-scroll",
          { opacity: 1, duration: 0.6, ease: "power2.out" },
          "-=0.4"
        )
        .to(
          ".home-hero-scroll-line",
          { scaleY: 1, duration: 0.8, ease: "power2.inOut" },
          "-=0.3"
        );

      // Orbit dots float
      gsap.to(".home-hero-dot", {
        y: "+=12",
        duration: 2.4,
        stagger: 0.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Marquee infinite scroll
      const marqueeTrack = document.querySelector(".home-marquee-track");
      if (marqueeTrack) {
        const width = marqueeTrack.scrollWidth / 2;
        gsap.to(marqueeTrack, {
          x: -width,
          duration: 30,
          ease: "none",
          repeat: -1,
        });
      }

      // Manifesto word reveal on scroll
      const words = gsap.utils.toArray<HTMLElement>(".word");
      ScrollTrigger.create({
        trigger: ".home-manifesto",
        start: "top top",
        end: "+=120%",
        pin: ".home-manifesto-inner",
        scrub: 0.8,
        onUpdate: (self) => {
          const progress = self.progress;
          const activeCount = Math.floor(progress * words.length);
          words.forEach((word, i) => {
            word.classList.toggle("is-active", i <= activeCount);
          });
        },
      });

      // Horizontal capabilities scroll
      const capTrack = document.querySelector(".home-capabilities-track");
      const capWrap = document.querySelector(".home-capabilities-track-wrap");
      if (capTrack && capWrap) {
        const scrollDistance = (capTrack as HTMLElement).scrollWidth - (capWrap as HTMLElement).offsetWidth;
        if (scrollDistance > 0) {
          gsap.to(capTrack, {
            x: -scrollDistance,
            ease: "none",
            scrollTrigger: {
              trigger: ".home-capabilities",
              start: "top 20%",
              end: () => `+=${scrollDistance}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
        }
      }

      // Capabilities header reveal
      gsap.from(".home-cap-reveal", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".home-capabilities",
          start: "top 80%",
          once: true,
        },
      });

      // Fleet card spread
      const fleetCards = gsap.utils.toArray<HTMLElement>(".home-fleet-card");
      if (fleetCards.length === 3) {
        gsap.set(fleetCards[0], { x: 0, rotation: -2 });
        gsap.set(fleetCards[1], { x: 0, rotation: 0, scale: 0.95 });
        gsap.set(fleetCards[2], { x: 0, rotation: 2 });

        ScrollTrigger.create({
          trigger: ".home-fleet-stack",
          start: "top 70%",
          end: "bottom 30%",
          scrub: 1,
          onUpdate: (self) => {
            const p = self.progress;
            gsap.set(fleetCards[0], { x: -p * 140, rotation: -2 - p * 4, y: -p * 20 });
            gsap.set(fleetCards[1], { y: -p * 40, scale: 0.95 + p * 0.05 });
            gsap.set(fleetCards[2], { x: p * 140, rotation: 2 + p * 4, y: -p * 20 });
          },
        });
      }

      gsap.from(".home-fleet-reveal", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".home-fleet",
          start: "top 75%",
          once: true,
        },
      });

      // Proof section
      gsap.from(".home-proof-inner > *", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".home-proof",
          start: "top 70%",
          once: true,
        },
      });

      // Network route draw + items
      gsap.to(".home-network-route", {
        strokeDashoffset: 0,
        duration: 2,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: ".home-network-map",
          start: "top 75%",
          once: true,
        },
      });

      gsap.to(".home-network-node", {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.2,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: ".home-network-map",
          start: "top 70%",
          once: true,
        },
      });

      gsap.to(".home-network-item", {
        opacity: 1,
        x: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".home-network-list",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".home-network-reveal", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".home-network",
          start: "top 75%",
          once: true,
        },
      });

      // Close CTA
      gsap.to(".home-close-bg", {
        scaleY: 1,
        duration: 1,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: ".home-close",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".home-close-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".home-close",
          start: "top 70%",
          once: true,
        },
      });

      gsap.to(".home-close-contact", {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".home-close-contacts",
          start: "top 85%",
          once: true,
        },
      });

      // Parallax on hero visual
      ScrollTrigger.create({
        trigger: ".home-hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          gsap.set(".home-hero-frame", { y: self.progress * 60 });
          gsap.set(".home-hero-content", { y: self.progress * -30 });
        },
      });
    },
    { scope: container }
  );

  return (
    <div ref={container} className="home-page">
      {/* ── HERO ── */}
      <section className="home-hero" aria-label="Introduction">
        <div className="home-hero-grid" aria-hidden="true" />
        <div className="home-hero-content">
          <div className="home-hero-eyebrow label-home">
            <span aria-hidden="true" />
            Est. 2017 · North American Freight
          </div>
          <h1 className="display-home home-hero-title">
            <span className="line">
              <span className="line-inner">Freight moved</span>
            </span>
            <span className="line">
              <span className="line-inner">with <em>intention.</em></span>
            </span>
          </h1>
          <p className="body-home home-hero-lead">
            Harrier Transport delivers premium fleet logistics across Canada and beyond.
            Real-time visibility, uncompromising safety, and dispatch teams that treat your cargo like their own.
          </p>
          <div className="home-hero-actions">
            <Link href="/contact" className="btn-ember">
              Start a shipment <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/services" className="btn-ghost">
              Explore services <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="home-hero-visual">
          <div className="home-hero-orbit home-hero-orbit--1" aria-hidden="true">
            <div className="home-hero-dot" style={{ top: "0%", left: "50%" }} />
          </div>
          <div className="home-hero-orbit home-hero-orbit--2" aria-hidden="true">
            <div className="home-hero-dot" style={{ bottom: "8%", right: "5%" }} />
          </div>
          <div className="home-hero-frame">
            <Image
              src="/truck1_v2.png"
              alt="Harrier Transport fleet on the highway"
              fill
              priority
              sizes="(max-width: 900px) 90vw, 45vw"
            />
          </div>
        </div>

        <div className="home-hero-scroll" aria-hidden="true">
          <span className="label-home" style={{ fontSize: "0.65rem", color: "var(--mist)" }}>
            Scroll
          </span>
          <div className="home-hero-scroll-line" />
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="home-marquee" aria-hidden="true">
        <div className="home-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="home-marquee-item">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── MANIFESTO ── */}
      <section className="home-manifesto" aria-label="Our promise">
        <div className="home-manifesto-inner">
          <div className="home-manifesto-index" aria-hidden="true">
            01
          </div>
          <p className="home-manifesto-text" aria-label="Every mile we drive carries a promise: your freight arrives exactly when and where it matters.">
            {MANIFESTO_WORDS.map((w, i) => (
              <span
                key={i}
                className={`word${w.accent ? " is-accent" : ""}${i === 0 ? " is-active" : ""}`}
              >
                {w.text}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* ── CAPABILITIES ── */}
      <section className="home-capabilities" aria-label="Capabilities">
        <div className="home-capabilities-header">
          <div className="home-cap-reveal">
            <p className="label-home" style={{ marginBottom: "1rem" }}>
              What we deliver
            </p>
            <h2 className="display-home">
              Built for operators who refuse to compromise
            </h2>
          </div>
          <p className="body-home home-cap-reveal">
            Four pillars of infrastructure that transform how logistics companies move freight at scale.
          </p>
        </div>
        <div className="home-capabilities-track-wrap">
          <div className="home-capabilities-track">
            {CAPABILITIES.map((cap) => (
              <article key={cap.num} className="home-cap-panel">
                <p className="home-cap-num">{cap.num}</p>
                <h3>{cap.title}</h3>
                <p>{cap.desc}</p>
                <div className="home-cap-accent-bar" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── FLEET ── */}
      <section className="home-fleet" aria-label="Our fleet">
        <div className="home-fleet-header">
          <div>
            <p className="label-home home-fleet-reveal" style={{ marginBottom: "1rem" }}>
              The fleet
            </p>
            <h2 className="display-home home-fleet-reveal">
              Machinery in motion, managed with care
            </h2>
          </div>
          <p className="body-home home-fleet-reveal">
            From long-haul corridors to regional last-mile, every vehicle in our network is tracked, maintained, and crewed by professionals.
          </p>
        </div>
        <div className="home-fleet-stack">
          {FLEET_IMAGES.map((img, i) => (
            <div key={i} className="home-fleet-card">
              <Image src={img.src} alt={img.caption} fill sizes="(max-width: 900px) 55vw, 32vw" />
              <div className="home-fleet-caption">{img.caption}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROOF ── */}
      <section className="home-proof" aria-label="Client testimonials">
        <div className="home-proof-inner">
          <p className="label-home" style={{ color: "rgba(250,247,244,0.5)", marginBottom: "2rem" }}>
            Client voices
          </p>
          <blockquote>
            <p ref={quoteRef} className="home-proof-quote">
              &ldquo;{TESTIMONIALS[activeTestimonial].quote}&rdquo;
            </p>
          </blockquote>
          <p className="home-proof-author">{TESTIMONIALS[activeTestimonial].author}</p>
          <p className="home-proof-company">{TESTIMONIALS[activeTestimonial].company}</p>
          <div className="home-proof-dots" role="tablist" aria-label="Select testimonial">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === activeTestimonial}
                aria-label={`Testimonial ${i + 1} of ${TESTIMONIALS.length}`}
                className={`home-proof-dot${i === activeTestimonial ? " is-active" : ""}`}
                onClick={() => switchTestimonial(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── NETWORK ── */}
      <section className="home-network" aria-label="Coverage network">
        <div>
          <p className="label-home home-network-reveal" style={{ marginBottom: "1rem" }}>
            Where we operate
          </p>
          <h2 className="display-home home-network-reveal">
            Connected corridors across the continent
          </h2>
          <p className="body-home home-network-reveal">
            Strategic hubs in Ontario and Atlantic Canada anchor a network built for cross-border efficiency and regional reliability.
          </p>
          <div className="home-network-list">
            {NETWORK_POINTS.map((point) => (
              <div key={point.city} className="home-network-item">
                <strong>{point.city}</strong>
                <span>{point.detail}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="home-network-map" aria-hidden="true">
          <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="200" cy="200" r="160" stroke="var(--line)" strokeWidth="1" fill="none" />
            <circle cx="200" cy="200" r="110" stroke="var(--line)" strokeWidth="1" strokeDasharray="4 6" fill="none" />
            <path
              className="home-network-route"
              d="M 120 180 Q 160 120 200 140 T 280 160 Q 300 200 260 260 Q 200 300 140 240 Q 100 200 120 180"
            />
            <circle className="home-network-node" cx="120" cy="180" r="6" style={{ transformOrigin: "120px 180px", transform: "scale(0)" }} />
            <circle className="home-network-node" cx="200" cy="140" r="6" style={{ transformOrigin: "200px 140px", transform: "scale(0)" }} />
            <circle className="home-network-node" cx="280" cy="160" r="6" style={{ transformOrigin: "280px 160px", transform: "scale(0)" }} />
            <circle className="home-network-node" cx="260" cy="260" r="6" style={{ transformOrigin: "260px 260px", transform: "scale(0)" }} />
            <circle className="home-network-node" cx="140" cy="240" r="8" style={{ transformOrigin: "140px 240px", transform: "scale(0)" }} />
          </svg>
        </div>
      </section>

      {/* ── CLOSE ── */}
      <section className="home-close" aria-label="Get started">
        <div className="home-close-bg" aria-hidden="true" />
        <div className="home-close-inner">
          <p className="label-home home-close-reveal" style={{ marginBottom: "1.25rem" }}>
            Ready when you are
          </p>
          <h2 className="display-home home-close-reveal">
            Let&apos;s move your next <em>load.</em>
          </h2>
          <p className="body-home home-close-lead home-close-reveal">
            Join the operators who&apos;ve modernized their freight operations with Harrier Transport.
            A conversation is all it takes to get started.
          </p>
          <Link href="/contact" className="btn-ember home-close-reveal">
            Request a quote <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <div className="home-close-contacts">
            {[
              { label: "Dispatch", value: "(902) 403-0112" },
              { label: "Email", value: "info@harriertransport.com" },
              { label: "Headquarters", value: "Bolton, ON · Truro, NS" },
            ].map((c) => (
              <div key={c.label} className="home-close-contact">
                <span>{c.label}</span>
                <span>{c.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
