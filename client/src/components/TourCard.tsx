import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import type { Tour } from '@/data/mockData';

interface TourCardProps {
  tour: Tour;
}

export default function TourCard({ tour }: TourCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        className="overflow-hidden group cursor-pointer h-full flex flex-col"
        data-testid={`card-tour-${tour.id}`}
      >
        <div className="relative h-48 overflow-hidden">
          <img
            src={tour.image}
            alt={tour.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <Badge className="absolute top-3 right-3" data-testid={`badge-duration-${tour.id}`}>
            <Clock className="h-3 w-3 mr-1" />
            {tour.duration}
          </Badge>
          <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white">
            <MapPin className="h-4 w-4" />
            <span className="text-sm font-medium">{tour.destination}</span>
          </div>
        </div>
        <CardContent className="p-4 flex flex-col flex-1">
          <h3
            className="font-serif text-lg font-semibold text-foreground mb-2"
            data-testid={`text-tour-name-${tour.id}`}
          >
            {tour.name}
          </h3>
          <p
            className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1"
            data-testid={`text-tour-desc-${tour.id}`}
          >
            {tour.description}
          </p>
          <div className="flex items-center justify-between mt-auto">
            <div>
              <span className="text-muted-foreground text-xs">From</span>
              <p className="text-xl font-bold text-primary" data-testid={`text-tour-price-${tour.id}`}>
                ${tour.price}
              </p>
            </div>
            <Link href={`/tours/${tour.id}`}>
              <Button size="sm" data-testid={`button-book-tour-${tour.id}`}>
                View Details
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
