"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { DECOR, COUPLE, EVENTS, photo } from "../data/assets";

export default function DetailsSection() {
  return (
    <section id="details" className="relative w-full bg-[#380116] text-[#fefdfa] overflow-hidden">
      {/* ── Parallax Header with Silver Tray ── */}
      <div className="relative w-full min-h-[360px] sm:min-h-[440px] md:min-h-[500px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 w-full h-full parallax-bg"
          style={{ backgroundImage: `url('${photo(5)}')` }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[#380116]/60 mix-blend-multiply" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#380116]/50 via-[#380116]/20 to-[#380116] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex items-center justify-center px-4 w-full max-w-[480px]"
        >
          <div className="relative w-full max-w-[420px] aspect-[1.4/1] flex items-center justify-center">
            <Image
              src={DECOR.silverTray}
              alt="Ornate silver tray"
              fill
              sizes="(max-width: 640px) 320px, 420px"
              className="object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)]"
              priority
            />
            <div className="relative z-10 text-center px-6">
              <h2 className="font-script text-[#fefdfa] text-4xl sm:text-5xl md:text-6xl lg:text-7xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] tracking-wide">
                The Details
              </h2>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Date and Location + Event Cards ── */}
      <div className="relative w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24 max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14 sm:mb-16 md:mb-20"
        >
          <h3 className="font-script text-[#fefdfa] text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-wide">
            Date and Location
          </h3>
          <div className="flex items-center justify-center mt-3 gap-3 text-[#d4a373]">
            <div className="h-[1px] w-12 sm:w-20 md:w-28 bg-gradient-to-r from-transparent to-[#d4a373]" />
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
            <div className="h-[1px] w-12 sm:w-20 md:w-28 bg-gradient-to-l from-transparent to-[#d4a373]" />
          </div>
        </motion.div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-stretch justify-center gap-10 md:gap-8 lg:gap-8 xl:gap-12 max-w-6xl mx-auto">
          {/* COCKTAIL Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="group relative flex flex-col items-center text-center p-8 sm:p-10 rounded-2xl bg-[#2a0110]/60 border border-[#d4a373]/30 backdrop-blur-sm shadow-[0_8px_30px_rgba(0,0,0,0.35)] hover:border-[#d4a373]/60 transition-all duration-300"
          >
            <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#d4a373]/40" />
            <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#d4a373]/40" />
            <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#d4a373]/40" />
            <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#d4a373]/40" />

            <span className="font-playfair text-[#d4a373] text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase mb-1">
              {EVENTS.cocktail.label}
            </span>
            <h4 className="font-playfair text-[#fefdfa] text-2xl sm:text-3xl md:text-4xl font-bold tracking-wider uppercase">
              {EVENTS.cocktail.name}
            </h4>
            <div className="w-12 h-[1px] bg-[#d4a373]/50 my-4" />
            <p className="font-playfair text-[#fefdfa] text-xl sm:text-2xl font-medium tracking-wide">
              {EVENTS.cocktail.date}
            </p>
            <p className="font-script text-[#d4a373] text-3xl sm:text-4xl my-1">
              {EVENTS.cocktail.day}
            </p>
            <p className="font-inter text-[#fefdfa]/95 text-base sm:text-lg font-medium mt-1">
              {EVENTS.cocktail.time}
            </p>
            <div className="mt-6 pt-4 border-t border-[#d4a373]/20 w-full flex flex-col items-center">
              <span className="font-inter text-[#fefdfa]/75 text-xs sm:text-sm uppercase tracking-wider mb-2">
                Click here for maps:
              </span>
              <a
                href={EVENTS.cocktail.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-inter text-[#fefdfa] underline decoration-[#d4a373] underline-offset-4 hover:text-[#d4a373] transition-colors text-sm sm:text-base leading-relaxed max-w-sm"
              >
                {EVENTS.cocktail.address}
              </a>
            </div>
          </motion.div>

          {/* Center Tray (desktop only) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex flex-col items-center justify-center px-2 py-4"
          >
            <div className="relative w-[160px] xl:w-[200px] aspect-[1.15/1] flex items-center justify-center">
              <Image
                src={DECOR.silverTray}
                alt="Ornate silver frame"
                fill
                sizes="200px"
                className="object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.5)]"
              />
              <div className="relative z-10 flex flex-col items-center justify-center text-center p-3 select-none">
                <span className="font-script text-[#fefdfa] text-2xl xl:text-3xl leading-none drop-shadow">
                  {COUPLE.monogram}
                </span>
                <span className="font-playfair text-[#d4a373] text-[10px] xl:text-xs tracking-[0.2em] uppercase mt-1">
                  2026
                </span>
              </div>
            </div>
          </motion.div>

          {/* WEDDING Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="group relative flex flex-col items-center text-center p-8 sm:p-10 rounded-2xl bg-[#2a0110]/60 border border-[#d4a373]/30 backdrop-blur-sm shadow-[0_8px_30px_rgba(0,0,0,0.35)] hover:border-[#d4a373]/60 transition-all duration-300"
          >
            <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#d4a373]/40" />
            <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#d4a373]/40" />
            <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#d4a373]/40" />
            <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#d4a373]/40" />

            <span className="font-playfair text-[#d4a373] text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase mb-1">
              {EVENTS.wedding.label}
            </span>
            <h4 className="font-playfair text-[#fefdfa] text-2xl sm:text-3xl md:text-4xl font-bold tracking-wider uppercase">
              {EVENTS.wedding.name}
            </h4>
            <div className="w-12 h-[1px] bg-[#d4a373]/50 my-4" />
            <p className="font-playfair text-[#fefdfa] text-xl sm:text-2xl font-medium tracking-wide">
              {EVENTS.wedding.date}
            </p>
            <p className="font-script text-[#d4a373] text-3xl sm:text-4xl my-1">
              {EVENTS.wedding.day}
            </p>
            <p className="font-inter text-[#fefdfa]/95 text-base sm:text-lg font-medium mt-1">
              {EVENTS.wedding.time}
            </p>
            <div className="mt-6 pt-4 border-t border-[#d4a373]/20 w-full flex flex-col items-center">
              <span className="font-inter text-[#fefdfa]/75 text-xs sm:text-sm uppercase tracking-wider mb-2">
                Click here for maps:
              </span>
              <a
                href={EVENTS.wedding.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-inter text-[#fefdfa] underline decoration-[#d4a373] underline-offset-4 hover:text-[#d4a373] transition-colors text-sm sm:text-base leading-relaxed max-w-sm"
              >
                {EVENTS.wedding.address}
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#d4a373]/60" />
          <span className="w-2 h-2 rounded-full bg-[#d4a373]/80" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#d4a373]/60" />
        </div>
      </div>
    </section>
  );
}
