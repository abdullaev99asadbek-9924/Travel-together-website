import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TripInquiryModal from '@/components/TripInquiryModal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Target, Eye, Heart, MapPin, Users, Award, Clock } from 'lucide-react';
import { heroImage, companyInfo } from '@/data/mockData';
import { motion } from 'framer-motion';

import ceoPhoto from '@assets/IMAGE_2026-01-23_17:58:33_1769177564061.jpg';
import reservationPhoto from '@assets/IMG_1174_1769177567973.jpg';
import salesEuUsPhoto from '@assets/IMG_20240615_235547_594_1769177573804.jpg';
import salesAsiaPhoto from '@assets/IMG_5756_1769177577104.png';

export default function About() {
  const [modalOpen, setModalOpen] = useState(false);

  const team = [
    { name: 'Bobirjon Mirzahmedov', role: 'CEO', image: ceoPhoto },
    { name: 'Nadir Shavkatov', role: 'Head of Reservation Department', image: reservationPhoto },
    { name: 'Asadbek Abdullaev', role: 'Sales Manager - EU and US', image: salesEuUsPhoto },
    { name: 'Khudoyor Ahmedov', role: 'Sales Manager - Asia and US', image: salesAsiaPhoto }
  ];

  const stats = [
    { icon: Users, value: companyInfo.stats.happyTravelers, label: 'Happy Travelers' },
    { icon: MapPin, value: `${companyInfo.stats.uniqueTours}`, label: 'Unique Tours' },
    { icon: Award, value: `${companyInfo.stats.averageRating}`, label: 'Average Rating' },
    { icon: Clock, value: `${companyInfo.stats.yearsExperience}+`, label: 'Years Experience' }
  ];

  return (
    <div className="min-h-screen bg-background" data-testid="page-about">
      <Navbar onInquiryClick={() => setModalOpen(true)} />

      <section className="relative h-[40vh] min-h-[300px]" data-testid="about-hero">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-sidebar/80" />
        </div>
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4" data-testid="text-about-title">
              About {companyInfo.name}
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto" data-testid="text-about-subtitle">
              Your trusted partner for authentic Central Asian adventures
            </p>
          </motion.div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 -mt-20 relative z-10 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card data-testid={`stat-card-${index}`}>
                <CardContent className="p-6 text-center">
                  <stat.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6" data-testid="text-story-title">
              Our Story
            </h2>
            <div className="prose prose-lg text-muted-foreground space-y-4" data-testid="text-story-content">
              <p>
                Travel Together was born from experience, vision, and a deep belief in the power of meaningful travel.
              </p>
              <p>
                Our journey began with our CEO, who previously served as Head of the Financial Department at the Uzbekistan Tourism Committee. Years spent shaping tourism at a national level provided a rare and comprehensive understanding of the industry — from policy and infrastructure to international market dynamics.
              </p>
              <p>
                That experience inspired a clear idea: to build a travel company that goes beyond standard itineraries and delivers journeys with purpose, precision, and authenticity.
              </p>
              <p>
                With this vision, Travel Together was established as a destination management company designed to raise the standard of travel in Central Asia. A dedicated team of passionate, forward-thinking professionals came together — specialists who genuinely love tourism and care deeply about every guest.
              </p>
              <p>
                Over the past two years, even while working largely behind the scenes, our team has achieved strong results through trusted partnerships and satisfied travelers across international markets.
              </p>
              <p>
                Today, we proudly operate as an inbound travel agency and DMC, crafting journeys that feel personal, seamless, and unforgettable.
              </p>
              <p className="font-medium text-foreground italic">
                Travel Together is not just about where you go — it's about how you experience it.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="hover-elevate" data-testid="card-mission">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-md bg-primary/10">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-2">Our Mission</h3>
                    <p className="text-muted-foreground">
                      To provide transformative travel experiences that connect visitors with the authentic culture, history, and people of Central Asia while supporting local communities.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-vision">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-md bg-primary/10">
                    <Eye className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-2">Our Vision</h3>
                    <p className="text-muted-foreground">
                      To be the leading sustainable tourism company in Central Asia, known for exceptional service, cultural preservation, and meaningful travel experiences.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-values">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-md bg-primary/10">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-2">Our Values</h3>
                    <p className="text-muted-foreground">
                      Authenticity, sustainability, excellence, and respect for local cultures guide everything we do. We believe travel should benefit both visitors and host communities.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-4" data-testid="text-team-title">
            Meet Our Team
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our passionate team of travel experts and cultural specialists are dedicated to creating unforgettable journeys.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center hover-elevate" data-testid={`card-team-${index}`}>
                <CardContent className="p-6">
                  <Avatar className="h-32 w-32 mx-auto mb-4 border-2 border-primary/20">
                    <AvatarImage 
                      src={member.image} 
                      alt={member.name} 
                      className="object-cover object-top"
                    />
                    <AvatarFallback className="text-2xl">{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h3 className="font-semibold text-lg text-foreground">{member.name}</h3>
                  <p className="text-muted-foreground text-sm">{member.role}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <Card className="bg-primary text-primary-foreground" data-testid="about-cta">
          <CardContent className="p-8 text-center">
            <h2 className="font-serif text-2xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="mb-6 opacity-90 max-w-xl mx-auto">
              Let our experienced team create a personalized itinerary that matches your interests and travel style.
            </p>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => setModalOpen(true)}
              data-testid="button-about-cta"
            >
              Plan Your Trip
            </Button>
          </CardContent>
        </Card>
      </main>

      <Footer />
      <WhatsAppButton />
      <TripInquiryModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
