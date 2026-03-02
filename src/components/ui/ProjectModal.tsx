"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MapPin, Calendar } from "lucide-react";
import { Project } from "@/lib/types";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImage, setActiveImage] = useState(0);

  const nextImage = () =>
    setActiveImage((prev) => (prev + 1) % project.gallery.length);
  const prevImage = () =>
    setActiveImage(
      (prev) => (prev - 1 + project.gallery.length) % project.gallery.length
    );

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-ink/95 backdrop-blur-sm"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />

        {/* Modal */}
        <motion.div
          className="relative z-10 bg-chalk w-full max-w-5xl max-h-[90vh] overflow-y-auto"
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-9 h-9 bg-ink text-chalk flex items-center justify-center hover:bg-copper transition-colors duration-300"
            aria-label="Close modal"
          >
            <X size={16} />
          </button>

          {/* Gallery */}
          <div className="relative aspect-[16/9] bg-ink">
            <Image
              src={project.gallery[activeImage]}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 900px"
            />

            {project.gallery.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 bg-ink/70 text-chalk flex items-center justify-center hover:bg-copper transition-colors duration-300"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 bg-ink/70 text-chalk flex items-center justify-center hover:bg-copper transition-colors duration-300"
                  aria-label="Next image"
                >
                  <ChevronRight size={18} />
                </button>
                {/* Dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {project.gallery.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        i === activeImage
                          ? "bg-copper w-5"
                          : "bg-white/40 w-2"
                      }`}
                      aria-label={`Image ${i + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Content */}
          <div className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
              <div>
                <p className="font-mono text-copper text-[10px] tracking-widest uppercase mb-2">
                  {project.category}
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-ink tracking-tight">
                  {project.title}
                </h2>
              </div>
              <div className="flex flex-col gap-3 font-mono text-xs text-slate">
                <div className="flex items-center gap-2">
                  <MapPin size={12} className="text-copper" />
                  <span>{project.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={12} className="text-copper" />
                  <span>{project.year}</span>
                </div>
              </div>
            </div>

            <p className="text-slate leading-relaxed mb-8 text-sm">
              {project.description}
            </p>

            <div>
              <h4 className="font-mono text-[9px] tracking-widest uppercase text-copper mb-4">
                Services Involved
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.services.map((service) => (
                  <span
                    key={service}
                    className="px-3 py-1.5 border border-ink/15 font-mono text-[10px] tracking-wide text-ink uppercase"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
