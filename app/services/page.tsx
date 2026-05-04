"use client";
import { useRef, useEffect } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Truck, Thermometer, LayoutGrid, Warehouse, Package, Layers, Zap, Flame, Map, Navigation, Globe } from "lucide-react";
import "../home-glass.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const services = [
  { icon: Truck, title: "DRY VAN TRUCKING", desc: "Reliable and cost-effective transportation for general freight. Our dry van trailers protect your goods from weather and external conditions.", tag: "FULL TRUCKLOAD" },
  { icon: Thermometer, title: "REFRIGERATED TRANSPORT", desc: "Temperature-controlled transport for perishable and sensitive goods. We maintain consistent conditions throughout transit.", tag: "CLIMATE CONTROLLED" },
  { icon: LayoutGrid, title: "DEDICATED FLEET", desc: "A dedicated fleet built around your business needs. Consistent capacity, priority dispatch, and full control over your freight.", tag: "PRIVATE ROSTER" },
  { icon: Warehouse, title: "WAREHOUSING", desc: "Secure, structured, and scalable warehousing solutions with full inventory management and dispatch readiness.", tag: "SECURE STORAGE" },
  { icon: Package, title: "FREIGHT SHIPPING", desc: "Comprehensive freight shipping services across domestic routes. From standard pallets to specialized loads.", tag: "NATIONWIDE" },
  { icon: Layers, title: "LTL TRUCKING", desc: "Efficient Less-Than-Truckload shipping for freight that doesn't require a full trailer. Share the ride and save.", tag: "COST EFFICIENT" },
  { icon: Zap, title: "EXPEDITED TRUCKING", desc: "When time is critical, our expedited services ensure your freight reaches its destination via the fastest route.", tag: "URGENT DELIVERY" },
  { icon: Flame, title: "HOTSHOT TRUCKING", desc: "Dedicated hotshot capabilities for time-sensitive or specialized loads. Immediate dispatch at a moment's notice.", tag: "DIRECT DISPATCH" },
  { icon: Map, title: "LONG HAUL TRUCKING", desc: "Extensive long-haul network bridging the distance. Experienced drivers ensure safe and on-time delivery.", tag: "INTERSTATE" },
  { icon: Navigation, title: "FREIGHT TRANSPORTATION", desc: "Versatile freight transportation handling all sizes and classes. We match your cargo with the ideal equipment.", tag: "VERSATILE FLEET" },
  { icon: Globe, title: "FREIGHT FORWARDING", desc: "Strategic freight forwarding logistics. We manage carriers and complex routing to optimize your supply chain.", tag: "LOGISTICS" },
];

