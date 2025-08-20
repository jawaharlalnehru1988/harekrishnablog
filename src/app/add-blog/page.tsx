import Link from "next/link";
import { Globe, Plus, ArrowRight } from "lucide-react";

const languages = [
  { 
    value: 'english', 
    label: 'English',
    description: 'Create blog posts in English',
    flag: '🇺🇸'
  },
  { 
    value: 'tamil', 
    label: 'Tamil',
    description: 'தமிழில் பதிவுகளை உருவாக்கவும்',
    flag: '🇮🇳'
  },
  { 
    value: 'telugu', 
    label: 'Telugu',
    description: 'తెలుగులో బ్లాగ్ పోస్ట్‌లను సృష్టించండి',
    flag: '🇮🇳'
  },
  { 
    value: 'kannada', 
    label: 'Kannada',
    description: 'ಕನ್ನಡದಲ್ಲಿ ಬ್ಲಾಗ್ ಪೋಸ್ಟ್‌ಗಳನ್ನು ರಚಿಸಿ',
    flag: '🇮🇳'
  },
  { 
    value: 'hindi', 
    label: 'Hindi',
    description: 'हिंदी में ब्लॉग पोस्ट बनाएं',
    flag: '🇮🇳'
  }
];

export default function AddBlogLanguageSelect() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
            <Plus className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Create New Blog Post
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Choose your preferred language to start writing your blog post. Share your spiritual insights with the community.
          </p>
        </div>

        {/* Language Selection */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {languages.map((language) => (
            <Link
              key={language.value}
              href={`/add-blog/${language.value}`}
              className="group"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transform hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-3xl">{language.flag}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {language.label}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {language.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <Globe className="w-4 h-4" />
                    <span>{language.label}</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Multi-language Support
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-gray-700 dark:text-gray-300">
            <div>
              <h3 className="font-semibold mb-2">Rich Text Editor</h3>
              <p className="text-sm">
                Create beautiful blog posts with our advanced rich text editor supporting images, links, formatting, and more.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Category Organization</h3>
              <p className="text-sm">
                Organize your posts with predefined categories like Ekadasi, How-to guides, and spiritual insights.
              </p>
            </div>
          </div>
        </div>

        {/* Back to Blog */}
        <div className="text-center mt-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            ← Back to Blog
          </Link>
        </div>
      </div>
    </div>
  );
}

export const metadata = {
  title: "Add New Blog Post | Hare Krishna Blog",
  description: "Create and publish new blog posts in multiple languages including English, Tamil, Telugu, Kannada, and Hindi.",
};
