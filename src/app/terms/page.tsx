import Layout from "@/components/Layout";

export const metadata = {
  title: "Terms of Service - CodePunju",
  description: "Terms of service for CodePunju development services. Read our terms and conditions for using our services.",
  keywords: "terms of service, terms and conditions, service agreement, CodePunju",
};

export default function TermsPage() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-bold text-gray-900 text-white mb-8">
          Terms of Service
        </h1>

        <div className="prose prose-lg prose-invert max-w-none">
          <p className="text-gray-600 text-gray-300 mb-6">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              By accessing and using CodePunju's services, you accept and agree to be bound by the terms and provision
              of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              2. Services
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              CodePunju provides web development, mobile application development, API development, cloud hosting,
              and related technology services. All services are provided on a project basis with agreed-upon
              deliverables and timelines.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              3. Project Process
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              Our development process typically includes:
            </p>
            <ul className="list-disc pl-6 text-gray-600 text-gray-300 mb-4">
              <li>Initial consultation and requirements gathering</li>
              <li>Proposal and contract signing</li>
              <li>Design and development phases</li>
              <li>Testing and quality assurance</li>
              <li>Deployment and launch</li>
              <li>Post-launch support and maintenance</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              4. Payment Terms
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              Payment terms are specified in individual project contracts. Generally:
            </p>
            <ul className="list-disc pl-6 text-gray-600 text-gray-300 mb-4">
              <li>Deposit of 30-50% required to commence work</li>
              <li>Milestone payments as project progresses</li>
              <li>Final payment upon project completion</li>
              <li>Late payments may incur additional fees</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              5. Intellectual Property
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              Upon full payment, the client receives full ownership of the developed product, including source code,
              designs, and related materials. CodePunju retains the right to use anonymized project information
              for portfolio and marketing purposes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              6. Confidentiality
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              Both parties agree to maintain confidentiality of proprietary information, client data, and project
              details. This obligation continues indefinitely beyond the project completion.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              7. Warranties and Liability
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              CodePunju warrants that services will be performed in a professional manner. We provide bug fixes
              for issues discovered within 30 days of project completion. Our liability is limited to the project
              fee paid. We are not liable for indirect damages or losses.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              8. Termination
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              Either party may terminate the agreement with written notice. Client remains responsible for payment
              for work completed up to the termination date. CodePunju will provide all work completed to date.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              9. Maintenance and Support
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              Post-launch support is available through separate maintenance agreements. This includes bug fixes,
              updates, and technical support. Support terms are defined in individual maintenance contracts.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              10. Governing Law
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              This agreement is governed by the laws of the jurisdiction specified in the project contract.
              Any disputes will be resolved through arbitration before proceeding to litigation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              11. Contact Information
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              For questions about these terms, please contact us at:
            </p>
            <div className="bg-gray-50 bg-gray-800 p-4 rounded-lg">
              <p className="text-gray-600 text-gray-300">
                Email: legal@codepunju.cloud<br />
                Phone: +1 (555) 123-4567<br />
                Address: 123 Tech Street, Silicon Valley, CA 94000
              </p>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
