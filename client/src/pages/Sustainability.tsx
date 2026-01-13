import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function Sustainability() {
  return (
    <div className="min-h-screen bg-background" data-testid="page-sustainability">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="font-serif text-4xl font-bold text-foreground mb-8" data-testid="text-sustainability-title">
          Sustainability Policy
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
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Our Commitment to Responsible Tourism</h2>
            <p className="text-muted-foreground leading-relaxed">
              Travel Together is a licensed inbound tour operator and destination management company operating in the Republic of Uzbekistan. We recognize our responsibility to protect cultural heritage, support local communities, and minimize environmental impact while delivering meaningful travel experiences.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Our sustainability approach is guided by internationally recognized responsible tourism principles and adapted to the cultural, environmental, and legal context of Central Asia.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Environmental Responsibility</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We actively work to reduce the environmental footprint of our operations and tours by:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Prioritizing rail travel over short-haul flights where feasible</li>
              <li>Planning efficient routes to minimize unnecessary driving and emissions</li>
              <li>Encouraging water conservation and responsible waste practices during tours</li>
              <li>Partnering with accommodations that follow basic environmental and hygiene standards</li>
              <li>Avoiding single-use plastics where alternatives are available</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              We do not promote or operate tours that knowingly cause irreversible environmental damage.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Cultural Heritage Protection</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Uzbekistan is home to UNESCO World Heritage Sites and living cultural traditions. We are committed to:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Respecting historical sites, religious locations, and local customs</li>
              <li>Working only with licensed guides for cultural and heritage tours</li>
              <li>Educating travelers on appropriate behavior at sacred and historical places</li>
              <li>Supporting preservation through responsible visitation practices</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              We discourage activities that exploit or disrespect cultural, religious, or historical assets.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Community & Local Economic Support</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Travel Together believes tourism should benefit local communities. We actively:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Employ local guides, drivers, and service providers</li>
              <li>Support family-run accommodations, workshops, and small businesses</li>
              <li>Promote traditional crafts, cuisine, and cultural experiences</li>
              <li>Ensure fair and transparent compensation for local partners</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Our tours are designed to create meaningful economic opportunities without disrupting local life.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Ethical Business Practices</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We conduct our business with integrity and transparency by:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Complying with the laws and regulations of the Republic of Uzbekistan</li>
              <li>Maintaining ethical relationships with partners and suppliers</li>
              <li>Rejecting bribery, exploitation, discrimination, and forced labor</li>
              <li>Ensuring honest marketing and accurate tour representations</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              All staff and partners are expected to adhere to these ethical standards.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Traveler Responsibility & Awareness</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Responsible tourism is a shared responsibility. We encourage travelers to:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Respect local customs, dress codes, and religious practices</li>
              <li>Minimize waste and environmental impact</li>
              <li>Support local businesses and artisans</li>
              <li>Follow guidance provided by tour leaders and local authorities</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Travelers are responsible for their personal conduct throughout the tour.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">7. Animal Welfare</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Travel Together does not support activities involving animal cruelty or exploitation. When animal-related experiences are offered:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Activities must comply with local animal welfare regulations</li>
              <li>Wildlife interaction is limited and non-invasive</li>
              <li>No forced performances or harmful practices are promoted</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to exclude activities that conflict with ethical animal treatment.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">8. Health, Safety & Wellbeing</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Sustainability includes traveler and staff wellbeing. We:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li>Follow local safety standards for transport and accommodations</li>
              <li>Encourage appropriate travel insurance (as stated in Booking Terms)</li>
              <li>Prioritize traveler safety in itinerary planning</li>
              <li>Respect health-related data in accordance with our Privacy Policy</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">9. Digital & Data Sustainability</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              In alignment with our Privacy Policy, we:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li>Limit data collection for necessary operational purposes</li>
              <li>Store personal data securely and responsibly</li>
              <li>Avoid unnecessary duplication of sensitive documents</li>
              <li>Promote digital documentation where legally acceptable</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">10. Supplier Standards & Continuous Improvement</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We work with partners who demonstrate responsible practices. While not all partners may have formal certifications, we assess suppliers based on:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Legal compliance</li>
              <li>Safety standards</li>
              <li>Community impact</li>
              <li>Ethical conduct</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              We regularly review and improve our sustainability practices as regulations, technology, and best practices evolve.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">11. Transparency & Honest Communication</h2>
            <p className="text-muted-foreground leading-relaxed">
              Travel Together avoids exaggerated sustainability claims. We do not claim full carbon neutrality or certification unless formally obtained. This policy reflects our current operational practices and ongoing commitment to improvement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">12. Policy Review & Updates</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              This Sustainability Policy may be updated to reflect:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Regulatory changes</li>
              <li>Environmental considerations</li>
              <li>Industry best practices</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Updates will be published on our website with a revised date.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">13. Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              For questions or suggestions regarding sustainability practices, please contact:<br />
              Email: info@traveltogether.uz
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
