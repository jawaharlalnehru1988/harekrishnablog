import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

// Define available categories
const categories = {
  ekadasi: {
    name: "Ekadasi",
    description: "Discover the spiritual significance of Ekadasi fasting and its observances in the Vedic tradition.",
    color: "from-purple-400 to-pink-400"
  },
  how: {
    name: "How",
    description: "Step-by-step guides and tutorials on spiritual practices and web development.",
    color: "from-blue-400 to-indigo-400"
  },
  what: {
    name: "What",
    description: "Explanations and definitions of spiritual concepts and technical topics.",
    color: "from-green-400 to-emerald-400"
  },
  when: {
    name: "When",
    description: "Timing and scheduling for spiritual observances and development practices.",
    color: "from-yellow-400 to-orange-400"
  },
  why: {
    name: "Why",
    description: "Understanding the deeper reasons behind spiritual practices and technical decisions.",
    color: "from-red-400 to-pink-400"
  },
  where: {
    name: "Where",
    description: "Locations, resources, and places of significance in spiritual and technical journeys.",
    color: "from-teal-400 to-cyan-400"
  },
  challenge: {
    name: "Challenge",
    description: "Overcome obstacles and grow through spiritual and technical challenges.",
    color: "from-indigo-400 to-purple-400"
  }
};

// Sample posts for each category (in a real app, this would come from a database or CMS)
const samplePosts = {
  ekadasi: [
    {
      title: "Understanding Ekadasi: The Sacred Fast",
      excerpt: "Learn about the spiritual significance of Ekadasi and how to observe this sacred fast properly.",
      date: "2025-08-20",
      author: "Spiritual Guide",
      slug: "understanding-ekadasi-sacred-fast"
    },
    {
      title: "Ekadasi Calendar 2025",
      excerpt: "Complete calendar of Ekadasi dates for the year 2025 with their spiritual significance.",
      date: "2025-08-18",
      author: "Calendar Team",
      slug: "ekadasi-calendar-2025"
    }
  ],
  how: [
    {
      title: "How to Build a Next.js Blog",
      excerpt: "Step-by-step guide to creating a modern blog with Next.js and Tailwind CSS.",
      date: "2025-08-19",
      author: "Dev Team",
      slug: "how-to-build-nextjs-blog"
    }
  ],
  what: [
    {
      title: "What is Bhakti Yoga?",
      excerpt: "Understanding the path of devotion and its role in spiritual development.",
      date: "2025-08-17",
      author: "Spiritual Guide",
      slug: "what-is-bhakti-yoga"
    }
  ],
  when: [
    {
      title: "When to Practice Meditation",
      excerpt: "Optimal times for meditation practice according to Vedic traditions.",
      date: "2025-08-16",
      author: "Meditation Teacher",
      slug: "when-to-practice-meditation"
    }
  ],
  why: [
    {
      title: "Why Chanting is Important",
      excerpt: "The science and spirituality behind the practice of chanting sacred mantras.",
      date: "2025-08-15",
      author: "Kirtan Leader",
      slug: "why-chanting-is-important"
    }
  ],
  where: [
    {
      title: "Where to Find Spiritual Community",
      excerpt: "Discovering local and online communities for spiritual growth and support.",
      date: "2025-08-14",
      author: "Community Guide",
      slug: "where-to-find-spiritual-community"
    }
  ],
  challenge: [
    {
      title: "30-Day Spiritual Challenge",
      excerpt: "Transform your daily routine with this comprehensive 30-day spiritual practice challenge.",
      date: "2025-08-13",
      author: "Challenge Master",
      slug: "30-day-spiritual-challenge"
    }
  ]
};

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = categories[params.slug as keyof typeof categories];
  const posts = samplePosts[params.slug as keyof typeof samplePosts] || [];

  if (!category) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Navigation */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
        </div>

        {/* Category Header */}
        <div className="text-center mb-12">
          <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${category.color} text-white font-semibold mb-4`}>
            {category.name}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {category.name} Posts
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {category.description}
          </p>
        </div>

        {/* Posts Grid */}
        {posts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <article
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
              >
                <div className={`h-48 bg-gradient-to-br ${category.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 text-gray-900 rounded-full text-sm font-medium">
                      {category.name}
                    </span>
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
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-200"
                  >
                    Read More
                    <ArrowLeft className="ml-1 w-4 h-4 rotate-180" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className={`inline-block w-16 h-16 rounded-full bg-gradient-to-r ${category.color} mb-4 flex items-center justify-center`}>
              <span className="text-2xl text-white font-bold">
                {category.name.charAt(0)}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              No posts yet in {category.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              We're working on adding amazing content to this category. Check back soon!
            </p>
            <Link
              href="/blog"
              className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
            >
              Browse All Posts
            </Link>
          </div>
        )}

        {/* Related Categories */}
        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Explore Other Categories
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {Object.entries(categories)
              .filter(([slug]) => slug !== params.slug)
              .map(([slug, cat]) => (
                <Link
                  key={slug}
                  href={`/blog/category/${slug}`}
                  className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${cat.color} text-white font-semibold hover:scale-105 transition-transform duration-200`}
                >
                  {cat.name}
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Generate metadata for each category page
export async function generateMetadata({ params }: CategoryPageProps) {
  const category = categories[params.slug as keyof typeof categories];
  
  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  return {
    title: `${category.name} Posts | Hare Krishna Blog`,
    description: category.description,
  };
}

// Generate static params for all categories
export async function generateStaticParams() {
  return Object.keys(categories).map((slug) => ({
    slug,
  }));
}
