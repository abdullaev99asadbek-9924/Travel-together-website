import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import type { Destination } from '@/data/mockData';

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        className="overflow-hidden group cursor-pointer h-full"
        data-testid={`card-destination-${destination.id}`}
      >
        <div className="relative h-56 sm:h-64 overflow-hidden">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white">
            <MapPin className="h-4 w-4" />
            <span className="text-sm font-medium">{destination.country}</span>
          </div>
        </div>
        <CardContent className="p-4">
          <h3
            className="font-serif text-xl font-semibold text-foreground mb-2"
            data-testid={`text-destination-name-${destination.id}`}
          >
            {destination.name}
          </h3>
          <p
            className="text-muted-foreground text-sm mb-4 line-clamp-2"
            data-testid={`text-destination-desc-${destination.id}`}
          >
            {destination.description}
          </p>
          <div className="flex flex-wrap gap-1 mb-4">
            {destination.attractions.slice(0, 3).map((attraction) => (
              <span
                key={attraction}
                className="text-xs px-2 py-1 bg-accent rounded-md text-accent-foreground"
              >
                {attraction}
              </span>
            ))}
          </div>
          <Link href={`/destinations/${destination.id}`}>
            <Button className="w-full" data-testid={`button-view-tours-${destination.id}`}>
              View Tours
            </Button>
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}
