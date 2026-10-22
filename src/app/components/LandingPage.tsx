"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { DECOR, COUPLE } from "../data/assets";

interface LandingPageProps {
  onOpen: () => void;
}

export default function LandingPage({ onOpen }: LandingPageProps) {
  const [isExiting, setIsExiting] = useState(false);

  const handleOpen = () => {
    if (isExiting) return;
    setIsExiting(true);
    setTimeout(() => onOpen(), 800);
  };

  return (
    <motion.section
      key="landing-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      onClick={handleOpen}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center min-h-screen w-full bg-[#380116] overflow-hidden select-none cursor-pointer"
    >
      {/* Ambient radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,163,115,0.08)_0%,_transparent_65%)] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#d4a373_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

      {/* Top-left floral corner */}
      <motion.div
        initial={{ opacity: 0, x: -40, y: -40 }}
        animate={{ opacity: 0.7, x: 0, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        className="absolute -top-4 -left-4 w-32 h-32 sm:w-44 sm:h-44 md:w-52 md:h-52 pointer-events-none"
      >
        <Image src={DECOR.flower1} alt="" fill className="object-contain" sizes="208px" />
      </motion.div>

      {/* Top-right floral corner */}
      <motion.div
        initial={{ opacity: 0, x: 40, y: -40 }}
        animate={{ opacity: 0.7, x: 0, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        className="absolute -top-4 -right-4 w-32 h-32 sm:w-44 sm:h-44 md:w-52 md:h-52 pointer-events-none"
      >
        <Image src={DECOR.flower2} alt="" fill className="object-contain" sizes="208px" />
      </motion.div>

      {/* Bottom-left floral corner */}
      <motion.div
        initial={{ opacity: 0, x: -40, y: 40 }}
        animate={{ opacity: 0.5, x: 0, y: 0 }}
        transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
        className="absolute -bottom-6 -left-6 w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 pointer-events-none rotate-180"
      >
        <Image src={DECOR.flower2} alt="" fill className="object-contain" sizes="224px" />
      </motion.div>

      {/* Bottom-right floral corner */}
      <motion.div
        initial={{ opacity: 0, x: 40, y: 40 }}
        animate={{ opacity: 0.5, x: 0, y: 0 }}
        transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
        className="absolute -bottom-6 -right-6 w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 pointer-events-none rotate-180"
      >
        <Image src={DECOR.flower1} alt="" fill className="object-contain" sizes="224px" />
      </motion.div>

      {/* Center content */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 max-w-xl">
        {/* Decorative top line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent to-[#d4a373]" />
          <svg className="w-4 h-4 text-[#d4a373]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
          </svg>
          <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-l from-transparent to-[#d4a373]" />
        </motion.div>

        {/* "You are invited to" */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-playfair uppercase tracking-[0.3em] text-[10px] sm:text-xs text-[#d4a373] font-semibold mb-3"
        >
          You Are Invited To The Wedding Of
        </motion.p>

        {/* Couple Names */}
        <motion.h1
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-script text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-[#fefdfa] leading-[0.95] tracking-wide drop-shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
        >
          {COUPLE.bride}
          <span className="block text-[#d4a373] text-4xl sm:text-5xl md:text-6xl my-1 sm:my-2">&amp;</span>
          {COUPLE.groom}
        </motion.h1>

        {/* Date */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-5 sm:mt-6 flex flex-col items-center"
        >
          <div className="flex items-center gap-3 text-[#fefdfa]/80">
            <span className="w-8 h-[1px] bg-[#d4a373]/50" />
            <span className="font-playfair text-sm sm:text-base tracking-[0.2em] uppercase">
              01 · November · 2026
            </span>
            <span className="w-8 h-[1px] bg-[#d4a373]/50" />
          </div>
          <p className="font-inter text-xs sm:text-sm text-[#fefdfa]/60 mt-1.5 tracking-wider">
            New Delhi
          </p>
        </motion.div>

        {/* Wax seal as decorative element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 1.2, type: "spring", stiffness: 80 }}
          className="mt-8 sm:mt-10 relative w-16 h-16 sm:w-20 sm:h-20"
        >
          <Image
            src={DECOR.seal}
            alt="Wax Seal"
            fill
            className="object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.5)]"
            sizes="80px"
          />
        </motion.div>

        {/* "Tap to open" hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="mt-8 sm:mt-10 flex flex-col items-center"
        >
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="font-inter text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#d4a373]/80 font-medium"
          >
            Tap Anywhere To Open
          </motion.p>

          {/* Subtle animated chevrons */}
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="mt-3 flex flex-col items-center gap-0.5"
          >
            <svg className="w-4 h-4 text-[#d4a373]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
            </svg>
            <svg className="w-4 h-4 text-[#d4a373]/30 -mt-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </div>

      {/* Exit animation overlay */}
      <AnimatePresence>
        {isExiting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 z-40 bg-[#380116] pointer-events-none"
          />
        )}
      </AnimatePresence>
    </motion.section>
  );
}
