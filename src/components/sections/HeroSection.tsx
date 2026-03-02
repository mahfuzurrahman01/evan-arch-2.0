"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  const handleScrollDown = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen bg-ink flex items-center overflow-hidden"
    >
      {/* Background line grid */}
      <div className="absolute inset-0 line-grid opacity-100" />

      {/* Vertical label — right edge */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4 z-10">
        <div className="w-px h-16 bg-copper/40" />
        <span
          className="font-mono text-[10px] tracking-[0.3em] text-slate/60 uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          Dhaka, Bangladesh · Est. 2009
        </span>
        <div className="w-px h-16 bg-copper/40" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[85vh]">
          {/* Left: Content */}
          <motion.div style={{ y: textY }} className="flex flex-col justify-center">
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 mb-10"
            >
              <div className="w-8 h-px bg-copper" />
              <span className="font-mono text-copper text-[10px] tracking-[0.25em] uppercase">
                Architecture · Interior · Exterior
              </span>
            </motion.div>

            {/* Headline */}
            <div className="overflow-hidden mb-2">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[56px] md:text-[72px] lg:text-[80px] xl:text-[92px] font-bold text-chalk leading-[0.95] tracking-tight"
              >
                DESIGNING
              </motion.h1>
            </div>
            <div className="overflow-hidden mb-2">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[56px] md:text-[72px] lg:text-[80px] xl:text-[92px] font-bold text-copper leading-[0.95] tracking-tight"
              >
                TIMELESS
              </motion.h1>
            </div>
            <div className="overflow-hidden mb-8">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[56px] md:text-[72px] lg:text-[80px] xl:text-[92px] font-bold text-chalk/20 leading-[0.95] tracking-tight"
              >
                ARCHITECTURE
              </motion.h1>
            </div>

            {/* Copper accent line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.75, ease: "easeInOut" }}
              className="h-[1px] bg-copper/60 mb-8 origin-left"
            />

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.68 }}
              className="text-slate text-base leading-relaxed mb-10 max-w-md"
            >
              15+ years of excellence in architectural, interior, and exterior
              design across Bangladesh.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.82 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#projects")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group flex items-center justify-center gap-3 px-8 py-4 bg-copper text-chalk font-mono text-xs tracking-widest uppercase hover:bg-chalk hover:text-ink transition-all duration-300"
              >
                View Projects
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center justify-center gap-3 px-8 py-4 border border-chalk/20 text-chalk/70 font-mono text-xs tracking-widest uppercase hover:border-copper hover:text-copper transition-all duration-300"
              >
                Get Consultation
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[480px] lg:h-[680px]"
          >
            {/* Decorative border frame */}
            <div className="absolute -top-3 -right-3 w-full h-full border border-copper/20 z-0" />

            <motion.div style={{ y: imageY }} className="relative h-full w-full z-10">
              <Image
                src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=90"
                alt="Architectural excellence — Evangel Architects"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            </motion.div>

            {/* Floating stats badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="absolute -bottom-5 -left-5 z-20 bg-chalk px-6 py-5 border-l-2 border-copper"
            >
              <p className="font-mono text-3xl font-bold text-ink leading-none">
                100+
              </p>
              <p className="font-mono text-[10px] tracking-widest uppercase text-slate mt-1.5">
                Projects Completed
              </p>
            </motion.div>

            {/* Top-right corner accent */}
            <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-copper z-20" />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={handleScrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate/50 hover:text-copper transition-colors duration-300"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.button>
    </section>
  );
}
