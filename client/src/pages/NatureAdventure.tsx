import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TripInquiryModal from '@/components/TripInquiryModal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Mountain } from 'lucide-react';
import { Link } from 'wouter';

import issykKulImage from '@assets/mike-dudin-2QOzZDO_1oo-unsplash_1768555309709.jpg';
import sevenLakesImage from '@assets/dilshod-hojiboev-f_Tno2Qw5FA-unsplash_1768555436335.jpg';
import aralSeaImage from '@assets/tim-broadbent-BN0WGZh1jT4-unsplash_1768556210149.jpg';
import charynCanyonImage from '@assets/gwangjin-go-KEpN8njhOQ4-unsplash_(1)_1768556256916.jpg';
import darvazaImage from '@assets/snowscat-LKozMD_vEJM-unsplash_(1)_1768556293037.jpg';

interface NatureDestination {
  id: string;
  name: string;
  subtitle: string;
  country: string;
  image: string;
  description: string[];
  highlights: string[];
  idealFor: string;
}

const natureDestinations: NatureDestination[] = [
  {
    id: 'issyk-kul',
    name: 'Issyk-Kul Lake',
    subtitle: 'The Pearl of the Tian Shan',
    country: 'Kyrgyzstan',
    image: issykKulImage,
    description: [
      'Surrounded by the snow-capped peaks of the Tian Shan Mountains, Issyk-Kul Lake is one of the world\'s largest alpine lakes and the natural heart of Kyrgyzstan.',
      'Despite its high altitude, the lake never freezes, creating a unique microclimate. Crystal-clear waters, wide beaches, green valleys, and traditional Kyrgyz villages make Issyk-Kul a perfect blend of nature, culture, and relaxation.',
      'Visitors can enjoy scenic drives, mountain hikes, yurt stays, eagle hunting demonstrations, and peaceful moments by the lakeshore — all while experiencing authentic nomadic hospitality.'
    ],
    highlights: ['Alpine Lake Views', 'Yurt Stays', 'Eagle Hunting', 'Mountain Hiking'],
    idealFor: 'Nature lovers, cultural travelers, and those seeking mountain serenity'
  },
  {
    id: 'seven-lakes',
    name: 'Seven Lakes (Haft Kul)',
    subtitle: 'Jewels of the Fann Mountains',
    country: 'Tajikistan',
    image: sevenLakesImage,
    description: [
      'Hidden in the western Fann Mountains near the ancient city of Panjakent, the Seven Lakes of Tajikistan (Haft Kul) are one of Central Asia\'s most breathtaking natural treasures.',
      'Each of the seven lakes sits at a different altitude and displays its own unique color — ranging from deep turquoise and emerald green to soft violet and sapphire blue. As travelers move higher through the valley, the scenery transforms dramatically, revealing narrow gorges, alpine slopes, and crystal-clear mountain air.',
      'The lakes are connected by a single scenic road and traditional villages where local Tajik families preserve centuries-old mountain lifestyles. Visitors experience authentic hospitality, peaceful surroundings, and panoramic views framed by towering peaks.'
    ],
    highlights: ['Turquoise Waters', 'Mountain Villages', 'Scenic Drives', 'Alpine Trekking'],
    idealFor: 'Hikers, photographers, and travelers seeking untouched natural beauty'
  },
  {
    id: 'aral-sea',
    name: 'Aral Sea',
    subtitle: 'A Landscape of Reflection',
    country: 'Uzbekistan',
    image: aralSeaImage,
    description: [
      'Once the world\'s fourth-largest lake, the Aral Sea stands today as one of the most powerful and moving landscapes in Central Asia. The vast salt plains, abandoned ships, and silent horizons tell a dramatic story of nature and humanity.',
      'Visiting the Aral Sea is not just a journey — it is an experience of reflection, resilience, and discovery. Travelers explore the former shoreline, the Ship Graveyard of Moynaq, and the surrounding desert landscapes that have reclaimed the seabed.',
      'This destination is ideal for adventurous travelers, photographers, and those seeking meaningful, off-the-beaten-path experiences.'
    ],
    highlights: ['Ship Graveyard', 'Moynaq Museum', 'Desert Landscapes', 'Stunning Sunsets'],
    idealFor: 'Adventurous travelers, photographers, and seekers of meaningful experiences'
  },
  {
    id: 'charyn-canyon',
    name: 'Charyn Canyon',
    subtitle: 'Kazakhstan\'s Grand Canyon',
    country: 'Kazakhstan',
    image: charynCanyonImage,
    description: [
      'Often compared to the Grand Canyon, Charyn Canyon is one of Kazakhstan\'s most spectacular natural wonders. Carved over millions of years, its red rock formations, deep gorges, and dramatic cliffs create an extraordinary landscape.',
      'The famous Valley of Castles invites travelers to walk among towering stone formations shaped by wind and time. The canyon offers breathtaking viewpoints, hiking routes, and unforgettable photo opportunities.',
      'Located near Almaty, Charyn Canyon is ideal for nature lovers, photographers, and travelers who enjoy light adventure combined with scenic beauty.'
    ],
    highlights: ['Valley of Castles', 'Red Rock Formations', 'Hiking Trails', 'Panoramic Views'],
    idealFor: 'Nature lovers, photographers, and adventure seekers'
  },
  {
    id: 'darvaza',
    name: 'Darvaza Gas Crater',
    subtitle: 'The Door to Hell',
    country: 'Turkmenistan',
    image: darvazaImage,
    description: [
      'Known as the "Door to Hell", the Darvaza Gas Crater is one of the most surreal natural phenomena in the world. Burning continuously for decades in the heart of the Karakum Desert, this massive crater glows intensely after sunset, creating an unforgettable spectacle.',
      'Reaching Darvaza is an adventure in itself — crossing desert tracks, experiencing nomadic landscapes, and spending the night under a sky filled with stars. Camping near the crater offers a rare sense of isolation and wonder that few places on Earth can match.',
      'This destination is perfect for bold explorers, desert adventurers, and travelers seeking truly unique experiences.'
    ],
    highlights: ['Burning Crater', 'Desert Camping', 'Stargazing', 'Nomadic Experience'],
    idealFor: 'Bold explorers, desert adventurers, and seekers of unique experiences'
  }
];

