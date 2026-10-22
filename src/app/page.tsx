"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LandingPage from "./components/LandingPage";
import HeroSection from "./components/HeroSection";
import InvitationSection from "./components/InvitationSection";
import DetailsSection from "./components/DetailsSection";
import TimelineSection from "./components/TimelineSection";
import LoveStoryPage from "./components/LoveStorySection";
import RSVPSection from "./components/RSVPSection";
import CountdownTimer from "./components/CountdownTimer";
import FooterSection from "./components/FooterSection";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const [isLoveStoryOpen, setIsLoveStoryOpen] = useState(false);

  const handleOpenInvitation = () => {
    setIsInvitationOpen(true);
    // Smooth scroll to invitation after a brief delay for the reveal animation
    setTimeout(() => {
      const el = document.getElementById("invitation");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <>
      {/* Landing overlay — full-screen "Tap Anywhere" */}
      <AnimatePresence mode="wait">
        {!isOpen && <LandingPage key="landing" onOpen={() => setIsOpen(true)} />}
      </AnimatePresence>

      {/* Main wedding website (revealed when landing dismissed) */}
      <main
        className="bg-[#380116] min-h-screen w-full overflow-x-hidden"
        style={{ display: isOpen ? "block" : "none" }}
      >
        {/* 1. "We're Getting Married" — Hero with envelope reveal */}
        <HeroSection onOpenInvitation={handleOpenInvitation} />

        {/* 2–7. Rest of the website — hidden until "CLICK TO OPEN INVITATION" */}
        <AnimatePresence>
          {isInvitationOpen && (
            <motion.div
              key="invitation-content"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* 2. Invitation Collage */}
              <InvitationSection />

              {/* 3. The Details */}
              <DetailsSection />

              {/* 4. Our Timeline */}
              <TimelineSection />

              {/* 5. RSVP */}
              <RSVPSection onOpenLoveStory={() => setIsLoveStoryOpen(true)} />

              {/* 6. Countdown */}
              <CountdownTimer />

              {/* 7. Footer */}
              <FooterSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Love Story — full-page immersive experience, triggered from RSVP */}
      <LoveStoryPage
        isOpen={isLoveStoryOpen}
        onClose={() => setIsLoveStoryOpen(false)}
      />
    </>
  );
}
