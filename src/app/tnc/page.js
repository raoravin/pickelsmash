import Navbar from "@/components/Navbar";

const SITE_CONFIG = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Your Website",
  domain: process.env.NEXT_PUBLIC_SITE_DOMAIN || "https://example.com",
  company: process.env.NEXT_PUBLIC_COMPANY_NAME || "Your Company Name",
  location: process.env.NEXT_PUBLIC_COMPANY_LOCATION || "Your City, Country",
};

export const metadata = {
  title: `Terms and Conditions | ${SITE_CONFIG.name}`,
  description: `Read the Terms and Conditions for using ${SITE_CONFIG.name}, operated by ${SITE_CONFIG.company}.`,
  metadataBase: new URL(SITE_CONFIG.domain),
};

export default function TermsPage() {

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f0f0f] to-[#1b1b1b]">
      <Navbar />
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-400 mb-14 text-center">
          Terms and Conditions
        </h1>

        <p className="mb-6 text-gray-300 ">
          Welcome to{" "}
          <a
            href={SITE_CONFIG.domain}
            className="text-blue-400 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {SITE_CONFIG.name}
          </a>
          ! These terms and conditions outline the rules and regulations for the
          use of our website.
        </p>

        <section className="space-y-8">
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              1. Introduction
            </h2>
            <p className="text-gray-300 leading-relaxed">
              By accessing this website, we assume you accept these terms and
              conditions in full. Do not continue to use the website if you do
              not accept all of the terms and conditions stated on this page.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              2. Intellectual Property Rights
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Other than the content you own, under these terms,{" "}
              {SITE_CONFIG.company} and/or its licensors own all the
              intellectual property rights and materials contained in this
              website. You are granted a limited license only for purposes of
              viewing the material contained on this website.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">3. Restrictions</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-300 leading-relaxed">
              <li>Publishing any website material in any other media;</li>
              <li>Selling, sublicensing, or commercializing any website material;</li>
              <li>Publicly performing and/or showing any website material;</li>
              <li>Using this website in any way that is or may be damaging;</li>
              <li>
                Using this website in any way that impacts user access to this
                website;
              </li>
              <li>
                Using this website contrary to applicable laws and regulations;
              </li>
              <li>
                Engaging in any data mining, harvesting, or similar activity in
                relation to this website;
              </li>
              <li>Using this website to engage in advertising or marketing.</li>
            </ul>
            <p className="mt-3 text-gray-300 leading-relaxed">
              Certain areas of this website are restricted from being accessed by
              you and {SITE_CONFIG.company} may further restrict access at any
              time, in its absolute discretion.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              4. {SITE_CONFIG.name}
            </h2>
            <p className="text-gray-300 leading-relaxed">
              In these terms, “{SITE_CONFIG.name}” refers to any audio, video,
              text, images, or other material you choose to display on this
              website. By displaying Your Content, you grant {SITE_CONFIG.company} a
              non-exclusive, worldwide, irrevocable, sub-licensable license to
              use, reproduce, publish, and distribute it in any and all media.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">5. No warranties</h2>
            <p className="text-gray-300 leading-relaxed">
              This website is provided “as is,” with all faults, and{" "}
              {SITE_CONFIG.company} expresses no representations or warranties of
              any kind related to this website or the materials contained on it.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              6. Limitation of liability
            </h2>
            <p className="text-gray-300 leading-relaxed">
              In no event shall {SITE_CONFIG.company}, nor its officers, directors,
              and employees, be held liable for anything arising out of your use
              of this website. {SITE_CONFIG.company} shall not be liable for any
              indirect, consequential, or special damages arising from such use.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              7. Indemnification
            </h2>
            <p className="text-gray-300 leading-relaxed">
              You hereby indemnify to the fullest extent {SITE_CONFIG.company} from
              and against any and all liabilities, costs, demands, damages, and
              expenses arising out of your breach of these terms.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">8. Severability</h2>
            <p className="text-gray-300 leading-relaxed">
              If any provision of these terms is found invalid under any
              applicable law, such provision shall be deleted without affecting
              the remaining ones.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              9. Variation of Terms
            </h2>
            <p className="text-gray-300 leading-relaxed">
              {SITE_CONFIG.company} may revise these terms at any time as it sees
              fit, and you are expected to review these terms regularly.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">10. Assignment</h2>
            <p className="text-gray-300 leading-relaxed">
              {SITE_CONFIG.company} is allowed to assign or subcontract its rights
              under these terms without notice. You may not assign or transfer
              your rights under these terms.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              11. Entire Agreement
            </h2>
            <p className="text-gray-300 leading-relaxed">
              These terms constitute the entire agreement between {SITE_CONFIG.company} and
              you, superseding all prior agreements.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              12. Governing Law & Jurisdiction
            </h2>
            <p className="text-gray-300 leading-relaxed">
              These terms will be governed by and interpreted according to the
              laws of {SITE_CONFIG.location}. You submit to the non-exclusive
              jurisdiction of the courts located in {SITE_CONFIG.location}.
            </p>
          </div>
        </section>

       
      </div>
    </div>
  );
}
