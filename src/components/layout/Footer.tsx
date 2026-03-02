"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOptions } from "@/lib/animations";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

const footerLinks = {
  company: [
    { label: "About Us", href: "#about" },
    { label: "Our Team", href: "#about" },
    { label: "Our Process", href: "#process" },
    { label: "Careers", href: "#contact" },
  ],
  services: [
    { label: "Architectural Design", href: "#services" },
    { label: "Interior Design", href: "#services" },
    { label: "Exterior Design", href: "#services" },
    { label: "3D Visualization", href: "#services" },
    { label: "Master Planning", href: "#services" },
    { label: "Landscape Design", href: "#services" },
  ],
  projects: [
    { label: "Residential", href: "#projects" },
    { label: "Commercial", href: "#projects" },
    { label: "Public Buildings", href: "#projects" },
    { label: "Mixed-Use", href: "#projects" },
    { label: "Landscape", href: "#projects" },
  ],
};

export default function Footer() {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-ink text-chalk">
      {/* CTA Banner */}
      <div className="border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="font-mono text-copper text-xs tracking-widest uppercase mb-3">
              Ready to Build?
            </p>
            <h3 className="font-display text-3xl md:text-4xl font-semibold text-chalk">
              Schedule a Consultation
            </h3>
          </div>
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "#contact")}
            className="flex items-center gap-3 px-8 py-4 bg-copper text-chalk font-mono text-xs tracking-widest uppercase hover:bg-chalk hover:text-ink transition-all duration-300 group"
          >
            Get Started
            <ArrowUpRight
              size={14}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
            />
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
        className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <motion.div variants={fadeUp} className="lg:col-span-2">
            <Link
              href="/"
              className="flex items-baseline gap-1 mb-6"
            >
              <span className="font-display text-xl font-semibold tracking-[0.2em] uppercase text-chalk">
                EVANGEL
              </span>
              <span className="font-mono text-copper">_</span>
              <span className="font-mono text-[9px] tracking-[0.15em] text-slate uppercase">
                ARCH
              </span>
            </Link>
            <p className="text-slate text-sm leading-relaxed mb-8 max-w-xs">
              Evangel Architects Ltd. — One of the leading architectural firms
              in Bangladesh since 2009. We design spaces that inspire, endure,
              and transform lives.
            </p>
            <div className="flex flex-col gap-4">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 text-slate hover:text-copper transition-colors duration-300 text-sm"
              >
                <MapPin size={15} className="mt-0.5 shrink-0 text-copper" />
                <span>Dhaka, Bangladesh</span>
              </a>
              <a
                href="tel:+8801712345678"
                className="flex items-center gap-3 text-slate hover:text-copper transition-colors duration-300 text-sm"
              >
                <Phone size={15} className="shrink-0 text-copper" />
                <span>+880 171 234 5678</span>
              </a>
              <a
                href="mailto:info@evangelarchitects.com"
                className="flex items-center gap-3 text-slate hover:text-copper transition-colors duration-300 text-sm"
              >
                <Mail size={15} className="shrink-0 text-copper" />
                <span>info@evangelarchitects.com</span>
              </a>
            </div>
          </motion.div>

          {/* Company */}
          <motion.div variants={fadeUp}>
            <h4 className="font-mono text-xs tracking-widest uppercase text-copper mb-6">
              Company
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-slate hover:text-chalk transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeUp}>
            <h4 className="font-mono text-xs tracking-widest uppercase text-copper mb-6">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-slate hover:text-chalk transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Projects */}
          <motion.div variants={fadeUp}>
            <h4 className="font-mono text-xs tracking-widest uppercase text-copper mb-6">
              Projects
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.projects.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-slate hover:text-chalk transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-slate text-xs tracking-wide">
            &copy; 2026 Evangel Architects Ltd. All Rights Reserved.
          </p>
          <div className="flex gap-6 font-mono text-xs text-slate">
            <a
              href="#"
              className="hover:text-copper transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="hover:text-copper transition-colors duration-300"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
