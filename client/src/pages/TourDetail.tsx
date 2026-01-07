import { useState } from 'react';
import { useParams } from 'wouter';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TripInquiryModal from '@/components/TripInquiryModal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { tourDetails, tours } from '@/data/mockData';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, MapPin, Check, X, Star, Calendar, Users, Utensils, Bed, Car, Camera } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function TourDetail() {
  const params = useParams();
  const tourId = params.id as string;
  const [modalOpen, setModalOpen] = useState(false);

  const tourDetail = tourDetails[tourId];
  const basicTour = tours.find(t => t.id === tourId);

  if (!basicTour) {
    return (
      <div className="min-h-screen bg-background" data-testid="page-tour-not-found">
        <Navbar onInquiryClick={() => setModalOpen(true)} />
        <main className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-4">Tour Not Found</h1>
          <p className="text-muted-foreground mb-6">The tour you're looking for doesn't exist or has been removed.</p>
          <Link href="/tours">
            <Button data-testid="button-back-all-tours">Back to All Tours</Button>
          </Link>
        </main>
        <Footer />
        <TripInquiryModal open={modalOpen} onOpenChange={setModalOpen} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-testid={`page-tour-${tourId}`}>
      <Navbar onInquiryClick={() => setModalOpen(true)} />

      <section className="relative h-[50vh] min-h-[400px]" data-testid="tour-hero">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${basicTour.image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        </div>
        <div className="relative h-full max-w-7xl mx-auto px-4 flex items-end pb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <Link href="/tours">
              <Button variant="ghost" className="text-white hover:bg-white/20 mb-4" data-testid="button-back-tours">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Tours
              </Button>
            </Link>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {basicTour.type && (
                    <Badge variant="secondary" className="bg-white/20 text-white border-none">
                      {basicTour.type}
                    </Badge>
                  )}
                  <Badge className="bg-primary text-primary-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {basicTour.duration}
                  </Badge>
                </div>
                <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2" data-testid="text-tour-title">
                  {basicTour.name}
                </h1>
                <p className="text-white/80 text-lg flex items-center gap-2" data-testid="text-tour-route">
                  <MapPin className="h-5 w-5" />
                  {basicTour.route}
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
                <div className="text-sm opacity-80">From</div>
                <div className="text-3xl font-bold" data-testid="text-tour-price">${basicTour.price.toLocaleString()}</div>
                <div className="text-sm opacity-80">per person</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="w-full justify-start mb-6 flex-wrap h-auto gap-1">
                <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
                <TabsTrigger value="itinerary" data-testid="tab-itinerary">Itinerary</TabsTrigger>
                <TabsTrigger value="included" data-testid="tab-included">What's Included</TabsTrigger>
                <TabsTrigger value="upgrades" data-testid="tab-upgrades">Upgrades</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif">Tour Description</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-line" data-testid="text-tour-description">
                      {tourDetail?.fullDescription || basicTour.description}
                    </p>
                  </CardContent>
                </Card>

                {tourDetail?.galleryImages && tourDetail.galleryImages.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-serif flex items-center gap-2">
                        <Camera className="h-5 w-5 text-primary" />
                        Destination Gallery
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3" data-testid="tour-gallery">
                        {tourDetail.galleryImages.map((photo, index) => (
                          <div 
                            key={index} 
                            className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer"
                            data-testid={`gallery-image-${index}`}
                          >
                            <img
                              src={photo.src}
                              alt={photo.alt}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <div className="absolute bottom-2 left-2 right-2">
                                <Badge variant="secondary" className="text-xs bg-white/90 text-foreground">
                                  {photo.city}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif flex items-center gap-2">
                      <Star className="h-5 w-5 text-primary" />
                      Tour Highlights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {(tourDetail?.highlights || basicTour.highlights).map((highlight, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {tourDetail?.perfectFor && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-serif flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        Perfect For
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {tourDetail.perfectFor.map((item, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-primary" />
                            <span className="text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="itinerary">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      Day by Day Itinerary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {tourDetail?.itinerary ? (
                      <Accordion type="single" collapsible className="w-full" defaultValue="day-1">
                        {tourDetail.itinerary.map((day, index) => (
                          <AccordionItem key={index} value={`day-${index + 1}`} data-testid={`accordion-day-${index + 1}`}>
                            <AccordionTrigger className="hover:no-underline">
                              <div className="flex items-center gap-4 text-left">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                  <span className="text-primary font-bold">{index + 1}</span>
                                </div>
                                <div>
                                  <div className="font-semibold text-foreground">{day.title}</div>
                                  {day.subtitle && (
                                    <div className="text-sm text-muted-foreground">{day.subtitle}</div>
                                  )}
                                </div>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent>
                              <div className="pl-16 space-y-4">
                                {day.activities.map((activity, actIndex) => (
                                  <div key={actIndex} className="flex items-start gap-3">
                                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                    <span className="text-muted-foreground">{activity}</span>
                                  </div>
                                ))}
                                <div className="flex flex-wrap gap-4 pt-4 border-t">
                                  {day.meals && (
                                    <div className="flex items-center gap-2 text-sm">
                                      <Utensils className="h-4 w-4 text-primary" />
                                      <span className="text-muted-foreground">{day.meals}</span>
                                    </div>
                                  )}
                                  {day.overnight && (
                                    <div className="flex items-center gap-2 text-sm">
                                      <Bed className="h-4 w-4 text-primary" />
                                      <span className="text-muted-foreground">Overnight: {day.overnight}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    ) : (
                      <div className="text-center py-8">
                        <p className="text-muted-foreground mb-4">Detailed day-by-day itinerary coming soon.</p>
                        <p className="text-sm text-muted-foreground">Contact us for the complete tour program.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="included" className="space-y-6">
                {tourDetail?.included ? (
                  <>
                    <Card>
                      <CardHeader>
                        <CardTitle className="font-serif flex items-center gap-2 text-green-600 dark:text-green-400">
                          <Check className="h-5 w-5" />
                          What's Included
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {tourDetail.included.accommodation && (
                          <div>
                            <h4 className="font-semibold text-foreground flex items-center gap-2 mb-3">
                              <Bed className="h-4 w-4 text-primary" />
                              Accommodation
                            </h4>
                            <ul className="space-y-2">
                              {tourDetail.included.accommodation.map((item, index) => (
                                <li key={index} className="flex items-start gap-2 text-muted-foreground">
                                  <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {tourDetail.included.meals && (
                          <div>
                            <h4 className="font-semibold text-foreground flex items-center gap-2 mb-3">
                              <Utensils className="h-4 w-4 text-primary" />
                              Meals & Water
                            </h4>
                            <ul className="space-y-2">
                              {tourDetail.included.meals.map((item, index) => (
                                <li key={index} className="flex items-start gap-2 text-muted-foreground">
                                  <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {tourDetail.included.transportation && (
                          <div>
                            <h4 className="font-semibold text-foreground flex items-center gap-2 mb-3">
                              <Car className="h-4 w-4 text-primary" />
                              Transportation
                            </h4>
                            <ul className="space-y-2">
                              {tourDetail.included.transportation.map((item, index) => (
                                <li key={index} className="flex items-start gap-2 text-muted-foreground">
                                  <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {tourDetail.included.experiences && (
                          <div>
                            <h4 className="font-semibold text-foreground flex items-center gap-2 mb-3">
                              <Camera className="h-4 w-4 text-primary" />
                              Sightseeing & Experiences
                            </h4>
                            <ul className="space-y-2">
                              {tourDetail.included.experiences.map((item, index) => (
                                <li key={index} className="flex items-start gap-2 text-muted-foreground">
                                  <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    {tourDetail.notIncluded && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="font-serif flex items-center gap-2 text-red-600 dark:text-red-400">
                            <X className="h-5 w-5" />
                            Not Included
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {tourDetail.notIncluded.map((item, index) => (
                              <li key={index} className="flex items-start gap-2 text-muted-foreground">
                                <X className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    )}
                  </>
                ) : (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <p className="text-muted-foreground mb-4">Detailed package information coming soon.</p>
                      <p className="text-sm text-muted-foreground">Contact us for what's included in this tour.</p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="upgrades" className="space-y-6">
                {tourDetail?.upgrades && (
                  <>
                    {tourDetail.upgrades.hotels && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="font-serif flex items-center gap-2">
                            <Star className="h-5 w-5 text-primary" />
                            Hotel Upgrades
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {tourDetail.upgrades.hotels.map((item, index) => (
                              <li key={index} className="flex items-center gap-2 text-muted-foreground">
                                <Star className="h-4 w-4 text-yellow-500" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    )}
                    {tourDetail.upgrades.transport && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="font-serif flex items-center gap-2">
                            <Car className="h-5 w-5 text-primary" />
                            Transport Upgrades
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {tourDetail.upgrades.transport.map((item, index) => (
                              <li key={index} className="flex items-center gap-2 text-muted-foreground">
                                <Check className="h-4 w-4 text-primary" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    )}
                    {tourDetail.upgrades.meals && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="font-serif flex items-center gap-2">
                            <Utensils className="h-5 w-5 text-primary" />
                            Meal Upgrades
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {tourDetail.upgrades.meals.map((item, index) => (
                              <li key={index} className="flex items-center gap-2 text-muted-foreground">
                                <Check className="h-4 w-4 text-primary" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    )}
                  </>
                )}

                {tourDetail?.optionalExperiences && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-serif">Optional Experiences (Add-Ons)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {tourDetail.optionalExperiences.map((exp, index) => (
                          <div key={index} className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
                            <span className="text-muted-foreground">{exp}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {!tourDetail?.upgrades && !tourDetail?.optionalExperiences && (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <p className="text-muted-foreground mb-4">Upgrade options coming soon.</p>
                      <p className="text-sm text-muted-foreground">Contact us for premium add-ons and upgrades.</p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-4">
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <div className="text-sm opacity-80">Starting from</div>
                    <div className="text-4xl font-bold">${basicTour.price.toLocaleString()}</div>
                    <div className="text-sm opacity-80">per person</div>
                  </div>
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full"
                    onClick={() => setModalOpen(true)}
                    data-testid="button-book-tour"
                  >
                    Book This Tour
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold text-foreground">Tour Quick Facts</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-primary" />
                      <div>
                        <div className="text-sm text-muted-foreground">Duration</div>
                        <div className="font-medium">{basicTour.duration}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-primary" />
                      <div>
                        <div className="text-sm text-muted-foreground">Route</div>
                        <div className="font-medium text-sm">{basicTour.route}</div>
                      </div>
                    </div>
                    {basicTour.type && (
                      <div className="flex items-center gap-3">
                        <Users className="h-5 w-5 text-primary" />
                        <div>
                          <div className="text-sm text-muted-foreground">Tour Type</div>
                          <div className="font-medium">{basicTour.type}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-3">Need Help?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our travel experts are here to help you plan the perfect journey.
                  </p>
                  <Button variant="outline" className="w-full" onClick={() => setModalOpen(true)}>
                    Contact Us
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
      <TripInquiryModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
