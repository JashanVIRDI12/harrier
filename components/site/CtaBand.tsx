import { ReactNode } from "react";
import { AccentButton } from "./Buttons";

type CtaBandProps = {
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  ctaLabel: ReactNode;
  ctaHref?: string;
};

export default function CtaBand({
  eyebrow,
  title,
  lead,
  ctaLabel,
  ctaHref = "/contact",
}: CtaBandProps) {
  return (
    <section className="cta-band reveal" aria-label="Call to action">
      <div className="shell cta-band__inner">
        <div className="cta-band__glow" aria-hidden="true" />
        <div className="cta-band__content">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 className="display-title cta-band__title">{title}</h2>
          {lead && <p className="lead cta-band__lead">{lead}</p>}
        </div>
        <AccentButton href={ctaHref}>{ctaLabel}</AccentButton>
      </div>
    </section>
  );
}
