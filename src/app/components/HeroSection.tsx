"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { DECOR, COUPLE, photo } from "../data/assets";

interface HeroSectionProps {
  onOpenInvitation: () => void;
}

export default function HeroSection({ onOpenInvitation }: HeroSectionProps) {
  return (
    <section
      id="married"
      className="relative w-full h-[100dvh] max-h-[100dvh] bg-[#380116] text-[#fefdfa] flex flex-col justify-between items-center py-2 sm:py-3 md:py-4 px-3 sm:px-4 overflow-hidden select-none"
    >
      {/* Top-Left Corner Flower Decoration */}
      <motion.div
        initial={{ opacity: 0, x: -30, y: -30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        style={{ willChange: "transform, opacity" }}
        className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 md:-top-5 md:-left-5 w-32 sm:w-44 md:w-56 h-32 sm:h-44 md:h-56 pointer-events-none z-10"
      >
        <Image
          src={DECOR.flower1}
          alt=""
          fill
          priority={true}
          className="object-contain"
          sizes="(max-width: 768px) 176px, 224px"
        />
      </motion.div>

      {/* Top-Right Corner Flower Decoration (Mirrored) */}
      <motion.div
        initial={{ opacity: 0, x: 30, y: -30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        style={{ willChange: "transform, opacity" }}
        className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 md:-top-5 md:-right-5 w-32 sm:w-44 md:w-56 h-32 sm:h-44 md:h-56 pointer-events-none z-10"
      >
        <Image
          src={DECOR.flower2}
          alt=""
          fill
          priority={true}
          className="object-contain"
          sizes="(max-width: 768px) 176px, 224px"
        />
      </motion.div>

      {/* Main Content Area - Full height distribution for clean 1-view fit */}
      <div className="relative z-20 flex flex-col items-center justify-between w-full max-w-4xl h-full my-auto">
        {/* Top Header Group */}
        <div className="flex flex-col items-center pt-1">
          {/* Announcing Header */}
          <motion.p
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ willChange: "transform, opacity" }}
            className="font-playfair uppercase tracking-[0.3em] text-[10px] sm:text-xs text-[#fefdfa] mb-0.5 text-center"
          >
            WE ARE GETTING MARRIED!
          </motion.p>

          {/* Couple Names */}
          <motion.h1
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            style={{ willChange: "transform, opacity" }}
            className="font-script text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#d4a373] text-center leading-tight drop-shadow-sm mb-1"
          >
            {COUPLE.full}
          </motion.h1>
        </div>

        {/* Central Artwork Container (Scaled up to beautifully fill mobile view & minimize blank space) */}
        <div className="relative h-[53vh] sm:h-[56vh] md:h-[60vh] max-h-[490px] sm:max-h-[540px] md:max-h-[600px] aspect-[0.75/1] max-w-[90vw] flex items-center justify-center my-auto shrink">
          {/* Layer 1 (z-10): Cream envelope paper filling most of the container */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            style={{ willChange: "opacity" }}
            className="absolute top-[12%] left-[10%] w-[80%] h-[72%] z-10 pointer-events-none"
          >
            <Image
              src={DECOR.envelopePaper}
              alt="Envelope Paper"
              fill
              priority={true}
              className="object-contain"
              sizes="(max-width: 768px) 360px, 480px"
            />
          </motion.div>

          {/* Layer 3 (z-15): Polaroid-style photo with handwritten date */}
          <motion.div
            initial={{ y: "-40%", opacity: 0, scale: 0.88 }}
            animate={{ y: "0%", opacity: 1, scale: 1 }}
            transition={{
              delay: 0.7,
              duration: 1.1,
              type: "spring",
              stiffness: 60,
              damping: 14,
            }}
            style={{ willChange: "transform, opacity" }}
            className="absolute top-[6%] left-[15%] w-[70%] z-15"
          >
            <div className="bg-white p-2 sm:p-2.5 md:p-3 pb-6 sm:pb-8 md:pb-9 shadow-2xl transform rotate-3 rounded-[2px]">
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-stone-100">
                <Image
                  src={photo(1)}
                  alt={COUPLE.full}
                  fill
                  priority={true}
                  className="object-cover brightness-150 contrast-110 saturate-110"
                  sizes="(max-width: 768px) 260px, 360px"
                />
              </div>
              {/* Handwritten Wedding Date */}
              <p className="text-center font-script text-stone-800 text-lg sm:text-xl md:text-2xl mt-1.5 sm:mt-2 select-none tracking-wide">
                10.02.2027
              </p>
            </div>
          </motion.div>

          {/* Layer 2 (z-20): Silver/gold ornate frame covering the full container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ willChange: "transform, opacity" }}
            className="absolute inset-0 z-20 pointer-events-none"
          >
            <Image
              src={DECOR.ornateFrame}
              alt="Ornate Frame"
              fill
              priority={true}
              className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
              sizes="(max-width: 768px) 360px, 480px"
            />
          </motion.div>

          {/* Layer 4 (z-25): Warning message matched to envelope pocket width & centered directly on the envelope */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.8 }}
            style={{ willChange: "transform, opacity" }}
            className="absolute top-[74%] -translate-y-1/2 left-1/2 -translate-x-1/2 w-[86%] sm:w-[88%] max-w-[320px] sm:max-w-[360px] z-25 flex flex-col items-center justify-center text-center px-2 pointer-events-none select-none"
          >
            <p className="font-script text-sm sm:text-base md:text-lg text-[#58000b] font-bold leading-snug drop-shadow-xs">
              Warning: Contains a lifetime of love and adventures!
            </p>
          </motion.div>
        </div>

        {/* Bottom Elements Group: Shifted up for immediate 1-screen visibility on mobile */}
        <div className="flex flex-col items-center pb-2 sm:pb-3 shrink-0 -mt-2 sm:mt-0">
          {/* Small Heart Locket Decoration */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
            style={{ willChange: "transform, opacity" }}
            className="relative w-6 h-6 sm:w-8 sm:h-8 mb-1 sm:mb-1.5"
          >
            <Image
              src={DECOR.heartLocket}
              alt="Heart Locket"
              fill
              className="object-contain drop-shadow"
              sizes="32px"
            />
          </motion.div>

          {/* Open Invitation Button */}
          <motion.button
            type="button"
            onClick={onOpenInvitation}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            style={{ willChange: "transform" }}
            className="px-5 py-2 sm:px-6 sm:py-2.5 rounded-full border border-[#d4a373] bg-transparent hover:bg-[#d4a373] text-[#fefdfa] hover:text-[#380116] font-playfair text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] transition-all duration-300 cursor-pointer shadow-lg hover:shadow-[0_4px_20px_rgba(212,163,115,0.4)]"
          >
            CLICK TO OPEN INVITATION
          </motion.button>
        </div>
      </div>
    </section>
  );
}
