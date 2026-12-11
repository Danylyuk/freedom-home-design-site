"use client";

import { createContext, useContext, useEffect, useState } from "react";

export const dict = {
  ua: {
    brand: "Freedom Home Design",
    tagline: "Дім дизайну",
    nav: { home: "Головна", works: "Роботи", contacts: "Контакти", calc: "Розрахувати проект" },

    hero: {
      kicker: "Дім дизайну",
      title1: "Простір, що",
      titleAccent: "дихає",
      title2: "стилем",
      subtitle:
        "Створюємо інтер'єри, у яких хочеться жити. Від концепції до останньої деталі — з характером, світлом і повітрям.",
      cta: "Розрахувати мій проект",
      ctaWorks: "Дивитись роботи",
    },

    examples: {
      kicker: "Три формати співпраці",
      title: "Обери свій формат",
      tiers: {
        drawings: {
          name: "Технічні креслення",
          desc: "Повний пакет робочих креслень: плани, розгортки, вузли — усе для якісного ремонту.",
        },
        visual: {
          name: "Візуалізація",
          desc: "Фотореалістична 3D-візуалізація кожної кімнати — щоб побачити проект ще до ремонту.",
        },
        premium: {
          name: "Преміум",
          desc: "Усе разом: технічні креслення + повна візуалізація. Проект «під ключ».",
        },
      },
      perM2: "грн / м²",
      view: "Погортати приклад",
      pages: "сторінок",
    },

    calc: {
      kicker: "Калькулятор",
      title: "Порахуємо твій проект",
      subtitle: "Кілька кроків — і ти отримаєш звіт з вартістю на пошту.",
      steps: {
        type: "Формат проекту",
        area: "Площа приміщення",
        purpose: "Призначення приміщення",
        term: "Бажаний строк",
        supervision: "Авторський нагляд",
        wishes: "Побажання",
        contacts: "Контактні дані",
      },
      types: {
        drawings: "Технічні креслення",
        visual: "Візуалізація",
        premium: "Преміум · віза + креслення",
      },
      typeRange: {
        drawings: "350–500 грн/м²",
        visual: "350–500 грн/м²",
        premium: "700–1000 грн/м²",
      },
      areaLabel: "Площа, м²",
      areaPlaceholder: "Напр. 65",
      purposes: {
        private: "Приватний простір",
        commercial: "Комерційний простір",
      },
      commercialNote: "+50 грн/м² до вартості",
      terms: ["2 тижні", "1 місяць", "1,5 місяця", "2 місяці", "2,5 місяця", "3 місяці"],
      supervision: {
        desc: "Виїзд для допомоги у підборі матеріалів і меблів, перевірки якості роботи майстрів тощо.",
        add: "+10% до фінальної вартості",
        yes: "Так, потрібен",
        no: "Ні, дякую",
      },
      wishesPlaceholder: "Стиль, кольори, особливі побажання…",
      name: "Ім'я",
      namePlaceholder: "Як до тебе звертатись",
      phone: "Телефон",
      email: "Пошта",
      next: "Далі",
      back: "Назад",
      submit: "Отримати звіт",
      sending: "Надсилаємо…",
      result: {
        title: "Твій розрахунок готовий",
        thanks: "Дякуємо! Копію звіту надіслано на твою пошту, ми скоро зв'яжемось.",
        type: "Формат",
        area: "Площа",
        purpose: "Призначення",
        term: "Строк",
        supervision: "Авторський нагляд",
        yes: "так",
        no: "ні",
        total: "Орієнтовна вартість проекту",
        again: "Порахувати ще раз",
        note: "Це орієнтовний розрахунок. Фінальну вартість підтвердимо після обговорення деталей.",
      },
      errRequired: "Заповни, будь ласка, це поле",
      errArea: "Вкажи коректну площу",
      errEmail: "Перевір пошту",
      errPhone: "Перевір номер телефону",
      errSend: "Не вдалось надіслати. Спробуй ще раз або напиши нам напряму.",
    },

    works: {
      kicker: "Портфоліо",
      title: "Обрані роботи",
      intro: "Кожен проект — окрема історія простору. Наведи, зазирни, відкрий.",
      open: "Відкрити проект",
      photos: "фото",
      close: "Закрити",
      backAll: "Усі роботи",
      hint: "Клікни, щоб зазирнути в проект",
    },

    contacts: {
      kicker: "Зв'язок",
      title: "Поговоримо про твій простір",
      subtitle: "Обирай зручний спосіб — відповідаємо швидко.",
      phone: "Телефон",
      email: "Пошта",
      telegram: "Telegram",
      instagram: "Instagram",
      ctaTitle: "Готовий почати?",
      ctaText: "Порахуй вартість свого проекту за хвилину.",
      ctaBtn: "Відкрити калькулятор",
    },

    footer: {
      rights: "Усі права захищено",
      made: "Дім дизайну · інтер'єр та архітектура",
    },
  },

  en: {
    brand: "Freedom Home Design",
    tagline: "House of Design",
    nav: { home: "Home", works: "Works", contacts: "Contacts", calc: "Estimate project" },

    hero: {
      kicker: "House of Design",
      title1: "A space that",
      titleAccent: "breathes",
      title2: "with style",
      subtitle:
        "We craft interiors you want to live in. From concept to the final detail — with character, light and air.",
      cta: "Estimate my project",
      ctaWorks: "See our works",
    },

    examples: {
      kicker: "Three ways to work together",
      title: "Choose your format",
      tiers: {
        drawings: {
          name: "Technical drawings",
          desc: "A full set of working drawings: plans, elevations, details — everything for a quality renovation.",
        },
        visual: {
          name: "Visualization",
          desc: "Photorealistic 3D visualization of every room — see the project before the works even begin.",
        },
        premium: {
          name: "Premium",
          desc: "Everything together: technical drawings + full visualization. A turnkey project.",
        },
      },
      perM2: "UAH / m²",
      view: "Flip through",
      pages: "pages",
    },

    calc: {
      kicker: "Calculator",
      title: "Let's price your project",
      subtitle: "A few steps and you'll get a cost report by email.",
      steps: {
        type: "Project format",
        area: "Room area",
        purpose: "Room purpose",
        term: "Preferred term",
        supervision: "Author supervision",
        wishes: "Wishes",
        contacts: "Contact details",
      },
      types: {
        drawings: "Technical drawings",
        visual: "Visualization",
        premium: "Premium · visuals + drawings",
      },
      typeRange: {
        drawings: "350–500 UAH/m²",
        visual: "350–500 UAH/m²",
        premium: "700–1000 UAH/m²",
      },
      areaLabel: "Area, m²",
      areaPlaceholder: "e.g. 65",
      purposes: {
        private: "Private space",
        commercial: "Commercial space",
      },
      commercialNote: "+50 UAH/m² surcharge",
      terms: ["2 weeks", "1 month", "1.5 months", "2 months", "2.5 months", "3 months"],
      supervision: {
        desc: "On-site help with choosing materials and furniture, quality control of the contractors' work, and more.",
        add: "+10% to the final cost",
        yes: "Yes, please",
        no: "No, thanks",
      },
      wishesPlaceholder: "Style, colours, special requests…",
      name: "Name",
      namePlaceholder: "How should we call you",
      phone: "Phone",
      email: "Email",
      next: "Next",
      back: "Back",
      submit: "Get the report",
      sending: "Sending…",
      result: {
        title: "Your estimate is ready",
        thanks: "Thank you! A copy has been emailed to you, we'll be in touch soon.",
        type: "Format",
        area: "Area",
        purpose: "Purpose",
        term: "Term",
        supervision: "Author supervision",
        yes: "yes",
        no: "no",
        total: "Estimated project cost",
        again: "Calculate again",
        note: "This is an approximate estimate. The final price is confirmed after we discuss the details.",
      },
      errRequired: "Please fill in this field",
      errArea: "Enter a valid area",
      errEmail: "Check the email",
      errPhone: "Check the phone number",
      errSend: "Couldn't send. Try again or contact us directly.",
    },

    works: {
      kicker: "Portfolio",
      title: "Selected works",
      intro: "Every project is a story of space. Hover, peek, open.",
      open: "Open project",
      photos: "photos",
      close: "Close",
      backAll: "All works",
      hint: "Click to step inside the project",
    },

    contacts: {
      kicker: "Get in touch",
      title: "Let's talk about your space",
      subtitle: "Pick whatever's convenient — we reply fast.",
      phone: "Phone",
      email: "Email",
      telegram: "Telegram",
      instagram: "Instagram",
      ctaTitle: "Ready to start?",
      ctaText: "Estimate your project in a minute.",
      ctaBtn: "Open the calculator",
    },

    footer: {
      rights: "All rights reserved",
      made: "House of design · interior & architecture",
    },
  },
};

export const CONTACTS = {
  phone: "0976806735",
  phoneHref: "tel:+380976806735",
  email: "danylyukyulia@gmail.com",
  telegram: "@Yuliadanylyuk",
  telegramHref: "https://t.me/Yuliadanylyuk",
  instagram: "yuliadanylyuk_interier",
  instagramHref: "https://www.instagram.com/yuliadanylyuk_interier",
};

const LangContext = createContext({ lang: "ua", setLang: () => {}, t: dict.ua });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("ua");

  useEffect(() => {
    const saved = typeof window !== "undefined" && localStorage.getItem("fhd_lang");
    if (saved === "ua" || saved === "en") {
      setLang(saved);
    } else if (typeof navigator !== "undefined") {
      const browser = (navigator.language || "uk").toLowerCase();
      // Ukrainian by default; English only if the browser clearly isn't UA/RU region.
      setLang(browser.startsWith("uk") || browser.startsWith("ru") ? "ua" : "en");
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("fhd_lang", lang);
      document.documentElement.lang = lang === "ua" ? "uk" : "en";
    }
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t: dict[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
