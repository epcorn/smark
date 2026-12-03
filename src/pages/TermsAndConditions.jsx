import React from "react";

export default function TermsAndConditions() {
  return (
    <main className="min-h-screen bg-white text-slate-800 py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="border-b border-slate-200 pb-6 mb-8">
          <p className="text-sm font-medium text-teal-700 uppercase tracking-wide">
            Legal Documentation
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Effective Date: December 3, 2026 &bull; S Mark (in-smark.com)
          </p>
        </div>

        <div className="space-y-8 text-base leading-relaxed text-slate-700">
          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing <strong>in-smark.com</strong>, exploring our
              services, products, research, or learning initiatives, or
              submitting an application through our Careers portal, you agree to
              be bound by these Terms &amp; Conditions. If you do not agree with
              any part of these terms, please do not use this website or submit
              information through its forms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              2. Intellectual Property &amp; R&amp;D
            </h2>
            <p>
              All content on this website—including research findings,
              formulations, technical documentation, product concepts, logos,
              graphics, text, and software—is the intellectual property of{" "}
              <strong>S Mark</strong> unless otherwise stated. You may view and
              download materials for personal or informational reference only.
              Reproducing, distributing, reverse-engineering, or commercially
              exploiting any content without prior written permission is
              prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              3. Careers Applications &amp; Resume Submissions
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Accuracy:</strong> By submitting your details and
                uploading a resume (PDF or DOCX), you confirm that all
                information provided is accurate, complete, and your own.
              </li>
              <li>
                <strong>No Offer or Guarantee:</strong> Submitting an application
                does not guarantee an interview, selection, or employment offer.
                Hiring decisions remain solely at the discretion of S Mark.
              </li>
              <li>
                <strong>Consent to Process Data:</strong> Checking the consent
                box on the application form authorizes S Mark to store and
                review your submitted information and resume for recruitment and
                related communication.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              4. Acceptable Use
            </h2>
            <p>
              You agree not to misuse the website, upload corrupted or
              malicious files, attempt unauthorized access to underlying
              systems or APIs, or submit false or misleading information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              5. Disclaimer &amp; Limitation of Liability
            </h2>
            <p>
              Website content and informational resources are provided on an
              &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis without
              warranties of any kind. To the fullest extent permitted by law, S
              Mark is not liable for any direct, indirect, incidental, or
              consequential damages arising from your use of the website or
              submission of forms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              6. Governing Law &amp; Jurisdiction
            </h2>
            <p>
              These Terms &amp; Conditions are governed by the laws of India. Any
              disputes arising out of or relating to this website or these terms
              shall be subject to the exclusive jurisdiction of the courts in{" "}
              <strong>Mumbai, Maharashtra, India</strong>.
            </p>
          </section>

          <section className="bg-slate-50 border border-slate-200 rounded-xl p-5">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              7. Contact Us
            </h2>
            <p className="text-sm text-slate-700">
              <strong>S Mark</strong>
              <br />
              B2-Hasmukh Nagar, 21-Tagore Rd., Santacruz West, Mumbai, India
              <br />
              Email:{" "}
              <a
                href="mailto:smark.in.co@gmail.com"
                className="text-teal-700 underline hover:text-teal-800"
              >
                smark.in.co@gmail.com
              </a>
              <br />
              Phone:{" "}
              <a
                href="tel:+919223453450"
                className="text-teal-700 underline hover:text-teal-800"
              >
                +91 9223453450
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}