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
      className="relative w-full min-h-screen bg-[#380116] text-[#fefdfa] flex flex-col justify-between items-center py-10 md:py-14 px-4 overflow-hidden select-none"
    >
      {/* Top-Left Corner Flower Decoration */}
      <motion.div
        initial={{ opacity: 0, x: -30, y: -30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="absolute -top-4 -left-4 md:-top-6 md:-left-6 w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 pointer-events-none z-10"
      >
        <Image
          src={DECOR.flower1}
          alt=""
          fill
          priority
          className="object-contain"
          sizes="(max-width: 768px) 144px, 176px"
        />
      </motion.div>

      {/* Top-Right Corner Flower Decoration (Mirrored) */}
      <motion.div
        initial={{ opacity: 0, x: 30, y: -30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="absolute -top-4 -right-4 md:-top-6 md:-right-6 w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 pointer-events-none z-10"
      >
        <Image
          src={DECOR.flower2}
          alt=""
          fill
          priority
          className="object-contain"
          sizes="(max-width: 768px) 144px, 176px"
        />
      </motion.div>

      {/* Main Content Area */}
      <div className="relative z-20 flex flex-col items-center w-full max-w-4xl my-auto">
        {/* Announcing Header */}
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-playfair uppercase tracking-[0.35em] text-xs md:text-sm text-[#fefdfa] mb-2 text-center"
        >
          WE ARE GETTING MARRIED!
        </motion.p>

        {/* Couple Names */}
        <motion.h1
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-script text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#d4a373] mb-6 sm:mb-8 md:mb-10 text-center leading-tight drop-shadow-sm"
        >
          {COUPLE.full}
        </motion.h1>

        {/* Central Artwork Container (Envelope, Ornate Frame & Sliding Polaroid) */}
        <div className="relative w-[320px] sm:w-[400px] md:w-[480px] aspect-[0.75/1]">
          {/* Layer 1 (z-10): Cream envelope paper filling most of the container */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="absolute top-[12%] left-[10%] w-[80%] h-[72%] z-10 pointer-events-none"
          >
            <Image
              src={DECOR.envelopePaper}
              alt="Envelope Paper"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 320px, 400px"
            />
          </motion.div>

          {/* Layer 3 (z-15): Polaroid-style photo with handwritten date */}
          <motion.div
            initial={{ y: "-40%", opacity: 0, scale: 0.88 }}
            animate={{ y: "0%", opacity: 1, scale: 1 }}
            transition={{
              delay: 0.8,
              duration: 1.2,
              type: "spring",
              stiffness: 60,
              damping: 14,
            }}
            className="absolute top-[6%] left-[15%] w-[70%] z-15"
          >
            <div className="bg-white p-2.5 sm:p-3 pb-8 sm:pb-10 shadow-2xl transform rotate-3 rounded-[2px]">
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-stone-100">
                <Image
                  src={photo(1)}
                  alt={COUPLE.full}
                  fill
                  priority
                  className="object-cover brightness-150 contrast-110 saturate-110"
                  sizes="(max-width: 768px) 280px, 360px"
                />
              </div>
              {/* Handwritten Wedding Date */}
              <p className="text-center font-script text-stone-800 text-xl sm:text-2xl mt-2.5 select-none tracking-wide">
                10.02.2027
              </p>
            </div>
          </motion.div>

          {/* Layer 2 (z-20): Silver/gold ornate frame covering the full container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute inset-0 z-20 pointer-events-none"
          >
            <Image
              src={DECOR.ornateFrame}
              alt="Ornate Frame"
              fill
              priority
              className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
              sizes="(max-width: 768px) 400px, 480px"
            />
          </motion.div>
        </div>

        {/* Small Heart Locket Decoration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-6 md:mt-8 relative w-14 h-14"
        >
          <Image
            src={DECOR.heartLocket}
            alt="Heart Locket"
            fill
            className="object-contain drop-shadow"
            sizes="56px"
          />
        </motion.div>

        {/* Typewriter decorative asset (client-supplied) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3, duration: 0.7 }}
          className="mt-4 relative w-[80px] h-[60px] sm:w-[100px] sm:h-[75px] opacity-80"
        >
          <Image
            src={DECOR.typewriter}
            alt="Typewriter"
            fill
            className="object-contain drop-shadow-lg"
            sizes="100px"
          />
        </motion.div>

        {/* Open Invitation Button */}
        <motion.button
          type="button"
          onClick={onOpenInvitation}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="mt-5 px-6 py-2.5 rounded-full border border-[#d4a373] bg-transparent hover:bg-[#d4a373] text-[#fefdfa] hover:text-[#380116] font-playfair text-xs md:text-sm uppercase tracking-[0.25em] transition-all duration-300 cursor-pointer shadow-lg hover:shadow-[0_4px_20px_rgba(212,163,115,0.4)]"
        >
          CLICK TO OPEN INVITATION
        </motion.button>
      </div>

    </section>
  );
}
