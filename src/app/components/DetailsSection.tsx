"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { DECOR, COUPLE, ALL_EVENTS, VENUE, photo } from "../data/assets";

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

        {/* Venue Info (same for all events) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="font-playfair text-[#d4a373] text-sm sm:text-base uppercase tracking-[0.2em] font-semibold mb-2">
            Venue
          </p>
          <p className="font-inter text-[#fefdfa]/90 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
            {VENUE.address}
          </p>
          <a
            href={VENUE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 font-inter text-[#d4a373] underline decoration-[#d4a373]/50 underline-offset-4 hover:text-[#e8c9a0] transition-colors text-sm"
          >
            📍 Click here for Google Maps
          </a>
        </motion.div>

        {/* Event Cards Grid - Responsive: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {ALL_EVENTS.map((event, idx) => (
            <motion.div
              key={event.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.1 * idx }}
              className="group relative flex flex-col items-center text-center p-6 sm:p-8 rounded-2xl bg-[#2a0110]/60 border border-[#d4a373]/30 backdrop-blur-sm shadow-[0_8px_30px_rgba(0,0,0,0.35)] hover:border-[#d4a373]/60 transition-all duration-300"
            >
              <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#d4a373]/40" />
              <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#d4a373]/40" />
              <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#d4a373]/40" />
              <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#d4a373]/40" />

              <span className="font-playfair text-[#d4a373] text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase mb-1">
                {event.label}
              </span>
              <h4 className="font-playfair text-[#fefdfa] text-xl sm:text-2xl md:text-3xl font-bold tracking-wider uppercase">
                {event.name}
              </h4>
              <div className="w-12 h-[1px] bg-[#d4a373]/50 my-3" />
              <p className="font-playfair text-[#fefdfa] text-lg sm:text-xl font-medium tracking-wide">
                {event.date}
              </p>
              <p className="font-script text-[#d4a373] text-2xl sm:text-3xl my-1">
                {event.day}
              </p>
              <p className="font-inter text-[#fefdfa]/95 text-sm sm:text-base font-medium mt-1">
                {event.time}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Center Tray with Monogram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center justify-center mt-12"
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
                2027
              </span>
            </div>
          </div>
        </motion.div>

        <div className="mt-16 flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#d4a373]/60" />
          <span className="w-2 h-2 rounded-full bg-[#d4a373]/80" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#d4a373]/60" />
        </div>
      </div>
    </section>
  );
}
