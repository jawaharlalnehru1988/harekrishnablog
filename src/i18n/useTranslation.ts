import { useLanguage } from '@/contexts/LanguageContext';
import { translations, type TranslationKey, type Language } from './translations';

export function useTranslation() {
  const { currentLanguage } = useLanguage();

  const t = (key: TranslationKey): string => {
    return translations[currentLanguage as Language]?.[key] || translations.english[key] || key;
  };

  return { t, currentLanguage };
}

// Alternative function for components that don't use hooks
export function getTranslation(language: Language, key: TranslationKey): string {
  return translations[language]?.[key] || translations.english[key] || key;
}
