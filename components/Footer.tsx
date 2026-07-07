"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Phone, MapPin } from "lucide-react";

const services = ["Dry Van", "Refrigerated", "Dedicated Fleet", "LTL Trucking", "Long Haul", "All Services"];
const company = [
  { label: "About Us", href: "/about" },
  { label: "Safety", href: "/safety" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__cta reveal">
          <h3 className="site-footer__cta-title">Get a freight quote in minutes.</h3>
          <Link href="/contact" className="btn btn-accent">
            Start here <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link href="/">
              <Image src="/1Artboard 1.png" alt="Harrier Transport" width={260} height={36} style={{ objectFit: "contain", objectPosition: "left" }} />
            </Link>
            <p>From local hauls to long-distance freight: every shipment tracked, managed, and delivered with precision.</p>
            <div className="site-footer__status">
              <span className="site-footer__status-dot" aria-hidden="true" />
              All systems operational
            </div>
          </div>

          <div className="site-footer__col">
            <h4>Services</h4>
            {services.map((s) => (
              <Link key={s} href="/services">{s}</Link>
            ))}
          </div>

          <div className="site-footer__col">
            <h4>Company</h4>
            {company.map((c) => (
              <Link key={c.href} href={c.href}>{c.label}</Link>
            ))}
          </div>

          <div className="site-footer__col">
            <h4>Contact</h4>
            <div className="site-footer__contact-item">
              <div className="site-footer__icon"><Phone size={14} aria-hidden="true" /></div>
              <div>
                <span>Dispatch</span>
                <p>(902) 403-0112</p>
              </div>
            </div>
            <div className="site-footer__contact-item">
              <div className="site-footer__icon"><MapPin size={14} aria-hidden="true" /></div>
              <div>
                <span>Headquarters</span>
                <p>Bolton, ON<br />Truro, NS</p>
              </div>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} Harrier Transport Inc. All rights reserved.</p>
          <p><span>Est. 2017</span> · <strong>Harrier Transport</strong></p>
        </div>
      </div>
    </footer>
  );
}
