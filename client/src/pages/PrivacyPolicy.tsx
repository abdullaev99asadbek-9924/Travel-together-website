import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background" data-testid="page-privacy-policy">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="font-serif text-4xl font-bold text-foreground mb-8" data-testid="text-privacy-title">
          Privacy Policy
        </h1>
        
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-muted-foreground mb-2">
            <strong>Travel Together</strong>
          </p>
          <p className="text-muted-foreground mb-2">
            <strong>Effective Date:</strong> 22 December 2025
          </p>
          <p className="text-muted-foreground mb-8">
            <strong>Last Updated:</strong> 9 January 2026
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Introduction</h2>
            <p className="text-muted-foreground leading-relaxed">
              Travel Together ("we", "our", "us") is a licensed inbound tour operator and destination management company operating under the laws of the Republic of Uzbekistan. We are committed to protecting the privacy, confidentiality, and security of the personal data of our clients and website visitors.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              This Privacy Policy is prepared in accordance with the Law of the Republic of Uzbekistan No. ZRU-547 "On Personal Data" and follows the core principles of the EU General Data Protection Regulation (GDPR) for transparency, fairness, and data minimization.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              By using our website or services, you agree to the practices described in this Privacy Policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Information We Collect</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We collect only the personal data that is necessary to provide travel services and improve your experience.
            </p>
            
            <h3 className="text-xl font-medium text-foreground mb-3">2.1 Information You Provide</h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Full name</li>
              <li>Email address</li>
              <li>Phone number (including WhatsApp or Telegram)</li>
              <li>Nationality</li>
              <li>Travel preferences and requests</li>
            </ul>

            <h3 className="text-xl font-medium text-foreground mb-3">2.2 Travel Documentation</h3>
            <p className="text-muted-foreground leading-relaxed mb-2">
              Collected only when required for bookings or legal compliance:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Passport copy or passport details</li>
              <li>Date of birth</li>
              <li>Visa information (if applicable)</li>
            </ul>

            <h3 className="text-xl font-medium text-foreground mb-3">2.3 Sensitive Personal Data</h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-2">
              <li>Dietary requirements</li>
              <li>Medical or health-related information</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Sensitive data is processed only with your explicit consent and solely to ensure your safety and comfort during travel.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. How We Use Your Information</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Your personal data is used strictly for legitimate business purposes, including:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Confirming hotel, flight, train, and transport reservations</li>
              <li>Providing travel documentation and itinerary updates</li>
              <li>Offering customer support before, during, and after your trip</li>
              <li>Complying with immigration, tax, accounting, and regulatory requirements</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              We do not use your personal data for unsolicited marketing.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Legal Basis for Processing</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We process personal data on the following legal grounds:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li><strong>Contractual Necessity:</strong> To deliver the travel services you request</li>
              <li><strong>Legal Obligation:</strong> To comply with applicable laws and regulations</li>
              <li><strong>Explicit Consent:</strong> For marketing communications or sensitive personal data</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Data Localization (Uzbekistan Law)</h2>
            <p className="text-muted-foreground leading-relaxed">
              In accordance with Article 27-1 of Law ZRU-547, Travel Together ensures that the primary collection and storage of personal data of clients is carried out on servers and databases physically located within the Republic of Uzbekistan.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Data Sharing & Disclosure</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We share personal data only when necessary and only with trusted third parties involved in delivering your travel services, including:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Hotels and accommodation providers</li>
              <li>Airlines, railways, and transport companies</li>
              <li>Local guides and service partners</li>
              <li>Government authorities, when legally required</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>We never sell, rent, or trade personal data.</strong>
            </p>

            <h3 className="text-xl font-medium text-foreground mb-3">Third-Party Platforms</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              For bookings or inquiries made via third-party platforms (such as online marketplaces or travel portals), we process personal data received from third parties in accordance with their privacy policies and contractual obligations.
            </p>

            <h3 className="text-xl font-medium text-foreground mb-3">Cross-Border Data Transfers</h3>
            <p className="text-muted-foreground leading-relaxed">
              Where personal data is transferred outside Uzbekistan, we ensure that appropriate legal and organizational safeguards are applied in line with applicable data protection laws.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">7. Data Security Measures</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We apply industry-standard security measures, including:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>SSL/TLS encryption for our website</li>
              <li>Restricted access to personal data</li>
              <li>Secure offline storage for sensitive documents</li>
              <li>Confidential handling by trained staff</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              For documents sent via WhatsApp or Telegram, files are transferred to a secure internal environment and not retained on messaging platforms longer than necessary.
            </p>
            <p className="text-muted-foreground leading-relaxed italic">
              Security Tip: We recommend using "Disappearing Messages" when sending passport scans via messaging apps.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">8. Data Retention (Tiered Schedule)</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We retain personal data only for as long as necessary:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li><strong>Identity documents:</strong> Deleted within 90 days after trip completion</li>
              <li><strong>Financial and contractual records:</strong> Retained for 7–10 years as required by law</li>
              <li><strong>Marketing data:</strong> Retained until you unsubscribe or withdraw consent</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              After retention periods expire, data is securely deleted or anonymized.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">9. Cookies & Tracking</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We follow a privacy-first approach.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our website may use:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Essential cookies for website functionality</li>
              <li>Cookieless or privacy-friendly analytics tools</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              We do not use intrusive advertising cookies or sell user behavior data. You may control cookie settings through your browser.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">10. Third-Party Links</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our website may contain links to external websites, including payment services or partner platforms. We are not responsible for the privacy practices of third-party websites and recommend reviewing their policies separately.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">11. Children's Data</h2>
            <p className="text-muted-foreground leading-relaxed">
              We do not knowingly collect personal data from children under the age of 16 without verified consent from a parent or legal guardian. If such data is identified, it will be promptly deleted.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">12. Your Rights</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Access your personal data</li>
              <li>Correct inaccurate or incomplete data</li>
              <li>Request deletion of data, subject to legal obligations</li>
              <li>Object to marketing communications</li>
              <li>Request portability of your data in a readable format</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Requests can be made using the contact details below.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">13. Legal Status & Registration</h2>
            <p className="text-muted-foreground leading-relaxed">
              Travel Together is a government-licensed travel agency and is registered in the State Register of Personal Databases of the Republic of Uzbekistan, authorized to process personal data in accordance with national law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">14. Policy Updates & Contact</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may update this Privacy Policy to reflect legal or operational changes. Updated versions will be published on our website with a revised date. Significant changes may be communicated to active clients.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Contact us:</strong><br />
              Email: info@traveltogether.uz
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
