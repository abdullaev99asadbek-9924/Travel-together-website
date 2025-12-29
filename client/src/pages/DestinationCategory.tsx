import { useState } from 'react';
import { useParams } from 'wouter';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DestinationCard from '@/components/DestinationCard';
import TripInquiryModal from '@/components/TripInquiryModal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { destinations, destinationCategories, type DestinationCategory as CategoryType } from '@/data/mockData';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

const categorySlugMap: Record<string, CategoryType> = {
  'central-asia-overview': 'overview',
  'silk-road-cities': 'silk-road',
  'nature-adventure': 'nature-adventure',
  'modern-capitals': 'modern-capitals'
};

export default function DestinationCategoryPage() {
  const params = useParams();
  const slug = params.category as string;
  const [modalOpen, setModalOpen] = useState(false);

  const categoryId = categorySlugMap[slug];
  const category = destinationCategories.find(c => c.id === categoryId);
  const categoryDestinations = destinations.filter(d => d.category === categoryId);

  if (!category) {
    return (
      <div className="min-h-screen bg-background" data-testid="page-category-not-found">
        <Navbar onInquiryClick={() => setModalOpen(true)} />
        <main className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-4">Category Not Found</h1>
          <Link href="/destinations">
            <Button>Back to Destinations</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-testid={`page-category-${categoryId}`}>
      <Navbar onInquiryClick={() => setModalOpen(true)} />

      <main className="max-w-7xl mx-auto px-4 py-12">
        <Link href="/destinations">
          <Button variant="ghost" className="mb-6" data-testid="button-back-destinations">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to All Categories
          </Button>
        </Link>

        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl font-bold text-foreground mb-2"
            data-testid="text-category-title"
          >
            {category.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-primary font-medium mb-4"
            data-testid="text-category-subtitle"
          >
            {category.subtitle}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto"
            data-testid="text-category-description"
          >
            {category.description}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryDestinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <DestinationCard destination={destination} />
            </motion.div>
          ))}
        </div>

        {categoryDestinations.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No destinations found in this category yet.</p>
          </div>
        )}
      </main>

      <Footer />
      <WhatsAppButton />
      <TripInquiryModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
