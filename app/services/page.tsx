"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Truck, Thermometer, LayoutGrid, Warehouse, Package, Layers, Zap, Flame, Map, Navigation, Globe } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const services = [
  { icon: Truck, title: "Dry Van Trucking", desc: "Reliable, cost-effective transportation. Our dry vans protect goods from weather.", tag: "FULL LOAD" },
  { icon: Thermometer, title: "Refrigerated Transport", desc: "Temperature-controlled shipping for perishable goods with consistent conditions.", tag: "CLIMATE CONTROL" },
  { icon: LayoutGrid, title: "Dedicated Fleet", desc: "Custom fleet solutions built for your specific business needs.", tag: "PRIVATE ROSTER" },
  { icon: Warehouse, title: "Warehousing", desc: "Secure, scalable storage with complete inventory management.", tag: "SECURE STORAGE" },
  { icon: Package, title: "Freight Shipping", desc: "Comprehensive services across all domestic routes.", tag: "NATIONWIDE" },
  { icon: Layers, title: "LTL Trucking", desc: "Efficient less-than-truckload shipping at competitive rates.", tag: "COST EFFICIENT" },
  { icon: Zap, title: "Expedited Trucking", desc: "Time-critical shipments via the fastest available route.", tag: "URGENT DELIVERY" },
  { icon: Flame, title: "Hotshot Trucking", desc: "Specialized loads with immediate dispatch capability.", tag: "DIRECT DISPATCH" },
  { icon: Map, title: "Long Haul Trucking", desc: "Extensive network with experienced drivers across regions.", tag: "INTERSTATE" },
  { icon: Navigation, title: "Freight Transportation", desc: "Versatile solutions for all cargo sizes and classes.", tag: "VERSATILE" },
  { icon: Globe, title: "Freight Forwarding", desc: "Strategic logistics managing complex multi-carrier routing.", tag: "LOGISTICS" },
];

