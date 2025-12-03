// todo: remove mock functionality - replace with real API data

import heroImage from '@assets/generated_images/uzbekistan_samarkand_registan_hero.png';
import bukharaImage from '@assets/generated_images/bukhara_destination_card_image.png';
import khivaImage from '@assets/generated_images/khiva_destination_card_image.png';
import chimganImage from '@assets/generated_images/chimgan_mountains_destination.png';
import aralSeaImage from '@assets/generated_images/aral_sea_destination_image.png';
import ferganaImage from '@assets/generated_images/fergana_valley_destination.png';
import tashkentImage from '@assets/generated_images/tashkent_city_destination.png';

import tourImage1 from '@assets/stock_images/happy_travelers_tour_802f692f.jpg';
import tourImage2 from '@assets/stock_images/happy_travelers_tour_fc2a0812.jpg';
import tourImage3 from '@assets/stock_images/happy_travelers_tour_94448996.jpg';

import testimonial1 from '@assets/stock_images/professional_woman_p_b30e7e36.jpg';
import testimonial2 from '@assets/stock_images/professional_man_por_72f2f550.jpg';
import testimonial3 from '@assets/stock_images/professional_woman_p_94930fbf.jpg';
import testimonial4 from '@assets/stock_images/professional_man_por_aa18cf74.jpg';

export { heroImage };

export interface Destination {
  id: string;
  name: string;
  image: string;
  description: string;
  attractions: string[];
}

export interface Tour {
  id: string;
  name: string;
  image: string;
  description: string;
  duration: string;
  price: number;
  destination: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  image: string;
  location: string;
  comment: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  author: string;
}

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'Samarkand',
    image: heroImage,
    description: 'The jewel of the Silk Road, featuring stunning Registan Square and ancient Islamic architecture.',
    attractions: ['Registan Square', 'Shah-i-Zinda', 'Bibi-Khanym Mosque', 'Gur-e-Amir Mausoleum']
  },
  {
    id: '2',
    name: 'Bukhara',
    image: bukharaImage,
    description: 'A living museum with over 140 protected monuments from the medieval Silk Road era.',
    attractions: ['Ark Fortress', 'Poi Kalon Complex', 'Lyabi-Hauz', 'Chor Minor']
  },
  {
    id: '3',
    name: 'Khiva',
    image: khivaImage,
    description: 'An open-air museum and UNESCO World Heritage site with perfectly preserved ancient walls.',
    attractions: ['Itchan Kala', 'Kalta Minor Minaret', 'Tosh-Hovli Palace', 'Juma Mosque']
  },
  {
    id: '4',
    name: 'Chimgan Mountains',
    image: chimganImage,
    description: 'Breathtaking mountain landscapes perfect for hiking, skiing, and adventure activities.',
    attractions: ['Chimgan Peak', 'Charvak Lake', 'Beldersay', 'Mountain Trails']
  },
  {
    id: '5',
    name: 'Aral Sea',
    image: aralSeaImage,
    description: 'Witness the dramatic transformation of this once-great sea and its haunting ship graveyard.',
    attractions: ['Ship Graveyard', 'Muynak Museum', 'Desert Landscapes', 'Sunset Views']
  },
  {
    id: '6',
    name: 'Tashkent',
    image: tashkentImage,
    description: 'The vibrant capital blending Soviet architecture, modern buildings, and ancient traditions.',
    attractions: ['Chorsu Bazaar', 'Amir Timur Square', 'Minor Mosque', 'Metro Stations']
  }
];

