import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TourCard from './TourCard';
import { tours } from '@/data/mockData';
import { Link } from 'wouter';

export default function ToursCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 340;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-16 px-4" data-testid="section-tours-carousel">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid="text-tours-title">
              Best Seller Tours
            </h2>
            <p className="text-muted-foreground" data-testid="text-tours-subtitle">
              Our most popular adventures loved by travelers worldwide
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('left')}
              data-testid="button-tours-prev"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('right')}
              data-testid="button-tours-next"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {tours.map((tour) => (
            <div key={tour.id} className="min-w-[320px] max-w-[320px] snap-start">
              <TourCard tour={tour} />
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/tours">
            <Button variant="outline" size="lg" data-testid="button-view-all-tours">
              View All Tours
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
