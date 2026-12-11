"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

// "Вітаємо вдома" curtain — two panels calmly part to reveal the site.
export default function SplashScreen() {
  const { lang } = useLang();
  const [phase, setPhase] = useState("hold"); // hold -> open -> gone

  useEffect(() => {
    // Plays in full on every page load.
    const t1 = setTimeout(() => setPhase("open"), 1600);
    const t2 = setTimeout(() => setPhase("gone"), 3600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const text = lang === "en" ? "Welcome home" : "Вітаємо вдома";
  const opening = phase === "open";
  const ease = [0.65, 0, 0.35, 1];

  // Lock scroll while the splash is up.
  useEffect(() => {
    if (phase !== "gone") document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [phase]);

  return (
    <AnimatePresence>
      {phase !== "gone" && (
        <motion.div
          className="fixed inset-0 z-[200] overflow-hidden pointer-events-none"
          exit={{ opacity: 0 }}
        >
          {/* Left panel */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: opening ? "-100%" : 0 }}
            transition={{ duration: 1.7, ease }}
            className="absolute top-0 left-0 h-full w-1/2 bg-navy"
          />
          {/* Right panel */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: opening ? "100%" : 0 }}
            transition={{ duration: 1.7, ease }}
            className="absolute top-0 right-0 h-full w-1/2 bg-navy"
          />

          {/* Centre wordmark — fades as the curtain parts */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{
              opacity: opening ? 0 : 1,
              y: 0,
              scale: opening ? 1.04 : 1,
            }}
            transition={{
              opacity: { duration: opening ? 0.7 : 1.1, ease: "easeInOut" },
              y: { duration: 1, ease },
              scale: { duration: 1.7, ease },
            }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-5"
          >
            <span className="w-14 h-14 gold-frame flex items-center justify-center">
              <span className="display text-2xl text-gold">F</span>
            </span>
            <span className="display text-[clamp(2.2rem,7vw,4.5rem)] font-light text-paper tracking-wide">
              {text}
            </span>
            <span className="gold-line w-40" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
