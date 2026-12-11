"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

export default function Hero() {
  const { t } = useLang();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16">
      {/* Floating decorative geometry */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[18%] right-[8%] w-72 h-72 gold-frame rotate-12 floaty opacity-70" />
        <div className="absolute bottom-[12%] left-[6%] w-40 h-40 border border-gold/40 rounded-full floaty-slow" />
        <div className="absolute top-[30%] left-[12%] w-24 h-24 border border-navy/15 rotate-45 floaty" />
        <svg className="absolute -bottom-24 -right-24 w-[420px] h-[420px] spin-slow opacity-[0.07]" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="49" fill="none" stroke="#1b2a4a" strokeWidth="0.4" />
          <circle cx="50" cy="50" r="35" fill="none" stroke="#1b2a4a" strokeWidth="0.4" />
          <circle cx="50" cy="50" r="21" fill="none" stroke="#1b2a4a" strokeWidth="0.4" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 w-full grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-block text-xs sm:text-sm tracking-[0.35em] uppercase text-gold-deep mb-6"
          >
            {t.hero.kicker}
          </motion.span>

          <h1 className="display leading-[0.95] text-[clamp(2.8rem,8vw,6rem)] font-light text-ink">
            <Word delay={0.1}>{t.hero.title1}</Word>{" "}
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="italic text-gradient-gold inline-block"
            >
              {t.hero.titleAccent}
            </motion.span>{" "}
            <Word delay={0.5}>{t.hero.title2}</Word>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-7 max-w-md text-base sm:text-lg text-ink-soft/80 leading-relaxed"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/#calculator"
              className="group relative bg-navy text-paper px-8 py-4 text-sm tracking-wide overflow-hidden"
            >
              <span className="relative z-10">{t.hero.cta}</span>
              <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-400" />
              <span className="absolute inset-0 z-10 flex items-center justify-center text-navy opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {t.hero.cta}
              </span>
            </Link>
            <Link
              href="/#examples"
              className="px-8 py-4 text-sm tracking-wide text-navy border-b border-gold hover:border-navy transition-colors"
            >
              {t.hero.ctaWorks} →
            </Link>
          </motion.div>
        </div>

        {/* Framed hero visual */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden lg:block"
        >
          <div className="gold-frame aspect-[3/4] p-4">
            <div className="w-full h-full bg-paper-deep flex items-center justify-center overflow-hidden relative">
              <img
                src="/hero.jpg"
                alt="Freedom Home Design"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/30 to-transparent" />
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="absolute -bottom-6 -left-8 bg-paper gold-frame px-6 py-4 shadow-soft"
          >
            <span className="display text-3xl text-navy">350–1000</span>
            <span className="block text-[10px] tracking-[0.25em] uppercase text-gold-deep">
              {t.examples.perM2}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Word({ children, delay }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className="inline-block"
    >
      {children}
    </motion.span>
  );
}
