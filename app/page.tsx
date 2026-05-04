"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight, ArrowRight, Shield, CheckCircle,
  Star, MapPin, Phone, Mail, Zap, TrendingUp
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HomePage() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Hero animations
    gsap.set(".hero-text", { y: 60, opacity: 0 });
    gsap.set(".hero-accent", { scaleX: 0, opacity: 0 });
    gsap.set(".floating-card", { y: 100, opacity: 0 });

    // Staggered hero reveal
    const heroTl = gsap.timeline({ delay: 0.2 });
    heroTl
      .to(".hero-text", { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power4.out" }, 0)
      .to(".hero-accent", { scaleX: 1, opacity: 1, duration: 0.8, ease: "power3.out" }, 0.3)
      .to(".floating-card", { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "back.out" }, 0.4);

    // Section animations
    ScrollTrigger.batch(".fade-up", {
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: "power3.out", overwrite: true }),
      start: "top 85%",
      once: true,
    });

    ScrollTrigger.batch(".premium-card", {
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "back.out", overwrite: true }),
      start: "top 80%",
      once: true,
    });

    // Parallax effect
    ScrollTrigger.create({
      trigger: ".parallax-section",
      onUpdate: (self) => {
        gsap.to(".parallax-element", { y: self.getVelocity() * 0.5, overwrite: false });
      },
    });
  }, { scope: container });

  return (
    <div ref={container}>
      {/* ═══════════════════ HERO ═══════════════════ */}
      <section style={{
        position: "relative",
        height: "100vh",
        minHeight: "750px",
        background: "#000",
        overflow: "hidden"
      }}>
        {/* Animated Background */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 20% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(139, 92, 246, 0.08) 0%, transparent 50%)",
          animation: "float 6s ease-in-out infinite"
        }} />

        {/* Background Image */}
        <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
          <Image src="/truck1_v2.png" alt="Harrier Transport" fill style={{ objectFit: "cover", objectPosition: "center 35%" }} priority />
          <div style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.4) 50%, rgba(10,10,10,0.85) 100%)"
          }} />
        </div>

        {/* Hero Content */}
        <div style={{ position: "absolute", inset: 0, zIndex: 10, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 5vw 100px" }}>
          <div className="container">
            <div style={{ maxWidth: "1000px", marginBottom: "60px" }}>
              {/* Main Headlines */}
              <div style={{ marginBottom: "32px" }}>
                <h1 className="display hero-text" style={{
                  fontSize: "clamp(4.5rem, 12vw, 8rem)",
                  color: "#FFFFFF",
                  lineHeight: 0.9,
                  fontWeight: 400,
                  marginBottom: "16px",
                  opacity: 0
                }}>
                  HARRIER
                </h1>
                <h1 className="display hero-text" style={{
                  fontSize: "clamp(4.5rem, 12vw, 8rem)",
                  color: "#8B5CF6",
                  lineHeight: 0.9,
                  fontWeight: 400,
                  opacity: 0
                }}>
                  TRANSPORT
                </h1>
              </div>

              {/* Animated Accent Line */}
              <div className="hero-accent" style={{
                width: "120px",
                height: "4px",
                background: "linear-gradient(90deg, #8B5CF6 0%, #A78BFA 100%)",
                marginBottom: "32px",
                borderRadius: "2px",
                opacity: 0,
                transformOrigin: "left",
                boxShadow: "0 0 20px rgba(139, 92, 246, 0.6)"
              }} />

              {/* Subtitle */}
              <p className="hero-text" style={{
                fontSize: "1.25rem",
                color: "#E8E8E8",
                opacity: 0,
                fontWeight: 400,
                maxWidth: "700px",
                lineHeight: 1.6,
                marginBottom: "40px"
              }}>
                Premium fleet logistics powered by intelligent technology. Real-time visibility, predictive maintenance, and uncompromising reliability.
              </p>

              {/* CTA Buttons */}
              <div className="hero-text" style={{ opacity: 0, display: "flex", gap: "20px", flexWrap: "wrap" }}>
                <Link href="/contact" className="btn-primary">
                  START YOUR JOURNEY <ArrowUpRight size={20} />
                </Link>
                <Link href="/services" className="btn-outline-light">
                  EXPLORE SOLUTIONS <ArrowRight size={20} />
                </Link>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div className="hero-text" style={{
              opacity: 0,
              display: "flex",
              alignItems: "center",
              gap: "12px",
              color: "#B0B0B0",
              fontSize: "0.9rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              fontWeight: 600
            }}>
              <div style={{ width: "30px", height: "2px", background: "#8B5CF6", borderRadius: "1px" }} />
              Scroll to explore
            </div>
          </div>
        </div>
      </section>


      {/* ═══════════════════ FEATURES ═══════════════════ */}
      <section style={{ background: "#0A0A0A", padding: "120px 0" }}>
        <div className="container">
          <div className="fade-up" style={{ opacity: 0, marginBottom: "80px" }}>
            <p className="subheading" style={{ marginBottom: "16px" }}>WHY CHOOSE US</p>
            <h2 className="headline" style={{
              fontSize: "clamp(2.5rem, 6vw, 4.2rem)",
              color: "#FFFFFF",
              marginBottom: "32px"
            }}>
              PREMIUM LOGISTICS <br /> INFRASTRUCTURE
            </h2>
            <p style={{
              fontSize: "1.1rem",
              color: "#B0B0B0",
              maxWidth: "800px",
              lineHeight: 1.8
            }}>
              Built for scale, reliability, and measurable impact. Our platform transforms how logistics companies operate—from real-time visibility to predictive intelligence.
            </p>
          </div>

          {/* Feature Cards */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "32px",
            marginBottom: "80px"
          }}>
            {[
              {
                icon: Zap,
                title: "Real-Time Tracking",
                desc: "Live GPS monitoring with instant alerts. Know exactly where every vehicle is, always."
              },
              {
                icon: TrendingUp,
                title: "Advanced Analytics",
                desc: "Data-driven insights for smarter routing, fuel optimization, and driver performance."
              },
              {
                icon: Shield,
                title: "Safety First",
                desc: "24/7 compliance monitoring and predictive maintenance prevent issues before they happen."
              }
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="premium-card fade-up" style={{
                  opacity: 0,
                  transform: "translateY(40px)"
                }}>
                  <div style={{
                    width: 64,
                    height: 64,
                    background: "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(139, 92, 246, 0.05) 100%)",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "24px",
                    border: "1px solid rgba(139, 92, 246, 0.2)",
                    position: "relative",
                    overflow: "hidden",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = "0 0 30px rgba(139, 92, 246, 0.6)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "";
                  }}>
                    <Icon size={32} color="#8B5CF6" strokeWidth={1.5} />
                  </div>
                  <h3 className="headline" style={{
                    fontSize: "1.3rem",
                    color: "#FFFFFF",
                    marginBottom: "12px"
                  }}>
                    {feature.title}
                  </h3>
                  <p style={{
                    fontSize: "1rem",
                    color: "#B0B0B0",
                    lineHeight: 1.7
                  }}>
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Feature Image */}
          <div className="fade-up" style={{
            opacity: 0,
            position: "relative",
            borderRadius: "16px",
            overflow: "hidden",
            height: "500px",
            border: "1px solid rgba(139, 92, 246, 0.15)",
            boxShadow: "0 20px 60px rgba(139, 92, 246, 0.1)"
          }}>
            <Image src="/truck2_v2.png" alt="Fleet" fill style={{ objectFit: "cover" }} />
            <div style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, transparent 60%)"
            }} />
          </div>
        </div>
      </section>

      {/* ═══════════════════ BENEFITS ═══════════════════ */}
      <section style={{ background: "#101010", padding: "120px 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
            {/* Content */}
            <div className="fade-up" style={{ opacity: 0 }}>
              <p className="subheading" style={{ marginBottom: "16px" }}>OUR ADVANTAGE</p>
              <h2 className="headline" style={{
                fontSize: "clamp(2.5rem, 6vw, 3.8rem)",
                color: "#FFFFFF",
                marginBottom: "32px",
                lineHeight: 1.1
              }}>
                ENGINEERED FOR <span style={{ color: "#8B5CF6" }}>EXCELLENCE</span>
              </h2>
              <p style={{
                fontSize: "1.05rem",
                color: "#B0B0B0",
                lineHeight: 1.8,
                marginBottom: "40px"
              }}>
                Trusted by 75+ logistics operators across North America. Our platform delivers measurable ROI through operational efficiency and predictive intelligence.
              </p>

              {/* Benefits List */}
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {[
                  "99.9% uptime SLA with enterprise-grade infrastructure",
                  "Real-time visibility across your entire fleet",
                  "Predictive maintenance saves on breakdowns",
                  "AI-powered route optimization",
                  "24/7 customer support"
                ].map((benefit, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <CheckCircle size={20} color="#8B5CF6" strokeWidth={1.5} />
                    <span style={{ fontSize: "1rem", color: "#E8E8E8" }}>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="fade-up parallax-section" style={{
              opacity: 0,
              position: "relative",
              borderRadius: "16px",
              overflow: "hidden",
              height: "500px"
            }}>
              <div className="parallax-element">
                <Image src="/truck3_v2.png" alt="Fleet Management" fill style={{ objectFit: "cover" }} />
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(135deg, rgba(139, 92, 246, 0.25) 0%, transparent 60%)",
                  borderRadius: "16px"
                }} />
              </div>
              <div style={{
                position: "absolute",
                inset: 0,
                border: "1px solid rgba(139, 92, 246, 0.2)",
                borderRadius: "16px",
                pointerEvents: "none"
              }} />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ TESTIMONIALS ═══════════════════ */}
      <section style={{ background: "#0A0A0A", padding: "120px 0" }}>
        <div className="container">
          <div className="fade-up" style={{ opacity: 0, textAlign: "center", marginBottom: "80px" }}>
            <p className="subheading" style={{ marginBottom: "16px" }}>CLIENT STORIES</p>
            <h2 className="headline" style={{
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              color: "#FFFFFF"
            }}>
              TRUSTED BY INDUSTRY LEADERS
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "32px"
          }}>
            {[
              {
                name: "Marcus Johnson",
                company: "Johnson Freight Co.",
                text: "Harrier exceeded our expectations. The ROI in the first quarter alone justified the investment. Absolutely outstanding.",
                stars: 5
              },
              {
                name: "Sarah Chen",
                company: "Regional Logistics Plus",
                text: "The analytics dashboard is incredible. We've optimized routes, reduced fuel costs by 18%, and improved delivery times.",
                stars: 5
              },
              {
                name: "David Rivera",
                company: "Express Transport Group",
                text: "Best investment we've made for fleet operations. The support team is phenomenal and the platform keeps improving."  ,
                stars: 5
              }
            ].map((review, i) => (
              <div key={i} className="premium-card fade-up" style={{
                opacity: 0,
                transform: "translateY(40px)"
              }}>
                <div style={{ display: "flex", gap: "4px", marginBottom: "24px" }}>
                  {Array(review.stars).fill(0).map((_, j) => (
                    <Star key={j} size={18} fill="#8B5CF6" color="#8B5CF6" />
                  ))}
                </div>
                <p style={{
                  fontSize: "1.05rem",
                  color: "#E8E8E8",
                  lineHeight: 1.8,
                  marginBottom: "28px",
                  fontStyle: "italic"
                }}>
                  "{review.text}"
                </p>
                <div>
                  <p style={{ fontWeight: 700, color: "#FFFFFF", marginBottom: "4px" }}>
                    {review.name}
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "#8B5CF6", fontWeight: 600 }}>
                    {review.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ FINAL CTA ═══════════════════ */}
      <section style={{ background: "#101010", padding: "140px 0", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />

        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
            {/* Text */}
            <div className="fade-up" style={{ opacity: 0 }}>
              <h2 className="headline" style={{
                fontSize: "clamp(2.5rem, 6vw, 4.2rem)",
                color: "#FFFFFF",
                marginBottom: "32px",
                lineHeight: 1.1
              }}>
                READY TO TRANSFORM <span style={{ color: "#8B5CF6" }}>YOUR FLEET?</span>
              </h2>
              <p style={{
                fontSize: "1.1rem",
                color: "#B0B0B0",
                lineHeight: 1.8,
                marginBottom: "40px"
              }}>
                Join leading logistics companies who've modernized operations with Harrier Transport. See the difference premium technology makes.
              </p>
              <Link href="/contact" className="btn-primary">
                SCHEDULE DEMO <ArrowUpRight size={20} />
              </Link>
            </div>

            {/* Contact Info */}
            <div className="fade-up" style={{ opacity: 0 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                {[
                  { icon: Phone, label: "CALL US", value: "+1 (555) 123-4567" },
                  { icon: Mail, label: "EMAIL", value: "info@harriertransport.com" },
                  { icon: MapPin, label: "HEADQUARTERS", value: "Toronto, Canada" }
                ].map((contact, i) => {
                  const Icon = contact.icon;
                  return (
                    <div key={i} className="premium-card" style={{
                      padding: "24px",
                      display: "flex",
                      alignItems: "center",
                      gap: "20px"
                    }}>
                      <div style={{
                        width: 56,
                        height: 56,
                        background: "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(139, 92, 246, 0.05) 100%)",
                        borderRadius: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        border: "1px solid rgba(139, 92, 246, 0.2)"
                      }}>
                        <Icon size={24} color="#8B5CF6" />
                      </div>
                      <div>
                        <p style={{
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          color: "#8B5CF6",
                          marginBottom: "6px",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase"
                        }}>
                          {contact.label}
                        </p>
                        <p style={{
                          fontSize: "1.05rem",
                          color: "#FFFFFF",
                          fontWeight: 600
                        }}>
                          {contact.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
