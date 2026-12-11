"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { WORKS, TIER_ORDER, PRICE_RANGE } from "@/lib/works";
import { Reveal } from "./motion";
import Lightbox from "./Lightbox";

export default function WorkExamples() {
  const { t } = useLang();
  const [box, setBox] = useState({ open: false, key: null, index: 0 });

  const activeImages = box.key ? WORKS[box.key].images : [];
  const openBox = (key, index = 0) => setBox({ open: true, key, index });

  return (
    <section id="examples" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs tracking-[0.35em] uppercase text-gold-deep">
            {t.examples.kicker}
          </span>
          <h2 className="display text-[clamp(2rem,5vw,3.5rem)] font-light text-ink mt-3">
            {t.examples.title}
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-7 lg:gap-9">
          {TIER_ORDER.map((key, i) => (
            <ExampleCard
              key={key}
              tierKey={key}
              name={t.examples.tiers[key].name}
              desc={t.examples.tiers[key].desc}
              range={PRICE_RANGE[key]}
              count={WORKS[key].images.length}
              cover={WORKS[key].cover}
              t={t}
              onOpen={() => openBox(key)}
              delay={i * 0.12}
            />
          ))}
        </div>
      </div>

      <Lightbox
        images={activeImages}
        open={box.open}
        index={box.index}
        onClose={() => setBox((b) => ({ ...b, open: false }))}
        onIndex={(i) => setBox((b) => ({ ...b, index: i }))}
      />
    </section>
  );
}

function ExampleCard({ tierKey, name, desc, range, count, cover, t, onOpen, delay }) {
  const premium = tierKey === "premium";
  return (
    <Reveal delay={delay} y={60}>
      <motion.div
        whileHover={{ y: -10 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`group relative gold-frame p-5 sm:p-6 bg-paper h-full flex flex-col ${
          premium ? "shadow-soft" : ""
        }`}
      >
        {premium && (
          <span className="absolute -top-3 right-6 z-10 bg-navy text-gold text-[10px] tracking-[0.25em] uppercase px-4 py-1.5">
            Premium
          </span>
        )}

        {/* Cover — click to flip */}
        <button
          onClick={onOpen}
          className="relative block w-full aspect-[4/3] overflow-hidden bg-white"
        >
          <Image
            src={cover.thumb}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, 32vw"
            className="object-contain p-2 transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/25 transition-colors duration-500 flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400 bg-paper/95 text-navy text-sm tracking-wide px-6 py-3">
              {t.examples.view} →
            </span>
          </div>
          <span className="absolute bottom-3 right-3 bg-navy/80 text-paper text-[11px] px-2.5 py-1 tracking-wide">
            {count} {t.examples.pages}
          </span>
        </button>

        <div className="mt-6">
          <h3 className="display text-2xl sm:text-3xl text-ink">{name}</h3>
          <p className="mt-2 text-sm text-ink-soft/70 leading-relaxed">{desc}</p>
        </div>

        <div className="mt-auto pt-5 border-t border-gold/25 flex items-baseline justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="display text-2xl sm:text-3xl text-gradient-gold font-medium whitespace-nowrap">
              {range}
            </span>
            <span className="text-[11px] tracking-widest uppercase text-ink-soft/60">
              {t.examples.perM2}
            </span>
          </div>
          <button
            onClick={onOpen}
            className="text-sm text-navy border-b border-gold hover:border-navy transition-colors pb-0.5 shrink-0"
          >
            {t.examples.view}
          </button>
        </div>
      </motion.div>
    </Reveal>
  );
}
