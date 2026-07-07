import Image from "next/image";
import { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  actions?: ReactNode;
  image?: string;
  imageAlt?: string;
  variant?: "editorial" | "immersive" | "minimal";
  align?: "left" | "center";
};

export default function PageHero({
  eyebrow,
  title,
  lead,
  actions,
  image,
  imageAlt = "",
  variant = "editorial",
  align = "left",
}: PageHeroProps) {
  const isCenter = align === "center";
  const isImmersive = variant === "immersive";

  return (
    <section
      className={`page-hero page-hero--${variant}${isCenter ? " page-hero--center" : ""}`}
      aria-label="Page introduction"
    >
      {isImmersive && image && (
        <div className="page-hero__media" aria-hidden="true">
          <Image src={image} alt="" fill priority sizes="100vw" className="page-hero__img" />
          <div className="page-hero__veil" />
        </div>
      )}

      <div className="shell page-hero__inner">
        <div className="page-hero__copy">
          <p className="eyebrow hero-fade">{eyebrow}</p>
          <h1 className="display-title page-hero__title">{title}</h1>
          {lead && <p className="lead hero-fade">{lead}</p>}
          {actions && <div className="page-hero__actions hero-fade">{actions}</div>}
        </div>

        {!isImmersive && image && (
          <div className="page-hero__frame reveal">
            <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 900px) 90vw, 44vw" />
          </div>
        )}
      </div>
    </section>
  );
}
