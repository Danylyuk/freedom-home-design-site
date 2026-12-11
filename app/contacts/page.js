"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLang, CONTACTS } from "@/lib/i18n";

export default function ContactsPage() {
  const { t } = useLang();

  const items = [
    { label: t.contacts.phone, value: CONTACTS.phone, href: CONTACTS.phoneHref, icon: "☏" },
    { label: t.contacts.email, value: CONTACTS.email, href: `mailto:${CONTACTS.email}`, icon: "✉" },
    { label: t.contacts.telegram, value: CONTACTS.telegram, href: CONTACTS.telegramHref, icon: "➤", ext: true },
    { label: t.contacts.instagram, value: `@${CONTACTS.instagram}`, href: CONTACTS.instagramHref, icon: "◉", ext: true },
  ];

  return (
    <section className="relative min-h-[85vh] pt-32 pb-24 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[15%] right-[6%] w-64 h-64 gold-frame rotate-6 floaty opacity-60" />
        <div className="absolute bottom-[10%] left-[5%] w-40 h-40 border border-gold/40 rounded-full floaty-slow" />
      </div>

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            className="text-xs tracking-[0.35em] uppercase text-gold-deep"
          >
            {t.contacts.kicker}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="display text-[clamp(2.3rem,6vw,4.5rem)] font-light text-ink mt-4"
          >
            {t.contacts.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-4 text-ink-soft/75"
          >
            {t.contacts.subtitle}
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {items.map((it, i) => (
            <motion.a
              key={it.label}
              href={it.href}
              target={it.ext ? "_blank" : undefined}
              rel={it.ext ? "noopener" : undefined}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group gold-frame bg-paper p-7 flex items-center gap-5 transition-shadow hover:shadow-soft"
            >
              <span className="w-14 h-14 shrink-0 flex items-center justify-center border border-gold/40 text-gold text-xl group-hover:bg-navy group-hover:text-gold group-hover:border-navy transition-colors">
                {it.icon}
              </span>
              <span className="flex flex-col">
                <span className="text-xs tracking-[0.25em] uppercase text-gold-deep">{it.label}</span>
                <span className="display text-2xl text-ink mt-0.5">{it.value}</span>
              </span>
              <span className="ml-auto text-gold opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">→</span>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-14 gold-frame bg-navy text-paper p-10 text-center"
        >
          <h2 className="display text-3xl sm:text-4xl">{t.contacts.ctaTitle}</h2>
          <p className="mt-3 text-paper/70">{t.contacts.ctaText}</p>
          <Link
            href="/#calculator"
            className="inline-block mt-7 bg-gold text-navy px-8 py-4 text-sm tracking-wide hover:bg-gold-soft transition-colors"
          >
            {t.contacts.ctaBtn}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
