import DestinationCard from './DestinationCard';
import { destinations } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { motion } from 'framer-motion';

export default function DestinationsGrid() {
  return (
    <section className="py-16 px-4 bg-card" data-testid="section-destinations">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-destinations-title">
            Popular Destinations
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-destinations-subtitle">
            Explore the ancient cities and breathtaking landscapes of Uzbekistan and Central Asia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <DestinationCard destination={destination} />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/destinations">
            <Button variant="outline" size="lg" data-testid="button-view-all-destinations">
              Explore All Destinations
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
