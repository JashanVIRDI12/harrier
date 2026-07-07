"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Safety", href: "/safety" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
  }, [isOpen]);

  const isHome = pathname === "/";

  return (
    <>
      <nav className={`site-nav ${isHome ? "site-nav--light" : ""} ${scrolled ? "scrolled" : ""}`}>
        {/* Brand */}
        <Link href="/" className="nav-brand">
          <Image
            src="/1Artboard 1.png"
            alt="Harrier Transport"
            width={220}
            height={32}
            priority
            style={{ objectFit: "contain", filter: isHome ? "none" : "brightness(0) invert(1)" }}
          />
        </Link>

        {/* Center pill links */}
        <div className="nav-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${pathname === link.href ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <Link href="/contact" className="nav-cta-btn">
          Get Started <ArrowUpRight size={14} />
        </Link>

        {/* Mobile toggle */}
        <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile overlay */}
      <div className={`mobile-overlay ${isHome ? "mobile-overlay--light" : ""} ${isOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname === link.href ? "active" : ""}
            onClick={() => setIsOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/contact"
          className="btn-primary"
          style={{ marginTop: "32px", fontSize: "1.2rem" }}
          onClick={() => setIsOpen(false)}
        >
          Get Started <ArrowUpRight size={18} />
        </Link>
      </div>
    </>
  );
}
