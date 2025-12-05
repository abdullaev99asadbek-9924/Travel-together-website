import logoImage from '@assets/626_(1)_1764940841886.png';
import samarkandImage from '@assets/Screenshot_2025-11-19_at_10.23.58_1764941304934.png';
import bukharaImage from '@assets/Screenshot_2025-11-21_at_17.23.26_1764941313397.png';
import khivaImage from '@assets/Screenshot_2025-11-19_at_10.31.38_1764941336811.png';
import tashkentImage from '@assets/Screenshot_2025-11-20_at_15.56.18_1764941359297.png';
import aralSeaImage from '@assets/Screenshot_2025-11-20_at_15.57.34_1764941562994.png';
import yurtCampImage from '@assets/Screenshot_2025-11-20_at_15.58.52_1764941437574.png';
import shahiZindaImage from '@assets/Screenshot_2025-11-21_at_17.23.07_1764941540140.png';
import kokandImage from '@assets/Screenshot_2025-11-19_at_17.24.54_1764941586401.png';
import ferganaValleyImage from '@assets/generated_images/fergana_valley_destination.png';
import chimganImage from '@assets/generated_images/chimgan_mountains_destination.png';
import darwazeImage from '@assets/generated_images/darvaza_gas_crater_turkmenistan.png';

import testimonial1 from '@assets/stock_images/professional_woman_p_b30e7e36.jpg';
import testimonial2 from '@assets/stock_images/professional_man_por_72f2f550.jpg';
import testimonial3 from '@assets/stock_images/professional_woman_p_94930fbf.jpg';
import testimonial4 from '@assets/stock_images/professional_man_por_aa18cf74.jpg';

export { logoImage };
export const heroImage = samarkandImage;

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
  type?: 'Private' | 'Group' | 'MICE';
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

export const companyInfo = {
  name: 'Travel Together',
  tagline: 'Tailor-Made Journeys Across Uzbekistan & Central Asia',
  description: 'We design reliable, customized itineraries for private travelers, groups, and MICE delegations.',
  stats: {
    uniqueTours: 28,
    happyTravelers: '2300+',
    averageRating: 4.8,
    yearsExperience: 10
  },
  contact: {
    phone: '+998 90 123 45 67',
    email: 'info@traveltogether.uz',
    whatsapp: '+998901234567',
    address: 'Tashkent, Uzbekistan'
  }
};

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'Samarkand',
    image: samarkandImage,
    description: 'The jewel of the Silk Road, featuring the legendary Registan Square and ancient Islamic architecture that takes your breath away.',
    attractions: ['Registan Square', 'Shah-i-Zinda', 'Bibi-Khanym Mosque', 'Gur-e-Amir Mausoleum']
  },
  {
    id: '2',
    name: 'Bukhara',
    image: bukharaImage,
    description: 'A living museum with over 140 protected monuments from the medieval Silk Road era, crowned by the iconic Kalyan Minaret.',
    attractions: ['Ark Fortress', 'Poi Kalon Complex', 'Lyabi-Hauz', 'Chor Minor']
  },
  {
    id: '3',
    name: 'Khiva',
    image: khivaImage,
    description: 'An open-air museum and UNESCO World Heritage site with perfectly preserved ancient walls and stunning minarets.',
    attractions: ['Itchan Kala', 'Islam Khodja Minaret', 'Tosh-Hovli Palace', 'Juma Mosque']
  },
  {
    id: '4',
    name: 'Tashkent',
    image: tashkentImage,
    description: 'The vibrant capital blending Soviet grandeur with modern architecture and ancient traditions, featuring stunning metro stations.',
    attractions: ['Chorsu Bazaar', 'Amir Timur Square', 'Minor Mosque', 'Historic Metro Stations']
  },
  {
    id: '5',
    name: 'Kokand',
    image: kokandImage,
    description: 'The former capital of the Kokand Khanate, known for its beautiful Khudayar Khan Palace and rich cultural heritage.',
    attractions: ['Khudayar Khan Palace', 'Jami Mosque', 'Modari Khan Mausoleum', 'Dakhmai Shokhon']
  },
  {
    id: '6',
    name: 'Fergana Valley',
    image: ferganaValleyImage,
    description: 'The fertile heart of Central Asia, famous for traditional crafts, silk production, and authentic Uzbek culture.',
    attractions: ['Rishtan Ceramics', 'Margilan Silk Factory', 'Traditional Bazaars', 'Local Villages']
  },
  {
    id: '7',
    name: 'Darwaze (Turkmenistan)',
    image: darwazeImage,
    description: 'The famous "Door to Hell" - a natural gas crater that has been burning since 1971, creating an otherworldly spectacle in the desert.',
    attractions: ['Gates of Hell Crater', 'Desert Camping', 'Stargazing', 'Nomadic Experience']
  },
  {
    id: '8',
    name: 'Chimgan Mountains',
    image: chimganImage,
    description: 'Breathtaking mountain landscapes perfect for hiking, skiing, and adventure activities just outside Tashkent.',
    attractions: ['Chimgan Peak', 'Charvak Lake', 'Beldersay Resort', 'Mountain Trails']
  },
  {
    id: '9',
    name: 'Korakoy',
    image: yurtCampImage,
    description: 'Experience authentic nomadic life in traditional yurt camps with breathtaking desert sunsets and stargazing.',
    attractions: ['Traditional Yurts', 'Desert Safari', 'Stargazing', 'Nomadic Cuisine']
  },
  {
    id: '10',
    name: 'Aral Sea',
    image: aralSeaImage,
    description: 'Witness the dramatic transformation of this once-great sea, featuring the haunting ship graveyard at Muynak.',
    attractions: ['Ship Graveyard', 'Muynak Museum', 'Desert Landscapes', 'Stunning Sunsets']
  }
];

