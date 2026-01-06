import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { destinationCategories, destinations } from '@/data/mockData';

export default function DestinationCategoriesSection() {
  const getCategoryImage = (categoryId: string) => {
    const categoryDest = destinations.find(d => d.category === categoryId);
    return categoryDest?.image || '';
  };

  const getCategoryDestinationCount = (categoryId: string) => {
    return destinations.filter(d => d.category === categoryId).length;
  };

  return (
    <section className="py-16 px-4" data-testid="section-destination-categories">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-categories-title">
            Explore Central Asia
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-categories-subtitle">
            Discover the diverse landscapes, ancient history, and vibrant cultures through our curated destination categories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {destinationCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={category.path}>
                <Card
                  className="overflow-hidden group cursor-pointer h-full hover-elevate"
                  data-testid={`card-home-category-${category.id}`}
                >
                  <div className="relative h-64 sm:h-72 md:h-80 overflow-hidden">
                    <img
                      src={getCategoryImage(category.id)}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <div className="flex items-center gap-2 text-white/80 text-sm mb-2">
                        <MapPin className="h-4 w-4" />
                        <span>{getCategoryDestinationCount(category.id)} destinations</span>
                      </div>
                      <h3
                        className="font-serif text-xl font-bold text-white mb-1"
                        data-testid={`text-home-category-name-${category.id}`}
                      >
                        {category.name}
                      </h3>
                      <p className="text-white/90 text-sm" data-testid={`text-home-category-subtitle-${category.id}`}>
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <p
                      className="text-muted-foreground text-sm mb-4 line-clamp-2"
                      data-testid={`text-home-category-desc-${category.id}`}
                    >
                      {category.description}
                    </p>
                    <Button className="w-full group/btn" size="sm" data-testid={`button-home-explore-${category.id}`}>
                      Explore
                      <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/destinations">
            <Button variant="outline" size="lg" data-testid="button-view-all-categories">
              View All Destinations
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
