"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { DECOR, COUPLE, photo } from "../data/assets";

interface RSVPSectionProps {
  onOpenLoveStory: () => void;
}

export default function RSVPSection({ onOpenLoveStory }: RSVPSectionProps) {
  const [isRsvpModalOpen, setIsRsvpModalOpen] = useState(false);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    attending: "yes",
    guests: "1",
    message: "",
  });

  const handleRsvpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(false);

    try {
      const body = new URLSearchParams({
        "form-name": "rsvp",
        name: formData.name,
        attending: formData.attending,
        guests: formData.guests,
        message: formData.message,
      });

      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (!res.ok) throw new Error("Submission failed");

      setRsvpSubmitted(true);
      setTimeout(() => {
        setRsvpSubmitted(false);
        setIsRsvpModalOpen(false);
        setFormData({ name: "", attending: "yes", guests: "1", message: "" });
      }, 3000);
    } catch {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative w-full overflow-hidden bg-[#380116] text-[#fefdfa] py-16 sm:py-20 md:py-24 select-none"
    >
      {/* Subtle Ambient Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,163,115,0.06)_0%,transparent_70%)] pointer-events-none z-0" />
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#d4a373_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none z-0" />

      {/* Controlled Relative Container */}
      <div className="relative mx-auto w-full max-w-6xl min-h-[700px] md:min-h-[600px] lg:min-h-[640px] px-4 sm:px-6 z-10">

        {/* ----------------------------------------------------------------- */}
        {/* 1. LEFT: RSVP Card Collage Unit                                   */}
        {/* ----------------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative md:absolute md:left-2 lg:left-6 md:top-8 w-full max-w-[340px] sm:max-w-[400px] md:max-w-[440px] mx-auto md:mx-0 z-20 mb-12 md:mb-0"
        >
          {/* Card Frame with Envelope Background Graphic */}
          <div className="relative w-full aspect-[4/3] drop-shadow-2xl">
            {/* Background Graphic: DECOR.envelope */}
            <div className="absolute inset-0 pointer-events-none">
              <Image
                src={DECOR.envelope}
                alt="RSVP Envelope"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 380px, 440px"
                priority
              />
            </div>

            {/* Inset Parchment Invitation Card */}
            <div className="absolute inset-[11%] sm:inset-[12%] bg-[#fffcf9] rounded-sm shadow-lg border border-[#d4a373]/50 flex flex-col items-center justify-center p-4 sm:p-6 text-center text-[#380116] z-10 transition-transform duration-300 hover:scale-[1.01]">
              {/* Inner Decorative Framing */}
              <div className="absolute inset-2 border border-[#d4a373]/30 pointer-events-none" />

              <span className="font-playfair text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-[#8c6239] font-semibold mb-1">
                You Are Cordially Invited
              </span>

              <h2 className="font-script text-4xl sm:text-5xl md:text-6xl text-[#380116] leading-none my-1 drop-shadow-xs">
                Kindly RSVP
              </h2>

              <p className="font-inter text-[10px] sm:text-xs text-[#6e2b39] max-w-[230px] mt-1 mb-3 font-normal leading-relaxed">
                Please celebrate with {COUPLE.bride} &amp; {COUPLE.groom} on February 10, 2027
              </p>

              {/* 'CLICK HERE' Action Button */}
              <button
                type="button"
                onClick={() => setIsRsvpModalOpen(true)}
                className="relative z-20 inline-flex items-center gap-1.5 px-5 sm:px-6 py-2 bg-[#380116] text-[#fefdfa] font-inter text-[10px] sm:text-xs font-semibold tracking-widest uppercase rounded-sm shadow hover:bg-[#d4a373] hover:text-[#380116] transition-all duration-300 hover:shadow-lg active:scale-95 cursor-pointer"
              >
                <span>CLICK HERE</span>
                <span className="text-xs">→</span>
              </button>
            </div>

            {/* Wax Seal: Positioned near bottom-right corner */}
            <motion.div
              whileHover={{ scale: 1.1, rotate: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
              onClick={() => setIsRsvpModalOpen(true)}
              className="absolute -bottom-4 right-1 sm:right-4 w-16 h-16 sm:w-20 sm:h-20 z-30 cursor-pointer drop-shadow-xl"
              title="Click to RSVP"
            >
              <div className="relative w-full h-full">
                <Image
                  src={DECOR.seal}
                  alt="Wax Seal"
                  fill
                  className="object-contain"
                  sizes="80px"
                />
              </div>
            </motion.div>

            {/* Lock & Key: Positioned nearby */}
            <motion.div
              initial={{ rotate: -12 }}
              whileHover={{ rotate: 0, scale: 1.08 }}
              transition={{ duration: 0.3 }}
              className="absolute -bottom-5 -left-3 sm:-left-5 w-16 h-16 sm:w-20 sm:h-20 z-30 pointer-events-none drop-shadow-lg"
            >
              <div className="relative w-full h-full">
                <Image
                  src={DECOR.lockKey}
                  alt="Lock and Key"
                  fill
                  className="object-contain"
                  sizes="80px"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* ----------------------------------------------------------------- */}
        {/* 2. RIGHT-TOP: 3 Scattered Polaroid Photos                         */}
        {/* ----------------------------------------------------------------- */}
        <div className="relative md:absolute md:right-2 lg:right-6 md:top-2 w-full max-w-[340px] sm:max-w-[420px] md:max-w-[460px] h-[250px] sm:h-[280px] md:h-[300px] mx-auto md:mx-0 z-20 mb-12 md:mb-0">
          {/* Photo 1: photo(7) — rotated -6deg */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, rotate: -12 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.07, rotate: -2, zIndex: 35 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="absolute top-2 left-2 sm:left-4 w-[125px] sm:w-[155px] md:w-[170px] bg-white p-2 pb-5 sm:pb-6 shadow-xl rounded-xs z-10 transition-shadow duration-300 hover:shadow-2xl cursor-pointer"
            style={{ transform: "rotate(-6deg)" }}
          >
            <div className="relative w-full aspect-[4/5] bg-stone-200 overflow-hidden shadow-inner">
              <Image
                src={photo(7)}
                alt="Cherished Moment 1"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 130px, 170px"
              />
            </div>
            <p className="font-script text-stone-800 text-center text-sm sm:text-base mt-1.5 select-none leading-none">
              Together
            </p>
          </motion.div>

          {/* Photo 2: photo(8) — rotated 3deg, overlapping */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, rotate: 10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 3 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.08, rotate: 0, zIndex: 35 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute top-6 left-[28%] sm:left-[30%] w-[135px] sm:w-[165px] md:w-[180px] bg-white p-2 pb-5 sm:pb-6 shadow-2xl rounded-xs z-20 transition-shadow duration-300 hover:shadow-2xl cursor-pointer"
            style={{ transform: "rotate(3deg)" }}
          >
            <div className="relative w-full aspect-[4/5] bg-stone-200 overflow-hidden shadow-inner">
              <Image
                src={photo(8)}
                alt="Cherished Moment 2"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 140px, 180px"
              />
            </div>
            <p className="font-script text-stone-800 text-center text-sm sm:text-base mt-1.5 select-none leading-none">
              Forever
            </p>
          </motion.div>

          {/* Photo 3: photo(9) — rotated -2deg, overlapping */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, rotate: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.07, rotate: 1, zIndex: 35 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="absolute top-1 right-2 sm:right-4 w-[125px] sm:w-[155px] md:w-[170px] bg-white p-2 pb-5 sm:pb-6 shadow-xl rounded-xs z-15 transition-shadow duration-300 hover:shadow-2xl cursor-pointer"
            style={{ transform: "rotate(-2deg)" }}
          >
            <div className="relative w-full aspect-[4/5] bg-stone-200 overflow-hidden shadow-inner">
              <Image
                src={photo(9)}
                alt="Cherished Moment 3"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 130px, 170px"
              />
            </div>
            <p className="font-script text-stone-800 text-center text-sm sm:text-base mt-1.5 select-none leading-none">
              Always
            </p>
          </motion.div>
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* 3. RIGHT-BOTTOM: Purple Heart with 'Our Love Story' & Link         */}
        {/* ----------------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.92 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
          className="relative md:absolute md:right-8 lg:right-16 md:bottom-12 w-full max-w-[280px] sm:max-w-[320px] mx-auto md:mx-0 z-20 flex flex-col items-center justify-center text-center group"
        >
          {/* Heart Graphic with Nested Typography */}
          <div className="relative w-[210px] sm:w-[240px] md:w-[260px] aspect-square flex items-center justify-center drop-shadow-2xl">
            <div className="absolute inset-0 transform group-hover:scale-105 transition-transform duration-500">
              <Image
                src={DECOR.purpleHeart}
                alt="Our Love Story Heart"
                fill
                className="object-contain"
                sizes="(max-width: 640px) 210px, 260px"
              />
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center px-4 pt-2">
              <span className="font-inter text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[#d4a373] font-semibold drop-shadow">
                HOW WE MET
              </span>
              <h3 className="font-script text-3xl sm:text-4xl md:text-5xl text-[#fefdfa] drop-shadow-lg leading-tight mt-0.5 group-hover:text-[#ffd6a5] transition-colors">
                Our Love Story
              </h3>
              <span className="text-[#d4a373] text-xs mt-1">❦</span>
            </div>
          </div>

          {/* 'CLICK HERE' Button to open Love Story */}
          <motion.button
            type="button"
            onClick={onOpenLoveStory}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="mt-3 inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#d4a373]/80 bg-[#380116]/90 backdrop-blur-xs text-[#fefdfa] hover:bg-[#d4a373] hover:text-[#380116] transition-all duration-300 shadow-md hover:shadow-lg font-inter text-xs uppercase tracking-[0.2em] font-bold cursor-pointer"
          >
            <span>CLICK HERE</span>
            <svg
              className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </motion.button>
        </motion.div>

        {/* ----------------------------------------------------------------- */}
        {/* 4. BOTTOM: Satin Ribbon & Corner Flowers                          */}
        {/* ----------------------------------------------------------------- */}
        {/* Satin Ribbon spanning along the bottom */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute -bottom-8 sm:-bottom-12 md:-bottom-14 left-0 right-0 h-32 sm:h-40 md:h-48 pointer-events-none z-10"
        >
          <div className="relative w-full h-full drop-shadow-xl">
            <Image
              src={DECOR.satinRibbon}
              alt="Satin Ribbon Border"
              fill
              className="object-cover sm:object-contain object-bottom"
            />
          </div>
        </motion.div>

        {/* Flower 4 in bottom-right corner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 15 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute -bottom-10 -right-8 sm:-bottom-12 sm:-right-10 w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 pointer-events-none z-25"
        >
          <div className="relative w-full h-full drop-shadow-2xl">
            <Image
              src={DECOR.flower4}
              alt="Floral Corner Decoration"
              fill
              className="object-contain"
            />
          </div>
        </motion.div>

        {/* Flower 4 in bottom-left corner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute -bottom-10 -left-8 sm:-bottom-12 sm:-left-10 w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 pointer-events-none z-25 -scale-x-100"
        >
          <div className="relative w-full h-full drop-shadow-2xl">
            <Image
              src={DECOR.flower4}
              alt="Floral Corner Decoration"
              fill
              className="object-contain"
            />
          </div>
        </motion.div>
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* Interactive RSVP Modal Dialog                                     */}
      {/* ----------------------------------------------------------------- */}
      <AnimatePresence>
        {isRsvpModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsRsvpModalOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-lg bg-[#fffcf9] text-[#380116] rounded-sm p-6 sm:p-8 shadow-2xl border-2 border-[#d4a373] z-10"
            >
              <button
                type="button"
                onClick={() => setIsRsvpModalOpen(false)}
                className="absolute top-4 right-4 text-stone-400 hover:text-[#380116] text-xl font-bold p-1 cursor-pointer transition-colors"
                aria-label="Close dialog"
              >
                ✕
              </button>

              <div className="text-center mb-6">
                <span className="font-playfair text-xs tracking-[0.25em] text-[#8c6239] uppercase font-semibold">
                  Celebrate With Us
                </span>
                <h3 className="font-script text-4xl sm:text-5xl text-[#380116] mt-1">
                  RSVP Confirmation
                </h3>
                <p className="font-inter text-xs sm:text-sm text-stone-600 mt-1">
                  {COUPLE.full}&apos;s Wedding — February 10, 2027
                </p>
              </div>

              {rsvpSubmitted ? (
                <div className="py-10 text-center space-y-3">
                  <div className="w-16 h-16 mx-auto bg-[#380116] text-[#d4a373] rounded-full flex items-center justify-center text-3xl shadow-md">
                    ✓
                  </div>
                  <h4 className="font-playfair text-2xl text-[#380116]">Thank You!</h4>
                  <p className="font-inter text-sm text-stone-600">
                    Your response has been lovingly recorded. We look forward to celebrating together!
                  </p>
                </div>
              ) : (
                <form
                  name="rsvp"
                  method="POST"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                  onSubmit={handleRsvpSubmit}
                  className="space-y-4 font-inter"
                >
                  <input type="hidden" name="form-name" value="rsvp" />
                  <input type="hidden" name="bot-field" />
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#380116] font-semibold mb-1">
                      Full Name(s) *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Aarti & Rajesh Patel"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm bg-white border border-[#d4a373]/60 rounded-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:border-[#380116] focus:ring-1 focus:ring-[#380116]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#380116] font-semibold mb-1">
                        Will You Attend? *
                      </label>
                      <select
                        name="attending"
                        value={formData.attending}
                        onChange={(e) => setFormData({ ...formData, attending: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm bg-white border border-[#d4a373]/60 rounded-xs text-stone-800 focus:outline-none focus:border-[#380116] focus:ring-1 focus:ring-[#380116]"
                      >
                        <option value="yes">Joyfully Accept</option>
                        <option value="no">Regretfully Decline</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#380116] font-semibold mb-1">
                        Number of Guests
                      </label>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm bg-white border border-[#d4a373]/60 rounded-xs text-stone-800 focus:outline-none focus:border-[#380116] focus:ring-1 focus:ring-[#380116]"
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4+ Guests</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#380116] font-semibold mb-1">
                      Warm Wishes or Dietary Notes
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Share a message with the couple..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm bg-white border border-[#d4a373]/60 rounded-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:border-[#380116] focus:ring-1 focus:ring-[#380116] resize-none"
                    />
                  </div>

                  {submitError && (
                    <p className="text-red-600 text-xs text-center font-medium">
                      Something went wrong. Please try again or contact us directly.
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 bg-[#380116] hover:bg-[#2a0110] text-[#fefdfa] font-inter text-xs uppercase tracking-[0.2em] font-semibold rounded-xs shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? "Sending..." : "Send RSVP"}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
