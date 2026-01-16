import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TripInquiryModal from '@/components/TripInquiryModal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Building2 } from 'lucide-react';
import { Link } from 'wouter';

import tashkentImage from '@assets/zbs-Fu7Xar6MAhU-unsplash_(1)_1768558927261.jpg';
import astanaImage from '@assets/andrey-olesko-teR7k5E_AeE-unsplash_1768558934589.jpg';
import bishkekImage from '@assets/mike-dudin-I1wB8lmDEoU-unsplash_1768559004165.jpg';
import dushanbeImage from '@assets/kirill-talalaev-PkJ7kRQZmHo-unsplash_1768559075501.jpg';
import ashgabatImage from '@assets/nikolai-kolosov-jUoz_IPINaM-unsplash_1768559124638.jpg';

interface CapitalCity {
  id: string;
  name: string;
  subtitle: string;
  country: string;
  image: string;
  description: string[];
  uniqueFacts: string[];
  highlights: string[];
}

const capitalCities: CapitalCity[] = [
  {
    id: 'tashkent',
    name: 'Tashkent',
    subtitle: 'The Cultural & Contemporary Heart of the Silk Road',
    country: 'Uzbekistan',
    image: tashkentImage,
    description: [
      'Tashkent is Central Asia\'s largest and most cosmopolitan capital, where ancient heritage blends seamlessly with modern life. Known for its wide green avenues, elegant Soviet-era architecture, and one of the world\'s most beautiful metro systems, the city reflects Uzbekistan\'s past and future in equal measure.',
      'Tashkent offers a relaxed, safe, and welcoming introduction to Central Asia.'
    ],
    uniqueFacts: [
      'Home to the oldest preserved Quran (7th century) at Khast-Imam Complex',
      'One of the greenest capitals in Central Asia',
      'A major hub connecting Europe and Asia by air and rail'
    ],
    highlights: ['Khast-Imam Complex', 'Metro Stations', 'Chorsu Bazaar', 'Green Boulevards']
  },
  {
    id: 'astana',
    name: 'Astana',
    subtitle: 'The Futuristic Capital of the Steppe',
    country: 'Kazakhstan',
    image: astanaImage,
    description: [
      'Astana (also known as Nur-Sultan) is a symbol of Kazakhstan\'s modern ambition. Rising dramatically from the open steppe, it features bold architecture, innovative design, and iconic landmarks by world-famous architects.',
      'Astana is a showcase of modern Central Asia — visionary, dynamic, and forward-looking.'
    ],
    uniqueFacts: [
      'One of the youngest capital cities in the world',
      'Home to the Baiterek Tower, symbol of national identity',
      'Extreme seasonal contrast: hot summers, icy winters'
    ],
    highlights: ['Baiterek Tower', 'Khan Shatyr', 'Nur-Astana Mosque', 'Modern Architecture']
  },
  {
    id: 'bishkek',
    name: 'Bishkek',
    subtitle: 'The Mountain Capital with a Laid-Back Soul',
    country: 'Kyrgyzstan',
    image: bishkekImage,
    description: [
      'Set against the dramatic backdrop of the Tian Shan mountains, Bishkek is a city where nature is always within reach. Wide boulevards, leafy parks, and open squares define its character, giving it a calm and spacious atmosphere.',
      'Bishkek is ideal for travelers seeking authenticity, nature, and local life.'
    ],
    uniqueFacts: [
      'Mountains visible from almost anywhere in the city',
      'Gateway to Issyk-Kul Lake and alpine adventures',
      'Famous for its relaxed lifestyle and café culture'
    ],
    highlights: ['Ala-Too Square', 'Osh Bazaar', 'Tian Shan Views', 'Café Culture']
  },
  {
    id: 'dushanbe',
    name: 'Dushanbe',
    subtitle: 'A City of Culture, Poetry & Grand Boulevards',
    country: 'Tajikistan',
    image: dushanbeImage,
    description: [
      'Dushanbe is a capital of elegance and calm, featuring wide avenues, impressive monuments, and beautifully landscaped parks. The city reflects Tajikistan\'s deep Persian roots and literary heritage.',
      'Dushanbe offers a refined and peaceful urban experience with rich traditions.'
    ],
    uniqueFacts: [
      'Name means "Monday", from its historic market day',
      'Home to the world\'s tallest flagpole (once a world record)',
      'Cultural gateway to the Pamir Mountains'
    ],
    highlights: ['Rudaki Park', 'National Museum', 'Ismoili Somoni Monument', 'Grand Avenues']
  },
  {
    id: 'ashgabat',
    name: 'Ashgabat',
    subtitle: 'The White Marble City of Records',
    country: 'Turkmenistan',
    image: ashgabatImage,
    description: [
      'Ashgabat is one of the most unique capitals in the world, famous for its striking white marble buildings and futuristic design. The city holds multiple Guinness World Records and presents a vision of a carefully planned modern capital.',
      'Ashgabat feels like a city from another world — bold, orderly, and unforgettable.'
    ],
    uniqueFacts: [
      'Holds the record for the highest concentration of white marble buildings',
      'Ultra-clean streets and monumental architecture',
      'Located near the ancient Silk Road city of Merv (UNESCO)'
    ],
    highlights: ['White Marble Buildings', 'Neutrality Monument', 'Wedding Palace', 'National Museum']
  }
];

