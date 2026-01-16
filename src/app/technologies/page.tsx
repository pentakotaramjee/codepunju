import Layout from "@/components/Layout";
import { technologies } from "@/lib/content";

export const metadata = {
  title: "Technology Stack - CodePunju | Complete Development & Security Technologies",
  description: "Explore our comprehensive technology stack covering web development, mobile apps, APIs, cloud hosting, QA testing, and security services. Modern tools for scalable, secure development.",
  keywords: "technology stack, development tools, programming languages, frameworks, cloud platforms, databases, testing tools, security technologies, QA automation",
};

export default function TechnologiesPage() {
  // Group technologies by category
  const groupedTech = technologies.reduce((acc, tech) => {
    if (!acc[tech.category]) {
      acc[tech.category] = [];
    }
    acc[tech.category].push(tech);
    return acc;
  }, {} as Record<string, typeof technologies>);

  const categoryColors = {
    Frontend: "bg-gradient-to-r from-blue-100 to-purple-100 text-purple-800",
    Backend: "bg-green-100 text-green-800",
    Mobile: "bg-pink-100 text-pink-800",
    Database: "bg-purple-100 text-purple-800",
    Cloud: "bg-orange-100 text-orange-800",
    DevOps: "bg-red-100 text-red-800",
    Testing: "bg-yellow-100 text-yellow-800",
    Security: "bg-gray-100 text-gray-800",
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Our Technology Stack
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              We leverage cutting-edge technologies across web development, mobile apps, APIs, cloud infrastructure, testing, and security to deliver comprehensive solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Technologies Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {Object.entries(groupedTech).map(([category, techs]) => (
            <div key={category} className="mb-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {category} Technologies
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  {category === 'Frontend' && 'Modern frameworks for exceptional user experiences'}
                  {category === 'Backend' && 'Scalable server-side technologies and APIs'}
                  {category === 'Mobile' && 'Cross-platform and native mobile development frameworks'}
                  {category === 'Database' && 'Reliable data storage and management solutions'}
                  {category === 'Cloud' && 'Leading cloud platforms for deployment and scaling'}
                  {category === 'DevOps' && 'Automation tools for efficient development and deployment'}
                  {category === 'Testing' && 'Comprehensive testing frameworks and quality assurance tools'}
                  {category === 'Security' && 'Security standards, compliance frameworks, and protection tools'}
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-6">
                {techs.map((tech, index) => (
                  <div key={index} className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow text-center w-40">
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-3 ${categoryColors[tech.category as keyof typeof categoryColors]}`}>
                      {tech.category}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {tech.name}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Our Stack */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Our Technology Stack?
            </h2>
            <p className="text-xl text-gray-600">
              Carefully selected technologies that ensure quality, performance, and maintainability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Performance Optimized
              </h3>
              <p className="text-gray-600">
                Technologies chosen for speed, scalability, and optimal user experience.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Security First
              </h3>
              <p className="text-gray-600">
                Built-in security features and best practices across all technologies.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Developer Friendly
              </h3>
              <p className="text-gray-600">
                Modern development experience with excellent tooling and community support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-400 to-purple-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Build with Modern Tech?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Let's leverage the best technologies to create something amazing for your business.
          </p>
          <a
            href="/contact"
            className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Start Your Project
          </a>
        </div>
      </section>
    </Layout>
  );
}
