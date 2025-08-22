"use client";

import { useState, useEffect } from 'react';
import Link from "next/link";
import { ArrowRight, BookOpen, Star, Users, TrendingUp, Loader2 } from "lucide-react";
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

export default function HomeClient() {
  const { currentLanguage } = useLanguage();
  const { t } = useTranslation();
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
      
      // Fallback data
      setBlogPosts([
        {
          id: "fallback1",
          blogTitle: "Hello World in Next.js",
          slug: "hello-world-nextjs",
          blogImgUrl: "",
          content: "This is my very first SEO-friendly blog post in Next.js.",
          author: "Dev Team",
          category: "How",
          tags: ["nextjs", "tutorial"],
          createdAt: "2025-08-20T00:00:00.000Z",
          updatedAt: "2025-08-20T00:00:00.000Z",
          language: language
        }
      ] as BlogPost[]);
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

  // Get featured posts (first 3 posts)
  const featuredPosts = blogPosts.slice(0, 3).map(post => ({
    blogTitle: post.blogTitle || 'Untitled',
    excerpt: extractExcerpt(post.content),
    date: formatDate(post.createdAt),
    slug: post.slug || createSlug(post.blogTitle || ''),
    category: post.category,
    author: post.author,
    imageUrl: post.blogImgUrl,
    id: post.id
  }));

  const stats = [
    { icon: BookOpen, label: t('articles'), value: `${blogPosts.length}+` },
    { icon: Users, label: t('readers'), value: "10K+" },
    { icon: Star, label: t('rating'), value: "4.9" },
    { icon: TrendingUp, label: t('growth'), value: "25%" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 py-20 lg:py-32">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              {t('welcome_to')}{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t('hare_krishna_blog')}
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              {t('hero_description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/blog?lang=${currentLanguage}`}
                className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
              >
                {t('start_reading')}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="#featured"
                className="inline-flex items-center px-8 py-4 border-2 border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 font-semibold rounded-lg transition-colors duration-200"
              >
                {t('featured_posts')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Language Indicator */}
      {currentLanguage !== 'english' && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border-b border-blue-200 dark:border-blue-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-center gap-2 text-blue-700 dark:text-blue-300">
              <span className="text-sm font-medium">
                {t('showing_content_in')} <strong className="capitalize">{currentLanguage}</strong>
              </span>
              {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            </div>
          </div>
        </div>
      )}

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-800 border-y border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg mb-4">
                  <stat.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section id="featured" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t('featured_articles')}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {t('featured_description')}
            </p>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">{t('loading_posts')}</p>
              </div>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
              <button
                onClick={() => fetchBlogs(currentLanguage)}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {t('retry')}
              </button>
            </div>
          ) : featuredPosts.length === 0 ? (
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
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPosts.map((post, index) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="block"
                >
                  <article className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-1">
                    <div className="h-48 relative overflow-hidden">
                      {post.imageUrl ? (
                        <img
                          src={post.imageUrl}
                          alt={post.blogTitle}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="h-full bg-gradient-to-br from-blue-400 to-purple-500"></div>
                      )}
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/90 text-blue-600 rounded-full text-sm font-medium">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-2">
                        <span>{post.date}</span>
                        <span className="text-xs">{t('by')} {post.author}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 line-clamp-2">
                        {post.blogTitle}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors duration-200">
                        {t('read_more')}
                        <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              href={`/blog?lang=${currentLanguage}`}
              className="inline-flex items-center px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              {t('view_all_posts')}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-blue-600 dark:bg-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t('stay_updated')}
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            {t('newsletter_description')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder={t('enter_email')}
              className="flex-1 px-4 py-3 rounded-lg border-0 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white focus:outline-none"
            />
            <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg">
              {t('subscribe')}
            </button>
          </div>
          <p className="text-blue-200 text-sm mt-4">
            {t('no_spam')}
          </p>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('ready_to_start')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            {t('journey_description')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/blog?lang=${currentLanguage}`}
              className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              {t('browse_articles')}
              <BookOpen className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center px-8 py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 font-semibold rounded-lg transition-colors duration-200"
            >
              {t('learn_more_about_us')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
