"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function CountdownTimer() {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setMounted(true);
    const target = new Date("2027-02-10T18:00:00+05:30").getTime();

    const calc = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      };
    };

    setTimeLeft(calc());
    const id = setInterval(() => setTimeLeft(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  const units = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINUTES", value: timeLeft.minutes },
    { label: "SECONDS", value: timeLeft.seconds },
  ];

  return (
    <section className="relative w-full bg-[#380116] text-[#fefdfa] py-20 md:py-28 px-4 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center"
      >
        <p className="font-playfair uppercase tracking-[0.2em] text-sm md:text-base text-[#fefdfa] mb-8">
          THE COUNTDOWN IS ON!
        </p>

        <div className="flex items-start justify-center gap-2 sm:gap-4 md:gap-6">
          {units.map((u, i) => (
            <React.Fragment key={u.label}>
              {i > 0 && (
                <span className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#d4a373] mt-1 select-none">
                  :
                </span>
              )}
              <div className="flex flex-col items-center min-w-[60px] sm:min-w-[80px]">
                <span className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl countdown-digit text-[#fefdfa]">
                  {mounted ? pad(u.value) : "--"}
                </span>
                <span className="font-inter text-[10px] sm:text-xs uppercase tracking-[0.15em] text-[#fefdfa]/60 mt-2">
                  {u.label}
                </span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
