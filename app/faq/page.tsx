"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import { AccentButton } from "@/components/site/Buttons";
import { useGsapPage } from "@/hooks/useGsapPage";

const faqs = [
  { q: "What kinds of things can you transport?", a: "Full-service trucking for all compliant freight. From perishables to luxury goods, we tailor solutions to your specifications and time constraints." },
  { q: "How do I get an estimate?", a: "Contact us with product type, dimensions, weight, and special requirements. We'll provide an accurate quote based on your specific needs." },
  { q: "LTL vs FTL: which do I need?", a: "LTL is cost-effective for smaller cargo. FTL is better for larger or temperature-sensitive shipments." },
  { q: "How should I package items?", a: "Use shipping-grade boxes, cushion contents, and seal properly. Most cargo is palletized. We advise based on your load during pickup." },
  { q: "What is temperature-controlled shipping?", a: "Specialized refrigerated transport for perishable and heat-sensitive goods, maintaining optimal conditions throughout transit." },
  { q: "Do you have specialized equipment?", a: "Yes, we provide customized equipment based on your freight requirements. Contact us to discuss your specific needs." },
  { q: "How do I know transit time?", a: "Transit time depends on departure, destination, and service type. We keep you updated throughout your shipment's journey." },
  { q: "Will my freight get damaged?", a: "With proper packaging and clear specifications, damage is extremely rare. We handle all merchandise with utmost care." },
  { q: "What is a freight forwarder?", a: "A freight forwarder plans and organizes shipments, coordinating movement from manufacturing to multiple distribution points." },
];

export default function FAQPage() {
  const container = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  useGsapPage(container, { reveal: ".reveal", stagger: ".stagger" });

  return (
    <PageShell ref={container}>
      <PageHero
        variant="minimal"
        align="center"
        eyebrow="Common questions"
        title={
          <>
            <span className="hero-line-wrap"><span className="hero-line">Frequently asked</span></span>
            <span className="hero-line-wrap"><span className="hero-line"><em>questions.</em></span></span>
          </>
        }
        lead="Find answers to common questions about our services, pricing, and logistics solutions."
      />

      <section className="section">
        <div className="shell" style={{ maxWidth: 820 }}>
          <div className="reveal" style={{ marginBottom: "2.5rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>Knowledge base</p>
            <h2 className="section-title">Everything you need to know</h2>
            <p className="lead" style={{ marginTop: "1rem" }}>
              Have a question not listed here? <Link href="/contact" style={{ color: "var(--purple)", textDecoration: "underline" }}>Contact our team</Link> and we&apos;ll be happy to help.
            </p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div key={faq.q} className={`faq-item stagger${open === i ? " is-open" : ""}`}>
                <button
                  type="button"
                  className="faq-item__trigger"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  {faq.q}
                  <ChevronDown size={22} className="faq-item__chevron" aria-hidden="true" />
                </button>
                {open === i && <div className="faq-item__body">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--grey">
        <div className="shell reveal" style={{ textAlign: "center" }}>
          <h2 className="section-title" style={{ marginBottom: "1rem" }}>Still have questions?</h2>
          <p className="lead" style={{ marginInline: "auto", marginBottom: "1.5rem" }}>
            Our team is here to help with personalized support.
          </p>
          <AccentButton href="/contact">Contact us</AccentButton>
        </div>
      </section>
    </PageShell>
  );
}
