"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

// Full-screen photo flipper — like the DeepCloud viewer.
export default function Lightbox({ images, open, index, onClose, onIndex }) {
  const [dir, setDir] = useState(0);

  const go = useCallback(
    (delta) => {
      setDir(delta);
      const next = (index + delta + images.length) % images.length;
      onIndex(next);
    },
    [index, images.length, onIndex]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] bg-navy/95 backdrop-blur-sm flex flex-col"
          onClick={onClose}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 sm:px-8 py-5 text-paper/80">
            <span className="text-sm tracking-widest">
              {index + 1} / {images.length}
            </span>
            <button
              aria-label="close"
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center border border-gold/40 hover:bg-gold hover:text-navy transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Image stage */}
          <div className="relative flex-1 flex items-center justify-center px-4 sm:px-20 overflow-hidden">
            <button
              aria-label="prev"
              onClick={(e) => { e.stopPropagation(); go(-1); }}
              className="absolute left-2 sm:left-6 z-10 w-11 h-11 sm:w-14 sm:h-14 flex items-center justify-center text-paper border border-gold/40 hover:bg-gold hover:text-navy transition-colors text-xl"
            >
              ‹
            </button>

            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir >= 0 ? 60 : -60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir >= 0 ? -60 : 60 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full h-full flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={images[index].full}
                  alt={`Проект — сторінка ${index + 1}`}
                  width={2481}
                  height={1754}
                  className="max-h-[78vh] w-auto object-contain shadow-2xl"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            <button
              aria-label="next"
              onClick={(e) => { e.stopPropagation(); go(1); }}
              className="absolute right-2 sm:right-6 z-10 w-11 h-11 sm:w-14 sm:h-14 flex items-center justify-center text-paper border border-gold/40 hover:bg-gold hover:text-navy transition-colors text-xl"
            >
              ›
            </button>
          </div>

          {/* Thumbnail strip */}
          <div
            className="flex gap-2 overflow-x-auto px-5 sm:px-8 py-4 scrollbar-none"
            onClick={(e) => e.stopPropagation()}
          >
            {images.map((img, i) => (
              <button
                key={img.thumb}
                onClick={() => { setDir(i > index ? 1 : -1); onIndex(i); }}
                className={`relative shrink-0 w-16 h-11 overflow-hidden transition-all ${
                  i === index ? "ring-2 ring-gold opacity-100" : "opacity-45 hover:opacity-80"
                }`}
              >
                <Image src={img.thumb} alt="" fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
