"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Language configuration
export const SUPPORTED_LANGUAGES = [
  { code: 'english', name: 'English', flag: '🇺🇸', nativeName: 'English' },
  { code: 'tamil', name: 'Tamil', flag: '🇮🇳', nativeName: 'தமிழ்' },
  { code: 'kannada', name: 'Kannada', flag: '🇮🇳', nativeName: 'ಕನ್ನಡ' },
  { code: 'telugu', name: 'Telugu', flag: '🇮🇳', nativeName: 'తెలుగు' },
  { code: 'hindi', name: 'Hindi', flag: '🇮🇳', nativeName: 'हिंदी' }
] as const;

export type LanguageCode = typeof SUPPORTED_LANGUAGES[number]['code'];
export type Language = typeof SUPPORTED_LANGUAGES[number];

// Language Context Type
interface LanguageContextType {
  currentLanguage: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  getLanguageInfo: (code: LanguageCode) => Language | undefined;
  isLoading: boolean;
}

// Create Context
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Language Provider Props
interface LanguageProviderProps {
  children: ReactNode;
  defaultLanguage?: LanguageCode;
}

// Language Provider Component
export function LanguageProvider({ children, defaultLanguage = 'english' }: LanguageProviderProps) {
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>(defaultLanguage);
  const [isLoading, setIsLoading] = useState(true);

  // Load language from localStorage on mount
  useEffect(() => {
    setIsLoading(true);
    
    try {
      const savedLanguage = localStorage.getItem('preferredLanguage') as LanguageCode;
      if (savedLanguage && SUPPORTED_LANGUAGES.some(lang => lang.code === savedLanguage)) {
        setCurrentLanguage(savedLanguage);
      }
    } catch (error) {
      console.warn('Failed to load language from localStorage:', error);
    }
    
    setIsLoading(false);
  }, []);

  // Save language to localStorage when changed
  const setLanguage = (language: LanguageCode) => {
    setCurrentLanguage(language);
    
    try {
      localStorage.setItem('preferredLanguage', language);
    } catch (error) {
      console.warn('Failed to save language to localStorage:', error);
    }

    // Dispatch custom event for language change
    window.dispatchEvent(new CustomEvent('languageChange', { 
      detail: { language } 
    }));
  };

  // Get language info by code
  const getLanguageInfo = (code: LanguageCode): Language | undefined => {
    return SUPPORTED_LANGUAGES.find(lang => lang.code === code);
  };

  const value: LanguageContextType = {
    currentLanguage,
    setLanguage,
    getLanguageInfo,
    isLoading
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// Custom hook to use Language Context
export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  
  return context;
}

// Hook to get current language info
export function useCurrentLanguage(): Language {
  const { currentLanguage, getLanguageInfo } = useLanguage();
  const languageInfo = getLanguageInfo(currentLanguage);
  
  if (!languageInfo) {
    throw new Error(`Invalid language code: ${currentLanguage}`);
  }
  
  return languageInfo;
}

// Hook to listen for language changes
export function useLanguageChange(callback: (language: LanguageCode) => void) {
  useEffect(() => {
    const handleLanguageChange = (event: CustomEvent<{ language: LanguageCode }>) => {
      callback(event.detail.language);
    };

    window.addEventListener('languageChange', handleLanguageChange as EventListener);
    
    return () => {
      window.removeEventListener('languageChange', handleLanguageChange as EventListener);
    };
  }, [callback]);
}
