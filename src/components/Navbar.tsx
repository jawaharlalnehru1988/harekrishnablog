"use client";
import React from 'react';

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon, ChevronDown } from "lucide-react"; 
// Navbar Component
const Navbar = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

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

  return (
     <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <nav className="container mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
          Hare Krishna Blog
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400">Home</Link>
          
          {/* Blog Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              onBlur={() => setTimeout(() => setIsDropdownOpen(false), 150)}
            >
              Blog
              <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
                <Link
                  href="/blog"
                  className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  All Posts
                </Link>
                <Link
                  href="/add-blog/english"
                  className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  ✍️ Add Blog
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
          
          <Link href="/about" className="hover:text-blue-600 dark:hover:text-blue-400">About</Link>
          <Link href="/contact" className="hover:text-blue-600 dark:hover:text-blue-400">Contact</Link>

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
