# Travel Together - Uzbekistan & Central Asia Travel Agency Website

## Overview
A fully responsive, production-ready travel agency website for "Travel Together" company, specializing in Uzbekistan and Central Asia destinations. Built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Company Information
- **Company Name:** Travel Together
- **Tagline:** Tailor-Made Journeys Across Uzbekistan & Central Asia
- **Stats:** 28 unique tours, 2300+ happy travelers, 4.8 average rating

## Color Palette
- Dark Grey Blue (#303e59): navbar, headings, footer, key text
- Azure (#37a8c4): buttons, highlights, hover effects  
- Light Azure (#cddfeb): main page background
- White (#ffffff): content areas

## Project Structure
```
client/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx          # Sticky navigation with Travel Together logo
│   │   │   └── Footer.tsx          # Footer with company info, links, social
│   │   ├── HeroSection.tsx         # Hero with stats and CTAs
│   │   ├── DestinationCard.tsx     # Card for destinations
│   │   ├── DestinationsGrid.tsx    # Grid of destination cards
│   │   ├── TourCard.tsx            # Card for tours with pricing
│   │   ├── ToursCarousel.tsx       # Carousel of featured tours
│   │   ├── ToursFilter.tsx         # Filter/search for tours
│   │   ├── TestimonialCard.tsx     # Customer review card
│   │   ├── TestimonialsSlider.tsx  # Slider of testimonials
│   │   ├── WhyChooseUs.tsx         # Features section
│   │   ├── BlogCard.tsx            # Blog post card
│   │   ├── ContactForm.tsx         # Contact form with info
│   │   ├── B2BPartnerForm.tsx      # B2B partnership form
│   │   ├── TripInquiryModal.tsx    # Auto-popup trip inquiry form
│   │   └── WhatsAppButton.tsx      # Floating WhatsApp button
│   ├── pages/
│   │   ├── Home.tsx                # Homepage with all sections
│   │   ├── Tours.tsx               # Tours listing with filters
│   │   ├── Destinations.tsx        # Destinations grid
│   │   ├── About.tsx               # About page with team
│   │   ├── Partners.tsx            # B2B partners page
│   │   ├── Blog.tsx                # Blog listing
│   │   └── Contact.tsx             # Contact page with form
│   ├── data/
│   │   └── mockData.ts             # Destinations, tours, testimonials data
│   └── App.tsx                     # Main app with routing
```

## Featured Destinations
1. Samarkand - Registan Square, Shah-i-Zinda
2. Bukhara - Kalyan Minaret, Ark Fortress
3. Khiva - Itchan Kala, Islam Khodja Minaret
4. Tashkent - Metro stations, Chorsu Bazaar
5. Kokand - Khudayar Khan Palace
6. Fergana Valley - Silk factories, ceramics
7. Aral Sea - Ship graveyard, desert landscapes
8. Korakoy Yurt Camp - Nomadic experience

## Key Features
- Sticky responsive navbar with mobile hamburger menu
- Auto-popup Trip Inquiry Modal (25 seconds or 35% scroll)
- Floating WhatsApp button for quick contact
- Tour filtering by destination, duration, price
- Smooth animations with Framer Motion
- SEO optimized with meta tags
- Fully responsive design

## Recent Changes (Dec 2024)
- Updated branding from "Silk Road Journeys" to "Travel Together"
- Added company logo to navbar and footer
- Updated hero stats: 28 tours, 2300+ travelers, 4.8 rating
- Replaced all images with real destination photos
- Added 8 Uzbekistan destinations with real photos
- Added WhatsApp floating button
- Updated "Why Choose Us" section with MICE focus
- Added B2B partnership page

## Assets
- Company logo: `attached_assets/626_(1)_1764940841886.png`
- Destination photos in `attached_assets/` folder
- Stock photos for testimonials in `attached_assets/stock_images/`

## Running the Project
- Run `npm run dev` to start the development server
- Frontend: React + Vite on port 5000
- Backend: Express server
