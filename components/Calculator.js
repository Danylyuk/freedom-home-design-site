"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { calcTotal, TIER_ORDER } from "@/lib/works";
import { Reveal } from "./motion";

const STEP_KEYS = ["type", "area", "purpose", "supervision", "wishes", "contacts"];

export default function Calculator() {
  const { t, lang } = useLang();
  const c = t.calc;

  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    type: "",
    area: "",
    purpose: "",
    supervision: null, // null | true | false
    wishes: "",
    name: "",
    phone: "",
    email: "",
  });
  const [err, setErr] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  const total = useMemo(() => calcTotal(data), [data]);

  const set = (k, v) => { setData((d) => ({ ...d, [k]: v })); setErr(""); };

  const validateStep = () => {
    const key = STEP_KEYS[step];
    if (key === "type" && !data.type) return c.errRequired;
    if (key === "area") {
      const a = parseFloat(String(data.area).replace(",", "."));
      if (!a || a <= 0 || a > 100000) return c.errArea;
    }
    if (key === "purpose" && !data.purpose) return c.errRequired;
    if (key === "supervision" && data.supervision === null) return c.errRequired;
    if (key === "contacts") {
      if (!data.name.trim()) return c.errRequired;
      if (!/^[+\d][\d\s()-]{7,}$/.test(data.phone.trim())) return c.errPhone;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) return c.errEmail;
    }
    return "";
  };

  const next = () => {
    const e = validateStep();
    if (e) return setErr(e);
    if (step < STEP_KEYS.length - 1) setStep((s) => s + 1);
    else submit();
  };
  const back = () => { setErr(""); setStep((s) => Math.max(0, s - 1)); };

  async function submit() {
    setStatus("sending");
    setErr("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, total, lang }),
      });
      if (!res.ok) throw new Error("send failed");
      setStatus("done");
    } catch {
      setStatus("error");
      setErr(c.errSend);
    }
  }

  const reset = () => {
    setData({ type: "", area: "", purpose: "", supervision: null, wishes: "", name: "", phone: "", email: "" });
    setStep(0);
    setStatus("idle");
    setErr("");
  };

  return (
    <section id="calculator" className="relative py-24 sm:py-32 bg-paper-deep/60">
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-[5%] w-32 h-32 border border-gold/30 rotate-45 floaty-slow" />
        <div className="absolute bottom-10 right-[8%] w-24 h-24 gold-frame floaty" />
      </div>

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal className="text-center mb-12">
          <span className="text-xs tracking-[0.35em] uppercase text-gold-deep">{c.kicker}</span>
          <h2 className="display text-[clamp(2rem,5vw,3.5rem)] font-light text-ink mt-3">{c.title}</h2>
          <p className="mt-4 text-ink-soft/75">{c.subtitle}</p>
        </Reveal>

        <Reveal y={50}>
          <div className="gold-frame bg-paper p-6 sm:p-10 shadow-soft">
            {status === "done" ? (
              <Result c={c} data={data} total={total} onReset={reset} />
            ) : (
              <>
                {/* Progress */}
                <div className="flex items-center gap-2 mb-8">
                  {STEP_KEYS.map((k, i) => (
                    <div key={k} className="flex-1">
                      <div className={`h-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-gold" : "bg-paper-deep"}`} />
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mb-6 gap-4">
                  <span className="text-xs tracking-[0.25em] uppercase text-gold-deep shrink-0">
                    {String(step + 1).padStart(2, "0")} / {String(STEP_KEYS.length).padStart(2, "0")}
                  </span>
                  <span className="display text-xl sm:text-2xl text-ink text-right">{c.steps[STEP_KEYS[step]]}</span>
                </div>

                <div className="min-h-[240px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <StepBody stepKey={STEP_KEYS[step]} c={c} data={data} set={set} total={total} />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {err && <p className="text-sm text-red-600 mt-4">{err}</p>}

                <div className="flex items-center justify-between mt-8 pt-6 border-t border-gold/20">
                  <button
                    onClick={back}
                    disabled={step === 0}
                    className="text-sm tracking-wide text-ink-soft disabled:opacity-0 hover:text-navy transition-colors"
                  >
                    ← {c.back}
                  </button>
                  <button
                    onClick={next}
                    disabled={status === "sending"}
                    className="group relative bg-navy text-paper px-8 py-3.5 text-sm tracking-wide overflow-hidden disabled:opacity-60"
                  >
                    <span className="relative z-10">
                      {status === "sending"
                        ? c.sending
                        : step === STEP_KEYS.length - 1
                        ? c.submit
                        : c.next}
                    </span>
                    <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    <span className="absolute inset-0 z-10 flex items-center justify-center text-navy opacity-0 group-hover:opacity-100 transition-opacity">
                      {step === STEP_KEYS.length - 1 ? c.submit : c.next}
                    </span>
                  </button>
                </div>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StepBody({ stepKey, c, data, set, total }) {
  if (stepKey === "type") {
    return (
      <div className="grid gap-3">
        {TIER_ORDER.map((key) => (
          <button
            key={key}
            onClick={() => set("type", key)}
            className={`gold-frame p-5 text-left flex items-center justify-between gap-4 transition-all duration-300 ${
              data.type === key ? "bg-navy text-paper -translate-y-0.5 shadow-soft" : "bg-paper hover:-translate-y-0.5"
            }`}
          >
            <span className="display text-xl sm:text-2xl">{c.types[key]}</span>
            <span className={`text-sm whitespace-nowrap ${data.type === key ? "text-gold-soft" : "text-gold-deep"}`}>
              {c.typeRange[key]}
            </span>
          </button>
        ))}
      </div>
    );
  }

  if (stepKey === "area") {
    return (
      <div>
        <label className="text-sm text-ink-soft/70 mb-3 block">{c.areaLabel}</label>
        <input
          type="number"
          inputMode="decimal"
          value={data.area}
          onChange={(e) => set("area", e.target.value)}
          placeholder={c.areaPlaceholder}
          autoFocus
          className="w-full bg-transparent border-b-2 border-gold/40 focus:border-gold outline-none display text-5xl text-ink py-3 transition-colors"
        />
        {total > 0 && (
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="mt-6 text-ink-soft/70"
          >
            ≈ <span className="display text-2xl text-navy">{total.toLocaleString("uk-UA")}</span> грн
          </motion.p>
        )}
      </div>
    );
  }

  if (stepKey === "purpose") {
    return (
      <div>
        <div className="grid sm:grid-cols-2 gap-3">
          {Object.entries(c.purposes).map(([key, label]) => (
            <button
              key={key}
              onClick={() => set("purpose", key)}
              className={`gold-frame p-6 text-center transition-all duration-300 ${
                data.purpose === key
                  ? "bg-navy text-paper -translate-y-0.5 shadow-soft"
                  : "bg-paper hover:-translate-y-0.5"
              }`}
            >
              <span className="display text-xl sm:text-2xl block">{label}</span>
              {key === "commercial" && (
                <span className={`text-xs mt-1.5 block ${data.purpose === key ? "text-gold-soft" : "text-gold-deep"}`}>
                  {c.commercialNote}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (stepKey === "supervision") {
    const s = c.supervision;
    return (
      <div>
        <div className="gold-frame bg-paper-deep/40 p-5 mb-6">
          <p className="text-sm text-ink-soft/80 leading-relaxed">{s.desc}</p>
          <p className="text-sm text-gold-deep mt-2 font-medium">{s.add}</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <button
            onClick={() => set("supervision", true)}
            className={`gold-frame p-5 text-center display text-xl transition-all duration-300 ${
              data.supervision === true ? "bg-navy text-paper -translate-y-0.5 shadow-soft" : "bg-paper hover:-translate-y-0.5"
            }`}
          >
            {s.yes}
          </button>
          <button
            onClick={() => set("supervision", false)}
            className={`gold-frame p-5 text-center display text-xl transition-all duration-300 ${
              data.supervision === false ? "bg-navy text-paper -translate-y-0.5 shadow-soft" : "bg-paper hover:-translate-y-0.5"
            }`}
          >
            {s.no}
          </button>
        </div>
      </div>
    );
  }

  if (stepKey === "wishes") {
    return (
      <div>
        <label className="text-sm text-ink-soft/70 mb-3 block">{c.steps.wishes}</label>
        <textarea
          value={data.wishes}
          onChange={(e) => set("wishes", e.target.value)}
          placeholder={c.wishesPlaceholder}
          rows={5}
          autoFocus
          className="w-full bg-transparent border border-gold/30 focus:border-gold outline-none p-4 text-ink resize-none transition-colors"
        />
      </div>
    );
  }

  // contacts
  return (
    <div className="space-y-5">
      <Field label={c.name} value={data.name} onChange={(v) => set("name", v)} placeholder={c.namePlaceholder} autoFocus />
      <Field label={c.phone} value={data.phone} onChange={(v) => set("phone", v)} placeholder="+380…" type="tel" />
      <Field label={c.email} value={data.email} onChange={(v) => set("email", v)} placeholder="you@email.com" type="email" />
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = "text", autoFocus }) {
  return (
    <div>
      <label className="text-xs tracking-widest uppercase text-gold-deep mb-2 block">{label}</label>
      <input
        type={type}
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-gold/40 focus:border-gold outline-none text-lg text-ink py-2 transition-colors"
      />
    </div>
  );
}

function Result({ c, data, total, onReset }) {
  const r = c.result;
  const rows = [
    { label: r.type, value: c.types[data.type] },
    { label: r.area, value: `${data.area} м²` },
    { label: r.purpose, value: c.purposes[data.purpose] },
    { label: r.supervision, value: data.supervision ? r.yes : r.no },
  ];
  return (
    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-16 h-16 mx-auto gold-frame flex items-center justify-center mb-5"
        >
          <span className="text-gold text-2xl">✓</span>
        </motion.div>
        <h3 className="display text-3xl text-ink">{r.title}</h3>
        <p className="mt-3 text-sm text-ink-soft/70 max-w-md mx-auto">{r.thanks}</p>
      </div>

      <div className="space-y-0 border-y border-gold/25">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between py-3.5 border-b border-gold/15 last:border-0 gap-4">
            <span className="text-sm text-ink-soft/70 shrink-0">{row.label}</span>
            <span className="text-sm text-ink font-medium text-right">{row.value}</span>
          </div>
        ))}
      </div>

      <div className="mt-8 gold-frame bg-navy text-paper p-7 text-center">
        <span className="text-xs tracking-[0.3em] uppercase text-gold-soft">{r.total}</span>
        <div className="display text-5xl sm:text-6xl mt-2 text-gradient-gold font-medium">
          {total.toLocaleString("uk-UA")} <span className="text-3xl">грн</span>
        </div>
      </div>

      <p className="text-xs text-ink-soft/55 mt-5 text-center">{r.note}</p>

      <div className="text-center mt-8">
        <button onClick={onReset} className="text-sm text-navy border-b border-gold hover:border-navy transition-colors pb-0.5">
          {r.again}
        </button>
      </div>
    </motion.div>
  );
}
