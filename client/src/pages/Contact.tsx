import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ContactForm from '@/components/ContactForm';
import TripInquiryModal from '@/components/TripInquiryModal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { heroImage, companyInfo } from '@/data/mockData';
import { motion } from 'framer-motion';

export default function Contact() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background" data-testid="page-contact">
      <Navbar onInquiryClick={() => setModalOpen(true)} />

      <section className="relative h-[35vh] min-h-[250px]" data-testid="contact-hero">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-sidebar/80" />
        </div>
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4" data-testid="text-contact-title">
              Contact {companyInfo.name}
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto" data-testid="text-contact-subtitle">
              We would love to hear from you. Get in touch with our travel experts.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-16">
        <ContactForm />
      </main>

      <section className="w-full" data-testid="section-contact-map">
        <div className="max-w-7xl mx-auto px-4 pb-16">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground text-center mb-8" data-testid="text-map-title">
            Find Us
          </h2>
          <div className="rounded-lg overflow-hidden border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d350.8656017523967!2d69.25400722803562!3d41.28755644500001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b9f1b6f85b5%3A0x27f2922270de6f46!2sTravel%20Together!5e0!3m2!1sen!2s!4v1769077049557!5m2!1sen!2s"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Travel Together Location"
              data-testid="iframe-map"
            />
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
      <TripInquiryModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
