"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, CheckCircle, Target, Shield, Zap, Award } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function AboutPage() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.set(".hero-text", { y: 60, opacity: 0 });
    gsap.set(".fade-up", { y: 40, opacity: 0 });
    gsap.set(".value-card", { y: 50, opacity: 0, rotateY: -10 });

    gsap.timeline({ delay: 0.2 })
      .to(".hero-text", { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power4.out" });

    ScrollTrigger.batch(".fade-up", {
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", overwrite: true }),
      start: "top 85%", once: true,
    });

    ScrollTrigger.batch(".value-card", {
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, rotateY: 0, duration: 0.8, stagger: 0.1, ease: "back.out", overwrite: true }),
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
          <Image src="/truck3_v2.png" alt="About Harrier" fill style={{ objectFit: "cover" }} priority />
          <div style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 50%, rgba(10,10,10,0.85) 100%)"
          }} />
        </div>

        <div className="container" style={{ position: "relative", zIndex: 10, paddingTop: "160px", paddingBottom: "100px" }}>
          <p className="hero-text subheading" style={{ marginBottom: "16px", opacity: 0 }}>ABOUT HARRIER TRANSPORT</p>
          <h1 className="display hero-text" style={{
            fontSize: "clamp(3.5rem, 8vw, 6.5rem)",
            color: "#FFFFFF",
            marginBottom: "24px",
            opacity: 0,
            lineHeight: 0.9
          }}>
            LOGISTICS YOU CAN <span style={{ color: "#8B5CF6" }}>DEPEND ON</span>
          </h1>
          <p className="hero-text" style={{
            opacity: 0,
            fontSize: "1.2rem",
            color: "#E8E8E8",
            lineHeight: 1.7,
            maxWidth: "700px",
            marginBottom: "40px"
          }}>
            With years of expertise in transportation and logistics, Harrier Transport delivers reliable, on-time freight solutions built on consistency and accountability.
          </p>
          <div className="hero-text" style={{ display: "flex", gap: "16px", opacity: 0 }}>
            <Link href="/contact" className="btn-primary">Get in Touch <ArrowUpRight size={20} /></Link>
            <Link href="/services" className="btn-dark">Our Services</Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════ MISSION ═══════════════════ */}
      <section style={{ background: "#0A0A0A", padding: "120px 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
            {/* Image */}
            <div className="fade-up" style={{
              opacity: 0,
              borderRadius: "16px",
              overflow: "hidden",
              height: "560px",
              position: "relative",
              border: "1px solid rgba(139, 92, 246, 0.2)"
            }}>
              <Image src="/truck3_v2.png" alt="Mission" fill style={{ objectFit: "cover" }} />
              <div style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, transparent 60%)"
              }} />

              {/* Floating stats */}
              <div style={{
                position: "absolute",
                bottom: "28px",
                left: "28px",
                background: "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(139, 92, 246, 0.05) 100%)",
                backdropFilter: "blur(12px)",
                borderRadius: "12px",
                padding: "20px 28px",
                border: "1px solid rgba(139, 92, 246, 0.3)",
                boxShadow: "0 8px 32px rgba(139, 92, 246, 0.15)"
              }}>
                <p style={{ fontSize: "0.7rem", color: "#B0B0B0", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Experience</p>
                <p style={{ fontWeight: 800, fontSize: "2rem", color: "#8B5CF6", lineHeight: 1 }}>5+ <span style={{ fontSize: "0.9rem", color: "#B0B0B0" }}>Years</span></p>
              </div>
              <div style={{
                position: "absolute",
                top: "28px",
                right: "28px",
                background: "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(139, 92, 246, 0.05) 100%)",
                backdropFilter: "blur(12px)",
                borderRadius: "12px",
                padding: "16px 22px",
                border: "1px solid rgba(139, 92, 246, 0.3)",
                boxShadow: "0 8px 32px rgba(139, 92, 246, 0.15)"
              }}>
                <p style={{ fontSize: "0.68rem", color: "#B0B0B0", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.1em" }}>On-Time Rate</p>
                <p style={{ fontWeight: 800, fontSize: "1.6rem", color: "#8B5CF6", lineHeight: 1 }}>99%</p>
              </div>
            </div>

            {/* Text */}
            <div className="fade-up" style={{ opacity: 0 }}>
              <p className="subheading" style={{ marginBottom: "16px" }}>OUR MISSION</p>
              <h2 className="headline" style={{
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                color: "#FFFFFF",
                marginBottom: "28px",
                lineHeight: 1.1
              }}>
                OPERATIONAL EXCELLENCE <span style={{ color: "#8B5CF6" }}>DELIVERED</span>
              </h2>
              <p style={{ color: "#B0B0B0", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "24px" }}>
                We focus on what matters most in logistics: consistent execution, on-time delivery, and transparent communication. Every shipment is handled with precision and accountability.
              </p>
              <p style={{ color: "#B0B0B0", fontSize: "1rem", lineHeight: 1.8, marginBottom: "32px" }}>
                Our team is built on experience, discipline, and responsibility. From dispatch to delivery, every shipment receives dedicated attention and professional handling.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {["Dedicated Fleet & Professional Drivers", "Real-Time Dispatch Communication", "Rigorous Safety & Compliance", "24/7 Support Services"].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <CheckCircle size={20} color="#8B5CF6" />
                    <span style={{ fontSize: "1rem", color: "#E8E8E8" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ VALUES ═══════════════════ */}
      <section style={{ background: "#101010", padding: "120px 0" }}>
        <div className="container">
          <div className="fade-up" style={{ opacity: 0, textAlign: "center", marginBottom: "80px" }}>
            <p className="subheading" style={{ marginBottom: "16px" }}>CORE VALUES</p>
            <h2 className="headline" style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              color: "#FFFFFF"
            }}>
              WHAT DRIVES US <span style={{ color: "#8B5CF6" }}>FORWARD</span>
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "32px",
            perspective: "1000px"
          }}>
            {[
              { icon: Shield, title: "Safety First", desc: "Every decision prioritizes the safety of our drivers, cargo, and communities." },
              { icon: Target, title: "Precision", desc: "We never miss a window. On-time delivery, every single time." },
              { icon: Zap, title: "Rapid Response", desc: "24/7 support means your freight is never out of sight." },
              { icon: Award, title: "Accountability", desc: "Full transparency from pickup to delivery. No surprises." },
            ].map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="premium-card value-card" style={{
                  opacity: 0,
                  transform: "translateY(50px) rotateY(-10deg)",
                  transition: "all 0.3s ease"
                }}>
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
                  <h3 className="headline" style={{ fontSize: "1.2rem", marginBottom: "12px", color: "#FFFFFF" }}>
                    {v.title}
                  </h3>
                  <p style={{ fontSize: "0.95rem", color: "#B0B0B0", lineHeight: 1.7 }}>
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════ STATS ═══════════════════ */}
      <section style={{ background: "#0A0A0A", padding: "100px 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0" }}>
            {[
              { val: "5+", lbl: "Years in Business" },
              { val: "11K", lbl: "Shipments Completed" },
              { val: "10M", lbl: "Miles Logged" },
              { val: "99%", lbl: "On-Time Rate" },
            ].map((s, i) => (
              <div key={i} className="fade-up" style={{
                opacity: 0,
                padding: "52px 28px",
                textAlign: "center",
                borderRight: i < 3 ? "1px solid rgba(139, 92, 246, 0.15)" : "none",
                borderTop: "3px solid #8B5CF6"
              }}>
                <p style={{
                  fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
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
                <p style={{ color: "#E8E8E8", fontSize: "0.95rem", fontWeight: 600 }}>
                  {s.lbl}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ CTA ═══════════════════ */}
      <section style={{ background: "#101010", padding: "120px 0" }}>
        <div className="container">
          <div className="fade-up" style={{
            opacity: 0,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
            alignItems: "center",
            padding: "80px",
            borderRadius: "16px",
            border: "1px solid rgba(139, 92, 246, 0.2)",
            background: "linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(139, 92, 246, 0.02) 100%)"
          }}>
            <div>
              <h2 className="display" style={{
                fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
                color: "#FFFFFF",
                lineHeight: 0.95,
                marginBottom: "16px"
              }}>
                JOIN THE <span style={{ color: "#8B5CF6" }}>HARRIER</span> FAMILY
              </h2>
              <p style={{ fontSize: "1rem", color: "#B0B0B0", lineHeight: 1.8 }}>
                Work with a team that treats your freight like their own. Premium logistics, exceptional service.
              </p>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <Link href="/contact" className="btn-primary">Contact Us <ArrowUpRight size={20} /></Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
