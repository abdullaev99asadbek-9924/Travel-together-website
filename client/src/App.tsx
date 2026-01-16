import { useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import Tours from "@/pages/Tours";
import TourDetail from "@/pages/TourDetail";
import Destinations from "@/pages/Destinations";
import DestinationCategoryPage from "@/pages/DestinationCategory";
import CentralAsiaOverview from "@/pages/CentralAsiaOverview";
import SilkRoadCities from "@/pages/SilkRoadCities";
import NatureAdventure from "@/pages/NatureAdventure";
import ModernCapitals from "@/pages/ModernCapitals";
import About from "@/pages/About";
import Partners from "@/pages/Partners";
import Blog from "@/pages/Blog";
import Contact from "@/pages/Contact";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import BookingTerms from "@/pages/BookingTerms";
import Sustainability from "@/pages/Sustainability";
import NotFound from "@/pages/not-found";

function ScrollToTop() {
  const [location] = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  
  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/tours" component={Tours} />
      <Route path="/tours/:id" component={TourDetail} />
      <Route path="/destinations" component={Destinations} />
      <Route path="/destinations/central-asia-overview" component={CentralAsiaOverview} />
      <Route path="/destinations/silk-road-cities" component={SilkRoadCities} />
      <Route path="/destinations/nature-adventure" component={NatureAdventure} />
      <Route path="/destinations/modern-capitals" component={ModernCapitals} />
      <Route path="/destinations/:category" component={DestinationCategoryPage} />
      <Route path="/about" component={About} />
      <Route path="/partners" component={Partners} />
      <Route path="/blog" component={Blog} />
      <Route path="/contact" component={Contact} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-service" component={TermsOfService} />
      <Route path="/booking-terms" component={BookingTerms} />
      <Route path="/sustainability" component={Sustainability} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ScrollToTop />
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
