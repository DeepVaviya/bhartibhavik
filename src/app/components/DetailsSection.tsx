"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { DECOR, COUPLE, ALL_EVENTS, VENUE, WeddingEvent, photo } from "../data/assets";
import EventTimelinePage from "./EventTimelinePage";

export default function DetailsSection() {
  const [selectedEvent, setSelectedEvent] = useState<WeddingEvent | null>(null);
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
          className="text-center mb-12 sm:mb-16 max-w-3xl mx-auto px-4"
        >
          <p className="font-lucida text-[#d4a373] text-base sm:text-lg md:text-xl uppercase tracking-[0.25em] font-semibold mb-3">
            Venue
          </p>
          <p className="font-lucida text-[#fefdfa] text-lg sm:text-xl md:text-2xl leading-relaxed max-w-2xl mx-auto drop-shadow-sm font-normal">
            {VENUE.address}
          </p>
          <div className="mt-5 flex justify-center">
            <a
              href={VENUE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#58000b]/80 hover:bg-[#d4a373] text-[#d4a373] hover:text-[#380116] border border-[#d4a373] hover:border-[#d4a373] font-lucida text-xs sm:text-sm md:text-base font-semibold tracking-wide whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.45)] hover:shadow-[0_6px_22px_rgba(212,163,115,0.4)] transition-all duration-300 group cursor-pointer"
            >
              <span className="text-sm sm:text-base transition-transform group-hover:scale-110">📍</span>
              <span className="whitespace-nowrap">Click here for Google Maps</span>
              <svg
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#d4a373] group-hover:text-[#380116] transition-transform group-hover:translate-x-0.5 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
        </motion.div>

        {/* Event Cards Grid - Responsive: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {ALL_EVENTS.map((event, idx) => (
            <motion.div
              key={event.name}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedEvent(event)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedEvent(event);
                }
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.025, y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.1 * idx }}
              className="group relative flex flex-col items-center text-center p-6 sm:p-8 rounded-2xl bg-[#2a0110]/70 border border-[#d4a373]/30 backdrop-blur-sm shadow-[0_8px_30px_rgba(0,0,0,0.35)] hover:border-[#d4a373] hover:shadow-[0_12px_36px_rgba(212,163,115,0.2)] transition-all duration-300 cursor-pointer select-none"
            >
              <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#d4a373]/40 group-hover:border-[#d4a373] transition-colors" />
              <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#d4a373]/40 group-hover:border-[#d4a373] transition-colors" />
              <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#d4a373]/40 group-hover:border-[#d4a373] transition-colors" />
              <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#d4a373]/40 group-hover:border-[#d4a373] transition-colors" />

              <span className="font-playfair text-[#d4a373] text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase mb-1">
                {event.label}
              </span>
              <h4 className="font-playfair text-[#fefdfa] text-xl sm:text-2xl md:text-3xl font-bold tracking-wider uppercase group-hover:text-[#d4a373] transition-colors">
                {event.name}
              </h4>
              <div className="w-12 h-[1px] bg-[#d4a373]/50 my-3 group-hover:w-20 transition-all duration-300" />
              <p className="font-playfair text-[#fefdfa] text-lg sm:text-xl font-medium tracking-wide">
                {event.date}
              </p>
              <p className="font-script text-[#d4a373] text-2xl sm:text-3xl my-1">
                {event.day}
              </p>
              <p className="font-inter text-[#fefdfa]/95 text-sm sm:text-base font-medium mt-1">
                {event.time}
              </p>

              {/* Interactive prompt to view timeline */}
              <div className="mt-5 pt-3 border-t border-[#d4a373]/20 w-full flex items-center justify-center gap-1.5 text-xs text-[#d4a373] font-inter uppercase tracking-wider group-hover:text-[#fefdfa] transition-colors">
                <span>View Timeline</span>
                <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Center Tray with Official Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center justify-center mt-12 sm:mt-14"
        >
          <div className="relative w-[220px] sm:w-[260px] md:w-[300px] flex items-center justify-center select-none">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 xl:w-48 xl:h-48 drop-shadow-[0_4px_20px_rgba(0,0,0,0.55)]">
              <Image
                src={DECOR.logo}
                alt={COUPLE.full}
                fill
                sizes="(max-width: 768px) 144px, 192px"
                className="object-contain"
              />
            </div>
          </div>
        </motion.div>

        {/* Finishing star divider replacing the 3 dots */}
        <div className="mt-16 flex items-center justify-center gap-3 text-[#d4a373]">
          <div className="h-[1px] w-16 sm:w-24 md:w-36 bg-gradient-to-r from-transparent to-[#d4a373]" />
          <svg className="w-5 h-5 drop-shadow-[0_0_8px_rgba(212,163,115,0.6)]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
          </svg>
          <div className="h-[1px] w-16 sm:w-24 md:w-36 bg-gradient-to-l from-transparent to-[#d4a373]" />
        </div>
      </div>

      {/* Dedicated Event Timeline Modal / Page */}
      <EventTimelinePage
        isOpen={!!selectedEvent}
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onSelectEvent={(ev) => setSelectedEvent(ev)}
      />
    </section>
  );
}
