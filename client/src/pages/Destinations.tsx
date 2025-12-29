import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TripInquiryModal from '@/components/TripInquiryModal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { destinationCategories, destinations } from '@/data/mockData';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'wouter';

export default function Destinations() {
  const [modalOpen, setModalOpen] = useState(false);

  const getCategoryImage = (categoryId: string) => {
    const categoryDest = destinations.find(d => d.category === categoryId);
    return categoryDest?.image || '';
  };

  const getCategoryDestinationCount = (categoryId: string) => {
    return destinations.filter(d => d.category === categoryId).length;
  };

  return (
    <div className="min-h-screen bg-background" data-testid="page-destinations">
      <Navbar onInquiryClick={() => setModalOpen(true)} />

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-4" data-testid="text-destinations-page-title">
            Explore Central Asia
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-destinations-page-subtitle">
            Discover the diverse landscapes, ancient history, and vibrant cultures of Central Asia through our curated destination categories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {destinationCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={category.path}>
                <Card
                  className="overflow-hidden group cursor-pointer h-full hover-elevate"
                  data-testid={`card-category-${category.id}`}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={getCategoryImage(category.id)}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-center gap-2 text-white/80 text-sm mb-2">
                        <MapPin className="h-4 w-4" />
                        <span>{getCategoryDestinationCount(category.id)} destinations</span>
                      </div>
                      <h3
                        className="font-serif text-2xl font-bold text-white mb-1"
                        data-testid={`text-category-name-${category.id}`}
                      >
                        {category.name}
                      </h3>
                      <p className="text-white/90 text-sm font-medium" data-testid={`text-category-subtitle-${category.id}`}>
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <p
                      className="text-muted-foreground text-sm mb-4"
                      data-testid={`text-category-desc-${category.id}`}
                    >
                      {category.description}
                    </p>
                    <Button className="w-full group/btn" data-testid={`button-explore-${category.id}`}>
                      Explore Category
                      <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
      <TripInquiryModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
