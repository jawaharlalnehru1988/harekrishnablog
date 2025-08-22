"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import RichTextEditor from '@/components/RichTextEditor';
import { Save, ArrowLeft, Upload, Globe } from 'lucide-react';
import Link from 'next/link';
import { blogService, type CreateBlogRequest } from '@/services/blogService';

interface BlogFormData {
  blogTitle: string;
  blogImgUrl: string;
  content: string;
  category: string;
  author: string;
}

interface AddBlogClientProps {
  language: string;
}

const categories = [
  'Ekadasi',
  'How',
  'What', 
  'When',
  'Why',
  'Where',
  'Challenge'
];

const languages = [
  { value: 'english', label: 'English' },
  { value: 'tamil', label: 'Tamil' },
  { value: 'telugu', label: 'Telugu' },
  { value: 'kannada', label: 'Kannada' },
  { value: 'hindi', label: 'Hindi' }
];

export default function AddBlogClient({ language }: AddBlogClientProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<BlogFormData>({
    blogTitle: '',
    blogImgUrl: '',
    content: '',
    category: categories[0],
    author: 'All glories to srila Prabhupada'
  });

  const [errors, setErrors] = useState<Partial<BlogFormData>>({});

  const handleInputChange = (field: keyof BlogFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<BlogFormData> = {};

    if (!formData.blogTitle.trim()) {
      newErrors.blogTitle = 'Blog title is required';
    }

    if (!formData.content.trim() || formData.content === '<p></p>') {
      newErrors.content = 'Blog content is required';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.author.trim()) {
      newErrors.author = 'Author is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Use the blog service to create the blog post
      const blogData: CreateBlogRequest = {
        blogTitle: formData.blogTitle,
        blogImgUrl: formData.blogImgUrl,
        content: formData.content,
        category: formData.category,
        author: formData.author
      };

      const result = await blogService.createBlog(blogData, language);
      
      // Show success message
      alert('Blog post created successfully!');
      console.log('✅ Blog created:', result);
      
      // Redirect to the blog list or the new post
      router.push('/blog');
      
    } catch (error) {
      console.error('❌ Error creating blog post:', error);
      alert('Failed to create blog post. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const currentLanguage = languages.find(lang => lang.value === language);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
          
          <div className="flex items-center gap-4 mb-4">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Create New Blog Post
            </h1>
            <div className="flex items-center gap-2 px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium">
              <Globe className="w-4 h-4" />
              {currentLanguage?.label || language}
            </div>
          </div>
          
          <p className="text-gray-600 dark:text-gray-300">
            Share your thoughts and insights with the community
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 lg:p-8">
            {/* Blog Title */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Blog Title *
              </label>
              <input
                type="text"
                value={formData.blogTitle}
                onChange={(e) => handleInputChange('blogTitle', e.target.value)}
                placeholder="Enter an engaging title for your blog post..."
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 dark:text-white bg-white dark:bg-gray-700 transition-colors ${
                  errors.blogTitle 
                    ? 'border-red-500 dark:border-red-400' 
                    : 'border-gray-300 dark:border-gray-600'
                }`}
              />
              {errors.blogTitle && (
                <p className="text-red-500 text-sm mt-1">{errors.blogTitle}</p>
              )}
            </div>

            {/* Category and Author Row */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 dark:text-white bg-white dark:bg-gray-700 transition-colors ${
                    errors.category 
                      ? 'border-red-500 dark:border-red-400' 
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="text-red-500 text-sm mt-1">{errors.category}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Author *
                </label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => handleInputChange('author', e.target.value)}
                  placeholder="Author name..."
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 dark:text-white bg-white dark:bg-gray-700 transition-colors ${
                    errors.author 
                      ? 'border-red-500 dark:border-red-400' 
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                />
                {errors.author && (
                  <p className="text-red-500 text-sm mt-1">{errors.author}</p>
                )}
              </div>
            </div>

            {/* Blog Image URL */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Featured Image URL
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={formData.blogImgUrl}
                  onChange={(e) => handleInputChange('blogImgUrl', e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 dark:text-white bg-white dark:bg-gray-700 transition-colors"
                />
                <button
                  type="button"
                  className="px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  title="Upload Image"
                >
                  <Upload className="w-5 h-5" />
                </button>
              </div>
              {formData.blogImgUrl && (
                <div className="mt-3">
                  <img
                    src={formData.blogImgUrl}
                    alt="Preview"
                    className="w-full max-w-sm h-32 object-cover rounded-lg"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>

            {/* Content */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Content *
              </label>
              <RichTextEditor
                content={formData.content}
                onChange={(content) => handleInputChange('content', content)}
                placeholder="Write your blog content here..."
              />
              {errors.content && (
                <p className="text-red-500 text-sm mt-1">{errors.content}</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Publishing...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5 mr-2" />
                    Publish Blog Post
                  </>
                )}
              </button>
              
              <button
                type="button"
                onClick={() => router.push('/blog')}
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>

        {/* Language Selection Info */}
        <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
            Publishing in {currentLanguage?.label || language}
          </h3>
          <p className="text-blue-700 dark:text-blue-300">
            This blog post will be published in {currentLanguage?.label || language}. 
            To create posts in other languages, use the appropriate language URL:
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {languages
              .filter(lang => lang.value !== language)
              .map(lang => (
                <Link
                  key={lang.value}
                  href={`/add-blog/${lang.value}`}
                  className="inline-flex items-center px-3 py-1 bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-300 rounded-full text-sm hover:bg-blue-200 dark:hover:bg-blue-700 transition-colors"
                >
                  {lang.label}
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