export default function ModernCapitals() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background" data-testid="page-modern-capitals">
      <Navbar onInquiryClick={() => setModalOpen(true)} />

      <main className="max-w-6xl mx-auto px-4 py-12">
        <Link href="/destinations">
          <Button variant="ghost" className="mb-6" data-testid="button-back-destinations">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to All Categories
          </Button>
        </Link>

        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <Building2 className="h-8 w-8 text-primary" />
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground" data-testid="text-capitals-title">
              Modern Capitals
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-primary font-medium mb-4"
          >
            Contemporary Faces of Ancient Lands
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-3xl mx-auto text-lg"
          >
            Together, these five capitals tell the story of modern Central Asia: ancient roots, Soviet legacy, independent identity, and rapid transformation. They are not just cities — they are gateways to culture, history, and unforgettable journeys.
          </motion.p>
        </div>

        <div className="space-y-16">
          {capitalCities.map((city, index) => (
            <motion.div
              key={city.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="overflow-hidden" data-testid={`card-capital-${city.id}`}>
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className={`relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px] md:min-h-[400px] lg:min-h-[500px]">
                      <img
                        src={city.image}
                        alt={city.name}
                        className="w-full h-full object-cover"
                        data-testid={`img-capital-${city.id}`}
                      />
                    </div>
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-white/90 text-foreground shadow-sm">
                        <MapPin className="h-3 w-3 mr-1" />
                        {city.country}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className={`p-6 md:p-8 lg:p-10 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="mb-4">
                      <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid={`text-capital-name-${city.id}`}>
                        {city.name}
                      </h2>
                      <p className="text-primary text-lg font-medium">
                        {city.subtitle}
                      </p>
                    </div>
                    
                    <div className="space-y-4 mb-6">
                      {city.description.map((paragraph, pIndex) => (
                        <p key={pIndex} className="text-muted-foreground leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    <div className="mb-6">
                      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
                        Unique Facts
                      </h3>
                      <ul className="space-y-2">
                        {city.uniqueFacts.map((fact, fIndex) => (
                          <li key={fIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="text-primary mt-1">•</span>
                            <span>{fact}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
                        Key Highlights
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {city.highlights.map((highlight) => (
                          <Badge key={highlight} variant="outline" className="text-sm">
                            {highlight}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-20 py-12 bg-muted/30 rounded-lg"
        >
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
            Explore Central Asia's Capitals
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Experience the unique character of each capital city. Let us design a journey that connects you with the contemporary spirit and rich heritage of Central Asia.
          </p>
          <Button size="lg" onClick={() => setModalOpen(true)} data-testid="button-plan-capitals-trip">
            Plan Your Capital Cities Tour
          </Button>
        </motion.div>
      </main>

      <Footer />
      <WhatsAppButton />
      <TripInquiryModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
