import Link from "next/link";
import Layout from "@/components/Layout";

export const metadata = {
  title: "Pricing - CodePunju | Development Services Pricing & Packages",
  description: "Transparent pricing for web development, mobile apps, API integrations, and cloud hosting services. Get a free quote for your project.",
  keywords: "pricing, development costs, web development pricing, mobile app pricing, API pricing, cloud hosting pricing",
};

const pricingPlans = [
  {
    name: "Starter",
    price: "2,500",
    description: "Perfect for small businesses and startups",
    features: [
      "Responsive website (up to 5 pages)",
      "Basic SEO optimization",
      "Contact form integration",
      "Mobile-friendly design",
      "1 month support",
      "Basic analytics setup"
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "7,500",
    description: "Ideal for growing businesses",
    features: [
      "Advanced web application",
      "E-commerce functionality",
      "Custom API integrations",
      "Advanced SEO & analytics",
      "CMS integration",
      "3 months support",
      "Performance optimization"
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored solutions for large organizations",
    features: [
      "Complex web applications",
      "Multi-platform mobile apps",
      "Custom API development",
      "Cloud infrastructure setup",
      "Advanced security features",
      "12 months support",
      "Dedicated development team"
    ],
    popular: false,
  },
];

const servicePricing = [
  {
    service: "Web Development",
    startingPrice: "2,500",
    description: "Custom websites and web applications"
  },
  {
    service: "Mobile App Development",
    startingPrice: "5,000",
    description: "iOS and Android applications"
  },
  {
    service: "API Development",
    startingPrice: "3,000",
    description: "REST APIs and integrations"
  },
  {
    service: "Cloud Hosting Setup",
    startingPrice: "1,000",
    description: "Infrastructure and DevOps"
  },
];

export default function PricingPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Transparent Pricing
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              No hidden fees, no surprises. Get a clear quote for your development project with our straightforward pricing.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Development Packages
            </h2>
            <p className="text-xl text-gray-600">
              Choose the package that fits your project needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`bg-gray-50 rounded-lg p-8 ${
                  plan.popular ? "ring-2 ring-purple-500 relative" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <div className="text-4xl font-bold text-purple-600 mb-2">
                    {plan.price === "Custom" ? (
                      "Custom"
                    ) : (
                      <>
                        ${plan.price}
                        <span className="text-lg font-normal text-gray-600">/project</span>
                      </>
                    )}
                  </div>
                  <p className="text-gray-600">
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`w-full inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-colors ${
                    plan.popular
                      ? "bg-gradient-to-r from-blue-400 to-purple-500 text-white hover:from-blue-500 hover:to-purple-600"
                      : "bg-gray-200 text-gray-900 hover:bg-gray-300"
                  }`}
                >
                  {plan.price === "Custom" ? "Get Custom Quote" : "Get Started"}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Pricing */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Service Pricing
            </h2>
            <p className="text-xl text-gray-600">
              Starting prices for our core development services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicePricing.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg text-center shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {service.service}
                </h3>
                <div className="text-2xl font-bold text-purple-600 mb-2">
                  From ${service.startingPrice}
                </div>
                <p className="text-gray-600 text-sm">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Do you offer payment plans?
              </h3>
              <p className="text-gray-600">
                Yes, we offer flexible payment terms for larger projects. Typically, we require a 30-50% deposit to begin work, with the remainder payable upon completion.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                What is included in the price?
              </h3>
              <p className="text-gray-600">
                Our prices include planning, design, development, testing, deployment, and initial support. We provide detailed project proposals with clear scope and deliverables.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Do you provide ongoing maintenance?
              </h3>
              <p className="text-gray-600">
                Yes, we offer maintenance packages starting from $500/month, including updates, security patches, performance monitoring, and technical support.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Can I get a custom quote?
              </h3>
              <p className="text-gray-600">
                Absolutely! Every project is unique. Contact us with your specific requirements, and we'll provide a detailed, customized quote at no obligation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-400 to-purple-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Get a free, detailed quote for your project. No commitment required.
          </p>
          <Link
            href="/contact"
            className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Get Free Quote
          </Link>
        </div>
      </section>
    </Layout>
  );
}
