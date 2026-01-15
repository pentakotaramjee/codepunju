import Link from "next/link";
import Layout from "@/components/Layout";
import { blogTopics } from "@/lib/content";

export const metadata = {
  title: "Blog - CodePunju | Development Insights & Technology Trends",
  description: "Stay updated with the latest development trends, tutorials, and insights from CodePunju's expert team.",
  keywords: "development blog, web development tips, technology trends, programming tutorials, software development",
};

// Sample blog posts - in production, this would come from a database
const blogPosts = [
  {
    id: 1,
    title: "10 Essential Tools for Modern Web Development in 2024",
    slug: "10-essential-tools-modern-web-development-2024",
    excerpt: "Discover the must-have tools that every web developer should know in 2024, from code editors to deployment platforms.",
    content: "Full article content here...",
    publishedAt: "2024-01-15",
    readTime: "5 min read",
    category: "Web Development",
    tags: ["tools", "web development", "productivity"]
  },
  {
    id: 2,
    title: "How to Choose Between Native and Cross-Platform Mobile Apps",
    slug: "choose-between-native-cross-platform-mobile-apps",
    excerpt: "A comprehensive guide to help you decide whether to build native or cross-platform mobile applications.",
    content: "Full article content here...",
    publishedAt: "2024-01-10",
    readTime: "7 min read",
    category: "Mobile Development",
    tags: ["mobile", "cross-platform", "native"]
  },
  {
    id: 3,
    title: "Building Scalable APIs: Best Practices and Common Pitfalls",
    slug: "building-scalable-apis-best-practices-pitfalls",
    excerpt: "Learn how to design and build APIs that can handle growth while avoiding common architectural mistakes.",
    content: "Full article content here...",
    publishedAt: "2024-01-05",
    readTime: "8 min read",
    category: "API Development",
    tags: ["api", "scalability", "architecture"]
  },
  {
    id: 4,
    title: "The Future of Cloud Computing: Trends to Watch",
    slug: "future-cloud-computing-trends-watch",
    excerpt: "Explore the emerging trends in cloud computing that will shape the technology landscape in the coming years.",
    content: "Full article content here...",
    publishedAt: "2024-01-01",
    readTime: "6 min read",
    category: "Cloud Computing",
    tags: ["cloud", "trends", "future"]
  },
  {
    id: 5,
    title: "SEO Strategies for Single Page Applications",
    slug: "seo-strategies-single-page-applications",
    excerpt: "Master the art of SEO for SPAs with practical techniques and tools to improve your search rankings.",
    content: "Full article content here...",
    publishedAt: "2023-12-28",
    readTime: "9 min read",
    category: "SEO",
    tags: ["seo", "spa", "javascript"]
  },
  {
    id: 6,
    title: "DevOps Automation: Streamlining Your Development Pipeline",
    slug: "devops-automation-streamlining-development-pipeline",
    excerpt: "Learn how to automate your development pipeline for faster, more reliable software delivery.",
    content: "Full article content here...",
    publishedAt: "2023-12-20",
    readTime: "10 min read",
    category: "DevOps",
    tags: ["devops", "automation", "ci/cd"]
  }
];

export default function BlogPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Development Blog
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Insights, tutorials, and trends from our expert development team. Stay ahead in the ever-evolving tech world.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-gray-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-4xl font-bold mb-2">{post.category.split(' ')[0]}</div>
                    <div className="text-sm opacity-90">{post.category}</div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <span>{post.publishedAt}</span>
                    <span className="mx-2">•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    <Link href={`/blog/${post.slug}`} className="hover:text-purple-600 transition-colors">
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-xs bg-gradient-to-r from-blue-100 to-purple-100 text-purple-800 px-2 py-1 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-purple-600 hover:text-purple-700 font-semibold"
                  >
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Subscribe to our newsletter for the latest development insights and tutorials.
          </p>

          <form className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-400 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-500 hover:to-purple-600 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular Topics
            </h2>
            <p className="text-xl text-gray-600">
              What our readers are interested in
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {blogTopics.slice(0, 10).map((topic, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg text-center hover:bg-gray-100 transition-colors cursor-pointer">
                <span className="text-sm text-gray-700">
                  {topic.split(':')[0].substring(0, 30)}...
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
