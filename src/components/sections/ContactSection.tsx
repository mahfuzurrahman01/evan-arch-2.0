"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  fadeUp,
  slideInLeft,
  slideInRight,
  staggerContainer,
  viewportOptions,
} from "@/lib/animations";
import { MapPin, Phone, Mail, Send, CheckCircle } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-ink relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 dot-grid opacity-25" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-16 md:mb-20"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-copper" />
            <span className="font-mono text-copper text-[10px] tracking-[0.25em] uppercase">
              Get In Touch
            </span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-chalk leading-tight tracking-tight"
          >
            LET&apos;S DESIGN{" "}
            <span className="text-copper">YOUR DREAM</span>
          </motion.h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Info */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <p className="text-slate leading-relaxed mb-12 max-w-md text-sm">
              Whether you are planning a new build, a renovation, or simply
              exploring possibilities — we would love to hear about your
              project. Our team is ready to bring your vision to life.
            </p>

            <div className="space-y-8">
              {[
                {
                  icon: MapPin,
                  label: "Location",
                  lines: [
                    "House 12, Road 4, Block C",
                    "Bashundhara R/A, Dhaka 1229",
                    "Bangladesh",
                  ],
                  href: "https://maps.google.com",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  lines: ["+880 171 234 5678", "+880 298 765 4321"],
                  href: "tel:+8801712345678",
                },
                {
                  icon: Mail,
                  label: "Email",
                  lines: [
                    "info@evangelarchitects.com",
                    "projects@evangelarchitects.com",
                  ],
                  href: "mailto:info@evangelarchitects.com",
                },
              ].map(({ icon: Icon, label, lines, href }) => (
                <a
                  key={label}
                  href={href}
                  target={label === "Location" ? "_blank" : undefined}
                  rel={label === "Location" ? "noreferrer" : undefined}
                  className="flex items-start gap-5 group"
                >
                  <div className="w-10 h-10 border border-copper/30 flex items-center justify-center flex-shrink-0 group-hover:border-copper transition-colors duration-300">
                    <Icon size={16} className="text-copper" />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] tracking-widest uppercase text-copper mb-1.5">
                      {label}
                    </p>
                    {lines.map((line, i) => (
                      <p
                        key={i}
                        className={`transition-colors duration-300 group-hover:text-copper ${
                          i === 0 ? "text-chalk text-sm" : "text-slate text-xs mt-0.5"
                        }`}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full py-20 text-center"
              >
                <CheckCircle size={40} className="text-copper mb-5" />
                <h3 className="font-display text-2xl font-bold text-chalk mb-3 tracking-tight">
                  Message Sent
                </h3>
                <p className="font-mono text-[11px] text-slate leading-relaxed max-w-xs tracking-wide">
                  Thank you for reaching out. We will be in touch within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono text-[9px] tracking-widest uppercase text-copper mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full bg-white/[0.04] border border-white/10 text-chalk placeholder-slate/50 px-5 py-3.5 text-sm focus:outline-none focus:border-copper transition-colors duration-300 font-body"
                  />
                </div>

                {/* Email + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono text-[9px] tracking-widest uppercase text-copper mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full bg-white/[0.04] border border-white/10 text-chalk placeholder-slate/50 px-5 py-3.5 text-sm focus:outline-none focus:border-copper transition-colors duration-300 font-body"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-mono text-[9px] tracking-widest uppercase text-copper mb-2"
                    >
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+880 ..."
                      className="w-full bg-white/[0.04] border border-white/10 text-chalk placeholder-slate/50 px-5 py-3.5 text-sm focus:outline-none focus:border-copper transition-colors duration-300 font-body"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-[9px] tracking-widest uppercase text-copper mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    className="w-full bg-white/[0.04] border border-white/10 text-chalk placeholder-slate/50 px-5 py-3.5 text-sm focus:outline-none focus:border-copper transition-colors duration-300 resize-none font-body"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-3 px-8 py-4 bg-copper text-chalk font-mono text-xs tracking-widest uppercase hover:bg-chalk hover:text-ink transition-all duration-300"
                >
                  Send Message
                  <Send
                    size={13}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
