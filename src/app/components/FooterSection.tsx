"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { DECOR, COUPLE, PALETTE, photo } from "../data/assets";

export default function FooterSection() {
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("married");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#380116] text-[#fefdfa] overflow-hidden relative selection:bg-[#d4a373]/30">
      {/* ── 1. Transition Image ── */}
      <section className="relative w-full h-72 sm:h-80 md:h-[420px] flex flex-col items-center justify-between overflow-hidden">
        <div className="absolute inset-0 bg-gray-800 z-0">
          <Image
            src={photo(6)}
            alt={`${COUPLE.full} - Celebration`}
            fill
            sizes="100vw"
            className="object-cover object-center brightness-[0.85]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#380116] via-black/25 to-[#380116] z-10" />
        </div>

        <div className="relative z-20 w-full flex justify-center pointer-events-none -mt-1">
          <div className="relative w-full max-w-4xl h-14 sm:h-18 md:h-22 opacity-90">
            <Image
              src={DECOR.flower3}
              alt=""
              fill
              className="object-contain object-top"
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-20 my-auto flex flex-col items-center justify-center text-center px-4"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center select-none"
          >
            <span className="font-script text-4xl sm:text-5xl md:text-6xl text-[#fefdfa] drop-shadow-[0_4px_12px_rgba(0,0,0,0.7)] tracking-wide">
              Keep Scrolling
            </span>
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7 mt-2 text-[#d4a373] animate-pulse"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>

        <div className="relative z-20 w-full h-12 bg-gradient-to-t from-[#380116] to-transparent pointer-events-none" />
      </section>

      {/* ── Main Footer Content ── */}
      <div className="max-w-4xl mx-auto px-6 py-16 sm:py-20 md:py-24 flex flex-col items-center text-center relative z-20">
        {/* 2. Other Details Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full flex flex-col items-center mb-14"
        >
          <h2 className="font-script text-5xl sm:text-6xl md:text-7xl text-[#fefdfa] tracking-wide mb-3">
            Other Details
          </h2>
          <div className="flex items-center justify-center gap-3 w-full max-w-xs my-2">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#d4a373] to-[#d4a373]/80" />
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#d4a373]">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#d4a373] to-[#d4a373]/80" />
          </div>
        </motion.div>

        {/* 3. Dress Code */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="flex flex-col items-center max-w-2xl w-full mb-16"
        >
          <h3 className="font-playfair uppercase tracking-[0.25em] font-bold text-xl sm:text-2xl text-[#fefdfa] mb-4">
            DRESS CODE
          </h3>
          <p className="font-inter text-sm sm:text-base leading-relaxed text-[#fefdfa]/90 max-w-xl mx-auto mb-8 font-light">
            Wear what makes you feel your absolute best. For the Cocktail, think
            chic and celebratory; formal Indian or Western works perfectly. For the
            Wedding, suit up formal/traditional for a timeless look.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 mb-6">
            {PALETTE.map((swatch, idx) => (
              <motion.div
                key={swatch.hex + idx}
                whileHover={{ scale: 1.15, y: -3 }}
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
                className="group relative"
              >
                <div
                  style={{ backgroundColor: swatch.hex }}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-md shadow-lg border border-white/20 cursor-pointer"
                  title={`${swatch.label} (${swatch.hex})`}
                />
                <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/80 px-2 py-0.5 text-[10px] font-inter text-[#fefdfa] opacity-0 transition-opacity group-hover:opacity-100 shadow">
                  {swatch.label}
                </span>
              </motion.div>
            ))}
          </div>

          <p className="font-inter italic text-xs sm:text-sm text-[#fefdfa]/75 max-w-md">
            Please try and avoid wearing all red in celebration of the couple.
          </p>
        </motion.div>

        {/* 4. Large Monogram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative my-8 sm:my-10 flex items-center justify-center select-none"
        >
          <div className="absolute w-44 h-44 rounded-full bg-[#d4a373]/10 blur-3xl pointer-events-none" />
          <div className="relative font-script text-8xl sm:text-9xl md:text-[11rem] leading-none text-[#fefdfa]/90 tracking-tight drop-shadow-[0_6px_20px_rgba(0,0,0,0.4)]">
            <span className="inline-block transform -translate-x-3 sm:-translate-x-4 rotate-[-4deg]">B</span>
            <span className="inline-block transform translate-x-1 sm:translate-x-2 text-[#d4a373] rotate-[4deg]">&amp;</span>
            <span className="inline-block transform -translate-x-1 sm:-translate-x-2 rotate-[-2deg]">B</span>
          </div>
        </motion.div>

        {/* 5. Contact */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="flex flex-col items-center mb-14 text-center"
        >
          <p className="font-inter text-sm sm:text-base text-[#fefdfa]/80 mb-2">
            For any questions, please get in touch with us at:
          </p>
          <a
            href="mailto:helpmyguests@wedding.com"
            className="font-inter font-medium text-sm sm:text-base text-[#d4a373] hover:text-[#e8c9a0] underline underline-offset-4 decoration-[#d4a373]/60 transition-colors"
          >
            helpmyguests@wedding.com
          </a>
        </motion.div>

        {/* 6. Family Names */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col items-center mb-16 space-y-1.5"
        >
          <span className="font-playfair uppercase tracking-[0.25em] text-xs sm:text-sm text-[#d4a373] font-semibold">
            WITH LOVE
          </span>
          <span className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-[#d4a373] py-1 tracking-wide font-semibold italic drop-shadow-[0_2px_8px_rgba(212,163,115,0.3)]">
            {COUPLE.brideFamily} · {COUPLE.groomFamily}
          </span>
          <span className="font-playfair uppercase tracking-[0.2em] text-xs sm:text-sm text-[#fefdfa]/80 font-medium">
            Families
          </span>
        </motion.div>

        {/* 7. Go Back */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mb-6"
        >
          <a
            href="#married"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 font-inter text-xs sm:text-sm uppercase tracking-[0.25em] text-[#fefdfa]/90 hover:text-[#d4a373] transition-all duration-300 py-2 px-4 rounded-full border border-white/10 hover:border-[#d4a373]/50 bg-white/5"
          >
            <svg className="w-3.5 h-3.5 transform transition-transform group-hover:-translate-y-1 text-[#d4a373]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
            <span>GO BACK</span>
          </a>
        </motion.div>
      </div>

    </footer>
  );
}
