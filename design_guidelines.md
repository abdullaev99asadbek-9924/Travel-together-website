# Travel Agency Website Design Guidelines

## Design Reference
Inspired by **Minzifa Travel** aesthetic, but with unique execution. Professional travel agency experience with emphasis on visual storytelling and seamless booking journey.

## Color Palette
- **Dark Grey Blue (#303e59)**: Headers, navbar, footers, primary text and headings
- **Azure (#37a8c4)**: All buttons, links, highlights, prices, and interactive elements
- **Light Azure (#cddfeb)**: Main page backgrounds throughout entire site

## Typography
- Headings: Dark Grey Blue (#303e59)
- Body text: Dark Grey Blue (#303e59)
- Links and highlights: Azure (#37a8c4)
- Ensure high contrast for readability against Light Azure backgrounds

## Layout System
Tailwind spacing units: Primarily use 2, 4, 6, and 8 for consistent spacing (p-4, m-6, gap-8, etc.)

## Navigation
**Sticky Navbar**: Dark Grey Blue background, spans full width
- Links: Home, Destinations, Tours, About, B2B Partners, Blog, Contact
- Hover state: Azure highlight
- Mobile: Hamburger menu with smooth slide-in

## Core Components

### Hero Section
- **Full-width background image** with Light Azure overlay for text readability
- Headline + subheadline stack
- Two prominent CTA buttons: "Explore Tours" and "Contact Us" in Azure with blurred backgrounds
- Buttons use Azure (#37a8c4), no custom hover states needed (default looks great)

### Destination Cards (Grid of 6)
- Image at top
- Destination name as heading
- Short description text
- "View Tours" button in Azure
- Soft shadow with rounded corners
- Hover: Subtle lift effect with enhanced shadow

### Tour Cards (Carousel, 4-6 items)
- Tour image
- Tour name
- Duration badge
- Price highlighted in Azure
- Hover: Lift and shadow effect

### Why Choose Us Section
- 3-4 icon + text combinations
- Icons in Azure accent
- Clean, spacious layout with consistent vertical rhythm

### Testimonials Slider
- Customer image (circular)
- Name and comment
- Card background: Light Azure with subtle border
- Smooth sliding animation between testimonials

### Trip Inquiry Modal
- **Auto-triggers after 20-30 seconds of scrolling**
- White background with shadow overlay
- Form fields:
  - Name, Email, Phone
  - Preferred Destinations (multi-select dropdown)
  - Travel Dates (date picker)
  - Number of People
  - Budget Range (slider or select)
  - Accommodation Level (radio or select)
  - Custom Message (textarea)
- Submit button in Azure
- Close button visible, modal can be manually reopened
- Form text in Dark Grey Blue

## Page Structures

### Tours Page
- Search/filter bar at top (destination, date range, price range)
- Grid layout of tour cards
- Filters in Azure when active

### Destination Detail Pages
- Large hero image of destination
- Overview section
- Related tours grid
- Key attractions list

### About Us
- Company history narrative
- Mission statement
- Team section (if applicable)

### B2B Partners
- Partnership benefits
- Partner inquiry form (similar styling to Trip Inquiry Modal)

### Blog
- Article cards in grid (2-3 columns)
- Featured image, title, excerpt, read more link
- Category tags in Azure

### Contact
- Map placeholder (embedded or image)
- Contact form with fields: Name, Email, Subject, Message
- Contact information sidebar

## Footer
- Dark Grey Blue background
- Company info, quick links in columns
- Social media icons
- Links in Light Azure, hover to Azure highlight
- Well-organized multi-column layout

## Animations
Use Framer Motion for:
- Card hover effects (lift + shadow)
- Modal entrance/exit
- Carousel transitions
- Page transitions (subtle)

## Images
- **Hero Section**: Large, immersive travel destination image (mountains, beaches, or cultural sites)
- **Destination Cards**: Landscape photos of each destination highlighting iconic landmarks
- **Tour Cards**: Action/experience shots (hiking, cultural activities, dining)
- **Testimonials**: Customer headshots (circular crop)
- **About Page**: Team or office environment photos

All images should convey adventure, culture, and premium travel experiences.

## Interactive Elements
- All buttons: Azure background, smooth transitions
- Cards: Lift on hover with shadow enhancement
- Links: Underline on hover
- Form inputs: Azure border on focus
- Modal: Smooth fade-in with backdrop blur

## Component Architecture
Reusable components: DestinationCard, TourCard, TestimonialCard, ModalForm, Navbar, Footer

## Responsive Behavior
- Mobile: Single column, hamburger menu, stacked cards
- Tablet: 2-column grids
- Desktop: 3-column grids, full navigation visible