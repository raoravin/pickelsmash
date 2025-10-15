import Navbar from "@/components/Navbar";

export const SITE_CONFIG = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Your Website",
  domain: process.env.NEXT_PUBLIC_SITE_DOMAIN || "https://example.com",
  company: process.env.NEXT_PUBLIC_COMPANY_NAME || "Your Company Name",
  location: process.env.NEXT_PUBLIC_COMPANY_LOCATION || "Your City, Country",
  address:
    process.env.NEXT_PUBLIC_COMPANY_ADDRESS ||
    "123 Business Center, Your City, Country",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "support@example.com",
};

export const metadata = {
  title: `Privacy Policy | ${SITE_CONFIG.name}`,
  description: `Privacy Policy for ${SITE_CONFIG.name}, operated by ${SITE_CONFIG.company}. Learn how we collect, use, and protect your data.`,
  metadataBase: new URL(SITE_CONFIG.domain),
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f0f0f] to-[#1b1b1b] ">
      <Navbar />
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-400 mb-14 text-center">
          Privacy Policy
        </h1>

        <section className="space-y-8 text-gray-300 leading-relaxed">
          {/* 1. Introduction */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              1. Introduction
            </h2>
            <p>
              Welcome to{" "}
              <a
                href={SITE_CONFIG.domain}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                {SITE_CONFIG.name}
              </a>{" "}
              (“we,” “us,” or “our”). We are committed to protecting your
              privacy and ensuring the security of your personal information.
              This Privacy Policy explains how we collect, use, disclose, and
              protect your data when you use our website and services.
            </p>
          </div>

          {/* 2. Information We Collect */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              2. Information We Collect
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Personal Information:</strong> Includes your name, email
                address, and mobile number.
              </li>
              <li>
                <strong>Session Data:</strong> Such as your IP address, browser
                type, operating system, and pages visited.
              </li>
              <li>
                <strong>Game Play Data:</strong> Information about games you
                play, scores, and achievements.
              </li>
              <li>
                <strong>Attribution Data:</strong> How you found our website and
                interacted with our ads.
              </li>
            </ul>
          </div>

          {/* 3. Use of Information */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              3. Use of Information
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Operate and maintain our website and services.</li>
              <li>
                Understand how users interact with our services and improve the
                experience.
              </li>
              <li>
                Send updates, newsletters, and communications related to our
                services (you can opt out anytime).
              </li>
              <li>Monitor and enhance security of our website.</li>
              <li>Comply with legal obligations and protect our rights.</li>
            </ul>
          </div>

          {/* 4. Cookies */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              4. Cookies and Tracking Technologies
            </h2>
            <p>
              We use cookies and similar technologies to understand how you use
              our website, improve functionality, and provide personalized
              content. You can manage cookie preferences through your browser
              settings.
            </p>
          </div>

          {/* 5. Data Sharing */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              5. Data Sharing and Disclosure
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Service Providers:</strong> We may share data with
                trusted third parties for hosting, analytics, or customer
                support.
              </li>
              <li>
                <strong>Business Transfers:</strong> In case of mergers or
                acquisitions, your data may be part of transferred assets.
              </li>
              <li>
                <strong>Legal Obligations:</strong> When required by law or
                court orders.
              </li>
              <li>
                <strong>Protection of Rights:</strong> To protect our company,
                users, and the public.
              </li>
            </ul>
          </div>

          {/* 6. Data Security */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              6. Data Security
            </h2>
            <p>
              We employ reasonable measures to protect your personal
              information. However, no online platform can guarantee complete
              security, and you share information at your own risk.
            </p>
          </div>

          {/* 7. Data Retention */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              7. Data Retention
            </h2>
            <p>
              We retain your information as long as necessary to fulfill the
              purposes outlined here, unless a longer retention period is
              required by law.
            </p>
          </div>

          {/* 8. Your Rights */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              8. Your Rights
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Request access to your personal data.</li>
              <li>Request correction of inaccurate or incomplete information.</li>
              <li>Request deletion of your personal data (subject to law).</li>
              <li>Object to processing of your information.</li>
              <li>
                Request data portability in a machine-readable format.
              </li>
            </ul>
          </div>

          {/* 9. Children’s Privacy */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              9. Children’s Privacy
            </h2>
            <p>
              Our services are not directed to children under 13. We do not
              knowingly collect personal data from them. If discovered, we
              promptly delete such information.
            </p>
          </div>

          {/* 10. Policy Changes */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              10. Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy occasionally. You are encouraged
              to review this page periodically for the latest information. The
              updated version will be posted at{" "}
              <a
                href={SITE_CONFIG.domain}
                className="text-blue-400 underline hover:text-blue-300"
                target="_blank"
                rel="noopener noreferrer"
              >
                {SITE_CONFIG.domain}
              </a>
              .
            </p>
          </div>

          {/* 11. Contact */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              11. Contact Us
            </h2>
            <p>
              If you have questions about this Privacy Policy, contact us at:
            </p>
            <div className="mt-3 space-y-1">
              <p>
                <strong>Company Name:</strong> {SITE_CONFIG.company}
              </p>
              <p>
                <strong>Address:</strong> {SITE_CONFIG.address}
              </p>
              <p>
                <strong>Email:</strong>{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-blue-400 underline hover:text-blue-300"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
