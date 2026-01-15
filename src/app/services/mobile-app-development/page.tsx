import Link from "next/link";
import Layout from "@/components/Layout";
import { servicesContent } from "@/lib/content";

const service = servicesContent.mobileDevelopment;

export const metadata = {
  title: service.title,
  description: service.metaDescription,
  keywords: service.keywords,
};

export default function MobileDevelopmentPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-100 from-gray-900 to-gray-800 py-20">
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
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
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
                  Expert implementation of {feature.toLowerCase()} for engaging mobile experiences.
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
              Cross-platform and native development frameworks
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

      {/* Platforms Section */}
      <section className="py-20 bg-white bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-white mb-4">
              Mobile Platforms We Support
            </h2>
            <p className="text-xl text-gray-600 text-gray-300">
              Comprehensive coverage for all major mobile platforms
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-black rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">iOS</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-white mb-2">
                iOS Development
              </h3>
              <p className="text-gray-600 text-gray-300">
                Native iOS apps with Swift, optimized for iPhone and iPad
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">A</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-white mb-2">
                Android Development
              </h3>
              <p className="text-gray-600 text-gray-300">
                Native Android apps with Kotlin, supporting all Android devices
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">X</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-white mb-2">
                Cross-Platform
              </h3>
              <p className="text-gray-600 text-gray-300">
                Single codebase for iOS, Android, and web with React Native or Flutter
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Launch Your Mobile App?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your mobile app idea and create an engaging experience for your users.
          </p>
          <Link
            href="/contact"
            className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Start Your App Project
          </Link>
        </div>
      </section>
    </Layout>
  );
}
