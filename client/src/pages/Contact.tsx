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

      <Footer />
      <WhatsAppButton />
      <TripInquiryModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