export const tours: Tour[] = [
  {
    id: '1',
    name: 'Classic Silk Road Journey',
    image: samarkandImage,
    description: 'Experience the legendary Silk Road cities of Samarkand, Bukhara, and Khiva on this comprehensive tour.',
    duration: '10 days',
    price: 1899,
    destination: 'Multiple Cities',
    highlights: ['Registan Square', 'Ark Fortress', 'Itchan Kala', 'Local Cuisine'],
    type: 'Group'
  },
  {
    id: '2',
    name: 'Samarkand Explorer',
    image: shahiZindaImage,
    description: 'Deep dive into the wonders of Samarkand, the heart of the ancient Silk Road empire.',
    duration: '5 days',
    price: 899,
    destination: 'Samarkand',
    highlights: ['Shah-i-Zinda', 'Gur-e-Amir', 'Bibi-Khanym', 'Paper Making'],
    type: 'Private'
  },
  {
    id: '3',
    name: 'Bukhara Heritage Tour',
    image: bukharaImage,
    description: 'Immerse yourself in the medieval atmosphere of historic Bukhara, a UNESCO World Heritage gem.',
    duration: '4 days',
    price: 749,
    destination: 'Bukhara',
    highlights: ['Poi Kalon', 'Ark Fortress', 'Lyabi-Hauz', 'Carpet Workshops'],
    type: 'Private'
  },
  {
    id: '4',
    name: 'Khiva Ancient Wonders',
    image: khivaImage,
    description: 'Explore the perfectly preserved ancient city of Khiva, frozen in time within its mud-brick walls.',
    duration: '3 days',
    price: 599,
    destination: 'Khiva',
    highlights: ['Itchan Kala', 'Islam Khodja', 'Tosh-Hovli Palace', 'Sunset Views'],
    type: 'Private'
  },
  {
    id: '5',
    name: 'Aral Sea Expedition',
    image: aralSeaImage,
    description: 'A unique journey to witness the dramatic Aral Sea landscape and its haunting ship graveyard.',
    duration: '3 days',
    price: 699,
    destination: 'Aral Sea',
    highlights: ['Ship Graveyard', 'Desert Camp', 'Stargazing', 'Photography'],
    type: 'Group'
  },
  {
    id: '6',
    name: 'Fergana Valley Discovery',
    image: kokandImage,
    description: 'Discover the crafts and traditions of the Fergana Valley, including silk weaving and ceramics.',
    duration: '4 days',
    price: 799,
    destination: 'Fergana Valley',
    highlights: ['Kokand Palace', 'Rishtan Ceramics', 'Margilan Silk', 'Local Markets'],
    type: 'Private'
  },
  {
    id: '7',
    name: 'Desert Yurt Experience',
    image: yurtCampImage,
    description: 'Experience authentic nomadic life with overnight stays in traditional yurt camps under the stars.',
    duration: '2 days',
    price: 399,
    destination: 'Korakoy',
    highlights: ['Yurt Stay', 'Desert Safari', 'Traditional Dinner', 'Sunrise'],
    type: 'Group'
  },
  {
    id: '8',
    name: 'Grand Uzbekistan',
    image: tashkentImage,
    description: 'The ultimate tour covering all major destinations from Tashkent to the ancient Silk Road cities.',
    duration: '14 days',
    price: 2899,
    destination: 'All Uzbekistan',
    highlights: ['All Major Cities', 'Fergana Crafts', 'Yurt Stay', 'Cooking Class'],
    type: 'MICE'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    image: testimonial1,
    location: 'London, UK',
    comment: 'An absolutely magical experience! The Registan at sunset was breathtaking. Travel Together organized everything perfectly and our guide was incredibly knowledgeable.',
    rating: 5
  },
  {
    id: '2',
    name: 'James Wilson',
    image: testimonial2,
    location: 'New York, USA',
    comment: 'Travel Together exceeded all expectations. The attention to detail and authentic experiences made this trip unforgettable. Highly recommend for anyone visiting Uzbekistan!',
    rating: 5
  },
  {
    id: '3',
    name: 'Emma Thompson',
    image: testimonial3,
    location: 'Sydney, Australia',
    comment: 'From the ancient architecture to the warm hospitality, every moment was special. The team went above and beyond to create amazing memories for our family.',
    rating: 5
  },
  {
    id: '4',
    name: 'Michael Chen',
    image: testimonial4,
    location: 'Singapore',
    comment: 'Professional service and incredible destinations. The Aral Sea expedition was particularly moving. A journey I will treasure forever. Thank you Travel Together!',
    rating: 5
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Top 10 Must-See Sights in Samarkand',
    excerpt: 'Discover the most iconic landmarks and hidden gems of this legendary Silk Road city...',
    image: samarkandImage,
    category: 'Destinations',
    date: 'Nov 28, 2024',
    author: 'Travel Together Team'
  },
  {
    id: '2',
    title: 'A Guide to Uzbek Cuisine',
    excerpt: 'From plov to somsa, explore the delicious flavors of traditional Uzbek cooking...',
    image: bukharaImage,
    category: 'Culture',
    date: 'Nov 20, 2024',
    author: 'Travel Together Team'
  },
  {
    id: '3',
    title: 'Best Time to Visit Uzbekistan',
    excerpt: 'Planning your trip? Here is everything you need to know about seasons and weather...',
    image: khivaImage,
    category: 'Travel Tips',
    date: 'Nov 15, 2024',
    author: 'Travel Together Team'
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
    title: 'Specialized in MICE',
    description: 'Expert planning for meetings, incentives, conferences, and exhibitions across Central Asia.',
    icon: 'Building2'
  },
  {
    id: '2',
    title: 'Reliable Local Network',
    description: 'Strong partnerships with local hotels, guides, and service providers ensure quality experiences.',
    icon: 'Network'
  },
  {
    id: '3',
    title: 'Fast Communication',
    description: 'Quick response times and 24/7 support during your journey for peace of mind.',
    icon: 'MessageCircle'
  },
  {
    id: '4',
    title: 'Sustainable Travel',
    description: 'Committed to responsible tourism that benefits local communities and preserves heritage.',
    icon: 'Leaf'
  }
];