export const tours: Tour[] = [
  {
    id: '1',
    name: 'Classic Silk Road Journey',
    image: tourImage1,
    description: 'Experience the legendary Silk Road cities of Samarkand, Bukhara, and Khiva.',
    duration: '10 days',
    price: 1899,
    destination: 'Multiple Cities',
    highlights: ['Registan Square', 'Ark Fortress', 'Itchan Kala', 'Local Cuisine']
  },
  {
    id: '2',
    name: 'Samarkand Explorer',
    image: tourImage2,
    description: 'Deep dive into the wonders of Samarkand, the heart of the Silk Road.',
    duration: '5 days',
    price: 899,
    destination: 'Samarkand',
    highlights: ['Shah-i-Zinda', 'Gur-e-Amir', 'Bibi-Khanym', 'Paper Making']
  },
  {
    id: '3',
    name: 'Adventure Uzbekistan',
    image: tourImage3,
    description: 'Combine cultural exploration with mountain adventures in Chimgan.',
    duration: '8 days',
    price: 1499,
    destination: 'Tashkent & Mountains',
    highlights: ['Hiking Trails', 'Charvak Lake', 'City Tours', 'Local Villages']
  },
  {
    id: '4',
    name: 'Bukhara Heritage Tour',
    image: bukharaImage,
    description: 'Immerse yourself in the medieval atmosphere of historic Bukhara.',
    duration: '4 days',
    price: 749,
    destination: 'Bukhara',
    highlights: ['Poi Kalon', 'Ark Fortress', 'Lyabi-Hauz', 'Carpet Workshops']
  },
  {
    id: '5',
    name: 'Aral Sea Expedition',
    image: aralSeaImage,
    description: 'A unique journey to witness the dramatic Aral Sea landscape.',
    duration: '3 days',
    price: 599,
    destination: 'Aral Sea',
    highlights: ['Ship Graveyard', 'Desert Camp', 'Stargazing', 'Photography']
  },
  {
    id: '6',
    name: 'Grand Uzbekistan',
    image: ferganaImage,
    description: 'The ultimate tour covering all major destinations including Fergana Valley.',
    duration: '14 days',
    price: 2699,
    destination: 'All Uzbekistan',
    highlights: ['All Major Cities', 'Fergana Crafts', 'Yurt Stay', 'Cooking Class']
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    image: testimonial1,
    location: 'London, UK',
    comment: 'An absolutely magical experience! The Registan at sunset was breathtaking. Our guide was incredibly knowledgeable and the whole trip was perfectly organized.',
    rating: 5
  },
  {
    id: '2',
    name: 'James Wilson',
    image: testimonial2,
    location: 'New York, USA',
    comment: 'Silk Road Journeys exceeded all expectations. The attention to detail and authentic experiences made this trip unforgettable. Highly recommend!',
    rating: 5
  },
  {
    id: '3',
    name: 'Emma Thompson',
    image: testimonial3,
    location: 'Sydney, Australia',
    comment: 'From the ancient architecture to the warm hospitality, every moment was special. The team went above and beyond to create amazing memories.',
    rating: 5
  },
  {
    id: '4',
    name: 'Michael Chen',
    image: testimonial4,
    location: 'Singapore',
    comment: 'Professional service and incredible destinations. The Aral Sea expedition was particularly moving. A journey I will never forget.',
    rating: 5
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Top 10 Must-See Sights in Samarkand',
    excerpt: 'Discover the most iconic landmarks and hidden gems of this legendary Silk Road city...',
    image: heroImage,
    category: 'Destinations',
    date: 'Nov 28, 2024',
    author: 'Travel Team'
  },
  {
    id: '2',
    title: 'A Guide to Uzbek Cuisine',
    excerpt: 'From plov to somsa, explore the delicious flavors of traditional Uzbek cooking...',
    image: bukharaImage,
    category: 'Culture',
    date: 'Nov 20, 2024',
    author: 'Food Expert'
  },
  {
    id: '3',
    title: 'Best Time to Visit Uzbekistan',
    excerpt: 'Planning your trip? Here is everything you need to know about seasons and weather...',
    image: chimganImage,
    category: 'Travel Tips',
    date: 'Nov 15, 2024',
    author: 'Travel Team'
  }
];

export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Destinations', path: '/destinations' },
  { name: 'Tours', path: '/tours' },
  { name: 'About', path: '/about' },
  { name: 'B2B Partners', path: '/partners' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' }
];

export const whyChooseUs = [
  {
    id: '1',
    title: 'Expert Local Guides',
    description: 'Our guides are passionate locals with deep knowledge of history, culture, and hidden gems.',
    icon: 'Users'
  },
  {
    id: '2',
    title: 'Tailored Experiences',
    description: 'Every journey is customized to your interests, pace, and travel style.',
    icon: 'Settings'
  },
  {
    id: '3',
    title: 'Best Value',
    description: 'Premium experiences at competitive prices with no hidden costs.',
    icon: 'Award'
  },
  {
    id: '4',
    title: '24/7 Support',
    description: 'Round-the-clock assistance before, during, and after your journey.',
    icon: 'Headphones'
  }
];
