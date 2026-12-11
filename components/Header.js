"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import Logo from "./Logo";

export default function Header() {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/works", label: t.nav.works },
    { href: "/contacts", label: t.nav.contacts },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-paper/85 backdrop-blur-md border-b border-gold/25 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="relative text-sm tracking-wide text-ink/80 hover:text-ink transition-colors group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}

          <LangSwitch lang={lang} setLang={setLang} />

          <Link
            href="/#calculator"
            className="gold-frame px-5 py-2.5 text-sm tracking-wide text-navy hover:bg-navy hover:text-paper transition-colors duration-300"
          >
            {t.nav.calc}
          </Link>
        </nav>

        {/* Mobile */}
        <div className="flex items-center gap-4 md:hidden">
          <LangSwitch lang={lang} setLang={setLang} />
          <button
            aria-label="menu"
            onClick={() => setOpen((v) => !v)}
            className="w-9 h-9 flex flex-col items-center justify-center gap-1.5"
          >
            <span className={`block h-px w-6 bg-ink transition-all ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`block h-px w-6 bg-ink transition-all ${open ? "opacity-0" : ""}`} />
            <span className={`block h-px w-6 bg-ink transition-all ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="md:hidden overflow-hidden bg-paper/95 backdrop-blur-md border-t border-gold/20"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-lg display text-ink"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/#calculator"
                onClick={() => setOpen(false)}
                className="gold-frame text-center px-5 py-3 text-navy mt-2"
              >
                {t.nav.calc}
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function LangSwitch({ lang, setLang }) {
  return (
    <div className="flex items-center text-xs tracking-widest">
      <button
        onClick={() => setLang("ua")}
        className={lang === "ua" ? "text-navy font-semibold" : "text-ink/40 hover:text-ink"}
      >
        UA
      </button>
      <span className="mx-1.5 text-gold">/</span>
      <button
        onClick={() => setLang("en")}
        className={lang === "en" ? "text-navy font-semibold" : "text-ink/40 hover:text-ink"}
      >
        EN
      </button>
    </div>
  );
}
