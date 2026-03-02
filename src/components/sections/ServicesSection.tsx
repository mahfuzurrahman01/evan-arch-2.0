"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOptions } from "@/lib/animations";
import { services } from "@/lib/data";

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32 bg-chalk">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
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
              What We Do
            </span>
          </motion.div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.h2
              variants={fadeUp}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ink leading-tight tracking-tight"
            >
              OUR{" "}
              <span className="text-copper">EXPERTISE</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-slate max-w-md text-sm leading-relaxed"
            >
              A comprehensive range of architectural services crafted to elevate
              every dimension of the built environment.
            </motion.p>
          </div>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/10"
        >
          {services.map((service) => (
            <motion.article
              key={service.id}
              variants={fadeUp}
              className="group relative bg-chalk p-8 md:p-10 overflow-hidden cursor-default hover:bg-ink transition-colors duration-500"
            >
              {/* Large background number */}
              <span className="absolute -top-2 -right-2 font-mono text-[110px] font-bold text-ink/[0.04] group-hover:text-chalk/[0.06] leading-none select-none pointer-events-none transition-colors duration-500">
                {service.number}
              </span>

              {/* Bottom border animation */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-copper scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              {/* Number */}
              <span className="inline-block font-mono text-copper text-[10px] tracking-widest uppercase mb-6">
                {service.number}
              </span>

              {/* Title */}
              <h3 className="font-display text-xl font-bold text-ink group-hover:text-chalk transition-colors duration-500 mb-4 leading-tight tracking-tight">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-slate group-hover:text-chalk/60 transition-colors duration-500 text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Arrow link */}
              <div className="mt-8 flex items-center gap-2 text-copper group-hover:text-chalk transition-colors duration-500">
                <span className="font-mono text-[9px] tracking-widest uppercase">
                  Learn More
                </span>
                <div className="w-6 h-px bg-current group-hover:w-10 transition-all duration-300" />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
