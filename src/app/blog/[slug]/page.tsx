import Link from "next/link";
import { ArrowLeft, Calendar, User, Share2, Heart } from "lucide-react";
import { notFound } from "next/navigation";

interface BlogPostProps {
  params: {
    slug: string;
  };
}

// Types for blog data
interface BlogPost {
  _id: string;
  blogTitle: string;
  blogImgUrl: string;
  content: string;
  author: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

// Function to fetch all blog posts
async function getAllBlogPosts(): Promise<BlogPost[]> {
  try {
    const response = await fetch('https://dats-backend.vercel.app/blog', {
      cache: 'no-store'
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch blog posts');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
}

// Function to create slug from title
function createSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Function to find post by slug
function findPostBySlug(posts: BlogPost[], slug: string): BlogPost | null {
  return posts.find(post => createSlug(post.blogTitle) === slug) || null;
}

// Function to format date
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

// Function to extract excerpt from HTML content
function extractExcerpt(htmlContent: string, maxLength: number = 160): string {
  const textContent = htmlContent.replace(/<[^>]*>/g, '');
  const decodedContent = textContent.replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"');
  return decodedContent.length > maxLength 
    ? decodedContent.substring(0, maxLength).trim() + '...'
    : decodedContent;
}

// Function to calculate reading time
function calculateReadingTime(content: string): string {
  const textContent = content.replace(/<[^>]*>/g, '');
  const words = textContent.split(/\s+/).length;
  const readingTime = Math.ceil(words / 200); // Average reading speed: 200 words per minute
  return `${readingTime} min read`;
}

// Function to extract tags from content (basic implementation)
function extractTags(category: string, content: string): string[] {
  const tags = [category];
  
  // Add some basic tags based on content
  const contentLower = content.toLowerCase();
  if (contentLower.includes('krishna')) tags.push('Krishna');
  if (contentLower.includes('bhagavad')) tags.push('Bhagavad Gita');
  if (contentLower.includes('meditation')) tags.push('Meditation');
  if (contentLower.includes('spiritual')) tags.push('Spiritual');
  if (contentLower.includes('devotional')) tags.push('Devotional');
  
  return [...new Set(tags)]; // Remove duplicates
}

export default async function BlogPost({ params }: BlogPostProps) {
  const allPosts = await getAllBlogPosts();
  const post = findPostBySlug(allPosts, params.slug);

  if (!post) {
    notFound();
  }

  const readTime = calculateReadingTime(post.content);
  const tags = extractTags(post.category, post.content);
  
  // Get related posts (same category, excluding current post)
  const relatedPosts = allPosts
    .filter(p => p.category === post.category && p._id !== post._id)
    .slice(0, 2)
    .map(p => ({
      title: p.blogTitle,
      excerpt: extractExcerpt(p.content, 100),
      slug: createSlug(p.blogTitle)
    }));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

        {/* Article Header */}
        <header className="mb-12">
          <div className="mb-6">
            <Link
              href={`/blog/category/${post.category.toLowerCase()}`}
              className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 text-white text-sm font-medium hover:scale-105 transition-transform"
            >
              {post.category}
            </Link>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            {post.blogTitle}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-gray-600 dark:text-gray-400 mb-6">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{formatDate(post.createdAt)}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <span>{post.author}</span>
            </div>
            <span>{readTime}</span>
          </div>

          {/* Featured Image */}
          {post.blogImgUrl && (
            <div className="mb-8 rounded-xl overflow-hidden">
              <img
                src={post.blogImgUrl}
                alt={post.blogTitle}
                className="w-full h-64 sm:h-80 object-cover"
              />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center gap-4 mb-8">
            <button className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors">
              <Heart className="w-4 h-4" />
              Like
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors">
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>
        </header>

        {/* Article Content */}
        <article className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 lg:p-12 overflow-hidden">
          <div 
            className="prose prose-lg dark:prose-invert max-w-none break-words"
            style={{ 
              wordWrap: 'break-word',
              overflowWrap: 'break-word',
              wordBreak: 'break-word',
              maxWidth: '100%'
            }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>

        {/* Author Bio */}
        <div className="mt-12 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold text-xl">
              {post.author.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                About {post.author}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Passionate writer and spiritual seeker sharing insights on the journey of self-discovery and devotional practices.
              </p>
            </div>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Related Posts
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedPosts.map((relatedPost, index) => (
                <Link key={index} href={`/blog/${relatedPost.slug}`} className="group">
                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2 line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 line-clamp-3">
                      {relatedPost.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Generate metadata for each blog post
export async function generateMetadata({ params }: BlogPostProps) {
  const allPosts = await getAllBlogPosts();
  const post = findPostBySlug(allPosts, params.slug);
  
  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const excerpt = extractExcerpt(post.content);

  return {
    title: `${post.blogTitle} | Hare Krishna Blog`,
    description: excerpt,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.blogTitle,
      description: excerpt,
      type: "article",
      publishedTime: post.createdAt,
      authors: [post.author],
      images: post.blogImgUrl ? [post.blogImgUrl] : [],
    },
  };
}

// Generate static params for all blog posts
export async function generateStaticParams() {
  const allPosts = await getAllBlogPosts();
  
  return allPosts.map((post) => ({
    slug: createSlug(post.blogTitle),
  }));
}
