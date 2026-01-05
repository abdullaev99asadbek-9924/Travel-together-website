import logoImage from '@assets/626_(1)_1764940841886.png';

import bukharaImage from '@assets/edgar-cavazos-BGoVPT39UB0-unsplash_1767115501535.jpg';
import samarkandRegistanImage from '@assets/snowscat-JI2I843lx4w-unsplash_1767115501536.jpg';
import samarkandBibikhaumImage from '@assets/bibi-xanom-196944_1280_1767115501537.jpg';
import samarkandSherdorImage from '@assets/uzbekistan-2636505_1280_1767115501537.jpg';
import samarkandGuriAmirImage from '@assets/pexels-farhan-k-696980007-18075650_1767115501538.jpg';
import aralSeaImage from '@assets/ivan-prokhorov-bInzsosO3-k-unsplash_1767115579188.jpg';
import khivaImage from '@assets/farkhod-saydullaev-3jN1sNCboxQ-unsplash_1767115579190.jpg';
import khivaItchanKalaImage from '@assets/farkhod-saydullaev-bsNsO0Uath8-unsplash_1767115579191.jpg';
import samarkandImage from '@assets/yumi-kim-4rJnEFhhEDE-unsplash_1767115579191.jpg';
import bukharaLabiKhovuzImage from '@assets/abdy-ta-8DNT35WI090-unsplash_1767115579192.jpg';
import tashkentImage from '@assets/pexels-axp-photography-500641970-19228028_1767115637202.jpg';
import tashkentMetro1Image from '@assets/pexels-nicole-ashley-rahayu-densmoor-3632088-9375981_1767115637204.jpg';
import tashkentMetro2Image from '@assets/pexels-axp-photography-500641970-19227972_(1)_1767115637204.jpg';
import tashkentMonumentImage from '@assets/pexels-mustafa-kurt-57039486-9686851_1767115895620.jpg';
import tashkentAmirsoyImage from '@assets/pexels-osman-435432621-30425442_1767115956950.jpg';
import kazakhstanImage from '@assets/pexels-gerkhertz-12703459_1767115991364.jpg';
import kazakhstanCharynImage from '@assets/pexels-white-noiise-77351716-16189182_1767116026012.jpg';
import kyrgyzstanImage from '@assets/pexels-arseniy-kotov-76944228-8624849_1767116151237.jpg';
import kyrgyzstanNatureImage from '@assets/pexels-706190175-18158474_1767116173351.jpg';
import heroImageAsset from '@assets/sultonbek-ikromov-VtVPNYiulAM-unsplash_1767591665949.jpg';

import tajikistanImage from '@assets/Screenshot_2025-12-29_at_14.08.37_1766999797337.png';
import uzbekistanImage from '@assets/Screenshot_2025-12-29_at_14.11.42_1766999851189.png';
import turkmenistanImage from '@assets/Screenshot_2025-12-29_at_14.12.18_1766999855321.png';
import darwazeImage from '@assets/generated_images/darvaza_gas_crater_turkmenistan.png';
import mervImage from '@assets/generated_images/merv_ruins_turkmenistan.png';
import ashgabatImage from '@assets/generated_images/ashgabat_turkmenistan_skyline.png';

import testimonial1 from '@assets/stock_images/professional_woman_p_b30e7e36.jpg';
import testimonial2 from '@assets/stock_images/professional_man_por_72f2f550.jpg';
import testimonial3 from '@assets/stock_images/professional_woman_p_94930fbf.jpg';
import testimonial4 from '@assets/stock_images/professional_man_por_aa18cf74.jpg';

export { logoImage };
export const heroImage = heroImageAsset;

export interface Republic {
  id: string;
  name: string;
  image: string;
}

