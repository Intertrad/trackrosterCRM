'use client';

import { useEffect, useState } from 'react';

export type MarketingLanguage = 'fr' | 'en';
const storageKey = 'trackroster-landing-language';

export function useMarketingLanguage() {
  const [language, setLanguage] = useState<MarketingLanguage>('fr');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === 'fr' || saved === 'en') setLanguage(saved);
    } catch {
      // The public pages remain usable when browser storage is unavailable.
    }
  }, []);

  function changeLanguage(next: MarketingLanguage) {
    setLanguage(next);
    try {
      window.localStorage.setItem(storageKey, next);
    } catch {
      // Keep the language choice for this visit even without storage.
    }
  }

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return [language, changeLanguage] as const;
}
