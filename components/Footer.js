"use client";

import Link from "next/link";
import { useLang, CONTACTS } from "@/lib/i18n";
import Logo from "./Logo";

export default function Footer() {
  const { t } = useLang();
  const year = 2026;

  return (
    <footer className="relative bg-navy text-paper mt-24">
      <div className="gold-line opacity-60" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <Logo dark withText />
          <p className="mt-5 text-sm text-paper/60 max-w-xs leading-relaxed">
            {t.footer.made}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs tracking-[0.3em] uppercase text-gold mb-1">
            {t.nav.home}
          </span>
          <Link href="/" className="text-sm text-paper/75 hover:text-gold transition-colors w-fit">{t.nav.home}</Link>
          <Link href="/works" className="text-sm text-paper/75 hover:text-gold transition-colors w-fit">{t.nav.works}</Link>
          <Link href="/contacts" className="text-sm text-paper/75 hover:text-gold transition-colors w-fit">{t.nav.contacts}</Link>
          <Link href="/#calculator" className="text-sm text-paper/75 hover:text-gold transition-colors w-fit">{t.nav.calc}</Link>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs tracking-[0.3em] uppercase text-gold mb-1">
            {t.contacts.title}
          </span>
          <a href={CONTACTS.phoneHref} className="text-sm text-paper/75 hover:text-gold transition-colors w-fit">{CONTACTS.phone}</a>
          <a href={`mailto:${CONTACTS.email}`} className="text-sm text-paper/75 hover:text-gold transition-colors w-fit">{CONTACTS.email}</a>
          <a href={CONTACTS.telegramHref} target="_blank" rel="noopener" className="text-sm text-paper/75 hover:text-gold transition-colors w-fit">Telegram {CONTACTS.telegram}</a>
          <a href={CONTACTS.instagramHref} target="_blank" rel="noopener" className="text-sm text-paper/75 hover:text-gold transition-colors w-fit">Instagram</a>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-paper/45">
          <span>© {year} Freedom Home Design. {t.footer.rights}.</span>
          <span className="tracking-wide text-paper/40 hover:text-gold transition-colors">
            Dev by Sparks (Dmytro Danyliuk) | AI Craft Studio
          </span>
        </div>
      </div>
    </footer>
  );
}