export const centralAsiaRepublics: Republic[] = [
  { id: 'kazakhstan', name: 'Kazakhstan', image: kazakhstanImage },
  { id: 'tajikistan', name: 'Tajikistan', image: tajikistanImage },
  { id: 'kyrgyzstan', name: 'Kyrgyzstan', image: kyrgyzstanImage },
  { id: 'uzbekistan', name: 'Uzbekistan', image: uzbekistanImage },
  { id: 'turkmenistan', name: 'Turkmenistan', image: turkmenistanImage }
];

export interface StanTour {
  id: string;
  name: string;
  countries: string[];
  duration: string;
  price: number;
  description: string;
  highlights: string[];
  image: string;
}

export const stanTours: StanTour[] = [
  {
    id: '3-stan',
    name: '3-Stan Adventure',
    countries: ['Uzbekistan', 'Kyrgyzstan', 'Kazakhstan'],
    duration: '12 days',
    price: 2499,
    description: 'Experience the heart of Central Asia across three remarkable countries. From the ancient Silk Road cities of Uzbekistan to the nomadic traditions of Kyrgyzstan and the modern marvels of Kazakhstan.',
    highlights: ['Samarkand & Bukhara', 'Issyk-Kul Lake', 'Almaty & Charyn Canyon', 'Nomadic Yurt Stay'],
    image: samarkandImage
  },
  {
    id: '5-stan',
    name: '5-Stan Grand Tour',
    countries: ['Uzbekistan', 'Kazakhstan', 'Kyrgyzstan', 'Tajikistan', 'Turkmenistan'],
    duration: '21 days',
    price: 4999,
    description: 'The ultimate Central Asia journey covering all five republics. From the Gates of Hell in Turkmenistan to the Pamir Mountains of Tajikistan, this is the complete Silk Road experience.',
    highlights: ['All 5 Republics', 'Darvaza Gas Crater', 'Pamir Highway', 'UNESCO World Heritage Sites', 'Nomadic Culture'],
    image: tashkentImage
  }
];

export type DestinationCategory = 'overview' | 'silk-road' | 'nature-adventure' | 'modern-capitals';

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  description: string;
  attractions: string[];
  category: DestinationCategory;
}

export interface DestinationCategoryInfo {
  id: DestinationCategory;
  name: string;
  subtitle: string;
  description: string;
  path: string;
}

export const destinationCategories: DestinationCategoryInfo[] = [
  {
    id: 'overview',
    name: 'Central Asia Overview',
    subtitle: 'Gateway to the Region',
    description: 'A comprehensive introduction to the wonders of Central Asia, featuring iconic destinations that define the region.',
    path: '/destinations/central-asia-overview'
  },
  {
    id: 'silk-road',
    name: 'Silk Road Cities',
    subtitle: 'Cultural & Historical Heart of Central Asia',
    description: 'Ancient trading posts and UNESCO World Heritage sites that witnessed centuries of cultural exchange along the legendary Silk Road.',
    path: '/destinations/silk-road-cities'
  },
  {
    id: 'nature-adventure',
    name: 'Nature & Adventure',
    subtitle: 'Mountains, Deserts & Open Horizons',
    description: 'From dramatic canyons to vast deserts, experience the raw natural beauty and adventure opportunities of Central Asia.',
    path: '/destinations/nature-adventure'
  },
  {
    id: 'modern-capitals',
    name: 'Modern Capitals',
    subtitle: 'Contemporary Faces of Ancient Lands',
    description: 'Vibrant cities where ancient traditions meet modern aspirations, showcasing the dynamic present of Central Asia.',
    path: '/destinations/modern-capitals'
  }
];

