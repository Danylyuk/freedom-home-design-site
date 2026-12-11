import { Cormorant, Jost } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SplashScreen from "@/components/SplashScreen";

const cormorant = Cormorant({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

const SITE = "https://freedom-home-design.art";
const DESCRIPTION =
  "Freedom Home Design — дім дизайну. Дизайн-проекти інтер'єру: технічні креслення, 3D-візуалізація, преміум «під ключ». Онлайн-калькулятор вартості проекту.";

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Freedom Home Design — дизайн інтер'єру та архітектура",
    template: "%s — Freedom Home Design",
  },
  description: DESCRIPTION,
  keywords: [
    "дизайн інтер'єру",
    "дизайн проект",
    "дизайн проект квартири",
    "дизайн проект будинку",
    "3D візуалізація інтер'єру",
    "технічні креслення",
    "архітектура",
    "авторський нагляд",
    "дизайнер інтер'єру Україна",
    "interior design",
    "Freedom Home Design",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "Freedom Home Design",
    title: "Freedom Home Design — дизайн інтер'єру та архітектура",
    description: DESCRIPTION,
    locale: "uk_UA",
    images: [
      {
        url: "/hero.jpg",
        width: 1280,
        height: 1082,
        alt: "Freedom Home Design — інтер'єр",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Freedom Home Design — дизайн інтер'єру та архітектура",
    description: DESCRIPTION,
    images: ["/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport = {
  themeColor: "#f7f3ec",
  width: "device-width",
  initialScale: 1,
};

// Structured data — helps Google understand the business.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Freedom Home Design",
  alternateName: "Дім дизайну",
  url: SITE,
  image: `${SITE}/hero.jpg`,
  description: DESCRIPTION,
  telephone: "+380976806735",
  email: "danylyukyulia@gmail.com",
  areaServed: "UA",
  priceRange: "350–1000 UAH/m²",
  address: { "@type": "PostalAddress", addressCountry: "UA" },
  sameAs: [
    "https://www.instagram.com/yuliadanylyuk_interier",
    "https://t.me/Yuliadanylyuk",
  ],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Технічні креслення" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "3D-візуалізація інтер'єру" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Преміум дизайн-проект" } },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk">
      <body className={`${cormorant.variable} ${jost.variable} min-h-full flex flex-col antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <SplashScreen />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
