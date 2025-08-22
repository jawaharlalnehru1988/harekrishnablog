"use client";
import React from 'react';

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon, ChevronDown, Globe } from "lucide-react";
import { useLanguage, SUPPORTED_LANGUAGES } from "@/contexts/LanguageContext"; 
import { useTranslation } from '@/i18n/useTranslation'; 
// Navbar Component
const Navbar = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  
  // Use Language Context
  const { currentLanguage, setLanguage, getLanguageInfo } = useLanguage();
  const { t } = useTranslation();

  useEffect(() => setMounted(true), []);

  const categories = [
    { name: "Ekadasi", slug: "ekadasi" },
    { name: "How", slug: "how" },
    { name: "What", slug: "what" },
    { name: "When", slug: "when" },
    { name: "Why", slug: "why" },
    { name: "Where", slug: "where" },
    { name: "Challenge", slug: "challenge" }
  ];

  const languages = [
    { code: 'english', name: 'English', flag: '🇺🇸', nativeName: 'English' },
    { code: 'tamil', name: 'Tamil', flag: '🇮🇳', nativeName: 'தமிழ்' },
    { code: 'kannada', name: 'Kannada', flag: '🇮🇳', nativeName: 'ಕನ್ನಡ' },
    { code: 'telugu', name: 'Telugu', flag: '🇮🇳', nativeName: 'తెలுగు' },
    { code: 'hindi', name: 'Hindi', flag: '🇮🇳', nativeName: 'हिंदी' }
  ];

  const handleLanguageChange = async (languageCode: string) => {
    try {
      // Update the language in context (this will trigger API calls in other components)
      setLanguage(languageCode as any);
      setIsLanguageDropdownOpen(false);
      
      // Show a loading toast or feedback
      console.log(`🌐 Language switched to: ${languageCode}`);
      
      // You can add additional logic here like:
      // - Showing a loading indicator
      // - Triggering a page refresh for certain components
      // - Analytics tracking
      
    } catch (error) {
      console.error('Failed to switch language:', error);
      // Handle error (show toast, etc.)
    }
  };

  return (
     <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <nav className="container mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
          {t('hare_krishna_blog')}
        </Link>



        <div className="flex items-center gap-6">
          <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400">{t('home')}</Link>
          
          
          {/* Blog Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              onBlur={() => setTimeout(() => setIsDropdownOpen(false), 150)}
            >
              {t('blog')}
              <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
                <Link
                  href={`/blog?lang=${currentLanguage}`}
                  className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  {t('all_posts')}
                </Link>
                <Link
                  href={`/add-blog/${currentLanguage}`}
                  className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  ✍️ {t('add_blog')}
                </Link>
                <hr className="my-2 border-gray-200 dark:border-gray-600" />
                {categories.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/blog/category/${category.slug}`}
                    className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          
          <Link href="/about" className="hover:text-blue-600 dark:hover:text-blue-400">{t('about')}</Link>
          <Link href="/contact" className="hover:text-blue-600 dark:hover:text-blue-400">{t('contact')}</Link>

          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              onBlur={() => setTimeout(() => setIsLanguageDropdownOpen(false), 150)}
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">
                {SUPPORTED_LANGUAGES.find(lang => lang.code === currentLanguage)?.flag}
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform ${isLanguageDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isLanguageDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
                <div className="px-3 py-2 text-xs text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider border-b border-gray-200 dark:border-gray-600">
                  {t('select_language')}
                </div>
                {SUPPORTED_LANGUAGES.map((language) => (
                  <button
                    key={language.code}
                    onClick={() => handleLanguageChange(language.code)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                      currentLanguage === language.code 
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                        : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <span className="text-lg">{language.flag}</span>
                    <div className="flex-1">
                      <div className="font-medium">{language.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {language.nativeName}
                      </div>
                    </div>
                    {currentLanguage === language.code && (
                      <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark Mode Toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-110 transition"
              aria-label="Toggle Dark Mode"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-800" />
              )}
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
