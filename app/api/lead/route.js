import { Resend } from "resend";

const OWNER_EMAIL = process.env.LEAD_TO_EMAIL || "danylyukyulia@gmail.com";
const FROM_EMAIL = process.env.LEAD_FROM_EMAIL || "Freedom Home Design <onboarding@resend.dev>";

const L = {
  ua: {
    subjectOwner: "Нова заявка з калькулятора",
    subjectClient: "Ваш розрахунок — Freedom Home Design",
    type: "Формат проекту",
    area: "Площа",
    purpose: "Призначення",
    term: "Бажаний строк",
    supervision: "Авторський нагляд",
    wishes: "Побажання",
    name: "Ім'я",
    phone: "Телефон",
    email: "Пошта",
    total: "Орієнтовна вартість проекту",
    yes: "так",
    no: "ні",
    types: {
      drawings: "Технічні креслення",
      visual: "Візуалізація",
      premium: "Преміум (візуалізація + креслення)",
    },
    purposes: { private: "Приватний простір", commercial: "Комерційний простір" },
    hiOwner: "Нова заявка на дизайн-проект",
    hiClient: "Дякуємо за звернення!",
    clientNote:
      "Нижче — ваш попередній розрахунок. Ми найближчим часом зв'яжемось із вами, щоб обговорити деталі.",
    note: "Це орієнтовний розрахунок. Фінальну вартість підтвердимо після обговорення.",
  },
  en: {
    subjectOwner: "New request from the calculator",
    subjectClient: "Your estimate — Freedom Home Design",
    type: "Project format",
    area: "Area",
    purpose: "Purpose",
    term: "Preferred term",
    supervision: "Author supervision",
    wishes: "Wishes",
    name: "Name",
    phone: "Phone",
    email: "Email",
    total: "Estimated project cost",
    yes: "yes",
    no: "no",
    types: {
      drawings: "Technical drawings",
      visual: "Visualization",
      premium: "Premium (visualization + drawings)",
    },
    purposes: { private: "Private space", commercial: "Commercial space" },
    hiOwner: "New interior design request",
    hiClient: "Thank you for reaching out!",
    clientNote:
      "Below is your preliminary estimate. We'll be in touch shortly to discuss the details.",
    note: "This is an approximate estimate. The final price is confirmed after we talk.",
  },
};

function esc(s = "") {
  return String(s).replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]));
}

function buildEmail(d, t, { forOwner }) {
  const typeLabel = t.types[d.type] || d.type || "—";
  const purposeLabel = t.purposes[d.purpose] || d.purpose || "—";
  const total = Number(d.total || 0).toLocaleString("uk-UA");

  const rows = [
    [t.type, esc(typeLabel)],
    [t.area, `${esc(d.area)} м²`],
    [t.purpose, esc(purposeLabel)],
    [t.supervision, d.supervision ? t.yes : t.no],
    d.wishes ? [t.wishes, esc(d.wishes)] : null,
  ].filter(Boolean);

  const contactRows = forOwner
    ? [
        [t.name, esc(d.name)],
        [t.phone, esc(d.phone)],
        [t.email, esc(d.email)],
      ]
    : [];

  const rowHtml = (arr) =>
    arr
      .map(
        ([k, v]) =>
          `<tr><td style="padding:10px 0;color:#7a7f8c;font-size:13px;border-bottom:1px solid #eee5d3">${k}</td><td style="padding:10px 0;color:#1a2542;font-size:14px;text-align:right;border-bottom:1px solid #eee5d3">${v}</td></tr>`
      )
      .join("");

  return `
  <div style="background:#f7f3ec;padding:32px 0;font-family:Arial,Helvetica,sans-serif">
    <div style="max-width:520px;margin:0 auto;background:#fff;border:1px solid #d8c283">
      <div style="background:#1b2a4a;padding:28px 32px;text-align:center">
        <div style="color:#f7f3ec;font-size:22px;letter-spacing:1px">Freedom Home Design</div>
        <div style="color:#c2a052;font-size:11px;letter-spacing:3px;text-transform:uppercase;margin-top:6px">Дім дизайну</div>
      </div>
      <div style="padding:32px">
        <h2 style="margin:0 0 6px;color:#1a2542;font-size:20px;font-weight:normal">${forOwner ? t.hiOwner : t.hiClient}</h2>
        ${forOwner ? "" : `<p style="color:#7a7f8c;font-size:14px;margin:0 0 20px">${t.clientNote}</p>`}
        <table style="width:100%;border-collapse:collapse;margin-top:14px">
          ${contactRows.length ? rowHtml(contactRows) : ""}
          ${rowHtml(rows)}
        </table>
        <div style="margin-top:26px;background:#1b2a4a;padding:22px;text-align:center">
          <div style="color:#c2a052;font-size:11px;letter-spacing:2px;text-transform:uppercase">${t.total}</div>
          <div style="color:#f7f3ec;font-size:34px;margin-top:8px">${total} <span style="font-size:18px">грн</span></div>
        </div>
        <p style="color:#9a9fac;font-size:11px;margin-top:18px;text-align:center">${t.note}</p>
      </div>
    </div>
  </div>`;
}

export async function POST(req) {
  try {
    const d = await req.json();

    // Basic server-side validation.
    if (!d?.name || !d?.email || !d?.phone || !d?.type || !d?.area) {
      return Response.json({ ok: false, error: "missing fields" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
      return Response.json({ ok: false, error: "bad email" }, { status: 400 });
    }

    const t = L[d.lang === "en" ? "en" : "ua"];

    if (!process.env.RESEND_API_KEY) {
      console.warn("[lead] RESEND_API_KEY not set — logging lead instead:", d);
      return Response.json({ ok: true, emailed: false });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    // Owner (Yulia) — the actual lead.
    await resend.emails.send({
      from: FROM_EMAIL,
      to: OWNER_EMAIL,
      replyTo: d.email,
      subject: `${t.subjectOwner} — ${d.name} (${Number(d.total).toLocaleString("uk-UA")} грн)`,
      html: buildEmail(d, t, { forOwner: true }),
    });

    // Client copy.
    await resend.emails.send({
      from: FROM_EMAIL,
      to: d.email,
      subject: t.subjectClient,
      html: buildEmail(d, t, { forOwner: false }),
    });

    return Response.json({ ok: true, emailed: true });
  } catch (e) {
    console.error("[lead] error:", e);
    return Response.json({ ok: false, error: "server error" }, { status: 500 });
  }
}
