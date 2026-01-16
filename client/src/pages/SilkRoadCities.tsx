import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TripInquiryModal from '@/components/TripInquiryModal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin } from 'lucide-react';
import { Link } from 'wouter';

import tashkentImage from '@assets/Screenshot_2025-12-26_at_21.43.44_1768543057859.png';
import samarkandImage from '@assets/Screenshot_2025-12-26_at_21.46.53_1768543151849.png';
import bukharaImage from '@assets/alexander-popovkin-_S7OzsJYc74-unsplash_1768543088938.jpg';
import khivaImage from '@assets/farkhod-saydullaev-RI3hGqoJj0c-unsplash_1768543080455.jpg';
import kokandImage from '@assets/Screenshot_2026-01-15_at_12.06.33_1768543114520.png';
import mervImage from '@assets/Screenshot_2025-12-29_at_14.46.28_1768543101089.png';

interface SilkRoadCity {
  id: string;
  name: string;
  subtitle: string;
  country: string;
  image: string;
  description: string[];
  highlights: string[];
}

const silkRoadCities: SilkRoadCity[] = [
  {
    id: 'tashkent',
    name: 'Tashkent',
    subtitle: 'Gateway of the Silk Road',
    country: 'Uzbekistan',
    image: tashkentImage,
    description: [
      'Tashkent has served as a vital crossroads of trade, culture, and religion for over two millennia. As one of the oldest cities in Central Asia, it connected caravan routes linking China, India, Persia, and the Mediterranean.',
      'The city is renowned for the Khast-Imam Complex, which houses the world\'s oldest preserved manuscript of the Holy Quran, as well as its traditional mahallas, vibrant bazaars, and historic mosques. Alongside its deep Islamic heritage, Tashkent reflects centuries of transformation through Timurid, Russian, Soviet, and modern Uzbek influences.',
      'Today, Tashkent represents the living continuation of the Silk Road — a city where ancient faith and contemporary life exist in harmony.'
    ],
    highlights: ['Khast-Imam Complex', 'Chorsu Bazaar', 'Minor Mosque', 'Historic Metro Stations']
  },
  {
    id: 'samarkand',
    name: 'Samarkand',
    subtitle: 'The Jewel of the Silk Road',
    country: 'Uzbekistan',
    image: samarkandImage,
    description: [
      'Samarkand stands as one of the most legendary cities in world history. Once the capital of Amir Timur\'s vast empire, it was a center of science, architecture, and global trade that rivaled the great cities of the medieval world.',
      'The city\'s crown jewel, Registan Square, is surrounded by magnificent madrasas that symbolize the intellectual power of the Silk Road. Samarkand is also home to the Imam al-Bukhari Complex, a sacred site for Muslims worldwide, and the timeless Shahi-Zinda necropolis, where generations of pilgrims have paid their respects.',
      'Samarkand embodies the Silk Road at its peak — rich, ambitious, and deeply spiritual.'
    ],
    highlights: ['Registan Square', 'Imam al-Bukhari Complex', 'Shah-i-Zinda', 'Bibi-Khanym Mosque']
  },
  {
    id: 'bukhara',
    name: 'Bukhara',
    subtitle: 'The Sacred City of Scholars',
    country: 'Uzbekistan',
    image: bukharaImage,
    description: [
      'Bukhara is one of the best-preserved medieval cities in the world and a former center of Islamic scholarship, theology, and commerce. For centuries, it was a spiritual heart of Central Asia, earning recognition as a holy city of Islam.',
      'Its historic center is filled with mosques, madrasas, caravanserais, and ancient trading domes, including the Poi Kalyan Ensemble and Ark Fortress. Scholars from across the Muslim world once traveled to Bukhara to study Hadith, law, and philosophy.',
      'Walking through Bukhara is a journey through time — where the Silk Road\'s intellectual and religious legacy remains alive.'
    ],
    highlights: ['Poi Kalyan Ensemble', 'Ark Fortress', 'Lyabi-Hauz', 'Chor Minor']
  },
  {
    id: 'khiva',
    name: 'Khiva',
    subtitle: 'The Living Fortress of the Silk Road',
    country: 'Uzbekistan',
    image: khivaImage,
    description: [
      'Khiva is a rare example of a Silk Road city preserved almost entirely in its original form. Enclosed within massive mud-brick walls, the inner city of Itchan Kala is a UNESCO World Heritage Site and an open-air museum.',
      'Minarets, palaces, madrasas, and narrow streets reveal the daily life of merchants, craftsmen, and travelers who once passed through this desert stronghold. Khiva served as an important trading post and cultural bridge between Persia and Central Asia.',
      'The city offers an immersive experience of the Silk Road as it truly was — intimate, authentic, and atmospheric.'
    ],
    highlights: ['Itchan Kala', 'Islam Khodja Minaret', 'Tosh-Hovli Palace', 'Juma Mosque']
  },
  {
    id: 'kokand',
    name: 'Kokand',
    subtitle: 'Capital of the Fergana Valley',
    country: 'Uzbekistan',
    image: kokandImage,
    description: [
      'Kokand rose to prominence as the political and cultural center of the Kokand Khanate, one of Central Asia\'s most influential states during the 18th and 19th centuries. Strategically located in the fertile Fergana Valley, the city controlled key Silk Road routes connecting China, Central Asia, and the Middle East.',
      'The city is best known for the magnificent Khudoyar Khan Palace, a symbol of power, diplomacy, and refined craftsmanship. Kokand was also an important center of Islamic education, home to numerous madrasas, mosques, and scholars who contributed to the region\'s spiritual and intellectual life.',
      'As a Silk Road city, Kokand represents the later chapter of caravan trade — where commerce, governance, and culture converged before the modern era transformed Central Asia.'
    ],
    highlights: ['Khudoyar Khan Palace', 'Jami Mosque', 'Modari Khan Mausoleum', 'Dahma-i-Shakhon']
  },
  {
    id: 'merv',
    name: 'Merv',
    subtitle: 'The Forgotten Metropolis of the Silk Road',
    country: 'Turkmenistan',
    image: mervImage,
    description: [
      'Once one of the largest cities in the world, Merv was a legendary Silk Road metropolis and a major center of science, culture, and trade. Located in present-day Turkmenistan, Merv connected Central Asia with Persia, the Middle East, and beyond.',
      'During its golden age, Merv was a flourishing capital of the Seljuk Empire and a renowned hub of Islamic learning. Scholars, engineers, and traders gathered here, making it one of the most influential cities of the medieval Islamic world.',
      'Today, the vast archaeological site of Ancient Merv, a UNESCO World Heritage Site, reveals layers of civilization spanning thousands of years — a powerful reminder of the Silk Road\'s scale, ambition, and global importance.'
    ],
    highlights: ['Sultan Sanjar Mausoleum', 'Erk Kala', 'Greater Kyz Kala', 'Ancient Walls']
  }
];