export default function ServicesPage() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.set(".hero-text", { y: 60, opacity: 0 });
    gsap.set(".fade-up", { y: 40, opacity: 0 });
    gsap.set(".service-card", { y: 50, opacity: 0 });

    gsap.timeline({ delay: 0.2 })
      .to(".hero-text", { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power4.out" });

    ScrollTrigger.batch(".fade-up", {
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", overwrite: true }),
      start: "top 85%", once: true,
    });

    ScrollTrigger.batch(".service-card", {
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "back.out", overwrite: true }),
      start: "top 80%", once: true,
    });
  }, { scope: container });

  return (
    <div ref={container}>

      {/* ═══════════════════ HERO ═══════════════════ */}
      <section style={{
        position: "relative",
        minHeight: "80vh",
        background: "#000",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        overflow: "hidden",
        paddingTop: "120px"
      }}>
        <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
          <Image src="/truck2_v2.png" alt="Services" fill style={{ objectFit: "cover", objectPosition: "center 40%" }} priority />
          <div style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 50%, rgba(10,10,10,0.85) 100%)"
          }} />
        </div>

        <div className="container" style={{ position: "relative", zIndex: 10, paddingBottom: "100px" }}>
          <p className="hero-text subheading" style={{ marginBottom: "16px", opacity: 0 }}>11 SERVICE DISCIPLINES</p>
          <h1 className="display hero-text" style={{
            fontSize: "clamp(3.5rem, 8vw, 7rem)",
            color: "#FFFFFF",
            marginBottom: "28px",
            opacity: 0,
            maxWidth: "900px",
            lineHeight: 0.9
          }}>
            YOUR FREIGHT <span style={{ color: "#8B5CF6" }}>MOVING</span>
          </h1>
          <div style={{ display: "flex", gap: "40px", alignItems: "flex-start", flexWrap: "wrap", marginBottom: "32px" }}>
            <p className="hero-text" style={{
              opacity: 0,
              fontSize: "1.15rem",
              color: "#E8E8E8",
              lineHeight: 1.8,
              maxWidth: "600px"
            }}>
              From dispatch to delivery, we keep your freight moving efficiently. Proactive coordination and structured execution ensure nothing is left uncertain.
            </p>
            <Link href="/contact" className="btn-primary hero-text" style={{ opacity: 0, whiteSpace: "nowrap" }}>
              GET A QUOTE <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════ STATS STRIP ═══════════════════ */}
      <section style={{
        background: "linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(139, 92, 246, 0.02) 100%)",
        borderTop: "1px solid rgba(139, 92, 246, 0.2)",
        borderBottom: "1px solid rgba(139, 92, 246, 0.2)",
        padding: "56px 0"
      }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", textAlign: "center" }}>
          {[
            { val: "11", lbl: "Service Types" },
            { val: "24/7", lbl: "Dispatch Support" },
            { val: "11K+", lbl: "Shipments Delivered" },
            { val: "100%", lbl: "Commitment" },
          ].map((s, i) => (
            <div key={i} style={{
              padding: "24px 16px",
              borderRight: i < 3 ? "1px solid rgba(139, 92, 246, 0.15)" : "none"
            }}>
              <p style={{
                fontSize: "clamp(2rem, 3vw, 2.8rem)",
                marginBottom: "12px",
                background: "linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontWeight: 800,
                fontFamily: "'Bebas Neue', cursive"
              }}>
                {s.val}
              </p>
              <p style={{
                fontSize: "0.8rem",
                color: "#B0B0B0",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase"
              }}>
                {s.lbl}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ SERVICES GRID ═══════════════════ */}
      <section style={{ background: "#0A0A0A", padding: "120px 0" }}>
        <div className="container">
          <div className="fade-up" style={{
            opacity: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "80px",
            paddingBottom: "32px",
            borderBottom: "1px solid rgba(139, 92, 246, 0.15)"
          }}>
            <p className="subheading">COMPLETE LOGISTICS SOLUTIONS</p>
            <div style={{
              height: "1px",
              flex: 1,
              maxWidth: "500px",
              background: "linear-gradient(90deg, #8B5CF6, transparent)",
              marginLeft: "40px",
              opacity: 0.3
            }} />
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
            gap: "28px"
          }}>
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="premium-card service-card" style={{
                  opacity: 0,
                  transform: "translateY(50px)"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "24px" }}>
                    <div style={{
                      width: 52,
                      height: 52,
                      borderRadius: "12px",
                      background: "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(139, 92, 246, 0.05) 100%)",
                      border: "1px solid rgba(139, 92, 246, 0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.3s ease"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = "0 0 25px rgba(139, 92, 246, 0.5)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = "";
                    }}>
                      <Icon size={24} color="#8B5CF6" />
                    </div>
                    <span className="mono" style={{ fontSize: "0.65rem" }}>{s.tag}</span>
                  </div>
                  <h3 className="headline" style={{ fontSize: "1.15rem", marginBottom: "12px", color: "#FFFFFF" }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: "0.95rem", color: "#B0B0B0", lineHeight: 1.7 }}>
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════ CTA ═══════════════════ */}
      <section style={{ background: "#101010", padding: "140px 0" }}>
        <div className="container">
          <div className="fade-up" style={{
            opacity: 0,
            textAlign: "center",
            maxWidth: "800px",
            margin: "0 auto"
          }}>
            <p className="subheading" style={{ marginBottom: "16px" }}>READY TO MOVE?</p>
            <h2 className="display" style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              color: "#FFFFFF",
              marginBottom: "28px"
            }}>
              LET'S GET YOUR <span style={{ color: "#8B5CF6" }}>FREIGHT MOVING</span>
            </h2>
            <p style={{
              fontSize: "1.1rem",
              color: "#B0B0B0",
              lineHeight: 1.8,
              marginBottom: "48px"
            }}>
              Tell us your requirements and we handle the rest. From planning to delivery, your shipment stays on track with our premium logistics platform.
            </p>
            <Link href="/contact" className="btn-primary">
              GET FREIGHT QUOTE <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