export interface Tour {
  id: string;
  name: string;
  image: string;
  description: string;
  duration: string;
  price: number;
  route: string;
  highlights: string[];
  type?: 'Private' | 'Group' | 'MICE' | 'Pilgrimage';
  featured?: boolean;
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
  tagline: 'Central Asia — Where Civilizations Met',
  description: 'Travel Together stands as one of Uzbekistan\'s fastest-growing and most trusted DMCs and inbound travel agencies. We combine deep regional expertise with a modern, customer-focused approach to deliver exceptional travel experiences across Central Asia.',
  mission: 'For us, travel is not just movement — it is discovery, connection, and meaning. Every journey is crafted with precision, tailored to our guests\' needs, and designed to deliver value far beyond expectations.',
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
    country: 'Uzbekistan',
    image: samarkandImage,
    description: 'The jewel of the Silk Road, featuring the legendary Registan Square and ancient Islamic architecture that takes your breath away.',
    attractions: ['Registan Square', 'Shah-i-Zinda', 'Bibi-Khanym Mosque', 'Gur-e-Amir Mausoleum'],
    category: 'silk-road'
  },
  {
    id: '2',
    name: 'Bukhara',
    country: 'Uzbekistan',
    image: bukharaImage,
    description: 'A living museum with over 140 protected monuments from the medieval Silk Road era, crowned by the iconic Kalyan Minaret.',
    attractions: ['Ark Fortress', 'Poi Kalon Complex', 'Lyabi-Hauz', 'Chor Minor'],
    category: 'silk-road'
  },
  {
    id: '3',
    name: 'Khiva',
    country: 'Uzbekistan',
    image: khivaImage,
    description: 'An open-air museum and UNESCO World Heritage site with perfectly preserved ancient walls and stunning minarets.',
    attractions: ['Itchan Kala', 'Islam Khodja Minaret', 'Tosh-Hovli Palace', 'Juma Mosque'],
    category: 'silk-road'
  },
  {
    id: '4',
    name: 'Tashkent',
    country: 'Uzbekistan',
    image: tashkentImage,
    description: 'The vibrant capital blending Soviet grandeur with modern architecture and ancient traditions, featuring stunning metro stations.',
    attractions: ['Chorsu Bazaar', 'Amir Timur Square', 'Minor Mosque', 'Historic Metro Stations'],
    category: 'modern-capitals'
  },
  {
    id: '5',
    name: 'Fergana Valley',
    country: 'Uzbekistan',
    image: samarkandBibikhaumImage,
    description: 'The fertile heart of Central Asia, famous for traditional crafts, silk production, and authentic Uzbek culture.',
    attractions: ['Rishtan Ceramics', 'Margilan Silk Factory', 'Kokand Palace', 'Traditional Bazaars'],
    category: 'overview'
  },
  {
    id: '6',
    name: 'Aral Sea',
    country: 'Uzbekistan',
    image: aralSeaImage,
    description: 'Witness the dramatic transformation of this once-great sea, featuring the haunting ship graveyard at Muynak.',
    attractions: ['Ship Graveyard', 'Muynak Museum', 'Desert Landscapes', 'Stunning Sunsets'],
    category: 'nature-adventure'
  },
  {
    id: '7',
    name: 'Merv',
    country: 'Turkmenistan',
    image: mervImage,
    description: 'One of the oldest and best-preserved Silk Road cities, a UNESCO World Heritage Site with ancient ruins spanning millennia.',
    attractions: ['Sultan Sanjar Mausoleum', 'Erk Kala', 'Greater Kyz Kala', 'Ancient Walls'],
    category: 'silk-road'
  },
  {
    id: '8',
    name: 'Ashgabat',
    country: 'Turkmenistan',
    image: ashgabatImage,
    description: 'The futuristic white marble capital of Turkmenistan, known for its surreal architecture and grand monuments.',
    attractions: ['Neutrality Monument', 'Turkmenbashi Ruhy Mosque', 'Wedding Palace', 'National Museum'],
    category: 'modern-capitals'
  },
  {
    id: '9',
    name: 'Darvaza',
    country: 'Turkmenistan',
    image: darwazeImage,
    description: 'The famous "Door to Hell" - a natural gas crater that has been burning since 1971, creating an otherworldly spectacle in the desert.',
    attractions: ['Gates of Hell Crater', 'Desert Camping', 'Stargazing', 'Nomadic Experience'],
    category: 'nature-adventure'
  },
  {
    id: '10',
    name: 'Almaty',
    country: 'Kazakhstan',
    image: kazakhstanImage,
    description: 'Kazakhstan\'s largest city nestled beneath the snow-capped Tian Shan mountains, blending modernity with natural beauty.',
    attractions: ['Kok Tobe Hill', 'Zenkov Cathedral', 'Central State Museum', 'Green Bazaar'],
    category: 'modern-capitals'
  },
  {
    id: '11',
    name: 'Bishkek',
    country: 'Kyrgyzstan',
    image: kyrgyzstanImage,
    description: 'The laid-back capital of Kyrgyzstan, a gateway to stunning mountain landscapes and nomadic traditions.',
    attractions: ['Ala-Too Square', 'Osh Bazaar', 'State Historical Museum', 'Victory Square'],
    category: 'modern-capitals'
  },
  {
    id: '12',
    name: 'Charyn Canyon',
    country: 'Kazakhstan',
    image: kazakhstanCharynImage,
    description: 'Kazakhstan\'s answer to the Grand Canyon, featuring dramatic red rock formations and the stunning Valley of Castles.',
    attractions: ['Valley of Castles', 'Charyn River', 'Hiking Trails', 'Eco Camping'],
    category: 'nature-adventure'
  }
];

