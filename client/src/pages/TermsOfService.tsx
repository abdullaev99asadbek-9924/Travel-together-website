import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background" data-testid="page-terms-of-service">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="font-serif text-4xl font-bold text-foreground mb-8" data-testid="text-terms-title">
          Website Terms & Conditions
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
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Introduction & Acceptance</h2>
            <p className="text-muted-foreground leading-relaxed">
              These Website Terms & Conditions ("Terms") govern access to and use of the website operated by Travel Together ("we", "our", "us").
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              By accessing, browsing, or using this website, you acknowledge that you have read, understood, and agreed to be legally bound by these Terms, our Privacy Policy, and—where applicable—our Booking Terms & Conditions.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              If you do not agree with any part of these Terms, you must discontinue use of this website.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Company Information & Legal Status</h2>
            <p className="text-muted-foreground leading-relaxed">
              Travel Together is operated by "TRAVEL TOGETHER" Mas'uliyati Cheklangan Jamiyat, a government-licensed travel company registered in the Republic of Uzbekistan.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              <strong>Tourism License No.:</strong> L-4180878
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              License issued by the Ministry of Tourism and Cultural Heritage of Uzbekistan.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Nature of Website Information (Public Offer Disclaimer)</h2>
            <p className="text-muted-foreground leading-relaxed">
              All information published on this website—including tours, itineraries, descriptions, prices, availability, and content—constitutes an invitation to treat and does not represent a binding public offer (Ommaviy Oferta) under Article 367 of the Civil Code of the Republic of Uzbekistan, unless explicitly stated otherwise in a written proposal or booking confirmation.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              A legally binding contract arises only in accordance with our Booking Terms & Conditions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Use of the Website</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You agree to use this website only for lawful purposes and in a manner that does not:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Violate any applicable law or regulation</li>
              <li>Infringe intellectual property or proprietary rights</li>
              <li>Interfere with website security or functionality</li>
              <li>Misrepresent identity, intent, or eligibility</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to restrict or terminate access if misuse or abuse is detected.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Website Content & Accuracy</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              While we make reasonable efforts to ensure accuracy:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Website content may change without notice</li>
              <li>Tour availability is subject to confirmation</li>
              <li>Prices are indicative and not guaranteed until confirmed in writing</li>
              <li>Currency fluctuations may affect final pricing prior to confirmation</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Travel Together is not liable for reliance on outdated or indicative website content.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Tours: Inquiry-Based vs Instant Booking</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our website may display:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Inquiry-based tours, which require manual confirmation</li>
              <li>Instantly bookable tours, processed via third-party payment systems</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Submitting an inquiry or form does not:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Create a booking</li>
              <li>Guarantee availability</li>
              <li>Establish a contractual relationship</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              A booking is confirmed only after written confirmation issued by Travel Together in accordance with our Booking Terms & Conditions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">7. Third-Party Payments & Marketplaces</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Some tours or services may be booked or paid for through third-party platforms, payment gateways, or marketplaces.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Travel Together:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Does not store or process credit/debit card data</li>
              <li>Is not responsible for payment security, authorization errors, or technical failures of third-party payment providers</li>
              <li>Is not liable for additional fees charged by banks, payment processors, or marketplaces</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              All transaction handling, security standards, and data processing are governed by the respective third-party provider's policies.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">8. Intellectual Property</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              All website content, including but not limited to:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Text and itineraries</li>
              <li>Branding, logos, and trade names</li>
              <li>Layout, design, and structure</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              is the intellectual property of Travel Together or used under lawful license. Unauthorized reproduction, redistribution, modification, or commercial use without prior written consent is strictly prohibited.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">9. Images & Media Disclaimer</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Images, photographs, and videos used on this website may include:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Original media owned by Travel Together</li>
              <li>Licensed third-party content</li>
              <li>Illustrative images used for representational and promotional purposes</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              All media is used in accordance with applicable license terms. Images are intended to reflect atmosphere, culture, and experience. Actual accommodations, transport, landscapes, or services may vary due to availability, seasonality, or operational conditions. No image shall be interpreted as a contractual guarantee.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">10. Third-Party Links</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              This website may contain links to third-party websites, including payment gateways, booking platforms, or external resources. Travel Together is not responsible for:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Content accuracy</li>
              <li>Privacy practices</li>
              <li>Security standards</li>
              <li>Services provided by third parties</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Accessing third-party links is at your own risk.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">11. Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              To the fullest extent permitted by law, Travel Together shall not be liable for:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Website downtime or technical errors</li>
              <li>Losses arising from reliance on website information</li>
              <li>Virus transmission or external cyber incidents beyond reasonable control</li>
              <li>Changes in government regulations, visa policies, or border conditions referenced on the website</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Use of the website is entirely at your own risk.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">12. Privacy & Data Protection</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Use of this website is governed by our Privacy Policy, which explains how personal data is collected, stored, and processed in accordance with:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>The Law of the Republic of Uzbekistan on Personal Data</li>
              <li>International data protection standards (including GDPR principles)</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              By using this website, you confirm acceptance of our Privacy Policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">13. Digital Consent</h2>
            <p className="text-muted-foreground leading-relaxed">
              Actions such as clicking "Submit," "Send Inquiry," "I Agree," or similar buttons constitute legally valid electronic consent, equivalent to a handwritten signature under applicable law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">14. Changes to the Website & Terms</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We reserve the right to:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Modify website content</li>
              <li>Suspend or discontinue services</li>
              <li>Update these Terms at any time</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Updates take effect upon publication. Continued use of the website constitutes acceptance of revised Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">15. Governing Law & Jurisdiction</h2>
            <p className="text-muted-foreground leading-relaxed">
              These Website Terms & Conditions are governed by the laws of the Republic of Uzbekistan. Any disputes arising from use of this website shall fall under the exclusive jurisdiction of Uzbek courts, unless otherwise required by mandatory law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">16. Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              For questions regarding these Website Terms & Conditions:<br />
              Email: info@traveltogether.uz
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
