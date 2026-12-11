"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { PROJECTS } from "@/lib/portfolio";
import Lightbox from "./Lightbox";

export default function Portfolio() {
  const { t } = useLang();
  const [openSlug, setOpenSlug] = useState(null);
  const [box, setBox] = useState({ open: false, index: 0 });

  const project = PROJECTS.find((p) => p.slug === openSlug) || null;

  useEffect(() => {
    document.body.style.overflow = openSlug ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [openSlug]);

  return (
    <section className="relative pt-32 pb-24 overflow-hidden">
      {/* floating geometry */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[12%] right-[7%] w-56 h-56 gold-frame rotate-12 floaty opacity-50" />
        <div className="absolute bottom-[18%] left-[5%] w-32 h-32 border border-gold/40 rounded-full floaty-slow" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16 sm:mb-24"
        >
          <span className="text-xs tracking-[0.35em] uppercase text-gold-deep">{t.works.kicker}</span>
          <h1 className="display text-[clamp(2.5rem,7vw,5rem)] font-light text-ink mt-3">{t.works.title}</h1>
          <p className="mt-4 text-ink-soft/75">{t.works.intro}</p>
        </motion.div>

        <div className="flex flex-col gap-20 sm:gap-32">
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.slug} project={p} index={i} t={t} onOpen={() => setOpenSlug(p.slug)} />
          ))}
        </div>
      </div>

      {/* Immersive project overlay */}
      <AnimatePresence>
        {project && (
          <ProjectOverlay
            project={project}
            t={t}
            onClose={() => setOpenSlug(null)}
            onPhoto={(index) => setBox({ open: true, index })}
          />
        )}
      </AnimatePresence>

      {/* Shared lightbox */}
      <Lightbox
        images={project ? project.images : []}
        open={box.open}
        index={box.index}
        onClose={() => setBox((b) => ({ ...b, open: false }))}
        onIndex={(i) => setBox((b) => ({ ...b, index: i }))}
      />
    </section>
  );
}

/* ---- Landing row: a spreading photo cluster + big title ---- */
function ProjectRow({ project, index, t, onOpen }) {
  const flip = index % 2 === 1; // alternate: cluster left / right
  const cover = project.images.slice(0, 3);
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="group grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
    >
      {/* Cluster of frames that spread on hover */}
      <button
        onClick={onOpen}
        aria-label={project.name}
        className={`relative block h-[340px] sm:h-[460px] w-full cursor-pointer ${flip ? "lg:order-2" : ""}`}
      >
        {cover[2] && (
          <Frame
            src={cover[2].thumb}
            className="absolute left-[12%] top-[14%] w-[46%] h-[62%] rotate-[-8deg] z-10
                       transition-transform duration-700 ease-out
                       group-hover:-translate-x-6 group-hover:-translate-y-3 group-hover:rotate-[-13deg]"
          />
        )}
        {cover[1] && (
          <Frame
            src={cover[1].thumb}
            className="absolute right-[10%] bottom-[8%] w-[48%] h-[60%] rotate-[7deg] z-20
                       transition-transform duration-700 ease-out
                       group-hover:translate-x-6 group-hover:translate-y-3 group-hover:rotate-[12deg]"
          />
        )}
        <Frame
          src={cover[0].thumb}
          big
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[56%] h-[72%] z-30
                     shadow-lift transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {/* number badge */}
        <span className="absolute -top-3 left-0 display text-[5rem] leading-none text-gold/25 select-none z-0">
          {num}
        </span>
      </button>

      {/* Text side */}
      <div className={flip ? "lg:order-1 lg:text-right" : ""}>
        <span className="text-xs tracking-[0.35em] uppercase text-gold-deep">
          {num} — {project.images.length} {t.works.photos}
        </span>
        <h2 className="display text-[clamp(2.2rem,5vw,4rem)] font-light text-ink leading-[1.02] mt-3">
          {project.name}
        </h2>
        <div className={`gold-line max-w-[220px] my-6 ${flip ? "lg:ml-auto" : ""}`} />
        <button
          onClick={onOpen}
          className="group/btn inline-flex items-center gap-3 text-sm tracking-wide text-navy"
        >
          <span className="border-b border-gold group-hover/btn:border-navy transition-colors pb-1">
            {t.works.open}
          </span>
          <span className="transition-transform group-hover/btn:translate-x-1">→</span>
        </button>
        <p className="mt-4 text-xs text-ink-soft/45">{t.works.hint}</p>
      </div>
    </motion.div>
  );
}

function Frame({ src, className = "" }) {
  return (
    // inline position:absolute overrides .gold-frame's `position: relative`
    // (a plain class that otherwise beats Tailwind's `absolute` utility in v4)
    <span
      className={`block bg-white gold-frame overflow-hidden ${className}`}
      style={{ position: "absolute" }}
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        className="w-full h-full object-cover"
        style={{ padding: "5px" }}
      />
    </span>
  );
}

/* ---- Immersive full-screen mosaic ---- */
function ProjectOverlay({ project, t, onClose, onPhoto }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[90] bg-paper overflow-y-auto"
    >
      {/* sticky header */}
      <div className="sticky top-0 z-10 bg-paper/85 backdrop-blur-md border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 flex items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 text-sm tracking-wide text-navy hover:text-gold transition-colors"
          >
            <span className="text-lg">←</span> {t.works.backAll}
          </button>
          <div className="text-right">
            <h2 className="display text-2xl sm:text-3xl text-ink leading-none">{project.name}</h2>
            <span className="text-[11px] tracking-[0.25em] uppercase text-gold-deep">
              {project.images.length} {t.works.photos}
            </span>
          </div>
        </div>
      </div>

      {/* varied-size masonry mosaic */}
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-10">
        <div className="[column-fill:_balance] columns-2 md:columns-3 xl:columns-4 gap-3 sm:gap-4">
          {project.images.map((img, i) => (
            <motion.button
              key={img.full}
              onClick={() => onPhoto(i)}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: (i % 14) * 0.045, ease: [0.22, 1, 0.36, 1] }}
              className="group mb-3 sm:mb-4 block w-full break-inside-avoid relative overflow-hidden gold-frame bg-white"
            >
              <img
                src={img.thumb}
                alt={`${project.name} ${i + 1}`}
                loading="lazy"
                className="w-full h-auto block p-[5px] transition-transform duration-700 group-hover:scale-[1.04]"
                style={{ aspectRatio: `${img.w} / ${img.h}` }}
              />
              <span className="pointer-events-none absolute inset-[5px] bg-navy/0 group-hover:bg-navy/15 transition-colors duration-400 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 w-10 h-10 rounded-full bg-paper/90 text-navy flex items-center justify-center text-lg">
                  ⤢
                </span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