export const tours: Tour[] = [
  {
    id: '1',
    name: '8-Day Uzbekistan Silk Road Journey',
    image: samarkandImage,
    description: 'Experience the legendary Silk Road cities on this comprehensive journey through Uzbekistan\'s most iconic destinations.',
    duration: '8 days',
    price: 1599,
    route: 'Tashkent – Khiva – Bukhara – Samarkand – Tashkent',
    highlights: ['Rest day on arrival', 'Comfortable pace', 'Authentic experiences', 'Local cuisine'],
    type: 'Group',
    featured: true
  },
  {
    id: '2',
    name: '10-Day Uzbekistan Cultural & Craft Heritage Journey',
    image: bukharaLabiKhovuzImage,
    description: 'Discover the rich artisan traditions of Uzbekistan, from silk weaving to ceramics, across the Fergana Valley and ancient cities.',
    duration: '10 days',
    price: 1999,
    route: 'Tashkent – Fergana Valley – Samarkand – Bukhara – Khiva – Tashkent',
    highlights: ['Artisan workshops', 'Silk & ceramics', 'UNESCO heritage', 'Master craftsmen'],
    type: 'Group',
    featured: true
  },
  {
    id: '3',
    name: '10-Day Uzbekistan & Aral Sea Discovery Journey',
    image: aralSeaImage,
    description: 'Journey from ancient cities to the dramatic Aral Sea, experiencing UNESCO heritage, desert landscapes, and cultural encounters.',
    duration: '10 days',
    price: 2199,
    route: 'Tashkent – Nukus – Aral Sea – Khiva – Bukhara – Aydarkul – Samarkand – Tashkent',
    highlights: ['UNESCO heritage', 'Desert landscapes', 'Cultural encounters', 'Ship graveyard'],
    type: 'Group',
    featured: true
  },
  {
    id: '4',
    name: 'Ziyarat of the Great Scholars',
    image: samarkandGuriAmirImage,
    description: 'A spiritual pilgrimage journey through Uzbekistan\'s sacred cities, visiting the tombs and shrines of great Islamic scholars.',
    duration: '4 days',
    price: 899,
    route: 'Uzbekistan\'s Sacred Cities Pilgrimage Journey',
    highlights: ['Spiritual heritage', 'Reflection', 'Knowledge', 'Sacred sites'],
    type: 'Pilgrimage',
    featured: true
  },
  {
    id: '5',
    name: 'Samarkand Explorer',
    image: samarkandSherdorImage,
    description: 'Deep dive into the wonders of Samarkand, the heart of the ancient Silk Road empire.',
    duration: '5 days',
    price: 899,
    route: 'Tashkent – Samarkand – Tashkent',
    highlights: ['Shah-i-Zinda', 'Gur-e-Amir', 'Bibi-Khanym', 'Paper Making'],
    type: 'Private'
  },
  {
    id: '6',
    name: 'Bukhara Heritage Tour',
    image: bukharaImage,
    description: 'Immerse yourself in the medieval atmosphere of historic Bukhara, a UNESCO World Heritage gem.',
    duration: '4 days',
    price: 749,
    route: 'Tashkent – Bukhara – Tashkent',
    highlights: ['Poi Kalon', 'Ark Fortress', 'Lyabi-Hauz', 'Carpet Workshops'],
    type: 'Private'
  },
  {
    id: '7',
    name: 'Khiva Ancient Wonders',
    image: khivaImage,
    description: 'Explore the perfectly preserved ancient city of Khiva, frozen in time within its mud-brick walls.',
    duration: '3 days',
    price: 599,
    route: 'Urgench – Khiva – Urgench',
    highlights: ['Itchan Kala', 'Islam Khodja', 'Tosh-Hovli Palace', 'Sunset Views'],
    type: 'Private'
  },
  {
    id: '8',
    name: 'Turkmenistan Discovery',
    image: ashgabatImage,
    description: 'Explore the mysterious and surreal landscapes of Turkmenistan, from marble cities to burning craters.',
    duration: '5 days',
    price: 1499,
    route: 'Ashgabat – Darvaza – Merv – Ashgabat',
    highlights: ['Door to Hell', 'Ancient Merv', 'Marble Architecture', 'Desert Camping'],
    type: 'Private'
  },
  {
    id: '9',
    name: 'Kazakhstan Highlights',
    image: kazakhstanCharynImage,
    description: 'Discover the natural wonders and vibrant cities of Kazakhstan, from Almaty to Charyn Canyon.',
    duration: '6 days',
    price: 1299,
    route: 'Almaty – Charyn Canyon – Almaty',
    highlights: ['Charyn Canyon', 'Big Almaty Lake', 'Mountain Hiking', 'City Tours'],
    type: 'Group'
  },
  {
    id: '10',
    name: 'Grand Central Asia',
    image: tashkentImage,
    description: 'The ultimate Central Asia adventure covering Uzbekistan, Turkmenistan, Kazakhstan, and Kyrgyzstan.',
    duration: '21 days',
    price: 4999,
    route: 'Tashkent – All Central Asia Highlights – Tashkent',
    highlights: ['4 Countries', 'All Major Cities', 'UNESCO Sites', 'Cultural Immersion'],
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
    comment: 'Travel Together exceeded all expectations. The attention to detail and authentic experiences made this trip unforgettable. Highly recommend for anyone visiting Central Asia!',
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
    title: 'Best Time to Visit Central Asia',
    excerpt: 'Planning your trip? Here is everything you need to know about seasons and weather...',
    image: khivaImage,
    category: 'Travel Tips',
    date: 'Nov 15, 2024',
    author: 'Travel Together Team'
  }
];

export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Tours', path: '/tours' },
  { name: 'Destinations', path: '/destinations' },
  { name: 'About Us', path: '/about' },
  { name: 'B2B Partners', path: '/partners' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' }
];

export const whyChooseUs = [
  {
    id: '1',
    title: 'Regional Expertise',
    description: 'Deep knowledge of Central Asia with local guides and connections across Uzbekistan, Turkmenistan, Kazakhstan, and Kyrgyzstan.',
    icon: 'Globe'
  },
  {
    id: '2',
    title: 'Tailored Experiences',
    description: 'Every journey is crafted with precision and tailored to our guests\' needs, delivering value beyond expectations.',
    icon: 'Settings'
  },
  {
    id: '3',
    title: 'Fast Communication',
    description: 'Quick response times and 24/7 support during your journey for complete peace of mind.',
    icon: 'MessageCircle'
  },
  {
    id: '4',
    title: 'Trusted DMC Partner',
    description: 'One of Uzbekistan\'s fastest-growing and most trusted DMCs, with strong B2B partnerships worldwide.',
    icon: 'Building2'
  }
];
