"use client";

import { useState, useEffect } from 'react';
import Link from "next/link";
import { Calendar, User, ArrowRight, Search, Loader2 } from "lucide-react";
import { useSearchParams } from 'next/navigation';
import { blogService, type BlogPost } from '@/services/blogService';
import { useLanguage, useLanguageChange } from '@/contexts/LanguageContext';
import { useTranslation } from '@/i18n/useTranslation';

// Function to extract excerpt from HTML content
function extractExcerpt(htmlContent: string, maxLength: number = 150): string {
  const textContent = htmlContent.replace(/<[^>]*>/g, '');
  const decodedContent = textContent.replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"');
  return decodedContent.length > maxLength 
    ? decodedContent.substring(0, maxLength).trim() + '...'
    : decodedContent;
}

// Function to format date
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

// Function to create slug from title
function createSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Function to get category statistics
function getCategoryStats(posts: BlogPost[]) {
  const categoryMap = new Map();
  
  posts.forEach(post => {
    const category = post.category || 'Uncategorized';
    categoryMap.set(category, (categoryMap.get(category) || 0) + 1);
  });

  const categories = [
    { name: "Ekadasi", slug: "ekadasi", color: "from-purple-400 to-pink-400" },
    { name: "How", slug: "how", color: "from-blue-400 to-indigo-400" },
    { name: "What", slug: "what", color: "from-green-400 to-emerald-400" },
    { name: "When", slug: "when", color: "from-yellow-400 to-orange-400" },
    { name: "Why", slug: "why", color: "from-red-400 to-pink-400" },
    { name: "Where", slug: "where", color: "from-teal-400 to-cyan-400" },
    { name: "Challenge", slug: "challenge", color: "from-indigo-400 to-purple-400" }
  ];

  return categories.map(cat => ({
    ...cat,
    count: categoryMap.get(cat.name) || 0
  }));
}

export default function BlogPage() {
  const { currentLanguage, setLanguage } = useLanguage();
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Check for language parameter in URL
  useEffect(() => {
    const langParam = searchParams.get('lang');
    if (langParam && langParam !== currentLanguage) {
      setLanguage(langParam as any);
    }
  }, [searchParams, currentLanguage, setLanguage]);

  // Fetch blogs for current language
  const fetchBlogs = async (language: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      console.log(`🔄 Fetching blogs for language: ${language}`);
      const posts = await blogService.getBlogsByLanguage(language);
      setBlogPosts(posts);
      
    } catch (err) {
      console.error('Failed to fetch blogs:', err);
      setError(t('failed_to_load'));
      setBlogPosts([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchBlogs(currentLanguage);
  }, [currentLanguage]);

  // Listen for language changes
  useLanguageChange((newLanguage) => {
    console.log(`🌐 Language changed, fetching blogs for: ${newLanguage}`);
    fetchBlogs(newLanguage);
  });

  // Filter posts based on search term
  const filteredPosts = blogPosts.filter(post =>
    post.blogTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.content?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.author?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = getCategoryStats(blogPosts);
  
  // Transform blog posts for display
  const allPosts = filteredPosts.map(post => ({
    title: post.blogTitle || 'Untitled',
    excerpt: extractExcerpt(post.content || ''),
    date: formatDate(post.createdAt),
    author: post.author || 'Unknown',
    slug: post.slug || createSlug(post.blogTitle || ''),
    category: { 
      name: post.category || 'Uncategorized', 
      slug: (post.category || 'uncategorized').toLowerCase(),
      color: categories.find(cat => cat.name === post.category)?.color || "from-gray-400 to-gray-500"
    },
    imageUrl: post.blogImgUrl || '',
    id: post.id
  }));

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">{t('loading_posts')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Language Indicator */}
        {currentLanguage !== 'english' && (
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg mb-8">
            <div className="px-4 py-3">
              <div className="flex items-center justify-center gap-2 text-blue-700 dark:text-blue-300">
                <span className="text-sm font-medium">
                  {t('showing_content_in')} <strong className="capitalize">{currentLanguage}</strong>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t('blog')}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('featured_description')}
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder={t('search_articles') || 'Search articles...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
            />
          </div>
        </div>

        {error ? (
          <div className="text-center py-12">
            <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
            <button
              onClick={() => fetchBlogs(currentLanguage)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {t('retry')}
            </button>
          </div>
        ) : blogPosts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {t('no_posts_available')} {currentLanguage} yet.
            </p>
            <Link
              href={`/add-blog/${currentLanguage}`}
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {t('write_first_post')}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        ) : (
          <>
            {/* Categories */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                Browse by Category
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {categories.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/blog/category/${category.slug}?lang=${currentLanguage}`}
                    className="group"
                  >
                    <div className={`p-6 rounded-xl bg-gradient-to-r ${category.color} text-white text-center hover:scale-105 transition-transform duration-200 shadow-lg hover:shadow-xl`}>
                      <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                      <p className="text-white/90 text-sm">
                        {category.count} {category.count === 1 ? 'post' : 'posts'}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Latest Posts */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {searchTerm ? `Search Results (${allPosts.length})` : 'Latest Posts'}
                </h2>
                {!searchTerm && (
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      Latest
                    </button>
                    <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                      Popular
                    </button>
                  </div>
                )}
              </div>

              {allPosts.length === 0 && searchTerm ? (
                <div className="text-center py-12">
                  <p className="text-gray-600 dark:text-gray-400">
                    No posts found for "{searchTerm}"
                  </p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {allPosts.map((post, index) => (
                    <article
                      key={post.id}
                      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
                    >
                      <div className="h-48 relative overflow-hidden">
                        {post.imageUrl ? (
                          <img
                            src={post.imageUrl}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className={`h-full bg-gradient-to-br ${post.category.color}`}></div>
                        )}
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                        <div className="absolute top-4 left-4">
                          <Link
                            href={`/blog/category/${post.category.slug}?lang=${currentLanguage}`}
                            className="px-3 py-1 bg-white/90 text-gray-900 rounded-full text-sm font-medium hover:bg-white transition-colors"
                          >
                            {post.category.name}
                          </Link>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {post.date}
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {post.author}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>
                        <Link
                          href={`/blog/${post.slug}?lang=${currentLanguage}`}
                          className="inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-200"
                        >
                          {t('read_more')}
                          <ArrowRight className="ml-1 w-4 h-4" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}