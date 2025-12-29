import { Button } from '@/components/ui/button';
import { heroImage, companyInfo } from '@/data/mockData';
import { motion } from 'framer-motion';
import { Link } from 'wouter';

interface HeroSectionProps {
  onInquiryClick?: () => void;
}

export default function HeroSection({ onInquiryClick }: HeroSectionProps) {
  return (
    <section className="relative h-[85vh] min-h-[600px] overflow-hidden" data-testid="hero-section">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#303e59]/90 via-[#303e59]/70 to-[#303e59]/40" />
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6" data-testid="text-hero-title">
            {companyInfo.tagline}
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-4 leading-relaxed" data-testid="text-hero-subtitle">
            {companyInfo.description}
          </p>
          <p className="text-base md:text-lg text-white/80 mb-8 leading-relaxed" data-testid="text-hero-mission">
            {companyInfo.mission}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              onClick={() => onInquiryClick?.()}
              data-testid="button-plan-trip"
            >
              Plan My Trip
            </Button>
            <Link href="/tours">
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                data-testid="button-view-tours"
              >
                View All Tours
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-8 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-white" data-testid="stat-tours">{companyInfo.stats.uniqueTours}</div>
              <div className="text-white/70 text-sm">Unique Tours</div>
            </div>
            <div className="w-px h-12 bg-white/30" />
            <div className="text-center">
              <div className="text-3xl font-bold text-white" data-testid="stat-travelers">{companyInfo.stats.happyTravelers}</div>
              <div className="text-white/70 text-sm">Happy Travelers</div>
            </div>
            <div className="w-px h-12 bg-white/30" />
            <div className="text-center">
              <div className="text-3xl font-bold text-white" data-testid="stat-rating">{companyInfo.stats.averageRating}</div>
              <div className="text-white/70 text-sm">Average Rating</div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
