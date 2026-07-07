"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, ShieldCheck, Camera, Cpu, Wrench, Eye, AlertTriangle } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import { AccentButton, GhostButton } from "@/components/site/Buttons";
import { useGsapPage } from "@/hooks/useGsapPage";

const pillars = [
  { icon: ShieldCheck, title: "Pre-Trip Inspections", desc: "Every vehicle undergoes thorough documented inspection before departure. DOT-compliant and beyond." },
  { icon: Camera, title: "Dual Dash Cams", desc: "AI-powered dual-facing cameras monitor driver behavior and flag distraction events in real time." },
  { icon: Cpu, title: "AI-Assisted Compliance", desc: "Technology identifies distracted driving patterns, enabling proactive coaching and correction." },
  { icon: Eye, title: "Fleet Telematics", desc: "Live GPS and performance data streams keep dispatchers informed and routes optimized." },
  { icon: Wrench, title: "Preventive Maintenance", desc: "Rigorous scheduled maintenance on brakes, oil, tires, and critical systems." },
  { icon: AlertTriangle, title: "Emergency Protocols", desc: "Clear incident response plans ensure immediate action for any roadside emergency." },
];

const editorials = [
  {
    num: "01", badge: "Guiding principle", title: "Safety as", accent: "foundation",
    text1: "Safety is the guiding principle in our daily work and long-term planning. We continuously implement processes that support our safety values.",
    text2: "Our team has exceptional driving histories and dedicates themselves to working with drivers to ensure they are safe and successful.",
    img: "/truck1_v2.png", reverse: false,
  },
  {
    num: "02", badge: "Technology", title: "AI-assisted", accent: "compliance",
    text1: "The FMCSA identified distracted driving as the number one cause of accidents for truck drivers. Distractions create dangerous situations that are entirely preventable.",
    text2: "Harrier vehicles are equipped with dual-facing dash cams featuring artificial intelligence that identify distractions and enable proactive coaching.",
    img: "/truck2_v2.png", reverse: true,
  },
  {
    num: "03", badge: "Telematics", title: "Real-time", accent: "visibility",
    text1: "With our centralized fleet management platform, we obtain real-time GPS tracking for all drivers. Essential for ensuring safety during emergencies.",
    text2: "Knowing exact coordinates allows us to quickly reroute loads or dispatch maintenance crews. We enforce rigorous preventative maintenance schedules.",
    img: "/truck3_v2.png", reverse: false,
  },
];

export default function SafetyPage() {
  const container = useRef<HTMLDivElement>(null);
  useGsapPage(container, { reveal: ".reveal", stagger: ".stagger" });

  return (
    <PageShell ref={container}>
      <PageHero
        variant="immersive"
        eyebrow="Safety first"
        title={
          <>
            <span className="hero-line-wrap"><span className="hero-line">Safety comes</span></span>
            <span className="hero-line-wrap"><span className="hero-line"><em>first.</em></span></span>
          </>
        }
        lead="Safety is our unwavering commitment to our drivers, families, customers, and the public. Every Harrier teammate lives that value."
        image="/truck1_v2.png"
        actions={
          <>
            <AccentButton href="/contact">Get a quote <ArrowUpRight size={17} /></AccentButton>
            <GhostButton href="/services">Our services</GhostButton>
          </>
        }
      />

      <section className="section section--grey">
        <div className="shell">
          <div className="reveal" style={{ marginBottom: "2.5rem", textAlign: "center", maxWidth: 560, marginInline: "auto" }}>
            <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>How we operate</p>
            <h2 className="section-title">Six pillars of safe transport</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1rem" }}>
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <article key={p.title} className="panel stagger">
                  <div className="value-row__icon" style={{ marginBottom: "1.25rem" }}>
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="panel__title">{p.title}</h3>
                  <p style={{ fontSize: "0.92rem", lineHeight: 1.7, color: "var(--grey-600)" }}>{p.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {editorials.map((block, i) => (
        <section key={block.num} className={`section${i % 2 ? " section--grey" : ""}`}>
          <div className={`shell editorial reveal${block.reverse ? " editorial--reverse" : ""}`}>
            <div>
              <p className="editorial__index" aria-hidden="true">{block.num}</p>
              <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>{block.badge}</p>
              <h2 className="section-title">{block.title} <em>{block.accent}</em></h2>
              <p className="lead" style={{ marginTop: "1.25rem", marginBottom: "0.85rem" }}>{block.text1}</p>
              <p className="lead">{block.text2}</p>
            </div>
            <div className="editorial__media">
              <Image src={block.img} alt={block.title} fill sizes="(max-width:900px) 90vw, 44vw" />
            </div>
          </div>
        </section>
      ))}

      <CtaBand
        eyebrow="Our commitment"
        title={<>Safety is non-negotiable.</>}
        lead="Join the Harrier family and experience premium logistics with uncompromising safety standards."
        ctaLabel={<>Get in touch <ArrowUpRight size={17} /></>}
      />
    </PageShell>
  );
}
