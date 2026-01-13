import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function BookingTerms() {
  return (
    <div className="min-h-screen bg-background" data-testid="page-booking-terms">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="font-serif text-4xl font-bold text-foreground mb-8" data-testid="text-booking-terms-title">
          Booking Terms & Conditions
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
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Company Information & Scope</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Travel Together ("the Company", "we", "our", "us") is a government-licensed inbound tour operator and Destination Management Company (DMC) operating under the laws of the Republic of Uzbekistan.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              These Booking Terms & Conditions apply to all:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Tour packages</li>
              <li>Tailor-made itineraries</li>
              <li>Travel services</li>
              <li>Bookings made directly with Travel Together or via authorized marketplaces and partners (including but not limited to Viator, TripAdvisor, Bookmundi)</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              By making a booking, the Client confirms acceptance of these terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Definitions</h2>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li><strong>Client / Customer:</strong> Person making the booking</li>
              <li><strong>Traveler / Participant:</strong> Any individual included in the booking</li>
              <li><strong>Services:</strong> Travel arrangements provided by Travel Together</li>
              <li><strong>Deposit:</strong> Initial payment required to confirm a booking</li>
              <li><strong>Force Majeure:</strong> Events beyond reasonable control (see Section 13)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Booking & Contract Formation</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A booking is considered confirmed only when:
            </p>
            <ol className="list-decimal list-inside text-muted-foreground space-y-1 mb-4">
              <li>Travel Together issues written booking confirmation, and</li>
              <li>The required deposit or full payment has been received</li>
            </ol>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Legal Effect:</strong> Payment of the deposit or full tour amount constitutes acceptance of these Booking Terms & Conditions and forms a legally binding contract between the Client and Travel Together.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Written confirmation serves as official documentation of services, dates, pricing, and inclusions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Prices & Validity</h2>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Prices are based on costs at the time of quotation</li>
              <li>Prices may change before confirmation due to:
                <ul className="list-disc list-inside ml-6 mt-1">
                  <li>Government tax increases</li>
                  <li>Fuel surcharges</li>
                  <li>Currency fluctuations</li>
                  <li>Supplier price changes</li>
                </ul>
              </li>
              <li>Any price changes will be communicated prior to confirmation</li>
              <li>Discounts cannot be combined unless explicitly stated</li>
              <li>The highest applicable discount will apply</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Payments</h2>
            
            <h3 className="text-xl font-medium text-foreground mb-3">5.1 Deposit</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A non-refundable deposit of 20% of the total tour price (minimum USD 300) is required to confirm a booking.
            </p>

            <h3 className="text-xl font-medium text-foreground mb-3">5.2 Balance Payment</h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>The remaining balance must be paid no later than 45 days before tour start</li>
              <li>Bookings made within 45 days require full payment immediately, unless agreed otherwise in writing</li>
            </ul>

            <h3 className="text-xl font-medium text-foreground mb-3">5.3 Payment Methods & Fees</h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Card payments are processed securely via certified third-party payment gateways</li>
              <li>Travel Together does not store or process credit card details</li>
              <li>A payment processing fee of up to 3% may apply for card payments and will be disclosed prior to payment</li>
              <li>All international bank transfer fees are borne by the Client</li>
            </ul>

            <h3 className="text-xl font-medium text-foreground mb-3">5.4 Failure to Pay</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If payment deadlines are not met, Travel Together reserves the right to:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li>Cancel the booking</li>
              <li>Retain applicable deposits</li>
              <li>Recover outstanding amounts</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Cancellation by the Client</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              All cancellations must be submitted in writing by the person who made the booking.
            </p>

            <h3 className="text-xl font-medium text-foreground mb-3">6.1 Cancellation Fees</h3>
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full border border-border">
                <thead>
                  <tr className="bg-muted">
                    <th className="px-4 py-2 text-left text-foreground border-b border-border">Time Before Departure</th>
                    <th className="px-4 py-2 text-left text-foreground border-b border-border">Cancellation Charge</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr><td className="px-4 py-2 border-b border-border">30 days or more</td><td className="px-4 py-2 border-b border-border">Loss of deposit</td></tr>
                  <tr><td className="px-4 py-2 border-b border-border">15–29 days</td><td className="px-4 py-2 border-b border-border">30% of tour cost*</td></tr>
                  <tr><td className="px-4 py-2 border-b border-border">7–14 days</td><td className="px-4 py-2 border-b border-border">50% of tour cost*</td></tr>
                  <tr><td className="px-4 py-2 border-b border-border">3–6 days</td><td className="px-4 py-2 border-b border-border">80% of tour cost*</td></tr>
                  <tr><td className="px-4 py-2 border-b border-border">48 hours or less</td><td className="px-4 py-2 border-b border-border">100% of tour cost*</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-muted-foreground text-sm mb-4">* or deposit amount, whichever is greater.</p>

            <h3 className="text-xl font-medium text-foreground mb-3">6.2 Special Conditions</h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li>Issued airline and train tickets are non-refundable</li>
              <li>Tailor-made tours may have supplier-specific cancellation rules</li>
              <li>No refund is provided for unused services once the tour has started</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">7. Changes by the Client</h2>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li>Date or itinerary changes are subject to availability and additional costs</li>
              <li>Amendment fees may apply</li>
              <li>Early departure or partial tour use is at the Client's expense</li>
              <li>For private tours, if group size decreases, Travel Together reserves the right to re-quote the per-person price</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">8. Cancellation or Changes by the Company</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Travel Together reserves the right to cancel a booking if:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Minimum group size is not met</li>
              <li>Payment deadlines are not respected</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              In such cases, all payments received will be refunded.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              After full payment, cancellation by the Company will occur only due to Force Majeure. Clients will be offered:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Alternative arrangements, or</li>
              <li>A full refund of amounts received</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              No additional compensation shall be payable.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">9. Transportation & Train Availability</h2>
            <h3 className="text-xl font-medium text-foreground mb-3">High-Speed Trains (Afrosiyob)</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              High-speed train services in Uzbekistan are subject to availability and scheduling by the national railway operator.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If preferred train tickets are unavailable or schedules change, Travel Together may:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Substitute with another quality train service</li>
              <li>Adjust travel timing</li>
              <li>Replace train travel with private road transportation of comparable comfort</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Such changes do not constitute a downgrade or breach of contract.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">10. Itinerary Adjustments</h2>
            <p className="text-muted-foreground leading-relaxed">
              Minor itinerary changes may occur due to operational, safety, or logistical reasons. Changes may be made before or during the tour in the Client's best interest. No compensation is payable for changes caused by Force Majeure.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">11. Passports, Visas & Border Formalities</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Clients are solely responsible for:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Valid passports</li>
              <li>Required visas and transit permits</li>
              <li>Compliance with immigration regulations</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Travel Together is not responsible for:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Visa refusals</li>
              <li>Denied boarding</li>
              <li>Entry refusal by border authorities</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Visa and e-visa processing fees are non-refundable once submitted.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">12. Health, Safety & Insurance</h2>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Clients must be medically fit for travel</li>
              <li>Comprehensive travel insurance is strictly required, unless otherwise agreed in writing</li>
              <li>Insurance should cover:
                <ul className="list-disc list-inside ml-6 mt-1">
                  <li>Medical treatment</li>
                  <li>Emergency evacuation</li>
                  <li>Trip cancellation</li>
                  <li>Loss or theft of belongings</li>
                </ul>
              </li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              All medical and repatriation expenses are the Client's responsibility.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">13. Force Majeure</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Travel Together is not liable for delays or failures due to events beyond reasonable control, including:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Natural disasters</li>
              <li>Political unrest or war</li>
              <li>Terrorism</li>
              <li>Pandemics or border closures</li>
              <li>Government restrictions</li>
              <li>Extreme weather</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              If services are canceled due to Force Majeure and funds have already been paid to non-refundable suppliers, Travel Together may offer a travel credit/voucher or alternative arrangements.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">14. Liability Limitations</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Travel Together acts as an organizer and intermediary and is not liable for:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Acts or omissions of third-party suppliers</li>
              <li>Airline delays or cancellations</li>
              <li>Road conditions or infrastructure limitations</li>
              <li>Lost or damaged luggage</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Liability is limited to the value of services purchased.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">15. Photography & Media Use</h2>
            <p className="text-muted-foreground leading-relaxed">
              Photos or videos may be taken during tours for promotional purposes. Clients consent to such use unless they notify Travel Together in writing prior to travel.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">16. Complaints & Claims</h2>
            <p className="text-muted-foreground leading-relaxed">
              Complaints must be:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li>Reported immediately during the tour where possible</li>
              <li>Submitted in writing within 14 days after tour completion</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">17. Governing Law & Jurisdiction</h2>
            <p className="text-muted-foreground leading-relaxed">
              These Booking Terms & Conditions are governed by the laws of the Republic of Uzbekistan. Any disputes shall be resolved amicably or under Uzbek jurisdiction.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">18. Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              Email: info@traveltogether.uz
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
