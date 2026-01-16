import Link from "next/link";
import Layout from "@/components/Layout";

export const metadata = {
  title: "Portfolio - CodePunju | Our Development Projects & Case Studies",
  description: "Explore our portfolio of successful web development, mobile apps, API integrations, and cloud solutions. Real projects with measurable results.",
  keywords: "portfolio, case studies, development projects, web applications, mobile apps, success stories",
};

const projects = [
  {
    title: "Enterprise E-Commerce Platform",
    category: "Web Development",
    description: "Full-stack e-commerce solution with advanced payment processing, inventory management, and comprehensive admin dashboard built with modern web technologies.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    image: "/images/ecommerce.svg",
    results: "300% increase in conversion rate, 50% faster load times, $2M+ annual revenue"
  },
  {
    title: "Cross-Platform Fitness App",
    category: "Mobile App Development",
    description: "Native mobile application for fitness tracking with social features, personalized workout plans, and health metrics integration across iOS and Android platforms.",
    technologies: ["React Native", "Firebase", "MongoDB", "HealthKit"],
    image: "/images/fitness.svg",
    results: "150K+ downloads, 4.8 star rating, 85% user retention rate"
  },
  {
    title: "Scalable SaaS API Platform",
    category: "API Development & Integrations",
    description: "High-performance REST and GraphQL APIs for enterprise SaaS platform with microservices architecture, third-party integrations, and comprehensive documentation.",
    technologies: ["Node.js", "GraphQL", "Redis", "AWS Lambda"],
    image: "/images/api.svg",
    results: "99.9% uptime, 25M+ API calls monthly, 50+ integrated services"
  },
  {
    title: "Cloud Infrastructure Migration",
    category: "Cloud Hosting & DevOps",
    description: "Complete migration from legacy on-premises infrastructure to scalable cloud environment with automated CI/CD pipelines, monitoring, and disaster recovery.",
    technologies: ["AWS", "Docker", "Kubernetes", "Terraform"],
    image: "/images/cloud.svg",
    results: "70% cost reduction, 99.95% uptime, 10x faster deployments"
  },
  {
    title: "Automated Testing Suite",
    category: "QA Testing Services",
    description: "Comprehensive quality assurance framework with automated testing, performance testing, and security testing for web and mobile applications.",
    technologies: ["Selenium", "Cypress", "Jest", "Postman", "JMeter"],
    image: "/images/api.svg",
    results: "95% test coverage, 80% reduction in bugs, 24/7 automated testing"
  },
  {
    title: "Enterprise Security Implementation",
    category: "App & Network Security Services",
    description: "End-to-end security solution including penetration testing, network security hardening, data encryption, and compliance frameworks for enterprise applications.",
    technologies: ["OWASP", "NIST", "Firewalls", "SIEM", "Encryption"],
    image: "/images/healthcare.svg",
    results: "Zero security breaches, SOC 2 Type II compliant, 100% data encryption"
  },
  {
    title: "ISO 27001 Compliance Audit",
    category: "Security Audits",
    description: "Comprehensive security audit and compliance assessment leading to ISO 27001 certification, including risk assessment, gap analysis, and remediation roadmap.",
    technologies: ["ISO 27001", "ISO 9001", "SOC 2", "Cert-In", "NIST"],
    image: "/images/cloud.svg",
    results: "ISO 27001 certified, 40 vulnerabilities remediated, 100% compliance achieved"
  }
];

export default function PortfolioPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Discover our successful projects and see how we've helped businesses achieve their digital goals.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-gray-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-purple-600 bg-gradient-to-r from-blue-100 to-purple-100 px-2 py-1 rounded">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 mb-4">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">
                      Technologies:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <span key={idx} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="text-sm font-semibold text-green-600 mb-2">
                      Results:
                    </h4>
                    <p className="text-sm text-gray-600">
                      {project.results}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Track Record
            </h2>
            <p className="text-xl text-gray-600">
              Numbers that speak for themselves
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">
                500+
              </div>
              <div className="text-gray-600">
                Projects Completed
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">
                98%
              </div>
              <div className="text-gray-600">
                Client Satisfaction
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">
                15+
              </div>
              <div className="text-gray-600">
                Years Experience
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">
                24/7
              </div>
              <div className="text-gray-600">
                Support Available
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-400 to-purple-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Be Our Next Success Story?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and create something that drives real results for your business.
          </p>
          <Link
            href="/contact"
            className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </Layout>
  );
}
