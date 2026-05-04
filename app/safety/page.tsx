"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ShieldCheck, Camera, Cpu, Wrench, Eye, AlertTriangle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const pillars = [
  { icon: ShieldCheck, title: "Pre-Trip Inspections", desc: "Every vehicle undergoes thorough documented inspection before departure. DOT-compliant and beyond." },
  { icon: Camera, title: "Dual Dash Cams", desc: "AI-powered dual-facing cameras monitor driver behavior and flag distraction events in real time." },
  { icon: Cpu, title: "AI-Assisted Compliance", desc: "Technology identifies distracted driving patterns, enabling proactive coaching and behavior correction." },
  { icon: Eye, title: "Fleet Telematics", desc: "Live GPS and performance data streams keep dispatchers informed and routes optimized at all times." },
  { icon: Wrench, title: "Preventive Maintenance", desc: "Rigorous scheduled maintenance on brakes, oil, tires, and critical systems to eliminate on-road failures." },
  { icon: AlertTriangle, title: "Emergency Protocols", desc: "Clear incident response plans ensure immediate action for any roadside emergency or breakdown." },
];

export default function SafetyPage() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.set(".hero-text", { y: 60, opacity: 0 });
    gsap.set(".fade-up", { y: 40, opacity: 0 });
    gsap.set(".safety-card", { y: 50, opacity: 0 });

    gsap.timeline({ delay: 0.2 })
      .to(".hero-text", { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power4.out" });

    ScrollTrigger.batch(".fade-up", {
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", overwrite: true }),
      start: "top 85%", once: true,
    });

    ScrollTrigger.batch(".safety-card", {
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
        alignItems: "center",
        overflow: "hidden"
      }}>
        <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
          <Image src="/truck1_v2.png" alt="Safety" fill style={{ objectFit: "cover", opacity: 0.3 }} priority />
          <div style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.5) 50%, rgba(10,10,10,0.9) 100%)"
          }} />
        </div>

        <div className="container" style={{ position: "relative", zIndex: 10, paddingTop: "120px", paddingBottom: "100px" }}>
          <p className="hero-text subheading" style={{ marginBottom: "16px", opacity: 0 }}>SAFETY FIRST</p>
          <h1 className="display hero-text" style={{
            fontSize: "clamp(3.5rem, 8vw, 7rem)",
            color: "#FFFFFF",
            marginBottom: "28px",
            opacity: 0,
            lineHeight: 0.9
          }}>
            SAFETY COMES <span style={{ color: "#8B5CF6" }}>FIRST</span>
          </h1>
          <p className="hero-text" style={{
            opacity: 0,
            fontSize: "1.15rem",
            color: "#B0B0B0",
            lineHeight: 1.8,
            maxWidth: "700px",
            marginBottom: "40px"
          }}>
            Safety is our unwavering commitment to our drivers, families, customers, and the public. Every Harrier teammate understands the importance of embracing and living that value.
          </p>
          <div className="hero-text" style={{ display: "flex", gap: "16px", opacity: 0 }}>
            <Link href="/contact" className="btn-primary">Get a Quote <ArrowUpRight size={20} /></Link>
            <Link href="/services" className="btn-dark">Our Services</Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════ 6 PILLARS ═══════════════════ */}
      <section style={{ background: "#0A0A0A", padding: "120px 0" }}>
        <div className="container">
          <div className="fade-up" style={{ opacity: 0, textAlign: "center", marginBottom: "80px" }}>
            <p className="subheading" style={{ marginBottom: "16px" }}>HOW WE OPERATE</p>
            <h2 className="headline" style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              color: "#FFFFFF"
            }}>
              6 PILLARS OF <span style={{ color: "#8B5CF6" }}>SAFE TRANSPORT</span>
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "24px"
          }}>
            {pillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <div
                  key={i}
                  className="premium-card safety-card"
                  style={{
                    opacity: 0,
                    transform: "translateY(50px)",
                    padding: "36px"
                  }}
                >
                  <div style={{
                    width: 56,
                    height: 56,
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(139, 92, 246, 0.05) 100%)",
                    border: "1px solid rgba(139, 92, 246, 0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "24px",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = "0 0 25px rgba(139, 92, 246, 0.5)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "";
                  }}>
                    <Icon size={28} color="#8B5CF6" />
                  </div>
                  <h3 className="headline" style={{
                    fontSize: "1.1rem",
                    marginBottom: "12px",
                    color: "#FFFFFF"
                  }}>
                    {p.title}
                  </h3>
                  <p style={{
                    fontSize: "0.95rem",
                    color: "#B0B0B0",
                    lineHeight: 1.7
                  }}>
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════ EDITORIAL BLOCKS ═══════════════════ */}
      {[
        { num: "01", badge: "GUIDING PRINCIPLE", title: "GUIDING", gradient: "PRINCIPLE", text1: "Safety is the guiding principle in our daily work and our long-term planning. We continuously implement and improve processes that support our safety values.", text2: "Our team has exceptional driving and performance histories and dedicate themselves to working with our drivers to help ensure they are safe and successful.", img: "/truck1_v2.png", reverse: false },
        { num: "02", badge: "TECHNOLOGY", title: "AI-ASSISTED", gradient: "COMPLIANCE", text1: "The FMCSA identified distracted driving as the number one cause of accidents for truck drivers. Distractions — predominately cellphone usage — create dangerous situations that are entirely preventable.", text2: "Harrier Transport vehicles are equipped with dual-facing dash cams featuring artificial intelligence. These cameras identify distractions, allowing us to coach drivers and drastically reduce the likelihood of incidents.", img: "/truck2_v2.png", reverse: true },
        { num: "03", badge: "TELEMATICS", title: "REAL-TIME", gradient: "TELEMATICS", text1: "With our centralized fleet management platform, we obtain real-time GPS tracking for all our drivers. This is essential for ensuring driver safety, especially during emergency situations.", text2: "Knowing the exact coordinates allows us to quickly reroute loads or dispatch maintenance crews to mitigate downtime. We also enforce rigorous preventative maintenance schedules.", img: "/truck3_v2.png", reverse: false },
      ].map((block, i) => (
        <section key={i} style={{ background: i % 2 === 0 ? "#0A0A0A" : "#101010", padding: "120px 0", borderTop: "1px solid rgba(139, 92, 246, 0.1)" }}>
          <div className="container">
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "80px",
              alignItems: "center",
              direction: block.reverse ? "rtl" : "ltr"
            }}>
              {/* Text */}
              <div className="fade-up" style={{ opacity: 0, direction: "ltr" }}>
                <p className="subheading" style={{ marginBottom: "16px", color: "#8B5CF6" }}>{block.num} — {block.badge}</p>
                <h2 className="headline" style={{
                  fontSize: "clamp(2rem, 4vw, 3.5rem)",
                  color: "#FFFFFF",
                  marginBottom: "28px",
                  lineHeight: 1.1
                }}>
                  {block.title} <span style={{ color: "#8B5CF6" }}>{block.gradient}</span>
                </h2>
                <p style={{
                  color: "#B0B0B0",
                  fontSize: "1rem",
                  lineHeight: 1.8,
                  marginBottom: "16px"
                }}>
                  {block.text1}
                </p>
                <p style={{
                  color: "#B0B0B0",
                  fontSize: "0.95rem",
                  lineHeight: 1.8
                }}>
                  {block.text2}
                </p>
              </div>

              {/* Image */}
              <div className="fade-up" style={{
                opacity: 0,
                direction: "ltr",
                borderRadius: "16px",
                overflow: "hidden",
                height: "500px",
                position: "relative",
                border: "1px solid rgba(139, 92, 246, 0.2)"
              }}>
                <Image src={block.img} alt={block.title} fill style={{ objectFit: "cover" }} />
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, transparent 60%)"
                }} />
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ═══════════════════ CTA ═══════════════════ */}
      <section style={{ background: "#101010", padding: "120px 0" }}>
        <div className="container">
          <div className="fade-up" style={{
            opacity: 0,
            textAlign: "center",
            maxWidth: "800px",
            margin: "0 auto"
          }}>
            <h2 className="display" style={{
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              color: "#FFFFFF",
              marginBottom: "24px"
            }}>
              SAFETY IS <span style={{ color: "#8B5CF6" }}>NON-NEGOTIABLE</span>
            </h2>
            <p style={{
              fontSize: "1.05rem",
              color: "#B0B0B0",
              lineHeight: 1.8
            }}>
              Join the Harrier family and experience premium logistics with uncompromising safety standards.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
