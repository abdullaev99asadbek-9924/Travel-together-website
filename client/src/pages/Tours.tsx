import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TourCard from '@/components/TourCard';
import ToursFilter, { FilterState } from '@/components/ToursFilter';
import TripInquiryModal from '@/components/TripInquiryModal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { tours } from '@/data/mockData';

export default function Tours() {
  const [modalOpen, setModalOpen] = useState(false);
  const [filteredTours, setFilteredTours] = useState(tours);

  const handleFilter = (filters: FilterState) => {
    let result = [...tours];

    if (filters.search) {
      const search = filters.search.toLowerCase();
      result = result.filter(
        (tour) =>
          tour.name.toLowerCase().includes(search) ||
          tour.description.toLowerCase().includes(search) ||
          tour.destination.toLowerCase().includes(search)
      );
    }

    if (filters.destination && filters.destination !== 'all') {
      result = result.filter((tour) =>
        tour.destination.toLowerCase().includes(filters.destination.toLowerCase())
      );
    }

    if (filters.duration && filters.duration !== 'all') {
      result = result.filter((tour) => {
        const days = parseInt(tour.duration);
        switch (filters.duration) {
          case '1-3':
            return days >= 1 && days <= 3;
          case '4-7':
            return days >= 4 && days <= 7;
          case '8-14':
            return days >= 8 && days <= 14;
          case '15+':
            return days >= 15;
          default:
            return true;
        }
      });
    }

    result = result.filter(
      (tour) => tour.price >= filters.priceRange[0] && tour.price <= filters.priceRange[1]
    );

    setFilteredTours(result);
  };

  return (
    <div className="min-h-screen bg-background" data-testid="page-tours">
      <Navbar onInquiryClick={() => setModalOpen(true)} />

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-4" data-testid="text-tours-page-title">
            Our Tours
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-tours-page-subtitle">
            Discover our carefully crafted tours through the ancient Silk Road. From short city breaks to comprehensive cultural journeys.
          </p>
        </div>

        <ToursFilter onFilter={handleFilter} />

        {filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12" data-testid="no-tours-message">
            <p className="text-muted-foreground text-lg">No tours match your search criteria.</p>
            <p className="text-muted-foreground">Try adjusting your filters.</p>
          </div>
        )}
      </main>

      <Footer />
      <WhatsAppButton />
      <TripInquiryModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
