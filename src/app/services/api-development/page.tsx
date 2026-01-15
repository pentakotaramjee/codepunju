import Link from "next/link";
import Layout from "@/components/Layout";
import { servicesContent } from "@/lib/content";

const service = servicesContent.apiDevelopment;

export const metadata = {
  title: service.title,
  description: service.metaDescription,
  keywords: service.keywords,
};

export default function ApiDevelopmentPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 to-indigo-100 from-gray-900 to-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 text-white mb-6">
              {service.hero.title}
            </h1>
            <p className="text-xl text-gray-600 text-gray-300 mb-8 max-w-3xl mx-auto">
              {service.hero.subtitle}
            </p>
            <Link
              href="/contact"
              className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-20 bg-white bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-gray-600 text-gray-300 leading-relaxed mb-12">
              {service.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {service.features.map((feature, index) => (
              <div key={index} className="bg-gray-50 bg-gray-800 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 text-white mb-3">
                  {feature}
                </h3>
                <p className="text-gray-600 text-gray-300">
                  Professional implementation of {feature.toLowerCase()} for robust backend systems.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 bg-gray-50 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-white mb-4">
              Technologies We Use
            </h2>
            <p className="text-xl text-gray-600 text-gray-300">
              Modern backend technologies for scalable API development
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {service.technologies.map((tech, index) => (
              <div key={index} className="bg-white bg-gray-900 p-4 rounded-lg text-center shadow-sm">
                <div className="text-lg font-semibold text-gray-900 text-white">
                  {tech}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API Types Section */}
      <section className="py-20 bg-white bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-white mb-4">
              API Development Services
            </h2>
            <p className="text-xl text-gray-600 text-gray-300">
              Comprehensive API solutions for modern applications
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 bg-gray-800 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 text-white mb-4">
                REST APIs
              </h3>
              <p className="text-gray-600 text-gray-300 mb-4">
                Traditional RESTful APIs with HTTP methods for reliable data exchange.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600 text-gray-400">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  CRUD operations
                </li>
                <li className="flex items-center text-gray-600 text-gray-400">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  JSON responses
                </li>
                <li className="flex items-center text-gray-600 text-gray-400">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Authentication & authorization
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 bg-gray-800 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 text-white mb-4">
                GraphQL APIs
              </h3>
              <p className="text-gray-600 text-gray-300 mb-4">
                Modern GraphQL APIs for efficient data fetching and flexible queries.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600 text-gray-400">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Single endpoint
                </li>
                <li className="flex items-center text-gray-600 text-gray-400">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Precise data fetching
                </li>
                <li className="flex items-center text-gray-600 text-gray-400">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Strong typing
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Need a Robust API Solution?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Let's design and build APIs that power your applications and integrate seamlessly with your systems.
          </p>
          <Link
            href="/contact"
            className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Discuss Your API Needs
          </Link>
        </div>
      </section>
    </Layout>
  );
}