export default function NatureAdventure() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background" data-testid="page-nature-adventure">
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
            <Mountain className="h-8 w-8 text-primary" />
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground" data-testid="text-nature-title">
              Nature & Adventure
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-primary font-medium mb-4"
          >
            Mountains, Deserts & Open Horizons
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-3xl mx-auto text-lg"
          >
            Central Asia is a land of vast horizons, dramatic landscapes, and raw natural beauty. From otherworldly deserts to alpine lakes and deep canyons, our nature and adventure journeys take you beyond the ordinary — into places that leave lasting impressions.
          </motion.p>
        </div>

        <div className="space-y-16">
          {natureDestinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="overflow-hidden" data-testid={`card-destination-${destination.id}`}>
                <div className={`grid grid-cols-1 lg:grid-cols-2`}>
                  <div className={`relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px] md:min-h-[400px] lg:min-h-[480px]">
                      <img
                        src={destination.image}
                        alt={destination.name}
                        className="w-full h-full object-cover"
                        data-testid={`img-destination-${destination.id}`}
                      />
                    </div>
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-white/90 text-foreground shadow-sm">
                        <MapPin className="h-3 w-3 mr-1" />
                        {destination.country}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className={`p-6 md:p-8 lg:p-10 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="mb-4">
                      <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid={`text-destination-name-${destination.id}`}>
                        {destination.name}
                      </h2>
                      <p className="text-primary text-lg font-medium">
                        {destination.subtitle}
                      </p>
                    </div>
                    
                    <div className="space-y-4 mb-6">
                      {destination.description.map((paragraph, pIndex) => (
                        <p key={pIndex} className="text-muted-foreground leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
                          Key Highlights
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {destination.highlights.map((highlight) => (
                            <Badge key={highlight} variant="outline" className="text-sm">
                              {highlight}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="pt-2">
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium text-foreground">Ideal for:</span> {destination.idealFor}
                        </p>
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
            Ready for Your Adventure?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            At Travel Together, we design nature and adventure journeys with deep local knowledge, responsible travel practices, and careful attention to safety and comfort.
          </p>
          <Button size="lg" onClick={() => setModalOpen(true)} data-testid="button-plan-adventure-trip">
            Plan Your Adventure
          </Button>
        </motion.div>
      </main>

      <Footer />
      <WhatsAppButton />
      <TripInquiryModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
