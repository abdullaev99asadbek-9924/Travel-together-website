import { useState, useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

import photo1 from '@assets/Screenshot_2025-12-05_at_16.07.02_1768743761552.png';
import photo2 from '@assets/Screenshot_2025-12-05_at_16.07.13_1768743769253.png';
import photo3 from '@assets/Screenshot_2025-12-05_at_16.06.49_1768743773144.png';
import photo4 from '@assets/Screenshot_2025-12-05_at_16.06.34_1768743776946.png';
import photo5 from '@assets/Screenshot_2025-12-05_at_16.06.20_1768743783240.png';
import photo6 from '@assets/Screenshot_2025-12-05_at_16.06.03_1768743787393.png';
import photo7 from '@assets/Screenshot_2025-12-05_at_16.05.33_1768743790488.png';
import photo8 from '@assets/pexels-nicole-ashley-rahayu-densmoor-3632088-9375990_1768743839073.jpg';
import photo9 from '@assets/pexels-axp-photography-500641970-19227969_1768743843421.jpg';

import newPhoto1 from '@assets/photo_2026-01-24_01.12.38_1769199220094.jpeg';
import newPhoto2 from '@assets/photo_2026-01-24_01.12.36_1769199220095.jpeg';
import newPhoto3 from '@assets/photo_2026-01-24_01.12.33_1769199220095.jpeg';
import newPhoto4 from '@assets/photo_2026-01-24_01.12.30_1769199220095.jpeg';
import newPhoto5 from '@assets/photo_2026-01-24_01.12.27_1769199220095.jpeg';
import newPhoto6 from '@assets/photo_2026-01-24_01.12.25_1769199220095.jpeg';
import newPhoto7 from '@assets/photo_2026-01-24_01.12.22_1769199220096.jpeg';
import newPhoto8 from '@assets/photo_2026-01-24_01.12.19_1769199220096.jpeg';
import newPhoto9 from '@assets/photo_2026-01-24_01.12.17_1769199220096.jpeg';
import newPhoto10 from '@assets/photo_2026-01-24_01.12.14_1769199220096.jpeg';
import newPhoto11 from '@assets/photo_2026-01-24_01.12.11_1769199220096.jpeg';
import newPhoto12 from '@assets/photo_2026-01-24_01.12.08_1769199220096.jpeg';
import newPhoto13 from '@assets/photo_2026-01-24_01.12.05_1769199220097.jpeg';
import newPhoto14 from '@assets/photo_2026-01-24_01.12.03_1769199220097.jpeg';
import newPhoto15 from '@assets/photo_2026-01-24_01.12.00_1769199220097.jpeg';
import newPhoto16 from '@assets/photo_2026-01-24_01.11.57_1769199220097.jpeg';
import newPhoto17 from '@assets/photo_2026-01-24_01.11.54_1769199220097.jpeg';
import newPhoto18 from '@assets/photo_2026-01-24_01.11.51_1769199220097.jpeg';
import newPhoto19 from '@assets/photo_2026-01-24_01.11.48_1769199220098.jpeg';

interface GalleryPhoto {
  src: string;
  alt: string;
  objectPosition?: string;
}

const galleryPhotos: GalleryPhoto[] = [
  { src: newPhoto1, alt: 'Tour group at historical monument in Almaty' },
  { src: newPhoto2, alt: 'Group enjoying mountain lodge in Kyrgyzstan' },
  { src: newPhoto3, alt: 'Travelers at Charyn Canyon, Kazakhstan' },
  { src: newPhoto4, alt: 'Traditional Uzbek lunch experience' },
  { src: newPhoto5, alt: 'Tourism industry conference gathering' },
  { src: newPhoto6, alt: 'Travel Together team meeting' },
  { src: newPhoto7, alt: 'Team gathering at luxury hotel' },
  { src: newPhoto8, alt: 'CEO presenting at Grand Barakah Hotel' },
  { src: newPhoto9, alt: 'Tourism conference audience in Malaysia' },
  { src: newPhoto10, alt: 'Evening dining by Kalon Minaret, Bukhara' },
  { src: newPhoto11, alt: 'Tourist enjoying Bukhara nightlife' },
  { src: newPhoto12, alt: 'Travel Together university partnership event' },
  { src: newPhoto13, alt: 'Team at conference center entrance' },
  { src: newPhoto14, alt: 'Business meeting with presentations' },
  { src: newPhoto15, alt: 'Exhibition booth at tourism expo' },
  { src: newPhoto16, alt: 'Traditional archery cultural event' },
  { src: newPhoto17, alt: 'Traditional Kazakh cuisine - Beshbarmak' },
  { src: newPhoto18, alt: 'Group at Islamic Center of Uzbekistan' },
  { src: newPhoto19, alt: 'Tour group visiting textile factory' },
  { src: photo1, alt: 'Rooftop dinner with sunset view in Bukhara' },
  { src: photo2, alt: 'Tour group at Ark Fortress, Bukhara' },
  { src: photo3, alt: 'Tour groups at Tashkent Metro' },
  { src: photo4, alt: 'Traditional Uzbek dress experience', objectPosition: 'center 20%' },
  { src: photo5, alt: 'Tour group at Bibi-Khanym Mosque, Samarkand' },
  { src: photo6, alt: 'Travel Together team at tourism exhibition' },
  { src: photo7, alt: 'Travel Together partnership event in China' },
  { src: photo8, alt: 'Tashkent Metro - Beautiful white arches' },
  { src: photo9, alt: 'Tashkent Metro - Green columns station' },
];

export default function PhotoGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [displayCount, setDisplayCount] = useState(12);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? galleryPhotos.length - 1 : prev - 1));
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === galleryPhotos.length - 1 ? 0 : prev + 1));
  }, []);

  const openModal = (index: number) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
  };

  const showMore = () => {
    setDisplayCount(prev => Math.min(prev + 9, galleryPhotos.length));
  };

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        goToPrevious();
      } else if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'Escape') {
        setIsModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, goToPrevious, goToNext]);

  const displayedPhotos = galleryPhotos.slice(0, displayCount);
  const hasMore = displayCount < galleryPhotos.length;

  return (
    <section className="py-16 px-4 bg-muted/30" data-testid="section-photo-gallery">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-gallery-title">
            Our Travel Moments
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="text-gallery-subtitle">
            Real experiences from our travelers across Central Asia
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {displayedPhotos.map((photo, index) => (
            <div
              key={index}
              onClick={() => openModal(index)}
              className="relative aspect-[4/3] overflow-hidden rounded-lg cursor-pointer group shadow-md hover:shadow-xl transition-shadow"
              data-testid={`gallery-photo-${index}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-white text-sm line-clamp-2">{photo.alt}</p>
              </div>
            </div>
          ))}
        </div>

        {hasMore && (
          <div className="text-center mt-8">
            <Button 
              onClick={showMore} 
              variant="outline" 
              size="lg"
              data-testid="button-show-more-photos"
            >
              Show More Photos ({galleryPhotos.length - displayCount} remaining)
            </Button>
          </div>
        )}
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-black/95 border-none overflow-hidden">
          <VisuallyHidden>
            <DialogTitle>Photo Gallery</DialogTitle>
          </VisuallyHidden>
          <div className="relative w-full h-full flex items-center justify-center min-h-[50vh]">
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
                className="max-w-full max-h-[80vh] object-contain"
                data-testid="img-modal-fullsize"
              />
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white h-12 w-12"
              data-testid="button-modal-prev"
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white h-12 w-12"
              data-testid="button-modal-next"
            >
              <ChevronRight className="h-8 w-8" />
            </Button>

            <div className="absolute bottom-4 left-0 right-0 text-center px-4">
              <p className="text-white text-lg mb-2">
                {galleryPhotos[currentIndex].alt}
              </p>
              <p className="text-white/70 text-sm mb-4">
                {currentIndex + 1} / {galleryPhotos.length}
              </p>
              <div className="flex justify-center gap-1 flex-wrap max-w-md mx-auto">
                {galleryPhotos.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentIndex(index);
                    }}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? 'bg-white w-4'
                        : 'bg-white/30 hover:bg-white/50'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                    data-testid={`button-dot-${index}`}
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