export default function SilkRoadCities() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background" data-testid="page-silk-road-cities">
      <Navbar onInquiryClick={() => setModalOpen(true)} />

      <main className="max-w-6xl mx-auto px-4 py-12">
        <Link href="/destinations">
          <Button variant="ghost" className="mb-6" data-testid="button-back-destinations">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to All Categories
          </Button>
        </Link>

        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4"
            data-testid="text-silk-road-title"
          >
            Silk Road Cities
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-primary font-medium mb-4"
          >
            Cultural & Historical Heart of Central Asia
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-3xl mx-auto text-lg"
          >
            Ancient trading posts and UNESCO World Heritage sites that witnessed centuries of cultural exchange along the legendary Silk Road.
          </motion.p>
        </div>

        <div className="space-y-20">
          {silkRoadCities.map((city, index) => (
            <motion.div
              key={city.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="overflow-hidden" data-testid={`card-city-${city.id}`}>
                <div className={`grid grid-cols-1 lg:grid-cols-2 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={`relative h-72 md:h-96 lg:h-auto ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <img
                      src={city.image}
                      alt={city.name}
                      className="w-full h-full object-cover"
                      data-testid={`img-city-${city.id}`}
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-white/90 text-foreground">
                        <MapPin className="h-3 w-3 mr-1" />
                        {city.country}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className={`p-6 md:p-8 lg:p-10 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="mb-4">
                      <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid={`text-city-name-${city.id}`}>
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
            Ready to Explore the Silk Road?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Let us create a personalized journey through these legendary cities, tailored to your interests and schedule.
          </p>
          <Button size="lg" onClick={() => setModalOpen(true)} data-testid="button-plan-silk-road-trip">
            Plan Your Silk Road Adventure
          </Button>
        </motion.div>
      </main>

      <Footer />
      <WhatsAppButton />
      <TripInquiryModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
