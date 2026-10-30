"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { DECOR, COUPLE, ALL_EVENTS, WeddingEvent } from "../data/assets";

interface EventTimelinePageProps {
  isOpen: boolean;
  event: WeddingEvent | null;
  onClose: () => void;
  onSelectEvent: (event: WeddingEvent) => void;
}

export default function EventTimelinePage({
  isOpen,
  event,
  onClose,
  onSelectEvent,
}: EventTimelinePageProps) {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!event) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key={`event-timeline-${event.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4 } }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[70] bg-[#380116] overflow-y-auto overflow-x-hidden text-[#fefdfa] selection:bg-[#d4a373]/30"
        >
          {/* ── Sticky Top Bar with Back Button ── */}
          <div className="fixed top-0 left-0 right-0 z-[80] pointer-events-none p-4 sm:p-6 flex items-center justify-between">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              style={{ willChange: "transform, opacity" }}
              onClick={onClose}
              className="pointer-events-auto flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#2a0110]/85 backdrop-blur-md border border-[#d4a373]/40 text-[#fefdfa]/90 hover:text-[#d4a373] hover:border-[#d4a373] transition-all duration-300 font-inter text-xs sm:text-sm uppercase tracking-[0.15em] font-semibold cursor-pointer shadow-xl active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Back to Details</span>
            </motion.button>

            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              style={{ willChange: "transform, opacity" }}
              onClick={onClose}
              aria-label="Close timeline"
              className="pointer-events-auto w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#2a0110]/85 backdrop-blur-md border border-[#d4a373]/40 text-[#fefdfa]/90 hover:text-[#d4a373] hover:border-[#d4a373] transition-all duration-300 flex items-center justify-center cursor-pointer shadow-xl active:scale-95"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.button>
          </div>

          {/* ══════════════════════════════════════════════════════════════
              HERO SECTION: Event Title, Tagline, Date & Venue
              ══════════════════════════════════════════════════════════════ */}
          <section className="relative w-full min-h-[55vh] sm:min-h-[60vh] flex flex-col items-center justify-center overflow-hidden pt-20 pb-12 px-4 sm:px-6">
            {/* Background Image with Cinematic Overlay */}
            <div className="absolute inset-0 z-0">
              <Image
                src={event.bgPhoto}
                alt={`${event.name} celebration`}
                fill
                priority={true}
                className="object-cover scale-105"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#380116]/80 via-[#380116]/75 to-[#380116]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_20%,_rgba(42,1,16,0.85)_100%)]" />
            </div>

            {/* Floral Corner Accents */}
            <div className="absolute -top-4 -left-4 w-32 sm:w-44 md:w-52 h-32 sm:h-44 md:h-52 pointer-events-none opacity-40 z-10">
              <Image src={DECOR.flower1} alt="" fill className="object-contain" sizes="208px" />
            </div>
            <div className="absolute -top-4 -right-4 w-32 sm:w-44 md:w-52 h-32 sm:h-44 md:h-52 pointer-events-none opacity-40 z-10">
              <Image src={DECOR.flower2} alt="" fill className="object-contain" sizes="208px" />
            </div>

            {/* Hero Content */}
            <div className="relative z-20 text-center max-w-4xl mx-auto flex flex-col items-center">
              <motion.span
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-block font-inter text-[11px] sm:text-xs tracking-[0.3em] text-[#d4a373] uppercase font-semibold mb-2 bg-[#2a0110]/60 px-4 py-1 rounded-full border border-[#d4a373]/30 backdrop-blur-sm"
              >
                {event.label} · Program Timeline
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-script text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#fefdfa] leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)] tracking-wide"
              >
                {event.label}
              </motion.h1>

              {/* Decorative Divider */}
              <div className="flex items-center justify-center gap-3 my-4">
                <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-[#d4a373]" />
                <svg className="w-4 h-4 text-[#d4a373]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
                </svg>
                <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-[#d4a373]" />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="font-playfair italic text-base sm:text-lg md:text-xl text-[#fefdfa]/90 max-w-2xl mx-auto mb-6 px-4"
              >
                &ldquo;{event.tagline}&rdquo;
              </motion.p>

              {/* Event Metadata Pills */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm font-inter"
              >
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2a0110]/80 border border-[#d4a373]/30 text-[#fefdfa]/90">
                  <svg className="w-4 h-4 text-[#d4a373]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{event.date} ({event.day})</span>
                </div>

                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2a0110]/80 border border-[#d4a373]/30 text-[#fefdfa]/90">
                  <svg className="w-4 h-4 text-[#d4a373]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-[#d4a373] font-semibold">{event.time}</span>
                </div>

                <a
                  href={event.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2a0110]/80 border border-[#d4a373]/40 text-[#d4a373] hover:text-[#fefdfa] hover:border-[#d4a373] transition-colors"
                >
                  <span>📍 Seven Eleven Club</span>
                </a>
              </motion.div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════
              TIMELINE PROGRAM: Interactive Track
              ══════════════════════════════════════════════════════════════ */}
          <section className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <div className="text-center mb-12 sm:mb-16">
              <span className="block font-inter text-xs tracking-[0.25em] text-[#d4a373] uppercase mb-1 font-semibold">
                CHRONOLOGICAL SCHEDULE
              </span>
              <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl text-[#fefdfa]">
                Order of Celebrations
              </h2>
            </div>

            {/* Timeline Track */}
            <div className="relative w-full">
              {/* Vertical Dashed Gold Line */}
              <div
                className="absolute top-6 bottom-6 left-6 md:left-1/2 -translate-x-1/2 w-0 border-l-2 border-dashed border-[#d4a373]/50 pointer-events-none z-0"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col space-y-10 sm:space-y-14">
                {event.timeline.map((item, index) => {
                  const isLeft = index % 2 === 0;

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="relative w-full flex items-center md:grid md:grid-cols-2 md:gap-x-12"
                    >
                      {/* Left Column (Desktop) */}
                      <div className={`w-full ${isLeft ? "block" : "hidden md:block md:invisible"}`}>
                        {isLeft && (
                          <div className="pl-16 md:pl-0 md:pr-8 flex items-center gap-4 md:gap-5 md:flex-row md:justify-end md:text-right">
                            {/* Milestone Text Details */}
                            <div className="order-2 md:order-1 flex-1">
                              <span className="inline-block font-playfair font-bold text-sm sm:text-base tracking-wider text-[#d4a373] bg-[#2a0110] px-2.5 py-0.5 rounded border border-[#d4a373]/30 mb-1">
                                {item.time}
                              </span>
                              <h3 className="font-playfair text-lg sm:text-xl md:text-2xl font-bold text-[#fefdfa] mt-1 leading-snug">
                                {item.title}
                              </h3>
                              <p className="font-inter text-xs sm:text-sm text-[#fefdfa]/85 mt-1.5 leading-relaxed font-light">
                                {item.description}
                              </p>
                            </div>

                            {/* Milestone Icon Container */}
                            <div className="order-1 md:order-2 shrink-0 relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden bg-[#2a0110] border border-[#d4a373]/60 shadow-[0_4px_20px_rgba(0,0,0,0.5)] flex items-center justify-center p-1">
                              <Image
                                src={item.icon}
                                alt={item.title}
                                fill
                                sizes="64px"
                                className="object-contain p-0.5"
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Dot Marker on Center Line */}
                      <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
                        <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#2a0110] border-2 border-[#d4a373] flex items-center justify-center shadow-[0_0_12px_rgba(212,163,115,0.7)]">
                          <span className="w-2 h-2 rounded-full bg-[#fefdfa]" />
                        </div>
                      </div>

                      {/* Right Column (Desktop & Mobile when !isLeft) */}
                      <div className={`w-full ${!isLeft ? "block" : "hidden md:block md:invisible"}`}>
                        {!isLeft && (
                          <div className="pl-16 md:pl-8 flex items-center gap-4 md:gap-5 md:justify-start md:text-left">
                            {/* Milestone Icon Container */}
                            <div className="shrink-0 relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden bg-[#2a0110] border border-[#d4a373]/60 shadow-[0_4px_20px_rgba(0,0,0,0.5)] flex items-center justify-center p-1">
                              <Image
                                src={item.icon}
                                alt={item.title}
                                fill
                                sizes="64px"
                                className="object-contain p-0.5"
                              />
                            </div>

                            {/* Milestone Text Details */}
                            <div className="flex-1">
                              <span className="inline-block font-playfair font-bold text-sm sm:text-base tracking-wider text-[#d4a373] bg-[#2a0110] px-2.5 py-0.5 rounded border border-[#d4a373]/30 mb-1">
                                {item.time}
                              </span>
                              <h3 className="font-playfair text-lg sm:text-xl md:text-2xl font-bold text-[#fefdfa] mt-1 leading-snug">
                                {item.title}
                              </h3>
                              <p className="font-inter text-xs sm:text-sm text-[#fefdfa]/85 mt-1.5 leading-relaxed font-light">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════
              SWITCHER: Other Events Quick Navigation
              ══════════════════════════════════════════════════════════════ */}
          <section className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 py-12 border-t border-[#d4a373]/20">
            <div className="text-center mb-6">
              <span className="font-inter text-xs uppercase tracking-[0.2em] text-[#d4a373] font-semibold">
                Explore Other Events
              </span>
              <p className="font-playfair text-lg sm:text-xl text-[#fefdfa] mt-1">
                View Timelines for All Wedding Celebrations
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {ALL_EVENTS.map((ev) => {
                const isActive = ev.id === event.id;
                return (
                  <button
                    key={ev.id}
                    onClick={() => {
                      if (!isActive) {
                        onSelectEvent(ev);
                        // Scroll timeline modal to top smoothly
                        const modal = document.querySelector(".overflow-y-auto");
                        if (modal) modal.scrollTo({ top: 0, behavior: "smooth" });
                      }
                    }}
                    className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-playfair font-medium transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#d4a373] text-[#380116] shadow-[0_4px_16px_rgba(212,163,115,0.4)] font-bold scale-105"
                        : "bg-[#2a0110]/80 text-[#fefdfa]/85 border border-[#d4a373]/30 hover:border-[#d4a373] hover:text-[#d4a373]"
                    }`}
                  >
                    {ev.label}
                  </button>
                );
              })}
            </div>

            {/* Bottom Back Button & Monogram */}
            <div className="flex flex-col items-center justify-center mt-12 gap-4">
              <button
                onClick={onClose}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2a0110] border border-[#d4a373]/50 text-[#d4a373] hover:text-[#fefdfa] hover:border-[#d4a373] transition-all duration-300 font-inter text-xs uppercase tracking-[0.2em] font-semibold shadow-lg active:scale-95 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span>Return to Main Website</span>
              </button>

              <p className="font-script text-4xl sm:text-5xl text-[#d4a373] mt-2 tracking-wide">
                {COUPLE.full}
              </p>
            </div>
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
