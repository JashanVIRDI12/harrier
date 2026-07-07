"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import { useGsapPage } from "@/hooks/useGsapPage";

const contacts = [
  { icon: Phone, label: "Phone", value: "(902) 403-0112", href: "tel:+19024030112" },
  { icon: Mail, label: "Email", value: "info@harriertransport.com", href: "mailto:info@harriertransport.com" },
  { icon: MapPin, label: "Location", value: "Bolton, ON · Truro, NS", href: "#" },
];

export default function ContactPage() {
  const container = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  useGsapPage(container, { reveal: ".reveal", stagger: ".stagger" });

  return (
    <PageShell ref={container}>
      <PageHero
        variant="minimal"
        align="center"
        eyebrow="Get in touch"
        title={
          <>
            <span className="hero-line-wrap"><span className="hero-line">Contact</span></span>
            <span className="hero-line-wrap"><span className="hero-line"><em>Harrier.</em></span></span>
          </>
        }
        lead="Have questions? Our team is ready to help with any freight logistics needs."
      />

      <section className="section section--grey">
        <div className="shell split reveal">
          <div>
            <h2 className="section-title" style={{ marginBottom: "1.75rem" }}>Send us a message</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
                setTimeout(() => setSubmitted(false), 4000);
              }}
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <input className="form-field" type="text" placeholder="First name" aria-label="First name" required />
                <input className="form-field" type="text" placeholder="Last name" aria-label="Last name" required />
              </div>
              <input className="form-field" type="email" placeholder="Email address" aria-label="Email address" required />
              <input className="form-field" type="tel" placeholder="Phone number" aria-label="Phone number" />
              <textarea className="form-field" rows={5} placeholder="Your message" aria-label="Your message" required style={{ resize: "vertical", minHeight: 140 }} />
              <button type="submit" className="btn btn-accent" style={{ width: "100%", marginTop: "0.5rem" }}>
                Send message <Send size={17} aria-hidden="true" />
              </button>
              {submitted && (
                <div className="form-success" role="status">
                  <CheckCircle size={18} aria-hidden="true" />
                  Message sent successfully. We&apos;ll respond within 24 hours.
                </div>
              )}
            </form>
          </div>

          <div>
            <h2 className="section-title" style={{ marginBottom: "1rem" }}>Reach out directly</h2>
            <p className="lead" style={{ marginBottom: "1.75rem" }}>
              Prefer to talk? Our dispatch team is available around the clock.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {contacts.map((c) => {
                const Icon = c.icon;
                return (
                  <a key={c.label} href={c.href} className="panel stagger" style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                    <div className="value-row__icon"><Icon size={20} aria-hidden="true" /></div>
                    <div>
                      <span style={{ fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--purple)" }}>{c.label}</span>
                      <p style={{ fontSize: "1rem", fontWeight: 500, marginTop: "0.25rem" }}>{c.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Response time"
        title={<>We respond within 24 hours.</>}
        lead="Every inquiry is taken seriously. Our team will get back to you with the information you need."
        ctaLabel={<>Call dispatch <ArrowUpRight size={17} /></>}
        ctaHref="tel:+19024030112"
      />
    </PageShell>
  );
}
