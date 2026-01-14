import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/HeroSection';
import PhotoGallery from '@/components/PhotoGallery';
import DestinationCategoriesSection from '@/components/DestinationCategoriesSection';
import ToursCarousel from '@/components/ToursCarousel';
import WhyChooseUs from '@/components/WhyChooseUs';
import TestimonialsSlider from '@/components/TestimonialsSlider';
import TripInquiryModal from '@/components/TripInquiryModal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { companyInfo } from '@/data/mockData';

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [hasShownModal, setHasShownModal] = useState(false);

  useEffect(() => {
    if (hasShownModal) return;
    
    const timer = setTimeout(() => {
      setModalOpen(true);
      setHasShownModal(true);
    }, 25000);

    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      if (scrollPercent > 35 && !hasShownModal) {
        setModalOpen(true);
        setHasShownModal(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hasShownModal]);

  return (
    <div className="min-h-screen bg-background" data-testid="page-home">
      <Navbar onInquiryClick={() => setModalOpen(true)} />
      
      <main>
        <HeroSection onInquiryClick={() => setModalOpen(true)} />
        
        <PhotoGallery />
        
        <DestinationCategoriesSection />
        
        <ToursCarousel />
        
        <WhyChooseUs />
        
        <TestimonialsSlider />

        <section className="py-16 px-4 bg-sidebar text-sidebar-foreground" data-testid="section-cta">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4" data-testid="text-cta-title">
              Ready to Start Planning Your Trip?
            </h2>
            <p className="text-sidebar-foreground/80 mb-8 max-w-2xl mx-auto" data-testid="text-cta-subtitle">
              Let {companyInfo.name} create your perfect journey through the ancient wonders of Central Asia. 
              Contact our travel experts today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                onClick={() => setModalOpen(true)}
                data-testid="button-cta-inquiry"
              >
                Plan Your Trip
              </Button>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-sidebar-foreground/30 text-sidebar-foreground hover:bg-sidebar-accent"
                  data-testid="button-cta-contact"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
      <TripInquiryModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
