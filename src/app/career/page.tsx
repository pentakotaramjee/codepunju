import Link from "next/link";
import Layout from "@/components/Layout";

export const metadata = {
  title: "Careers - Join CodePunju | Development & Security Opportunities",
  description: "Join our team at CodePunju. Explore career opportunities in web development, mobile apps, cybersecurity, and software engineering. Grow your career with innovative projects.",
  keywords: "careers, jobs, web development jobs, mobile app development, cybersecurity careers, software engineering",
};

export default function CareerPage() {
  const openPositions = [
    {
      title: "Senior Full-Stack Developer",
      type: "Full-time",
      location: "Remote",
      department: "Development",
      description: "Looking for an experienced full-stack developer to work on complex web applications and lead development initiatives.",
      requirements: [
        "5+ years of full-stack development experience",
        "Expertise in React, Node.js, and modern web technologies",
        "Experience with cloud platforms (AWS/Azure)",
        "Strong problem-solving and leadership skills"
      ]
    },
    {
      title: "Mobile App Developer",
      type: "Full-time",
      location: "Remote",
      department: "Development",
      description: "Join our mobile development team to create innovative cross-platform applications for iOS and Android.",
      requirements: [
        "3+ years of mobile development experience",
        "Proficiency in React Native or Flutter",
        "Experience with native iOS/Android development",
        "Knowledge of mobile UI/UX best practices"
      ]
    },
    {
      title: "DevOps Engineer",
      type: "Full-time",
      location: "Remote",
      department: "Infrastructure",
      description: "Build and maintain scalable cloud infrastructure and CI/CD pipelines for our development projects.",
      requirements: [
        "4+ years of DevOps/Infrastructure experience",
        "Expertise in AWS, Docker, and Kubernetes",
        "Experience with CI/CD pipelines and automation",
        "Strong scripting and monitoring skills"
      ]
    },
    {
      title: "QA Automation Engineer",
      type: "Full-time",
      location: "Remote",
      department: "Quality Assurance",
      description: "Develop and maintain automated testing frameworks to ensure high-quality software delivery.",
      requirements: [
        "3+ years of QA automation experience",
        "Proficiency in Selenium, Cypress, or similar tools",
        "Experience with test automation frameworks",
        "Knowledge of API testing and performance testing"
      ]
    },
    {
      title: "Cybersecurity Consultant",
      type: "Full-time",
      location: "Remote",
      department: "Security",
      description: "Conduct security assessments, penetration testing, and help implement security best practices.",
      requirements: [
        "3+ years of cybersecurity experience",
        "Certifications like CISSP, CEH, or OSCP preferred",
        "Experience with security audits and compliance",
        "Knowledge of security tools and frameworks"
      ]
    }
  ];

  const benefits = [
    {
      title: "Remote Work",
      description: "Work from anywhere with flexible hours and a distributed team culture.",
      icon: "🏠"
    },
    {
      title: "Learning & Growth",
      description: "Continuous learning opportunities, certifications, and career development support.",
      icon: "📚"
    },
    {
      title: "Competitive Salary",
      description: "Attractive compensation packages with performance-based bonuses.",
      icon: "💰"
    },
    {
      title: "Health Benefits",
      description: "Comprehensive health insurance and wellness programs.",
      icon: "🏥"
    },
    {
      title: "Innovation Focus",
      description: "Work on cutting-edge technologies and innovative projects.",
      icon: "🚀"
    },
    {
      title: "Work-Life Balance",
      description: "Flexible schedules and generous paid time off policies.",
      icon: "⚖️"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Join Our Team
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Be part of a dynamic team that's shaping the future of technology. We're looking for passionate individuals ready to make an impact.
            </p>
            <p className="text-lg text-gray-700 mb-8">
              Currently accepting applications for various positions
            </p>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Join CodePunju?
            </h2>
            <p className="text-xl text-gray-600">
              We're more than just a workplace – we're a community of innovators
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Open Positions
            </h2>
            <p className="text-xl text-gray-600">
              Explore exciting opportunities to grow your career with us
            </p>
          </div>

          <div className="space-y-8">
            {openPositions.map((position, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-sm">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {position.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m8 0V8a2 2 0 01-2 2H8a2 2 0 01-2-2V6m8 0H8" />
                        </svg>
                        {position.type}
                      </span>
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {position.location}
                      </span>
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {position.department}
                      </span>
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="mt-4 md:mt-0 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Apply Now
                  </Link>
                </div>

                <p className="text-gray-600 mb-6">
                  {position.description}
                </p>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">
                    Requirements:
                  </h4>
                  <ul className="space-y-2">
                    {position.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start text-gray-600">
                        <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Hiring Process
            </h2>
            <p className="text-xl text-gray-600">
              A streamlined process designed to find the best talent
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Application", desc: "Submit your resume and portfolio" },
              { step: "02", title: "Screening", desc: "Initial review and technical assessment" },
              { step: "03", title: "Interview", desc: "Technical and cultural fit discussions" },
              { step: "04", title: "Offer", desc: "Welcome to the CodePunju family!" }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {phase.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {phase.title}
                </h3>
                <p className="text-gray-600">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Don't see a position that matches your skills? We're always interested in hearing from talented individuals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Apply for Open Positions
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors"
            >
              Send General Inquiry
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}