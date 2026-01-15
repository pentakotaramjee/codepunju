import Layout from "@/components/Layout";

export const metadata = {
  title: "Privacy Policy - CodePunju",
  description: "Privacy policy for CodePunju development services. Learn how we collect, use, and protect your personal information.",
  keywords: "privacy policy, data protection, personal information, CodePunju",
};

export default function PrivacyPolicyPage() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-bold text-gray-900 text-white mb-8">
          Privacy Policy
        </h1>

        <div className="prose prose-lg prose-invert max-w-none">
          <p className="text-gray-600 text-gray-300 mb-6">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              1. Information We Collect
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              We collect information you provide directly to us, such as when you contact us through our website,
              request a quote, or communicate with us. This may include:
            </p>
            <ul className="list-disc pl-6 text-gray-600 text-gray-300 mb-4">
              <li>Name and contact information</li>
              <li>Project requirements and details</li>
              <li>Communication history</li>
              <li>Payment information (processed securely by third-party providers)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              2. How We Use Your Information
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 text-gray-300 mb-4">
              <li>Provide and improve our services</li>
              <li>Communicate with you about your projects</li>
              <li>Send you updates and marketing communications (with your consent)</li>
              <li>Process payments and maintain financial records</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              3. Information Sharing
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              We do not sell, trade, or otherwise transfer your personal information to third parties without your consent,
              except as described in this policy. We may share your information with:
            </p>
            <ul className="list-disc pl-6 text-gray-600 text-gray-300 mb-4">
              <li>Service providers who assist in our operations</li>
              <li>Legal authorities when required by law</li>
              <li>Professional advisors (lawyers, accountants) under confidentiality agreements</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              4. Data Security
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              We implement appropriate technical and organizational measures to protect your personal information against
              unauthorized access, alteration, disclosure, or destruction. This includes:
            </p>
            <ul className="list-disc pl-6 text-gray-600 text-gray-300 mb-4">
              <li>SSL encryption for data transmission</li>
              <li>Secure server infrastructure</li>
              <li>Regular security audits</li>
              <li>Employee training on data protection</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              5. Cookies and Analytics
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              Our website uses cookies and similar technologies to improve your experience and analyze website traffic.
              You can control cookie settings through your browser preferences. We use Google Analytics to understand
              how visitors use our website, but this data is anonymized and aggregated.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              6. Your Rights
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              You have the right to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 text-gray-300 mb-4">
              <li>Access the personal information we hold about you</li>
              <li>Correct inaccurate or incomplete information</li>
              <li>Request deletion of your personal information</li>
              <li>Object to or restrict processing of your information</li>
              <li>Data portability</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              7. Contact Us
            </h2>
            <p className="text-gray-600 text-gray-300 mb-4">
              If you have any questions about this Privacy Policy or our data practices, please contact us at:
            </p>
            <div className="bg-gray-50 bg-gray-800 p-4 rounded-lg">
              <p className="text-gray-600 text-gray-300">
                Email: privacy@codepunju.cloud<br />
                Phone: +1 (555) 123-4567<br />
                Address: 123 Tech Street, Silicon Valley, CA 94000
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 text-white mb-4">
              8. Changes to This Policy
            </h2>
            <p className="text-gray-600 text-gray-300">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new
              policy on this page and updating the Last updated date.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
