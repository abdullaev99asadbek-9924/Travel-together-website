import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

import photo1 from '@assets/Screenshot_2025-12-05_at_16.07.13_1768395959051.png';
import photo2 from '@assets/Screenshot_2025-12-05_at_16.07.02_1768395972773.png';
import photo3 from '@assets/Screenshot_2025-12-05_at_16.06.49_1768395972773.png';
import photo4 from '@assets/Screenshot_2025-12-05_at_16.06.34_1768395972774.png';
import photo5 from '@assets/Screenshot_2025-12-05_at_16.06.20_1768395972774.png';
import photo6 from '@assets/Screenshot_2025-12-05_at_16.06.03_1768395972774.png';
import photo7 from '@assets/Screenshot_2025-12-05_at_16.05.33_1768395972775.png';

const galleryPhotos = [
  { src: photo1, alt: 'Tour group at Ark Fortress, Bukhara' },
  { src: photo2, alt: 'Rooftop dinner with sunset view in Bukhara' },
  { src: photo3, alt: 'Tour groups at Tashkent Metro' },
  { src: photo4, alt: 'Traditional Uzbek dress experience' },
  { src: photo5, alt: 'Tour group at Bibi-Khanym Mosque, Samarkand' },
  { src: photo6, alt: 'Travel Together team at tourism exhibition' },
  { src: photo7, alt: 'Travel Together partnership event in China' },
];

export default function PhotoGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? galleryPhotos.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === galleryPhotos.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="py-16 px-4 bg-muted/30" data-testid="section-photo-gallery">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid="text-gallery-title">
            Our Travel Moments
          </h2>
          <p className="text-muted-foreground" data-testid="text-gallery-subtitle">
            Real experiences from our travelers across Central Asia
          </p>
        </div>

        <div className="relative">
          <div className="relative aspect-[16/10] md:aspect-[16/9] overflow-hidden rounded-lg shadow-xl">
            <img
              src={galleryPhotos[currentIndex].src}
              alt={galleryPhotos[currentIndex].alt}
              className="w-full h-full object-cover transition-opacity duration-300"
              data-testid={`img-gallery-${currentIndex}`}
            />
            
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <p className="text-white text-center text-sm md:text-base">
                {galleryPhotos[currentIndex].alt}
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={goToPrevious}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg"
            data-testid="button-gallery-prev"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={goToNext}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg"
            data-testid="button-gallery-next"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {galleryPhotos.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-primary w-8'
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
              data-testid={`button-gallery-dot-${index}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <p className="text-center text-muted-foreground text-sm mt-4">
          {currentIndex + 1} / {galleryPhotos.length}
        </p>
      </div>
    </section>
  );
}
