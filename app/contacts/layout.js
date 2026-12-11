// Metadata wrapper — the contacts page itself is a client component.
export const metadata = {
  title: "Контакти",
  description:
    "Звʼязатися з Freedom Home Design: телефон, пошта, Telegram, Instagram. Обговоримо ваш дизайн-проект інтер'єру.",
  alternates: { canonical: "/contacts" },
  openGraph: {
    title: "Контакти — Freedom Home Design",
    description: "Телефон, пошта, Telegram, Instagram — поговоримо про ваш простір.",
    url: "/contacts",
  },
};

export default function ContactsLayout({ children }) {
  return children;
}
