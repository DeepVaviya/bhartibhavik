"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { DECOR, COUPLE, EVENTS, photo } from "../data/assets";

export default function InvitationSection() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio("/bg-music.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <section
      id="invitation"
      className="relative w-full bg-[#380116] text-[#fefdfa] py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden select-none"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(212,163,115,0.07),transparent_70%)] pointer-events-none" />

      {/* SVG Clip Path Definition for Heart Photos */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="invitationHeartClip" clipPathUnits="objectBoundingBox">
            <path d="M 0.5, 0.85 C 0.5, 0.85 0.08, 0.55 0.08, 0.3 C 0.08, 0.12 0.22, 0.03 0.36, 0.03 C 0.44, 0.03 0.48, 0.1 0.5, 0.16 C 0.52, 0.1 0.56, 0.03 0.64, 0.03 C 0.78, 0.03 0.92, 0.12 0.92, 0.3 C 0.92, 0.55 0.5, 0.85 0.5, 0.85 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Centered max-w-6xl container with controlled positioning */}
      <div className="relative mx-auto w-full max-w-6xl flex flex-col items-center">
        
        {/* =========================================================================
            1. TOP: Couple Title & Heading
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center text-center mb-10 md:mb-14"
        >
          <span className="font-inter text-xs md:text-sm tracking-[0.3em] uppercase text-[#d4a373] font-semibold">
            The Wedding Celebration of
          </span>
          <h2 className="font-script text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#fefdfa] mt-2 drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
            {COUPLE.full}
          </h2>
        </motion.div>

        {/* =========================================================================
            2. MIDDLE ROW (flex on desktop, stack on mobile)
            ========================================================================= */}
        <div className="w-full flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10 lg:gap-8">
          
          {/* ─────────────────────────────────────────────────────────────
              LEFT COLUMN (~40% width):
              - Spinning vinyl with circular SVG text overlay
              - Polaroid photo over DECOR.envelope
             ───────────────────────────────────────────────────────────── */}
          <div className="w-full lg:w-[40%] flex flex-col items-center lg:items-start">
            {/* Spinning Vinyl Record */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative mb-6 self-center lg:self-start lg:ml-6 cursor-pointer group"
              onClick={toggleMusic}
              title="Click to toggle music playback"
            >
              <div className="relative w-[140px] h-[140px] md:w-[170px] md:h-[170px]">
                {/* Disc spinning animation */}
                <div className={`relative w-full h-full rounded-full overflow-hidden shadow-2xl ${isPlaying ? 'animate-spin-slow' : ''}`}>
                  <Image
                    src={DECOR.musicDisc}
                    alt="Spinning vinyl record"
                    fill
                    sizes="(max-width: 768px) 140px, 170px"
                    className="object-contain"
                  />
                </div>

                {/* Circular SVG textPath overlay 'TAP TO PLAY' in gold */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <svg className="w-full h-full animate-rotate-text" viewBox="0 0 160 160">
                    <defs>
                      <path
                        id="vinylCirclePath"
                        d="M 80, 80 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                      />
                    </defs>
                    <text className="font-playfair text-[9px] uppercase fill-[#d4a373] tracking-[0.24em] font-semibold">
                      <textPath href="#vinylCirclePath" startOffset="50%" textAnchor="middle">
                        {isPlaying ? "♪ PLAYING NOW • TAP TO PAUSE ♪" : "★ TAP TO PLAY • TAP TO PLAY ★"}
                      </textPath>
                    </text>
                  </svg>
                </div>

                {/* Center vinyl center hole accent */}
                <div className="absolute inset-0 m-auto w-3.5 h-3.5 rounded-full bg-[#380116] border border-[#d4a373] pointer-events-none z-10" />
              </div>
            </motion.div>

            {/* Polaroid photo with DECOR.envelope behind/underneath */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.2 }}
              className="relative w-full max-w-[340px] flex items-center justify-center pt-2"
            >
              {/* DECOR.envelope behind/under the polaroid */}
              <div className="absolute -bottom-4 -left-2 w-[280px] sm:w-[320px] h-[200px] sm:h-[220px] pointer-events-none opacity-85 z-0">
                <Image
                  src={DECOR.envelope}
                  alt="Vintage open envelope"
                  fill
                  sizes="(max-width: 768px) 280px, 320px"
                  className="object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
                />
              </div>

              {/* Polaroid Photo: white bg, p-2 pb-8, photo(2), -rotate-7, shadow */}
              <motion.div
                whileHover={{ scale: 1.04, rotate: -4 }}
                transition={{ duration: 0.3 }}
                className="relative z-10 w-[200px] sm:w-[220px] bg-white p-2 pb-8 shadow-2xl rounded-sm -rotate-7 border border-stone-200"
              >
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-stone-100 shadow-inner">
                  <Image
                    src={photo(2)}
                    alt="Forever & Always"
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-center font-script text-xl sm:text-2xl text-[#58000b] select-none font-bold">
                  Forever &amp; Always
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* ─────────────────────────────────────────────────────────────
              CENTER COLUMN (~35% width):
              - The invitation card: DECOR.ornateFrame as background/border
              - Centered wine #58000b text
              - 'CLICK TO OPEN INVITATION' button below frame
             ───────────────────────────────────────────────────────────── */}
          <div className="w-full lg:w-[35%] flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.15 }}
              className="flex flex-col items-center w-full"
            >
              {/* Ornate Frame Card Container */}
              <div className="relative w-[300px] sm:w-[340px] md:w-[360px] aspect-[0.68/1] flex items-center justify-center drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)]">
                {/* Inner cream parchment background so #58000b wine text is highly legible */}
                <div className="absolute inset-[8%] bg-[#fffcf9] rounded-lg shadow-inner z-0" />

                {/* DECOR.ornateFrame background/border */}
                <div className="absolute inset-0 w-full h-full pointer-events-none z-10">
                  <Image
                    src={DECOR.ornateFrame}
                    alt="Ornate Wedding Invitation Frame"
                    fill
                    sizes="(max-width: 768px) 340px, 360px"
                    className="object-contain"
                    priority
                  />
                </div>

                {/* Over it: centered text */}
                <div className="relative z-20 w-[74%] h-[74%] flex flex-col items-center justify-between text-center px-3 py-6 select-none">
                  {/* Top: JOIN US FOR THE WEDDING OF */}
                  <div className="pt-2">
                    <p className="font-playfair text-[9.5px] sm:text-[11px] md:text-xs uppercase tracking-[0.25em] text-[#58000b] font-semibold">
                      JOIN US FOR THE WEDDING OF
                    </p>
                    <div className="w-10 h-[1px] bg-[#58000b]/40 mx-auto mt-2" />
                  </div>

                  {/* Names in large font-script, wine color #58000b */}
                  <div className="my-auto py-2 flex flex-col items-center leading-tight">
                    <span className="font-script text-4xl sm:text-5xl md:text-6xl text-[#58000b]">
                      Bharti
                    </span>
                    <span className="font-script text-3xl sm:text-4xl md:text-5xl text-[#58000b] -mt-1 sm:-mt-2">
                      &amp; Bhavik
                    </span>
                  </div>

                  {/* Dates & Location in font-playfair, uppercase, wine color */}
                  <div className="flex flex-col items-center gap-1 pb-2">
                    <p className="font-playfair text-xs sm:text-sm uppercase tracking-[0.18em] font-semibold text-[#58000b]">
                      30 Oct &amp; 01 Nov 2026
                    </p>
                    <div className="w-6 h-[1px] bg-[#58000b]/30 my-0.5" />
                    <p className="font-playfair text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#58000b] font-medium">
                      New Delhi
                    </p>
                  </div>
                </div>
              </div>

              {/* Below the frame: 'CLICK TO OPEN INVITATION' button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsModalOpen(true)}
                className="mt-6 px-6 py-2.5 rounded-full border border-[#d4a373] bg-[#380116] hover:bg-[#d4a373] text-[#d4a373] hover:text-[#380116] transition-all duration-300 font-inter text-xs tracking-[0.22em] uppercase font-semibold shadow-lg cursor-pointer"
              >
                CLICK TO OPEN INVITATION
              </motion.button>
            </motion.div>
          </div>

          {/* ─────────────────────────────────────────────────────────────
              RIGHT COLUMN (~25% width):
              - Monogram 'B B' in font-script, very large (text-8xl+), gold with opacity
              - DECOR.seal near bottom of monogram
              - 'RSVP & DETAILS' text below
             ───────────────────────────────────────────────────────────── */}
          <div className="w-full lg:w-[25%] flex flex-col items-center justify-center text-center mt-4 lg:mt-10">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="flex flex-col items-center"
            >
              {/* Monogram 'B B' */}
              <div className="relative flex flex-col items-center justify-center">
                <span className="font-script text-8xl sm:text-9xl md:text-[10rem] lg:text-[11rem] leading-none text-[#d4a373]/80 select-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
                  B B
                </span>

                {/* DECOR.seal positioned near bottom of monogram */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 12 }}
                  transition={{ duration: 0.2 }}
                  className="relative -mt-6 sm:-mt-8 w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)] cursor-pointer"
                  onClick={() => {
                    const detailsEl = document.getElementById("details");
                    detailsEl?.scrollIntoView({ behavior: "smooth" });
                  }}
                  title="View Details"
                >
                  <Image
                    src={DECOR.seal}
                    alt="Wax Seal Stamp"
                    fill
                    sizes="80px"
                    className="object-contain"
                  />
                </motion.div>
              </div>

              {/* 'RSVP & DETAILS' text below */}
              <div className="mt-6 flex flex-col items-center">
                <a
                  href="#details"
                  className="font-playfair text-xs sm:text-sm tracking-[0.25em] uppercase text-[#fefdfa] font-semibold border-b border-[#d4a373]/60 pb-1 hover:text-[#d4a373] transition-colors"
                >
                  RSVP &amp; DETAILS
                </a>
                <span className="font-inter text-[10px] tracking-[0.2em] text-[#d4a373] uppercase mt-1">
                  Join the Celebration
                </span>
              </div>
            </motion.div>
          </div>

        </div>

        {/* =========================================================================
            3. BOTTOM LEFT: Heart photos
            DECOR.heart1 background with photo(3) and photo(4) clipped into heart shapes,
            overlapping slightly
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="w-full flex items-center justify-start mt-10 md:mt-14 pl-2 sm:pl-4 relative"
        >
          <div className="relative flex items-center">
            {/* Decorative Heart Asset in background */}
            <div className="absolute -left-6 -top-6 w-36 h-36 sm:w-44 sm:h-44 opacity-40 pointer-events-none z-0">
              <Image
                src={DECOR.heart1}
                alt="Heart decoration"
                fill
                sizes="180px"
                className="object-contain"
              />
            </div>

            {/* Heart photo 1: photo(3) clipped into heart shape */}
            <motion.div
              whileHover={{ scale: 1.08, zIndex: 30 }}
              transition={{ duration: 0.25 }}
              className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 -rotate-6 z-10 drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)] cursor-pointer"
            >
              <div
                className="w-full h-full overflow-hidden bg-stone-900 border-2 border-[#d4a373]/40"
                style={{
                  clipPath: "url(#invitationHeartClip)",
                }}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={photo(3)}
                    alt="Bharti & Bhavik Romance"
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.div>

            {/* Heart photo 2: photo(4) clipped into heart shape, overlapping slightly */}
            <motion.div
              whileHover={{ scale: 1.08, zIndex: 30 }}
              transition={{ duration: 0.25 }}
              className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rotate-12 -ml-8 sm:-ml-10 z-20 drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)] cursor-pointer"
            >
              <div
                className="w-full h-full overflow-hidden bg-stone-900 border-2 border-[#d4a373]/40"
                style={{
                  clipPath: "url(#invitationHeartClip)",
                }}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={photo(4)}
                    alt="Bharti & Bhavik Loving Memory"
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

      </div>

      {/* =========================================================================
          Interactive Modal when 'CLICK TO OPEN INVITATION' is clicked
          ========================================================================= */}
      <AnimatePresence>
        {isModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-[#380116] border-2 border-[#d4a373] rounded-2xl p-6 sm:p-8 text-center shadow-2xl text-[#fefdfa]"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-[#fefdfa]/70 hover:text-[#d4a373] text-xl font-bold p-1 cursor-pointer transition-colors"
                aria-label="Close"
              >
                ✕
              </button>

              <div className="relative w-14 h-14 mx-auto mb-2">
                <Image
                  src={DECOR.seal}
                  alt="Wax Seal"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>

              <p className="font-playfair text-xs uppercase tracking-[0.25em] text-[#d4a373] mb-1">
                Royal Wedding Invitation
              </p>

              <h3 className="font-script text-4xl sm:text-5xl text-[#fefdfa] mb-3">
                {COUPLE.full}
              </h3>

              <div className="w-16 h-[1px] bg-[#d4a373] mx-auto my-3" />

              <p className="font-inter text-xs sm:text-sm leading-relaxed text-[#fefdfa]/90 mb-4 px-2">
                Together with our families, we cordially invite you to celebrate our union as we exchange vows and begin our new journey of everlasting love and togetherness.
              </p>

              <div className="bg-[#2a0110] p-4 rounded-xl border border-[#d4a373]/40 text-xs sm:text-sm space-y-2 mb-6 text-left">
                <div className="flex justify-between items-start border-b border-[#d4a373]/20 pb-2">
                  <div>
                    <p className="font-semibold text-[#d4a373]">{EVENTS.cocktail.name}</p>
                    <p className="text-[#fefdfa]/80 text-[11px] sm:text-xs">{EVENTS.cocktail.date} • {EVENTS.cocktail.time}</p>
                  </div>
                </div>
                <div className="pt-1">
                  <p className="font-semibold text-[#d4a373]">{EVENTS.wedding.name}</p>
                  <p className="text-[#fefdfa]/80 text-[11px] sm:text-xs">{EVENTS.wedding.date} • {EVENTS.wedding.time}</p>
                </div>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-2.5 bg-[#d4a373] text-[#380116] font-inter text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#e8c9a0] transition-colors cursor-pointer"
              >
                Close Invitation
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
