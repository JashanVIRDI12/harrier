"use client";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronDown, HelpCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const faqs = [
  { question: "What Kinds of Things Can You Transport?", answer: "Full-service trucking for all compliant freight. From perishables to luxury goods, we tailor solutions to your specifications and time constraints." },
  { question: "How Do I Get an Estimate?", answer: "Contact us with product type, dimensions, weight, and special requirements. We'll provide an accurate quote based on your specific needs." },
  { question: "LTL vs FTL - Which Do I Need?", answer: "LTL (Less-Than-Truckload) is cost-effective for smaller cargo. FTL (Full Truckload) is better for larger or temperature-sensitive shipments." },
  { question: "How Should I Package Items?", answer: "Use shipping-grade boxes, cushion contents, and seal properly. Most cargo is palletized. We advise based on your load during pickup." },
  { question: "What is Temperature-Controlled Shipping?", answer: "Specialized refrigerated transport for perishable and heat-sensitive goods, maintaining optimal conditions throughout transit." },
  { question: "Do You Have Specialized Equipment?", answer: "Yes, we provide customized equipment based on your freight requirements. Contact us to discuss your specific needs." },
  { question: "How Do I Know Transit Time?", answer: "Transit time depends on departure, destination, and service type. We keep you updated throughout your shipment's journey." },
  { question: "Will My Freight Get Damaged?", answer: "With proper packaging and clear specifications, damage is extremely rare. We handle all merchandise with utmost care from pickup to delivery." },
  { question: "What Is a Freight Forwarder?", answer: "A freight forwarder plans and organizes shipments, coordinating movement from manufacturing to multiple distribution points." }
];

export default function FAQPage() {
  const container = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useGSAP(() => {
    gsap.set(".hero-text", { y: 60, opacity: 0 });
    gsap.set(".fade-up", { y: 40, opacity: 0 });
    gsap.set(".faq-item", { y: 40, opacity: 0 });

    gsap.timeline({ delay: 0.2 })
      .to(".hero-text", { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power4.out" });

    ScrollTrigger.batch(".fade-up", {
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", overwrite: true }),
      start: "top 85%", once: true,
    });

    ScrollTrigger.batch(".faq-item", {
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "back.out", overwrite: true }),
      start: "top 80%", once: true,
    });
  }, { scope: container });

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
          <p className="hero-text subheading" style={{ marginBottom: "16px", opacity: 0 }}>COMMON QUESTIONS</p>
          <h1 className="display hero-text" style={{
            fontSize: "clamp(3.5rem, 8vw, 7rem)",
            color: "#FFFFFF",
            marginBottom: "28px",
            opacity: 0,
            lineHeight: 0.9
          }}>
            FREQUENTLY ASKED <span style={{ color: "#8B5CF6" }}>QUESTIONS</span>
          </h1>
          <p className="hero-text" style={{
            opacity: 0,
            fontSize: "1.15rem",
            color: "#B0B0B0",
            lineHeight: 1.8,
            maxWidth: "700px",
            margin: "0 auto"
          }}>
            Find answers to common questions about our services, pricing, and logistics solutions.
          </p>
        </div>
      </section>

      {/* ═══════════════════ FAQ SECTION ═══════════════════ */}
      <section style={{ background: "#0A0A0A", padding: "120px 0" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <div className="fade-up" style={{ opacity: 0, marginBottom: "80px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "32px" }}>
              <HelpCircle size={32} color="#8B5CF6" />
              <h2 className="headline" style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "#FFFFFF"
              }}>
                EVERYTHING YOU NEED TO KNOW
              </h2>
            </div>
            <p style={{
              fontSize: "1.05rem",
              color: "#B0B0B0",
              lineHeight: 1.8
            }}>
              Have a question not listed here? Contact our team and we'll be happy to help.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="faq-item premium-card"
                style={{
                  opacity: 0,
                  transform: "translateY(40px)",
                  padding: "0",
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <div style={{
                  padding: "28px 36px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px"
                }}>
                  <h3 className="headline" style={{
                    fontSize: "1.1rem",
                    color: "#FFFFFF",
                    margin: 0,
                    flex: 1
                  }}>
                    {faq.question}
                  </h3>
                  <ChevronDown
                    size={24}
                    color="#8B5CF6"
                    style={{
                      transition: "transform 0.3s ease, filter 0.3s ease",
                      transform: openIndex === i ? "rotate(180deg)" : "rotate(0deg)",
                      flexShrink: 0,
                      filter: "drop-shadow(0 0 8px rgba(139, 92, 246, 0))"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.filter = "drop-shadow(0 0 12px rgba(139, 92, 246, 0.6))";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.filter = "drop-shadow(0 0 8px rgba(139, 92, 246, 0))";
                    }}
                  />
                </div>

                {openIndex === i && (
                  <div style={{
                    padding: "0 36px 28px",
                    borderTop: "1px solid rgba(139, 92, 246, 0.15)",
                    animation: "fadeInUp 0.3s ease"
                  }}>
                    <p style={{
                      fontSize: "0.95rem",
                      color: "#B0B0B0",
                      lineHeight: 1.8,
                      margin: 0,
                      marginTop: "16px"
                    }}>
                      {faq.answer}
                    </p>
                  </div>
                )}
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
            textAlign: "center",
            maxWidth: "800px",
            margin: "0 auto"
          }}>
            <h2 className="display" style={{
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              color: "#FFFFFF",
              marginBottom: "24px"
            }}>
              STILL HAVE <span style={{ color: "#8B5CF6" }}>QUESTIONS?</span>
            </h2>
            <p style={{
              fontSize: "1.05rem",
              color: "#B0B0B0",
              lineHeight: 1.8
            }}>
              Our team is here to help. Reach out anytime for personalized support.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
