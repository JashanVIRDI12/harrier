"use client";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ContactPage() {
  const container = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useGSAP(() => {
    gsap.set(".hero-text", { y: 60, opacity: 0 });
    gsap.set(".fade-up", { y: 40, opacity: 0 });
    gsap.set(".contact-card", { y: 50, opacity: 0 });

    gsap.timeline({ delay: 0.2 })
      .to(".hero-text", { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power4.out" });

    ScrollTrigger.batch(".fade-up", {
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", overwrite: true }),
      start: "top 85%", once: true,
    });

    ScrollTrigger.batch(".contact-card", {
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: "back.out", overwrite: true }),
      start: "top 80%", once: true,
    });
  }, { scope: container });

  const inputBase: React.CSSProperties = {
    width: "100%",
    background: "rgba(139, 92, 246, 0.05)",
    border: "1px solid rgba(139, 92, 246, 0.2)",
    borderRadius: "8px",
    padding: "16px 18px",
    color: "#FFFFFF",
    outline: "none",
    fontFamily: "'Poppins', sans-serif",
    fontSize: "0.95rem",
    transition: "all 0.3s ease",
  };

  return (
    <div ref={container}>

      {/* ═══════════════════ HERO ═══════════════════ */}
      <section style={{
        position: "relative",
        background: "#000",
        overflow: "hidden",
        padding: "200px 0 100px"
      }}>
        <div style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 70%)",
          zIndex: 1
        }} />

        <div className="container" style={{ position: "relative", zIndex: 10, textAlign: "center" }}>
          <p className="hero-text subheading" style={{ marginBottom: "16px", opacity: 0 }}>GET IN TOUCH</p>
          <h1 className="display hero-text" style={{
            fontSize: "clamp(3.5rem, 8vw, 7rem)",
            color: "#FFFFFF",
            marginBottom: "24px",
            opacity: 0,
            lineHeight: 0.9
          }}>
            CONTACT <span style={{ color: "#8B5CF6" }}>HARRIER</span>
          </h1>
          <p className="hero-text" style={{
            opacity: 0,
            fontSize: "1.15rem",
            color: "#B0B0B0",
            lineHeight: 1.8,
            maxWidth: "700px",
            margin: "0 auto"
          }}>
            Have questions? Let's talk. Our team is ready to help you with any freight logistics needs.
          </p>
        </div>
      </section>

      {/* ═══════════════════ CONTACT SECTION ═══════════════════ */}
      <section style={{ background: "#0A0A0A", padding: "120px 0" }}>
        <div className="container">
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "flex-start"
          }}>
            {/* Contact Form */}
            <div className="fade-up" style={{ opacity: 0 }}>
              <h2 className="headline" style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "#FFFFFF",
                marginBottom: "40px"
              }}>
                SEND US A MESSAGE
              </h2>

              <form onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
                setTimeout(() => setSubmitted(false), 3000);
              }} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                  <input
                    type="text"
                    placeholder="First Name"
                    style={inputBase}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.5)";
                      e.currentTarget.style.background = "rgba(139, 92, 246, 0.08)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.2)";
                      e.currentTarget.style.background = "rgba(139, 92, 246, 0.05)";
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    style={inputBase}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.5)";
                      e.currentTarget.style.background = "rgba(139, 92, 246, 0.08)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.2)";
                      e.currentTarget.style.background = "rgba(139, 92, 246, 0.05)";
                    }}
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  style={inputBase}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.5)";
                    e.currentTarget.style.background = "rgba(139, 92, 246, 0.08)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.2)";
                    e.currentTarget.style.background = "rgba(139, 92, 246, 0.05)";
                  }}
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  style={inputBase}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.5)";
                    e.currentTarget.style.background = "rgba(139, 92, 246, 0.08)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.2)";
                    e.currentTarget.style.background = "rgba(139, 92, 246, 0.05)";
                  }}
                />
                <textarea
                  placeholder="Your Message"
                  rows={6}
                  style={{
                    ...inputBase,
                    resize: "none",
                    minHeight: "160px"
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.5)";
                    e.currentTarget.style.background = "rgba(139, 92, 246, 0.08)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.2)";
                    e.currentTarget.style.background = "rgba(139, 92, 246, 0.05)";
                  }}
                />

                <button
                  type="submit"
                  className="btn-primary"
                  style={{
                    marginTop: "10px",
                    width: "100%",
                    justifyContent: "center"
                  }}
                >
                  SEND MESSAGE <Send size={20} />
                </button>

                {submitted && (
                  <div style={{
                    padding: "16px",
                    background: "rgba(76, 175, 80, 0.1)",
                    border: "1px solid rgba(76, 175, 80, 0.3)",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    color: "#4CAF50"
                  }}>
                    <CheckCircle size={20} />
                    <span>Message sent successfully!</span>
                  </div>
                )}
              </form>
            </div>

            {/* Contact Info */}
            <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
              <div className="fade-up" style={{ opacity: 0 }}>
                <h3 className="headline" style={{
                  fontSize: "1.3rem",
                  color: "#FFFFFF",
                  marginBottom: "24px"
                }}>
                  REACH OUT
                </h3>
                <p style={{
                  fontSize: "1rem",
                  color: "#B0B0B0",
                  lineHeight: 1.8
                }}>
                  Have questions about our services? Our team is ready to help you with any logistics needs.
                </p>
              </div>

              {[
                {
                  icon: Phone,
                  label: "PHONE",
                  value: "+1 (555) 123-4567",
                  href: "tel:+15551234567"
                },
                {
                  icon: Mail,
                  label: "EMAIL",
                  value: "info@harriertransport.com",
                  href: "mailto:info@harriertransport.com"
                },
                {
                  icon: MapPin,
                  label: "LOCATION",
                  value: "Toronto, Canada",
                  href: "#"
                }
              ].map((contact, i) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={i}
                    href={contact.href}
                    className="contact-card premium-card"
                    style={{
                      opacity: 0,
                      transform: "translateY(50px)",
                      padding: "32px",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "20px",
                      textDecoration: "none",
                      cursor: "pointer"
                    }}
                  >
                    <div style={{
                      width: 56,
                      height: 56,
                      background: "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(139, 92, 246, 0.05) 100%)",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      border: "1px solid rgba(139, 92, 246, 0.2)",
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
                    <div>
                      <p style={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: "#8B5CF6",
                        marginBottom: "8px",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase"
                      }}>
                        {contact.label}
                      </p>
                      <p style={{
                        fontSize: "1.1rem",
                        color: "#FFFFFF",
                        fontWeight: 600
                      }}>
                        {contact.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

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
              RESPONSE WITHIN <span style={{ color: "#8B5CF6" }}>24 HOURS</span>
            </h2>
            <p style={{
              fontSize: "1.05rem",
              color: "#B0B0B0",
              lineHeight: 1.8
            }}>
              We take every inquiry seriously. Our team will respond to you promptly with the information you need.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
