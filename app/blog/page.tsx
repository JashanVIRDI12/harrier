"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import PageShell from "@/components/site/PageShell";

gsap.registerPlugin(useGSAP);

export default function BlogPage() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    gsap.from(".coming-soon__card", { opacity: 0, y: 40, duration: 1, ease: "power3.out", delay: 0.2 });
  }, { scope: container });

  return (
    <PageShell ref={container}>
      <section className="coming-soon" aria-label="Blog coming soon">
        <div className="coming-soon__card">
          <div className="coming-soon__badge">
            <span className="coming-soon__badge-dot" aria-hidden="true" />
            In development
          </div>
          <h1 className="display-title" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", marginBottom: "1.25rem" }}>
            Coming soon.
          </h1>
          <p className="lead" style={{ marginInline: "auto" }}>
            Tactical insights, operational dispatches, and logistical case studies are being mapped. Stand by for the launch of the Harrier Transport blog.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
