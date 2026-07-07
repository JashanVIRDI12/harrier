"use client";

import { useRef } from "react";
import { ArrowUpRight, Truck, Thermometer, LayoutGrid, Warehouse, Package, Layers, Zap, Flame, Map, Navigation, Globe } from "lucide-react";
import PageShell from "@/components/site/PageShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import { AccentButton } from "@/components/site/Buttons";
import { useGsapPage } from "@/hooks/useGsapPage";

const services = [
  { icon: Truck, num: "01", title: "Dry Van Trucking", desc: "Reliable, cost-effective transportation with weather-protected cargo.", tag: "Full load" },
  { icon: Thermometer, num: "02", title: "Refrigerated Transport", desc: "Temperature-controlled shipping for perishable goods.", tag: "Climate control" },
  { icon: LayoutGrid, num: "03", title: "Dedicated Fleet", desc: "Custom fleet solutions built for your business needs.", tag: "Private roster" },
  { icon: Warehouse, num: "04", title: "Warehousing", desc: "Secure, scalable storage with inventory management.", tag: "Secure storage" },
  { icon: Package, num: "05", title: "Freight Shipping", desc: "Comprehensive services across all domestic routes.", tag: "Nationwide" },
  { icon: Layers, num: "06", title: "LTL Trucking", desc: "Efficient less-than-truckload shipping at competitive rates.", tag: "Cost efficient" },
  { icon: Zap, num: "07", title: "Expedited Trucking", desc: "Time-critical shipments via the fastest available route.", tag: "Urgent delivery" },
  { icon: Flame, num: "08", title: "Hotshot Trucking", desc: "Specialized loads with immediate dispatch capability.", tag: "Direct dispatch" },
  { icon: Map, num: "09", title: "Long Haul Trucking", desc: "Extensive network with experienced interstate drivers.", tag: "Interstate" },
  { icon: Navigation, num: "10", title: "Freight Transportation", desc: "Versatile solutions for all cargo sizes and classes.", tag: "Versatile" },
  { icon: Globe, num: "11", title: "Freight Forwarding", desc: "Strategic logistics for complex multi-carrier routing.", tag: "Logistics" },
];

export default function ServicesPage() {
  const container = useRef<HTMLDivElement>(null);
  useGsapPage(container, { reveal: ".reveal", stagger: ".stagger" });

  return (
    <PageShell ref={container}>
      <PageHero
        variant="immersive"
        eyebrow="11 service disciplines"
        title={
          <>
            <span className="hero-line-wrap"><span className="hero-line">Your freight,</span></span>
            <span className="hero-line-wrap"><span className="hero-line"><em>in motion.</em></span></span>
          </>
        }
        lead="From dispatch to delivery, we keep your freight moving efficiently. Proactive coordination and structured execution ensure nothing is left uncertain."
        image="/truck2_v2.png"
        actions={<AccentButton href="/contact">Get a quote <ArrowUpRight size={17} /></AccentButton>}
      />

      <div className="stat-strip reveal">
        {[
          { val: "11", lbl: "Service types" },
          { val: "24/7", lbl: "Dispatch support" },
          { val: "11K+", lbl: "Shipments delivered" },
          { val: "100%", lbl: "Commitment" },
        ].map((s) => (
          <div key={s.lbl} className="stat-strip__item">
            <p className="stat-strip__val">{s.val}</p>
            <p className="stat-strip__lbl">{s.lbl}</p>
          </div>
        ))}
      </div>

      <section className="section">
        <div className="shell">
          <div className="reveal" style={{ marginBottom: "2.5rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>Complete solutions</p>
            <h2 className="section-title">Every discipline, one standard of care</h2>
          </div>
          <div>
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.num} className="service-row stagger">
                  <span className="service-row__num">{s.num}</span>
                  <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                    <div className="value-row__icon" style={{ width: 44, height: 44 }}>
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", marginBottom: "0.35rem" }}>{s.title}</h3>
                      <p style={{ fontSize: "0.92rem", color: "var(--grey-600)", lineHeight: 1.65 }}>{s.desc}</p>
                    </div>
                  </div>
                  <span className="service-row__tag">{s.tag}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Ready to move"
        title={<>Let&apos;s get your freight moving.</>}
        lead="Tell us your requirements and we handle the rest. From planning to delivery, your shipment stays on track."
        ctaLabel={<>Get freight quote <ArrowUpRight size={17} /></>}
      />
    </PageShell>
  );
}
