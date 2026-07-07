"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Shield, Target, Zap, Award } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import { AccentButton, GhostButton } from "@/components/site/Buttons";
import { useGsapPage } from "@/hooks/useGsapPage";

const values = [
  { icon: Shield, title: "Safety First", desc: "Every decision prioritizes the safety of our drivers, cargo, and communities." },
  { icon: Target, title: "Precision", desc: "We never miss a window. On-time delivery, every single time." },
  { icon: Zap, title: "Rapid Response", desc: "24/7 support means your freight is never out of sight." },
  { icon: Award, title: "Accountability", desc: "Full transparency from pickup to delivery. No surprises." },
];

const highlights = [
  "Dedicated fleet and professional drivers",
  "Real-time dispatch communication",
  "Rigorous safety and compliance",
  "24/7 support services",
];

export default function AboutPage() {
  const container = useRef<HTMLDivElement>(null);
  useGsapPage(container, { reveal: ".reveal", stagger: ".stagger" });

  return (
    <PageShell ref={container}>
      <PageHero
        eyebrow="About Harrier Transport"
        title={
          <>
            <span className="hero-line-wrap"><span className="hero-line">Logistics you can</span></span>
            <span className="hero-line-wrap"><span className="hero-line"><em>depend on.</em></span></span>
          </>
        }
        lead="With years of expertise in transportation and logistics, Harrier Transport delivers reliable, on-time freight solutions built on consistency and accountability."
        image="/truck3_v2.png"
        imageAlt="Harrier Transport fleet"
        actions={
          <>
            <AccentButton href="/contact">Get in touch <ArrowUpRight size={17} /></AccentButton>
            <GhostButton href="/services">Our services</GhostButton>
          </>
        }
      />

      <section className="section section--grey">
        <div className="shell split reveal">
          <div className="split__media">
            <Image src="/truck3_v2.png" alt="Harrier mission" fill sizes="(max-width:900px) 90vw, 44vw" />
          </div>
          <div>
            <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>Our mission</p>
            <h2 className="section-title">Operational excellence, <em>delivered.</em></h2>
            <p className="lead" style={{ marginTop: "1.25rem", marginBottom: "1rem" }}>
              We focus on what matters most in logistics: consistent execution, on-time delivery, and transparent communication.
            </p>
            <p className="lead" style={{ marginBottom: "1.5rem" }}>
              Our team is built on experience, discipline, and responsibility. From dispatch to delivery, every shipment receives dedicated attention.
            </p>
            <ul style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              {highlights.map((h) => (
                <li key={h} style={{ display: "flex", gap: "0.65rem", alignItems: "center", fontSize: "0.95rem", color: "var(--ink-soft)" }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--purple)", flexShrink: 0 }} aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="reveal" style={{ marginBottom: "2.5rem", maxWidth: "36ch" }}>
            <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>Core values</p>
            <h2 className="section-title">What drives us forward</h2>
          </div>
          <div className="value-list">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="value-row stagger">
                  <div className="value-row__icon"><Icon size={22} aria-hidden="true" /></div>
                  <div>
                    <h3>{v.title}</h3>
                    <p>{v.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="stat-strip reveal">
        {[
          { val: "5+", lbl: "Years in business" },
          { val: "11K", lbl: "Shipments completed" },
          { val: "10M", lbl: "Miles logged" },
          { val: "99%", lbl: "On-time rate" },
        ].map((s) => (
          <div key={s.lbl} className="stat-strip__item">
            <p className="stat-strip__val">{s.val}</p>
            <p className="stat-strip__lbl">{s.lbl}</p>
          </div>
        ))}
      </div>

      <CtaBand
        eyebrow="Join us"
        title={<>Work with a team that treats your freight like their own.</>}
        ctaLabel={<>Contact us <ArrowUpRight size={17} /></>}
      />
    </PageShell>
  );
}
