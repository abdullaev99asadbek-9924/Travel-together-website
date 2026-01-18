import { useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';

import photo1 from '@assets/Screenshot_2025-12-05_at_16.07.02_1768743761552.png';
import photo2 from '@assets/Screenshot_2025-12-05_at_16.07.13_1768743769253.png';
import photo3 from '@assets/Screenshot_2025-12-05_at_16.06.49_1768743773144.png';
import photo4 from '@assets/Screenshot_2025-12-05_at_16.06.34_1768743776946.png';
import photo5 from '@assets/Screenshot_2025-12-05_at_16.06.20_1768743783240.png';
import photo6 from '@assets/Screenshot_2025-12-05_at_16.06.03_1768743787393.png';
import photo7 from '@assets/Screenshot_2025-12-05_at_16.05.33_1768743790488.png';
import photo8 from '@assets/pexels-nicole-ashley-rahayu-densmoor-3632088-9375990_1768743839073.jpg';
import photo9 from '@assets/pexels-axp-photography-500641970-19227969_1768743843421.jpg';

const galleryPhotos = [
  { src: photo1, alt: 'Rooftop dinner with sunset view in Bukhara' },
  { src: photo2, alt: 'Tour group at Ark Fortress, Bukhara' },
  { src: photo3, alt: 'Tour groups at Tashkent Metro' },
  { src: photo4, alt: 'Traditional Uzbek dress experience' },
  { src: photo5, alt: 'Tour group at Bibi-Khanym Mosque, Samarkand' },
  { src: photo6, alt: 'Travel Together team at tourism exhibition' },
  { src: photo7, alt: 'Travel Together partnership event in China' },
  { src: photo8, alt: 'Tashkent Metro - Beautiful white arches' },
  { src: photo9, alt: 'Tashkent Metro - Green columns station' },
];

export default function PhotoGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? galleryPhotos.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === galleryPhotos.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const openModal = (index: number) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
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
          <div 
            className="relative aspect-[16/10] md:aspect-[16/9] overflow-hidden rounded-lg shadow-xl cursor-pointer group"
            onClick={() => openModal(currentIndex)}
            data-testid="gallery-main-image"
          >
            <img
              src={galleryPhotos[currentIndex].src}
              alt={galleryPhotos[currentIndex].alt}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-testid={`img-gallery-${currentIndex}`}
            />
            
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 rounded-full p-3">
                <ZoomIn className="h-6 w-6 text-foreground" />
              </div>
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <p className="text-white text-center text-sm md:text-base">
                {galleryPhotos[currentIndex].alt}
              </p>
              <p className="text-white/70 text-center text-xs mt-1">
                Click to view full size
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg"
            data-testid="button-gallery-prev"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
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

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-black/95 border-none overflow-hidden">
          <div className="relative w-full h-full flex items-center justify-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 z-50 bg-white/10 hover:bg-white/20 text-white"
              data-testid="button-modal-close"
            >
              <X className="h-6 w-6" />
            </Button>

            <div className="relative w-full h-full flex items-center justify-center p-4">
              <img
                src={galleryPhotos[currentIndex].src}
                alt={galleryPhotos[currentIndex].alt}
                className="max-w-full max-h-[85vh] object-contain"
                data-testid="img-modal-fullsize"
              />
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white h-12 w-12"
              data-testid="button-modal-prev"
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white h-12 w-12"
              data-testid="button-modal-next"
            >
              <ChevronRight className="h-8 w-8" />
            </Button>

            <div className="absolute bottom-4 left-0 right-0 text-center">
              <p className="text-white text-lg mb-2">
                {galleryPhotos[currentIndex].alt}
              </p>
              <p className="text-white/70 text-sm">
                {currentIndex + 1} / {galleryPhotos.length}
              </p>
              <div className="flex justify-center gap-2 mt-4">
                {galleryPhotos.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? 'bg-white w-6'
                        : 'bg-white/30 hover:bg-white/50'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
