import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language } from '../types';

interface LanguageContextValue {
  lang: Language;
  isRtl: boolean;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'hm_foundation_lang';

const SEO_STRINGS = {
  en: {
    title: 'HARBI AL-MUNTASIR FOR INFORMATION TECHNOLOGY & ARTIFICIAL INTELLIGENCE ESTABLISHMENT',
    description:
      'Official corporate portal for HARBI AL-MUNTASIR FOR INFORMATION TECHNOLOGY & ARTIFICIAL INTELLIGENCE ESTABLISHMENT. Custom software, e-commerce storefronts, AI workflow automation, and digital tender systems.',
    ogTitle: 'HARBI AL-MUNTASIR FOR INFORMATION TECHNOLOGY & ARTIFICIAL INTELLIGENCE ESTABLISHMENT',
    ogDescription:
      'Licensed IT & AI establishment delivering production platforms, custom software, e-commerce storefronts, AI workflow automation, and digital tender systems in Yemen.',
    locale: 'en_US',
  },
  ar: {
    title: 'مؤسسة حربي المنتصر — تقنية المعلومات والذكاء الاصطناعي',
    description:
      'البوابة الرسمية لمؤسسة حربي المنتصر لتقنية المعلومات والذكاء الاصطناعي. حلول برمجية متقدمة، متاجر إلكترونية، وأتمتة مسارات العمل بالذكاء الاصطناعي في اليمن.',
    ogTitle: 'مؤسسة حربي المنتصر — تقنية المعلومات والذكاء الاصطناعي',
    ogDescription:
      'مؤسسة مرخصة تقدم منصات رقمية وحلول برمجية ومتاجر إلكترونية وأنظمة ذكاء اصطناعي تطبيقية في الجمهورية اليمنية.',
    locale: 'ar_YE',
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'ar' || saved === 'en') {
        return saved;
      }
    }
    return 'en';
  });

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    window.localStorage.setItem(STORAGE_KEY, lang);

    // Dynamic SEO update on language change
    const meta = SEO_STRINGS[lang];
    document.title = meta.title;

    // Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', meta.description);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', meta.description);
      document.head.appendChild(metaDesc);
    }

    // Open Graph Title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', meta.ogTitle);
    }

    // Open Graph Description
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', meta.ogDescription);
    }

    // Open Graph Locale
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) {
      ogLocale.setAttribute('content', meta.locale);
    }

    // Twitter Title & Description
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.setAttribute('content', meta.title);
    }
    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) {
      twitterDesc.setAttribute('content', meta.description);
    }
  }, [lang]);

  const setLang = (next: Language) => {
    setLangState(next);
  };

  const toggleLang = () => {
    setLangState((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <LanguageContext.Provider value={{ lang, isRtl: lang === 'ar', setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
