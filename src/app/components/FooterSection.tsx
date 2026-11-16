"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { DECOR, COUPLE, photo } from "../data/assets";

export default function FooterSection() {
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("married");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#380116] text-[#fefdfa] overflow-hidden relative selection:bg-[#d4a373]/30">
      {/* ── 1. Transition Image (Expanded on Desktop for prominent cinematic view) ── */}
      <section className="relative w-full h-72 sm:h-80 md:h-[540px] lg:h-[620px] flex flex-col items-center justify-between overflow-hidden">
        <div className="absolute inset-0 bg-gray-800 z-0">
          <Image
            src={photo(6)}
            alt={`${COUPLE.full} - Celebration`}
            fill
            sizes="100vw"
            className="object-cover [object-position:center_15%] md:[object-position:center_20%] brightness-[0.88]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#380116] via-black/25 to-[#380116] md:bg-[linear-gradient(to_bottom,#380116_0%,rgba(56,1,22,0.6)_5%,transparent_18%,transparent_80%,rgba(56,1,22,0.85)_93%,#380116_100%)] z-10" />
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

        <div className="relative z-20 w-full h-12 md:h-20 lg:h-24 bg-gradient-to-t from-[#380116] to-transparent pointer-events-none" />
      </section>

      {/* ── Main Footer Content ── */}
      <div className="max-w-4xl mx-auto px-6 py-16 sm:py-20 md:py-24 flex flex-col items-center text-center relative z-20">
        {/* Official Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          style={{ willChange: "transform, opacity" }}
          className="relative my-8 sm:my-10 flex items-center justify-center select-none"
        >
          <div className="absolute w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-[#d4a373]/10 blur-3xl pointer-events-none" />
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 drop-shadow-[0_6px_24px_rgba(0,0,0,0.5)]">
            <Image
              src={DECOR.logo}
              alt={COUPLE.full}
              fill
              className="object-contain"
              sizes="(max-width: 640px) 144px, (max-width: 768px) 176px, 208px"
            />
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
            href="mailto:bb.weddingdiaries@gmail.com"
            className="font-inter font-medium text-sm sm:text-base text-[#d4a373] hover:text-[#e8c9a0] underline underline-offset-4 decoration-[#d4a373]/60 transition-colors"
          >
            bb.weddingdiaries@gmail.com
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
          <span className="font-script text-4xl sm:text-5xl md:text-6xl text-[#d4a373] py-1 tracking-wide drop-shadow-[0_2px_12px_rgba(212,163,115,0.4)]">
            {COUPLE.brideFamily} · {COUPLE.groomFamily}
          </span>
        </motion.div>

        {/* 7. Go Back */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mb-8"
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

        {/* Finishing star divider concluding the website */}
        <div className="flex items-center justify-center gap-3 text-[#d4a373] w-full max-w-xs mt-2 mb-2 select-none">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#d4a373]" />
          <svg className="w-4 h-4 text-[#d4a373] drop-shadow-[0_0_8px_rgba(212,163,115,0.5)]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
          </svg>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#d4a373]" />
        </div>

        {/* Creator / Developer Credit & Inquiries */}
        <div className="mt-8 pt-6 pb-4 border-t border-[#d4a373]/15 w-full flex flex-col items-center text-center select-none">
          <p className="font-inter text-xs text-[#fefdfa]/75 tracking-wider">
            Designed &amp; Developed with ❤️ by <span className="text-[#fefdfa] font-medium">Deep Vaviya</span>
          </p>
          <p className="font-inter text-[11px] sm:text-xs text-[#fefdfa]/55 mt-1.5">
            Looking for a custom website for your brand, business, or event?{" "}
            <a
              href="mailto:deepvaviya16@gmail.com?subject=Website%20Design%20%26%20Development%20Inquiry"
              className="text-[#d4a373] hover:text-[#fefdfa] underline decoration-[#d4a373]/50 hover:decoration-[#fefdfa] underline-offset-2 transition-colors font-medium ml-1"
            >
              deepvaviya16@gmail.com
            </a>
          </p>
        </div>
      </div>

    </footer>
  );
}
