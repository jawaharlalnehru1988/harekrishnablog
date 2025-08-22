import axios from 'axios';

// API Configuration
const API_BASE_URL = 'https://dats-backend.vercel.app';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
apiClient.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', error.response?.status, error.message);
    return Promise.reject(error);
  }
);

// Types
export interface BlogPost {
  id: string;
  blogTitle: string;
  slug: string;
  content: string;
  excerpt?: string;
  author: string;
  category: string;
  tags: string[];
  blogImgUrl?: string;
  createdAt: string;
  updatedAt: string;
  language: string;
}

export interface CreateBlogRequest {
  blogTitle: string;
  blogImgUrl?: string;
  content: string;
  category: string;
  author: string;
}

export interface BlogListResponse {
  blogs: BlogPost[];
  total: number;
  page?: number;
  limit?: number;
}

// Blog API Service
export const blogService = {
  // Get all blogs for a specific language
  getBlogsByLanguage: async (language: string): Promise<BlogPost[]> => {
    try {
      const response = await apiClient.get<BlogPost[]>(`/blog/${language}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch blogs for language: ${language}`, error);
      throw error;
    }
  },

  // Get all blogs (all languages)
  getAllBlogs: async (): Promise<BlogPost[]> => {
    try {
      const response = await apiClient.get<BlogPost[]>('/blog');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch all blogs', error);
      throw error;
    }
  },

  // Get blog by slug and language
  getBlogBySlug: async (slug: string, language: string): Promise<BlogPost> => {
    try {
      const response = await apiClient.get<BlogPost>(`/blog/${language}/${slug}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch blog: ${slug} in ${language}`, error);
      throw error;
    }
  },

  // Get blogs by category and language
  getBlogsByCategory: async (category: string, language: string): Promise<BlogPost[]> => {
    try {
      const response = await apiClient.get<BlogPost[]>(`/blog/${language}/category/${category}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch blogs for category: ${category} in ${language}`, error);
      throw error;
    }
  },

  // Create new blog post
  createBlog: async (blogData: CreateBlogRequest, language: string): Promise<BlogPost> => {
    try {
      const response = await apiClient.post<BlogPost>(`/blog/${language}`, blogData);
      return response.data;
    } catch (error) {
      console.error(`Failed to create blog in ${language}`, error);
      throw error;
    }
  },

  // Update blog post
  updateBlog: async (id: string, blogData: Partial<CreateBlogRequest>, language: string): Promise<BlogPost> => {
    try {
      const response = await apiClient.put<BlogPost>(`/blog/${language}/${id}`, blogData);
      return response.data;
    } catch (error) {
      console.error(`Failed to update blog: ${id} in ${language}`, error);
      throw error;
    }
  },

  // Delete blog post
  deleteBlog: async (id: string, language: string): Promise<void> => {
    try {
      await apiClient.delete(`/blog/${language}/${id}`);
    } catch (error) {
      console.error(`Failed to delete blog: ${id} in ${language}`, error);
      throw error;
    }
  },

  // Search blogs
  searchBlogs: async (query: string, language?: string): Promise<BlogPost[]> => {
    try {
      const url = language ? `/blog/${language}/search` : '/blog/search';
      const response = await apiClient.get<BlogPost[]>(url, {
        params: { q: query }
      });
      return response.data;
    } catch (error) {
      console.error(`Failed to search blogs with query: ${query}`, error);
      throw error;
    }
  }
};

// Language Service
export const languageService = {
  // Get available languages
  getAvailableLanguages: async (): Promise<string[]> => {
    try {
      const response = await apiClient.get<string[]>('/blog/languages');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch available languages', error);
      // Return default languages if API fails
      return ['english', 'tamil', 'kannada', 'telugu', 'hindi'];
    }
  },

  // Get blog statistics by language
  getLanguageStats: async (language: string): Promise<{ totalBlogs: number; categories: string[] }> => {
    try {
      const response = await apiClient.get(`/blog/${language}/stats`);
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch stats for language: ${language}`, error);
      throw error;
    }
  }
};

// Export axios instance for custom usage
export { apiClient };

// Export constants
export const API_ENDPOINTS = {
  BLOG: '/blog',
  BLOG_BY_LANGUAGE: (lang: string) => `/blog/${lang}`,
  BLOG_BY_SLUG: (lang: string, slug: string) => `/blog/${lang}/${slug}`,
  BLOG_BY_CATEGORY: (lang: string, category: string) => `/blog/${lang}/category/${category}`,
  SEARCH: (lang?: string) => lang ? `/blog/${lang}/search` : '/blog/search',
  LANGUAGES: '/blog/languages',
  STATS: (lang: string) => `/blog/${lang}/stats`
} as const;
