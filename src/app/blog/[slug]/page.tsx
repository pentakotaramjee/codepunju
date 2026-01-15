import Link from "next/link";
import { notFound } from "next/navigation";
import Layout from "@/components/Layout";
import ReactMarkdown from "react-markdown";

// Sample blog posts data - in production, this would come from a database
const blogPosts = [
  {
    id: 1,
    title: "10 Essential Tools for Modern Web Development in 2024",
    slug: "10-essential-tools-modern-web-development-2024",
    excerpt: "Discover the must-have tools that every web developer should know in 2024, from code editors to deployment platforms.",
    content: `
# 10 Essential Tools for Modern Web Development in 2024

As web development continues to evolve rapidly, staying updated with the right tools can significantly boost your productivity and code quality. Here are the 10 essential tools every modern web developer should know in 2024.

## 1. VS Code
Visual Studio Code remains the most popular code editor, offering excellent extensions, debugging capabilities, and a vast ecosystem of plugins.

## 2. Next.js
A React framework that enables server-side rendering, static site generation, and provides an excellent developer experience with built-in optimizations.

## 3. Tailwind CSS
A utility-first CSS framework that allows you to build custom designs without leaving your HTML, resulting in faster development and smaller bundle sizes.

## 4. TypeScript
A superset of JavaScript that adds static typing, making your code more robust and easier to maintain as your project grows.

## 5. Prisma
A next-generation ORM that simplifies database access with type-safe queries and automatic migrations.

## 6. Vercel
A deployment platform optimized for frontend frameworks, offering instant deployments, preview deployments, and global CDN.

## 7. GitHub
Version control and collaboration platform that's become essential for modern development workflows.

## 8. Figma
Design tool that's become indispensable for collaboration between designers and developers.

## 9. Postman
API testing and documentation tool that's crucial for working with REST APIs and GraphQL.

## 10. Docker
Containerization platform that ensures your applications run consistently across different environments.

These tools represent the current state of modern web development. While the specific tools may change over time, the principles of using the right tools for the job remain constant.
    `,
    publishedAt: "2024-01-15",
    readTime: "5 min read",
    category: "Web Development",
    tags: ["tools", "web development", "productivity"],
    metaTitle: "10 Essential Tools for Modern Web Development in 2024",
    metaDescription: "Discover the must-have tools that every web developer should know in 2024, from code editors to deployment platforms."
  },
  {
    id: 2,
    title: "How to Choose Between Native and Cross-Platform Mobile Apps",
    slug: "choose-between-native-cross-platform-mobile-apps",
    excerpt: "A comprehensive guide to help you decide whether to build native or cross-platform mobile applications.",
    content: `
# How to Choose Between Native and Cross-Platform Mobile Apps

Choosing between native and cross-platform mobile development is a crucial decision that impacts your app's performance, development time, and cost. Let's break down the key factors to consider.

## Understanding the Options

### Native Development
- **iOS**: Swift or Objective-C
- **Android**: Kotlin or Java
- **Pros**: Best performance, full access to device features, optimal user experience
- **Cons**: Higher development cost, longer time to market, separate codebases

### Cross-Platform Development
- **React Native**: JavaScript/React
- **Flutter**: Dart
- **Xamarin**: C#
- **Pros**: Code reusability, faster development, single codebase
- **Cons**: Potential performance limitations, learning new frameworks

## Key Decision Factors

### 1. Target Audience
Consider your users' device preferences and geographic distribution.

### 2. Budget and Timeline
Cross-platform typically offers faster development and lower costs.

### 3. Performance Requirements
Games and complex apps often require native development.

### 4. Team Expertise
Choose based on your development team's existing skills.

### 5. Future Maintenance
Consider long-term maintenance costs and update frequency.

## Conclusion

The choice depends on your specific project requirements, budget, and timeline. Evaluate each option carefully and consider consulting with experienced developers before making your decision.
    `,
    publishedAt: "2024-01-10",
    readTime: "7 min read",
    category: "Mobile Development",
    tags: ["mobile", "cross-platform", "native"],
    metaTitle: "How to Choose Between Native and Cross-Platform Mobile Apps",
    metaDescription: "A comprehensive guide to help you decide whether to build native or cross-platform mobile applications."
  }
];

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const post = blogPosts.find(p => p.slug === params.slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    keywords: post.tags.join(", "),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPosts.find(p => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <Layout>
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center text-sm text-gray-500 mb-4">
            <span>{post.category}</span>
            <span className="mx-2">•</span>
            <span>{post.publishedAt}</span>
            <span className="mx-2">•</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {post.title}
          </h1>

          <p className="text-xl text-gray-600 mb-6">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="text-sm bg-gradient-to-r from-blue-100 to-purple-100 text-purple-800 px-3 py-1 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        </header>

        {/* Content */}
        <div className="prose prose-lg max-w-none mb-12">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>

        {/* Footer */}
        <footer className="border-t border-gray-200 pt-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-600 font-semibold">CP</span>
              </div>
              <div>
                <div className="font-semibold text-gray-900">CodePunju Team</div>
                <div className="text-gray-600">Expert developers and tech enthusiasts</div>
              </div>
            </div>

            <Link
              href="/blog"
              className="text-purple-600 hover:text-purple-700 font-semibold"
            >
              ← Back to Blog
            </Link>
          </div>
        </footer>

        {/* Related Posts */}
        <section className="mt-12 pt-8 border-t border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Related Articles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogPosts
              .filter(p => p.id !== post.id)
              .slice(0, 2)
              .map((relatedPost) => (
                <div key={relatedPost.id} className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    <Link
                      href={`/blog/${relatedPost.slug}`}
                      className="hover:text-purple-600 transition-colors"
                    >
                      {relatedPost.title}
                    </Link>
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    {relatedPost.excerpt}
                  </p>
                  <div className="text-sm text-gray-500">
                    {relatedPost.readTime} • {relatedPost.publishedAt}
                  </div>
                </div>
              ))}
          </div>
        </section>
      </article>
    </Layout>
  );
}