import Portfolio from "@/components/Portfolio";

export const metadata = {
  title: "Роботи",
  description:
    "Портфоліо Freedom Home Design: реалізовані дизайн-проекти інтер'єру — квартири, будинки, комерційні простори. Фото кожного проекту.",
  alternates: { canonical: "/works" },
  openGraph: {
    title: "Роботи — Freedom Home Design",
    description:
      "Портфоліо: реалізовані дизайн-проекти інтер'єру — квартири, будинки, комерційні простори.",
    url: "/works",
  },
};

export default function WorksPage() {
  return <Portfolio />;
}
