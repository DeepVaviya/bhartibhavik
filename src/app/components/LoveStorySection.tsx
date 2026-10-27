'use client';

import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { DECOR, COUPLE, photo } from '../data/assets';

interface LoveStoryPageProps {
  isOpen: boolean;
  onClose: () => void;
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: 'easeOut' as const },
  }),
};

export default function LoveStoryPage({ isOpen, onClose }: LoveStoryPageProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="love-story-page"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[60] bg-[#380116] overflow-y-auto overflow-x-hidden"
        >
          {/* ── Sticky Back Button ── */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            onClick={onClose}
            className="fixed top-5 left-5 z-[70] flex items-center gap-2 px-4 py-2 rounded-full bg-[#2a0110]/80 backdrop-blur-md border border-[#d4a373]/40 text-[#fefdfa]/90 hover:text-[#d4a373] hover:border-[#d4a373] transition-all duration-300 font-inter text-xs uppercase tracking-[0.15em] font-semibold cursor-pointer shadow-lg"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </motion.button>

          {/* ══════════════════════════════════════════════════════════════
              SECTION 1 — HERO: Full-screen title with couple photo bg
              ══════════════════════════════════════════════════════════════ */}
          <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
            {/* Background photo */}
            <div className="absolute inset-0 z-0">
              <Image
                src={photo(10)}
                alt={`${COUPLE.full} together`}
                fill
                priority
                className="object-cover scale-105"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#380116]/70 via-[#380116]/50 to-[#380116]" />
            </div>

            {/* Floral corners */}
            <div className="absolute -top-4 -left-4 w-32 sm:w-44 md:w-52 h-32 sm:h-44 md:h-52 pointer-events-none opacity-50 z-10">
              <Image src={DECOR.flower1} alt="" fill className="object-contain" sizes="208px" />
            </div>
            <div className="absolute -top-4 -right-4 w-32 sm:w-44 md:w-52 h-32 sm:h-44 md:h-52 pointer-events-none opacity-50 z-10">
              <Image src={DECOR.flower2} alt="" fill className="object-contain" sizes="208px" />
            </div>

            {/* Sparkles accent */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-40 sm:w-56 h-16 sm:h-20 pointer-events-none opacity-60 z-10">
              <Image src={DECOR.sparkles} alt="" fill className="object-contain mix-blend-multiply" sizes="224px" />
            </div>

            {/* Title content */}
            <div className="relative z-20 text-center px-6">
              <motion.span
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="block font-inter text-[10px] sm:text-xs tracking-[0.3em] text-[#d4a373] uppercase font-semibold mb-3"
              >
                How We Met
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="font-script text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-[#fefdfa] leading-[0.95] drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]"
              >
                Our Love Story
              </motion.h1>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="flex items-center justify-center gap-3 mt-5"
              >
                <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent to-[#d4a373]" />
                <svg className="w-4 h-4 text-[#d4a373]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
                </svg>
                <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-l from-transparent to-[#d4a373]" />
              </motion.div>

              {/* Scroll indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="mt-12"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex flex-col items-center gap-1"
                >
                  <span className="font-inter text-[10px] tracking-[0.25em] uppercase text-[#fefdfa]/50">Scroll</span>
                  <svg className="w-4 h-4 text-[#d4a373]/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════
              SECTION 2 — Chapter 1: The Beginning
              ══════════════════════════════════════════════════════════════ */}
          <section className="relative w-full py-20 sm:py-28 md:py-32 px-4 sm:px-6 overflow-hidden">
            {/* Golden lily decoration */}
            <div className="absolute -right-4 top-8 w-20 sm:w-28 h-32 sm:h-44 pointer-events-none opacity-40 z-0">
              <Image src={DECOR.goldenLily} alt="" fill className="object-contain mix-blend-multiply" sizes="112px" />
            </div>

            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(88,0,11,0.3)_0%,_transparent_60%)] pointer-events-none" />

            <div className="relative z-10 max-w-4xl mx-auto">
              <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
                {/* Text */}
                <motion.div
                  className="flex-1 text-center lg:text-left"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <motion.span
                    custom={0}
                    variants={fadeUp}
                    className="block font-inter text-[10px] sm:text-xs tracking-[0.25em] text-[#d4a373] uppercase font-medium mb-2"
                  >
                    Chapter One
                  </motion.span>
                  <motion.h2
                    custom={0.1}
                    variants={fadeUp}
                    className="font-playfair font-bold text-xl sm:text-2xl md:text-3xl text-[#fefdfa] tracking-wide leading-snug mb-5"
                  >
                    IT ALL STARTED WITH A &ldquo;HEY!&rdquo; ❤️✨
                  </motion.h2>
                  <motion.p
                    custom={0.2}
                    variants={fadeUp}
                    className="font-inter text-sm sm:text-base md:text-lg text-[#fefdfa]/85 leading-relaxed"
                  >
                    Who knew one night of &ldquo;I wasn&apos;t even planning to go for Garba&rdquo; would turn into our very own Bollywood love story? One energetic &ldquo;HEY!&rdquo;, a few group pictures, and an Instagram text asking for photos later… picture abhi baaki thi, mere dost! 🎬❤️
                  </motion.p>
                </motion.div>

                {/* Photo */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 3 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="flex-shrink-0"
                >
                  <div className="relative w-56 h-72 sm:w-64 sm:h-80 md:w-72 md:h-96 bg-white p-2.5 pb-8 shadow-2xl rounded-sm">
                    <div className="relative w-full h-full overflow-hidden bg-stone-100">
                      <Image
                        src={photo(11)}
                        alt="Where it all began"
                        fill
                        className="object-cover"
                        sizes="288px"
                      />
                    </div>
                    <p className="text-center font-script text-stone-700 text-lg mt-2 select-none">Where it began</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════
              SECTION 3 — Chapter 2: Best Friends (reversed layout)
              ══════════════════════════════════════════════════════════════ */}
          <section className="relative w-full py-20 sm:py-28 md:py-32 px-4 sm:px-6 overflow-hidden">
            {/* Decorative heart */}
            <div className="absolute right-0 top-10 w-32 sm:w-44 h-32 sm:h-44 pointer-events-none opacity-15 z-0">
              <Image src={DECOR.heart1} alt="" fill className="object-contain" sizes="176px" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto">
              <div className="flex flex-col lg:flex-row-reverse items-center gap-10 lg:gap-16">
                {/* Text */}
                <motion.div
                  className="flex-1 text-center lg:text-right"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <motion.span
                    custom={0}
                    variants={fadeUp}
                    className="block font-inter text-[10px] sm:text-xs tracking-[0.25em] text-[#d4a373] uppercase font-medium mb-2"
                  >
                    Chapter Two
                  </motion.span>
                  <motion.h2
                    custom={0.1}
                    variants={fadeUp}
                    className="font-playfair font-bold text-xl sm:text-2xl md:text-3xl text-[#fefdfa] tracking-wide leading-snug mb-5"
                  >
                    From Strangers to Forever
                  </motion.h2>
                  <motion.p
                    custom={0.2}
                    variants={fadeUp}
                    className="font-inter text-sm sm:text-base md:text-lg text-[#fefdfa]/85 leading-relaxed"
                  >
                    From endless food dates (because love is beautiful, but food is love 😋) and movie nights to random plans and countless laughs, we went from strangers to best friends to finding our forever person.
                  </motion.p>
                </motion.div>

                {/* Photo */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: -4 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="flex-shrink-0"
                >
                  <div className="relative w-56 h-72 sm:w-64 sm:h-80 md:w-72 md:h-96 bg-white p-2.5 pb-8 shadow-2xl rounded-sm">
                    <div className="relative w-full h-full overflow-hidden bg-stone-100">
                      <Image
                        src={photo(14)}
                        alt="Best friends forever"
                        fill
                        className="object-cover"
                        sizes="288px"
                      />
                    </div>
                    <p className="text-center font-script text-stone-700 text-lg mt-2 select-none">Best friends</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════
              SECTION 4 — Full-width photo break
              ══════════════════════════════════════════════════════════════ */}
          <section className="relative w-full h-[50vh] sm:h-[60vh] overflow-hidden">
            <Image
              src={photo(15)}
              alt={`${COUPLE.full} - Our journey`}
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#380116] via-transparent to-[#380116]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-center px-6"
              >
                <p className="font-script text-4xl sm:text-5xl md:text-6xl text-[#fefdfa] drop-shadow-[0_4px_20px_rgba(0,0,0,0.7)]">
                  The universe had a plan...
                </p>
              </motion.div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════
              SECTION 5 — Chapter 3: The Big Step
              ══════════════════════════════════════════════════════════════ */}
          <section className="relative w-full py-20 sm:py-28 md:py-32 px-4 sm:px-6 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(212,163,115,0.06)_0%,_transparent_60%)] pointer-events-none" />

            {/* Decorative floral */}
            <div className="absolute -left-8 bottom-0 w-36 sm:w-48 h-72 sm:h-96 pointer-events-none opacity-25 z-0">
              <Image src={DECOR.flower4} alt="" fill className="object-contain" sizes="192px" />
            </div>

            {/* Side flowers decoration */}
            <div className="absolute -right-6 top-12 w-24 sm:w-32 h-40 sm:h-52 pointer-events-none opacity-35 z-0">
              <Image src={DECOR.sideFlowers} alt="" fill className="object-contain mix-blend-multiply" sizes="128px" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto">
              <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
                {/* Text */}
                <motion.div
                  className="flex-1 text-center lg:text-left"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <motion.span
                    custom={0}
                    variants={fadeUp}
                    className="block font-inter text-[10px] sm:text-xs tracking-[0.25em] text-[#d4a373] uppercase font-medium mb-2"
                  >
                    Chapter Three
                  </motion.span>
                  <motion.h2
                    custom={0.1}
                    variants={fadeUp}
                    className="font-playfair font-bold text-xl sm:text-2xl md:text-3xl text-[#fefdfa] tracking-wide leading-snug mb-5"
                  >
                    Our Biggest Blockbuster Yet 💍
                  </motion.h2>
                  <motion.p
                    custom={0.2}
                    variants={fadeUp}
                    className="font-inter text-sm sm:text-base md:text-lg text-[#fefdfa]/85 leading-relaxed"
                  >
                    Turns out, the universe had a better plan than we did! And now, after all the filmy romance, foodie adventures, and a little bit of madness, we&apos;re ready for our biggest blockbuster yet — MARRIAGE!
                  </motion.p>
                </motion.div>

                {/* Photo */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 2 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="flex-shrink-0"
                >
                  <div className="relative w-56 h-72 sm:w-64 sm:h-80 md:w-72 md:h-96 bg-white p-2.5 pb-8 shadow-2xl rounded-sm">
                    <div className="relative w-full h-full overflow-hidden bg-stone-100">
                      <Image
                        src={photo(12)}
                        alt="The proposal moment"
                        fill
                        className="object-cover"
                        sizes="288px"
                      />
                    </div>
                    <p className="text-center font-script text-stone-700 text-lg mt-2 select-none">Forever starts now</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════
              SECTION 6 — Photo Gallery Grid
              ══════════════════════════════════════════════════════════════ */}
          <section className="relative w-full py-16 sm:py-20 px-4 sm:px-6 overflow-hidden">
            <div className="max-w-5xl mx-auto">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="font-script text-4xl sm:text-5xl text-[#fefdfa] text-center mb-10 drop-shadow-sm"
              >
                Moments We Cherish
              </motion.h3>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                {[16, 17, 18, 19, 20, 21].map((num, idx) => (
                  <motion.div
                    key={num}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="group relative aspect-[4/5] overflow-hidden rounded-lg border border-[#d4a373]/20 shadow-lg"
                  >
                    <Image
                      src={photo(num)}
                      alt={`${COUPLE.full} - Memory ${idx + 1}`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#380116]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Center flower divider */}
          <div className="relative w-full flex justify-center py-4">
            <div className="relative w-20 sm:w-28 h-20 sm:h-28 opacity-50">
              <Image src={DECOR.centerFlower} alt="" fill className="object-contain mix-blend-multiply" sizes="112px" />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════════════
              SECTION 7 — Sign-off
              ══════════════════════════════════════════════════════════════ */}
          <section className="relative w-full py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
            {/* Bottom floral decorations */}
            <div className="absolute -bottom-6 -left-6 w-40 sm:w-52 h-40 sm:h-52 pointer-events-none opacity-40 z-0 rotate-180">
              <Image src={DECOR.flower2} alt="" fill className="object-contain" sizes="208px" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-40 sm:w-52 h-40 sm:h-52 pointer-events-none opacity-40 z-0 rotate-180">
              <Image src={DECOR.flower1} alt="" fill className="object-contain" sizes="208px" />
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="relative z-10 max-w-2xl mx-auto text-center"
            >
              <motion.p
                custom={0}
                variants={fadeUp}
                className="font-inter text-sm sm:text-base md:text-lg text-[#fefdfa]/90 leading-relaxed mb-8"
              >
                Join us as we begin our happily ever after, because every great love story deserves an even greater celebration! 🥂
              </motion.p>

              <motion.div custom={0.15} variants={fadeUp}>
                <div className="flex items-center justify-center gap-3 mb-6">
                  <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent to-[#d4a373]/60" />
                  <span className="text-[#d4a373] text-sm">❦</span>
                  <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-l from-transparent to-[#d4a373]/60" />
                </div>
              </motion.div>

              <motion.p
                custom={0.25}
                variants={fadeUp}
                className="font-inter text-base md:text-lg text-[#fefdfa]/85 italic mb-2"
              >
                With love,
              </motion.p>
              <motion.p
                custom={0.35}
                variants={fadeUp}
                className="font-script text-4xl sm:text-5xl md:text-6xl text-[#d4a373] tracking-wide"
              >
                {COUPLE.full}
              </motion.p>

              {/* Back button */}
              <motion.button
                custom={0.5}
                variants={fadeUp}
                onClick={onClose}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="mt-12 inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#d4a373] bg-transparent hover:bg-[#d4a373] text-[#fefdfa] hover:text-[#380116] font-inter text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 cursor-pointer shadow-lg"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Invitation
              </motion.button>
            </motion.div>
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
