"use client";

import { RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type PageAnimationOptions = {
  hero?: boolean;
  reveal?: string;
  stagger?: string;
};

export function useGsapPage(
  container: RefObject<HTMLElement | null>,
  options: PageAnimationOptions = { hero: true, reveal: ".reveal", stagger: ".stagger" }
) {
  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced) {
        gsap.set("[data-animate]", { clearProps: "all", opacity: 1, y: 0, x: 0, scale: 1 });
        return;
      }

      if (options.hero !== false) {
        gsap.set(".hero-line", { yPercent: 110 });
        gsap.set(".hero-fade", { opacity: 0, y: 28 });

        gsap
          .timeline({ delay: 0.12 })
          .to(".hero-line", { yPercent: 0, duration: 1.05, stagger: 0.1, ease: "power4.out" })
          .to(".hero-fade", { opacity: 1, y: 0, duration: 0.85, stagger: 0.1, ease: "power3.out" }, "-=0.55");
      }

      if (options.reveal) {
        gsap.set(options.reveal, { opacity: 0, y: 44 });
        ScrollTrigger.batch(options.reveal, {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              opacity: 1,
              y: 0,
              duration: 0.85,
              stagger: 0.1,
              ease: "power3.out",
              overwrite: true,
            }),
        });
      }

      if (options.stagger) {
        gsap.set(options.stagger, { opacity: 0, y: 36 });
        ScrollTrigger.batch(options.stagger, {
          start: "top 85%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              opacity: 1,
              y: 0,
              duration: 0.75,
              stagger: 0.08,
              ease: "power3.out",
              overwrite: true,
            }),
        });
      }
    },
    { scope: container }
  );
}

export function useHorizontalScroll(
  container: RefObject<HTMLElement | null>,
  trackSelector: string,
  wrapSelector: string,
  triggerSelector: string
) {
  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      const track = container.current?.querySelector(trackSelector) as HTMLElement | null;
      const wrap = container.current?.querySelector(wrapSelector) as HTMLElement | null;
      if (!track || !wrap) return;

      const distance = track.scrollWidth - wrap.offsetWidth;
      if (distance <= 0) return;

      gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: triggerSelector,
          start: "top 18%",
          end: () => `+=${distance}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: container }
  );
}
