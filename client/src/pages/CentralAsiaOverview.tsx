import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TripInquiryModal from '@/components/TripInquiryModal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { centralAsiaRepublics, stanTours } from '@/data/mockData';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, MapPin, Star, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function CentralAsiaOverview() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background" data-testid="page-central-asia-overview">
      <Navbar onInquiryClick={() => setModalOpen(true)} />

      <main className="max-w-7xl mx-auto px-4 py-12">
        <Link href="/destinations">
          <Button variant="ghost" className="mb-6" data-testid="button-back-destinations">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to All Categories
          </Button>
        </Link>

        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4"
            data-testid="text-overview-title"
          >
            Central Asia Overview
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-primary font-medium"
            data-testid="text-overview-subtitle"
          >
            A Journey Few Have Taken, But None Forget
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16"
        >
          {centralAsiaRepublics.map((republic, index) => (
            <motion.div
              key={republic.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="relative group overflow-hidden rounded-lg aspect-[4/5]"
            >
              <img
                src={republic.image}
                alt={republic.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 text-center">
                <h3
                  className="font-serif text-white font-bold text-sm md:text-base"
                  data-testid={`text-republic-name-${republic.id}`}
                >
                  {republic.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="prose prose-lg max-w-4xl mx-auto mb-16"
        >
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-6" data-testid="text-intro-heading">
              Central Asia — A Journey Few Have Taken, But None Forget
            </h2>
          </div>

          <div className="space-y-6 text-muted-foreground">
            <p className="text-lg leading-relaxed" data-testid="text-intro-p1">
              Central Asia is not a place you simply visit — it is a place you <em>feel</em>.
            </p>

            <p className="leading-relaxed" data-testid="text-intro-p2">
              It is where ancient caravans once crossed endless deserts under star-filled skies.
              Where scholars shaped the foundations of science and faith.
              Where nomads still welcome travelers with open doors, warm bread, and sincere hospitality.
            </p>

            <p className="leading-relaxed" data-testid="text-intro-p3">
              Spread across five remarkable republics — <strong>Uzbekistan</strong>, <strong>Kazakhstan</strong>, <strong>Kyrgyzstan</strong>, <strong>Tajikistan</strong>, and <strong>Turkmenistan</strong> — this region is united by the legacy of the Silk Road and centuries of shared history, yet each country offers a completely different soul.
            </p>

            <div className="py-4 text-center italic text-foreground/80" data-testid="text-poetic">
              <p>Here, turquoise domes rise from golden sand.</p>
              <p>Snow-capped mountains touch the clouds.</p>
              <p>Silent ruins whisper stories older than most civilizations.</p>
            </div>

            <p className="leading-relaxed" data-testid="text-intro-p4">
              Travel in Central Asia feels raw, real, and deeply human — untouched by mass tourism, rich in authenticity, and full of moments that stay with you long after you return home.
            </p>

            <div className="bg-muted/50 rounded-lg p-6 my-8" data-testid="container-destination-for">
              <h3 className="font-serif text-xl font-bold text-foreground mb-4 text-center">
                This is a destination for:
              </h3>
              <ul className="space-y-2 text-center list-none pl-0">
                <li className="flex items-center justify-center gap-2">
                  <Star className="h-4 w-4 text-primary" />
                  <span>Curious minds, not checklist travelers</span>
                </li>
                <li className="flex items-center justify-center gap-2">
                  <Star className="h-4 w-4 text-primary" />
                  <span>Explorers seeking meaning, not crowds</span>
                </li>
                <li className="flex items-center justify-center gap-2">
                  <Star className="h-4 w-4 text-primary" />
                  <span>Those who want stories, not souvenirs</span>
                </li>
              </ul>
            </div>

            <p className="text-lg font-medium text-center text-foreground" data-testid="text-closing">
              If you are looking for something rare, honest, and unforgettable —<br />
              <span className="text-primary">Central Asia is waiting.</span>
            </p>
          </div>

          <div className="mt-8 p-6 bg-card border rounded-lg" data-testid="container-republics-info">
            <h3 className="font-serif text-xl font-bold text-foreground mb-4">
              Central Asia consists of five main republics:
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-5 gap-2 text-sm list-none pl-0">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                <span>Uzbekistan</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                <span>Kazakhstan</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                <span>Kyrgyzstan</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                <span>Tajikistan</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                <span>Turkmenistan</span>
              </li>
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              Each country has its own identity, yet they share a common heritage shaped by the Silk Road, Islamic scholarship, nomadic traditions, and powerful empires. Travel here is immersive, authentic, and still refreshingly undiscovered.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2" data-testid="text-stan-tours-title">
              Multi-Country Tours
            </h2>
            <p className="text-muted-foreground">
              Experience multiple Central Asian republics in one unforgettable journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stanTours.map((tour) => (
              <Card
                key={tour.id}
                className="overflow-hidden group hover-elevate"
                data-testid={`card-stan-tour-${tour.id}`}
              >
                <div className="relative h-56 sm:h-64 overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary text-primary-foreground">
                      {tour.countries.length} Countries
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3
                      className="font-serif text-xl font-bold text-white mb-1"
                      data-testid={`text-stan-tour-name-${tour.id}`}
                    >
                      {tour.name}
                    </h3>
                    <div className="flex items-center gap-3 text-white/80 text-sm">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {tour.duration}
                      </span>
                    </div>
                  </div>
                </div>
                <CardContent className="p-5">
                  <div className="flex flex-wrap gap-1 mb-3">
                    {tour.countries.map((country) => (
                      <Badge key={country} variant="secondary" className="text-xs">
                        {country}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {tour.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {tour.highlights.slice(0, 3).map((highlight) => (
                      <span key={highlight} className="text-xs text-primary">
                        {highlight}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-muted-foreground">From</span>
                      <p className="text-xl font-bold text-foreground">${tour.price.toLocaleString()}</p>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/tours/${tour.id}`}>
                        <Button
                          variant="outline"
                          data-testid={`button-details-${tour.id}`}
                        >
                          View Details
                        </Button>
                      </Link>
                      <Button
                        onClick={() => setModalOpen(true)}
                        className="group/btn"
                        data-testid={`button-inquire-${tour.id}`}
                      >
                        Inquire Now
                        <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center"
        >
          <Button
            size="lg"
            onClick={() => setModalOpen(true)}
            data-testid="button-plan-trip"
          >
            Plan Your Central Asia Journey
          </Button>
        </motion.div>
      </main>

      <Footer />
      <WhatsAppButton />
      <TripInquiryModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
