"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Safety", href: "/safety" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      <nav className={`site-nav${scrolled ? " scrolled" : ""}`}>
        <Link href="/" className="nav-brand" aria-label="Harrier Transport home">
          <Image src="/1Artboard 1.png" alt="Harrier Transport" width={200} height={30} priority style={{ objectFit: "contain" }} />
        </Link>

        <div className="nav-center">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={`nav-link${pathname === link.href ? " active" : ""}`}>
              {link.label}
            </Link>
          ))}
        </div>

        <Link href="/contact" className="nav-cta-btn">
          Get Started <ArrowUpRight size={14} aria-hidden="true" />
        </Link>

        <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen}>
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <div className={`mobile-overlay${isOpen ? " open" : ""}`}>
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} className={pathname === link.href ? "active" : ""} onClick={() => setIsOpen(false)}>
            {link.label}
          </Link>
        ))}
        <Link href="/contact" className="btn btn-accent" style={{ marginTop: "2rem" }} onClick={() => setIsOpen(false)}>
          Get Started <ArrowUpRight size={16} />
        </Link>
      </div>
    </>
  );
}
