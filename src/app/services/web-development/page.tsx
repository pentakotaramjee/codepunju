import Link from "next/link";
import Layout from "@/components/Layout";
import { servicesContent } from "@/lib/content";

const service = servicesContent.webDevelopment;

export const metadata = {
  title: service.title,
  description: service.metaDescription,
  keywords: service.keywords,
};

export default function WebDevelopmentPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 from-gray-900 to-gray-800 py-20">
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
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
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
                  Professional implementation of {feature.toLowerCase()} for optimal performance and user experience.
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
              Modern tech stack for scalable, maintainable web applications
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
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

      {/* Process Section */}
      <section className="py-20 bg-white bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-white mb-4">
              Our Development Process
            </h2>
            <p className="text-xl text-gray-600 text-gray-300">
              Systematic approach to deliver quality results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "Requirements gathering and planning" },
              { step: "02", title: "Design", desc: "UI/UX design and prototyping" },
              { step: "03", title: "Development", desc: "Coding and implementation" },
              { step: "04", title: "Launch", desc: "Testing, deployment, and support" }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {phase.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 text-white mb-2">
                  {phase.title}
                </h3>
                <p className="text-gray-600 text-gray-300">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Build Your Web Application?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your project requirements and create a custom web solution that meets your business goals.
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </Layout>
  );
}
