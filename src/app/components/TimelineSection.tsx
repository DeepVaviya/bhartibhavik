'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { TIMELINE, COUPLE } from '../data/assets';

export default function TimelineSection() {
  return (
    <section
      id="timeline"
      aria-label={`Wedding Day Timeline for ${COUPLE.full}`}
      className="relative w-full bg-[#380116] text-[#fefdfa] py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden select-none"
    >
      {/* Subtle background ambient overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(42,1,16,0.75)_100%)]" />
      <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(#d4a373_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="relative max-w-5xl mx-auto">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="block font-inter text-xs sm:text-sm tracking-[0.25em] text-[#d4a373] uppercase mb-2 font-medium">
            WEDDING DAY PROGRAM
          </span>
          <h2 className="font-script text-5xl sm:text-6xl md:text-7xl text-[#fefdfa] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
            Our Timeline
          </h2>

          {/* Decorative divider with diamond sparkle */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-[#d4a373]" />
            <svg
              className="w-4 h-4 text-[#d4a373] drop-shadow-sm"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
            </svg>
            <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-[#d4a373]" />
          </div>
        </motion.div>

        {/* TIMELINE CONTAINER */}
        <div className="relative w-full pb-8">
          {/* Vertical dashed line (cream/gold, 2px) down center on desktop, left-4 on mobile */}
          <div
            className="absolute top-6 bottom-6 left-4 md:left-1/2 -translate-x-1/2 w-0 border-l-2 border-dashed border-[#d4a373]/60 pointer-events-none z-0"
            aria-hidden="true"
          />

          {/* EVENTS LIST */}
          <div className="relative z-10 flex flex-col space-y-10 md:space-y-16">
            {TIMELINE.map((event, index) => {
              const isLeft = event.side === 'left';
              const delay = index * 0.1;

              return (
                <div
                  key={event.id}
                  className="relative w-full min-h-[72px] md:min-h-[84px] flex items-center md:grid md:grid-cols-2 md:gap-x-16"
                >
                  {/* Left Column (Desktop) */}
                  <div
                    className={`w-full ${
                      isLeft ? 'block' : 'hidden md:block md:invisible'
                    }`}
                  >
                    {isLeft && (
                      <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          duration: 0.6,
                          delay,
                          ease: 'easeOut',
                        }}
                        className="pl-16 md:pl-0 md:pr-10 flex items-center gap-4 md:gap-5 md:flex-row md:justify-end md:text-right group"
                      >
                        {/* Event Details: on mobile order-2, on desktop order-1 */}
                        <div className="order-2 md:order-1 flex-1 md:flex-initial">
                          <span className="block font-playfair font-bold text-base md:text-lg tracking-wider text-[#d4a373]">
                            {event.time}
                          </span>
                          <h3 className="font-playfair text-xl md:text-2xl text-[#fefdfa] mt-0.5 leading-snug">
                            {event.title}
                          </h3>
                        </div>

                        {/* Icon Container: explicit 60x60 or 70x70, rounded-xl, subtle bg-[#2a0110], gold border */}
                        <div className="order-1 md:order-2 shrink-0 relative w-[60px] h-[60px] md:w-[70px] md:h-[70px] rounded-xl overflow-hidden bg-[#2a0110] border border-[#d4a373]/50 shadow-[0_4px_20px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#d4a373]">
                          <Image
                            src={event.icon}
                            alt={event.title}
                            fill
                            sizes="(max-width: 768px) 60px, 70px"
                            className="object-contain p-1.5"
                          />
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Dot Marker on the line (w-7 h-7, gold border, cream center) */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.4, delay: delay + 0.1 }}
                      className="w-7 h-7 rounded-full bg-[#2a0110] border-2 border-[#d4a373] flex items-center justify-center shadow-[0_0_12px_rgba(212,163,115,0.6)]"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-[#fefdfa]" />
                    </motion.div>
                  </div>

                  {/* Right Column (Desktop & Mobile when !isLeft) */}
                  <div
                    className={`w-full ${
                      !isLeft ? 'block' : 'hidden md:block md:invisible'
                    }`}
                  >
                    {!isLeft && (
                      <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          duration: 0.6,
                          delay,
                          ease: 'easeOut',
                        }}
                        className="pl-16 md:pl-10 flex items-center gap-4 md:gap-5 md:justify-start md:text-left group"
                      >
                        {/* Icon Container: explicit 60x60 or 70x70, rounded-xl, subtle bg-[#2a0110], gold border */}
                        <div className="shrink-0 relative w-[60px] h-[60px] md:w-[70px] md:h-[70px] rounded-xl overflow-hidden bg-[#2a0110] border border-[#d4a373]/50 shadow-[0_4px_20px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#d4a373]">
                          <Image
                            src={event.icon}
                            alt={event.title}
                            fill
                            sizes="(max-width: 768px) 60px, 70px"
                            className="object-contain p-1.5"
                          />
                        </div>

                        {/* Event Details */}
                        <div className="flex-1">
                          <span className="block font-playfair font-bold text-base md:text-lg tracking-wider text-[#d4a373]">
                            {event.time}
                          </span>
                          <h3 className="font-playfair text-xl md:text-2xl text-[#fefdfa] mt-0.5 leading-snug">
                            {event.title}
                          </h3>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* FOOTER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-16 md:mt-24"
        >
          <p className="font-script text-2xl sm:text-3xl md:text-4xl text-[#d4a373] tracking-wide">
            Together with our families, we can&apos;t wait to celebrate with you!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