export default function ServicesPage() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.set(".s-hero-anim", { autoAlpha: 0, y: 60 });
    gsap.set(".s-card", { autoAlpha: 0, y: 50 });

    gsap.timeline({ delay: 0.15 })
      .to(".s-hero-badge", { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" })
      .to(".s-hero-h1", { autoAlpha: 1, y: 0, duration: 0.9, ease: "power4.out" }, "-=0.4")
      .to(".s-hero-sub", { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.5");

    ScrollTrigger.batch(".s-card", {
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", overwrite: true }),
      start: "top 88%",
      once: true,
    });
  }, { scope: container });

  useEffect(() => {
    const cards = document.querySelectorAll(".s-service-card");
    const onMove = (e: MouseEvent) => {
      cards.forEach((c) => {
        const r = (c as HTMLElement).getBoundingClientRect();
        (c as HTMLElement).style.setProperty("--mx", `${e.clientX - r.left}px`);
        (c as HTMLElement).style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div ref={container} className="home-glass-wrapper">

      {/* ─── HERO ─── */}
      <section style={{ position: "relative", minHeight: "70vh", display: "flex", flexDirection: "column", justifyContent: "flex-end", overflow: "hidden", paddingTop: "140px" }}>
        <div style={{ position: "absolute", inset: 0, zIndex: -3 }}>
          <video className="desktop-only" src="/vid3.mp4" autoPlay loop muted playsInline style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <video className="mobile-only" src="/vid2.mp4" autoPlay loop muted playsInline style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ position: "absolute", inset: 0, zIndex: -2, background: "linear-gradient(to bottom, rgba(3,3,3,0.3) 0%, rgba(3,3,3,0.6) 60%, #030303 100%)" }} />

        <div style={{ position: "relative", zIndex: 10, padding: "0 5vw 80px", maxWidth: "1400px", margin: "0 auto", width: "100%" }}>
          <div className="glass-badge s-hero-anim s-hero-badge" style={{ visibility: "hidden", marginBottom: "24px" }}>
            <div className="glass-badge-dot" /> 11 DISCIPLINES
          </div>

          <h1 className="display s-hero-anim s-hero-h1" style={{ visibility: "hidden", fontSize: "clamp(3rem, 10vw, 9rem)", lineHeight: 0.9, maxWidth: "800px", marginBottom: "32px" }}>
            OUR <span className="text-gradient-red">SERVICES.</span>
          </h1>

          <p className="s-hero-anim s-hero-sub" style={{ visibility: "hidden", fontSize: "1.05rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.85, maxWidth: "520px", fontFamily: "'Inter', sans-serif", fontWeight: 400 }}>
            From dispatch to delivery, we keep your freight moving efficiently. Proactive coordination and structured execution ensure nothing is left uncertain.
          </p>
        </div>
      </section>

      {/* ─── SERVICE GRID ─── */}
      <section style={{ background: "#030303", padding: "80px 5vw 160px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "64px", borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: "24px" }}>
            <span className="mono" style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.3)", letterSpacing: "3px" }}>SERVICES / 11 DISCIPLINES</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: "24px" }}>
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="s-card s-service-card" style={{
                  visibility: "hidden",
                  padding: "48px 40px",
                  borderRadius: "20px",
                  background: "rgba(12,12,12,0.9)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  transition: "border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",
                  position: "relative",
                  overflow: "hidden",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(107,47,160,0.3)"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 50px rgba(0,0,0,0.6)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  {/* Glow */}
                  <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(107,47,160,0.06), transparent 50%)", borderRadius: "inherit" }} />

                  <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "28px", position: "relative" }}>
                    <div style={{ width: 48, height: 48, borderRadius: "12px", background: "rgba(107,47,160,0.1)", border: "1px solid rgba(107,47,160,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon size={22} color="var(--red)" />
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--red)", boxShadow: "0 0 8px var(--red)" }} />
                      <span className="mono" style={{ fontSize: "0.68rem", letterSpacing: "2px", color: "rgba(255,255,255,0.35)" }}>{s.tag}</span>
                    </div>
                  </div>

                  <h3 className="display" style={{ fontSize: "1.8rem", color: "#fff", marginBottom: "16px", position: "relative" }}>{s.title}</h3>
                  <p style={{ fontSize: "0.92rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.8, fontFamily: "'Inter', sans-serif", fontWeight: 400, position: "relative" }}>{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ padding: "0 5vw 160px", background: "#030303" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div className="glass-panel" style={{ padding: "100px 40px", textAlign: "center", border: "1px solid rgba(107,47,160,0.15)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(107,47,160,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
            <div className="glass-badge" style={{ margin: "0 auto 32px" }}>
              <div className="glass-badge-dot" /> LET&rsquo;S GET MOVING
            </div>
            <h2 className="display" style={{ fontSize: "clamp(3rem, 6vw, 5rem)", lineHeight: 0.95, marginBottom: "28px" }}>
              READY TO MOVE <span className="text-gradient-red">YOUR FREIGHT?</span>
            </h2>
            <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.85, maxWidth: "520px", margin: "0 auto 48px", fontFamily: "'Inter', sans-serif", fontWeight: 400 }}>
              Tell us your requirements and we will handle the rest. From planning to delivery, your shipment stays on track.
            </p>
            <Link href="/contact" className="glass-btn" style={{ boxShadow: "0 20px 50px rgba(107,47,160,0.35)" }}>
              GET FREIGHT QUOTE <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
