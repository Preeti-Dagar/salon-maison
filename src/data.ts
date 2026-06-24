/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Stylist, Review, LookbookItem } from './types';

export const SERVICES: Service[] = [
  // Hair Category
  {
    id: 'h-1',
    name: 'Signature Golden Balayage & Melt',
    category: 'hair',
    price: 380,
    duration: '4 hours',
    description: 'Our premier custom-painted golden and champagne highlights blended seamlessly with a shadow root. Includes deluxe metal detox, custom toner, and signature blowout.',
    isPopular: true
  },
  {
    id: 'h-2',
    name: 'Haute Couture Cut, Restyle & Blowout',
    category: 'hair',
    price: 160,
    duration: '90 mins',
    description: 'A bespoke precision-designed dry and wet haircut adapted to your face structure by our Creative Director. Completed with a luxurious caviar-infused wash and master blowout.',
    isPopular: false
  },
  {
    id: 'h-3',
    name: 'Royal Black Caviar Cellular Treatment',
    category: 'hair',
    price: 220,
    duration: '75 mins',
    description: 'An elite age-defying intensive hair mask infusing essential amino acids, gold dust minerals, and caviar extract to restore structural strength, brilliant shine, and silkiness.',
    isPopular: true
  },
  {
    id: 'h-4',
    name: 'French Silk Press & Gold Lust Infusion',
    category: 'hair',
    price: 195,
    duration: '2 hours',
    description: 'Premium botanical deep hydration prep, heat defense shielding, ultra-smooth flat-iron press, and a gold-lust oil polish for a weightless, high-shine cascade of hair.',
    isPopular: false
  },

  // Nails Category
  {
    id: 'n-1',
    name: '24K Liquid Gold Leaf Manicure',
    category: 'nails',
    price: 110,
    duration: '75 mins',
    description: 'Nail shaping, cuticle exfoliation, a white-truffle mask wrap, finished with delicate hand-painted 24K real gold leaf accents and high-gloss diamond gel coat.',
    isPopular: true
  },
  {
    id: 'n-2',
    name: 'Chardonnay Spa Pedicure & Massage',
    category: 'nails',
    price: 125,
    duration: '75 mins',
    description: 'A luxurious foot soak in warm milk and champagne extract, organic seed scrub, deep hot stone massage, and a premium organic lacquer application of your choice.',
    isPopular: false
  },
  {
    id: 'n-3',
    name: 'Sculpted Golden-ratio Gel Extensions',
    category: 'nails',
    price: 165,
    duration: '2 hours',
    description: 'Sleek, strong, custom sculpted extensions made using medical-grade clear gels. Beautifully tapered to elongate the fingers, finished with premium bespoke pigments.',
    isPopular: false
  },

  // Makeup Category
  {
    id: 'm-1',
    name: "L'Or De l'Est Signature Glow Glam",
    category: 'makeup',
    price: 180,
    duration: '60 mins',
    description: 'Flawless camera-ready skin prep, satin luxury foundation, soft metallic eye contouring, and our trademark golden-champagne wet highlight. Perfect for red carpet or grand galas.',
    isPopular: true
  },
  {
    id: 'm-2',
    name: 'Bridal Couture Makeup Consultation & Trial',
    category: 'makeup',
    price: 320,
    duration: '2 hours',
    description: 'Detailed analysis of your wedding wardrobe, theme, and lighting conditions. Includes custom airbrush makeup trial, lash architecture design, and custom lip blend styling.',
    isPopular: false
  },

  // Skin Category
  {
    id: 's-1',
    name: '24K Imperial Gold Mask Cellular Facial',
    category: 'skin',
    price: 290,
    duration: '90 mins',
    description: 'A majestic cellular-renewing facial. Features microcurrent lifting, hyaluronic acid oxygen mist, and a real 24K pure gold leaf mask to boost collagen, reduce redness, and instantly illuminate.',
    isPopular: true
  },
  {
    id: 's-2',
    name: 'Supreme Platinum Luminous Hydro-infusion',
    category: 'skin',
    price: 210,
    duration: '60 mins',
    description: 'Deep vortex vacuum pore extraction, physical diamond dermabrasion, and hyperbaric oxygen therapy infusing antioxidant serums, peptides, and gold caviar essences.',
    isPopular: false
  }
];

export const STYLISTS: Stylist[] = [
  {
    id: 'st-1',
    name: 'Evelyn Sterling',
    role: 'Creative Director & Master Colorist',
    bio: 'With over 14 years of artistry in Paris and New York, Evelyn is renowned for her revolutionary "Sun-Kissed Melt" technique. She designs hair that reflects light beautifully, treating coloring as a fine art.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=500',
    rating: 4.9,
    reviewsCount: 342,
    specialties: ['Golden Balayage', 'Color Transformations', 'Editorial Styling'],
    availability: {
      days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      hours: ['09:00', '10:30', '13:00', '14:30', '16:00', '17:30']
    }
  },
  {
    id: 'st-2',
    name: 'Marcus Thorne',
    role: 'Master Hair Artisan & Sculptor',
    bio: 'Marcus treats hair as a fluid three-dimensional sculpture. Trained in London, he specializes in high-fashion cuts and structural silk presses that maintain outstanding natural hair bounce, shine, and structural integrity.',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=500',
    rating: 5.0,
    reviewsCount: 289,
    specialties: ['Couture Dry Cuts', 'Precision Bobs', 'French Silk Press'],
    availability: {
      days: ['Monday', 'Tuesday', 'Thursday', 'Friday', 'Sunday'],
      hours: ['10:00', '11:30', '14:00', '15:30', '17:00', '18:30']
    }
  },
  {
    id: 'st-3',
    name: 'Sienna Vance',
    role: 'Elite Nail Artist & Alchemist',
    bio: 'Sienna is a trendsetting nail architect famous for incorporating real gold dust, crushed pearls, and premium luxury crystal elements into her designs. Her meticulously detailed work has been featured in Vogue.',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=500',
    rating: 4.9,
    reviewsCount: 215,
    specialties: ['24K Gold Detailing', 'Gel Nail Sculpting', 'Chardonnay Pedicures'],
    availability: {
      days: ['Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      hours: ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00']
    }
  },
  {
    id: 'st-4',
    name: 'Amara Lin',
    role: 'Aesthetician & Red Carpet MUA',
    bio: 'Amara is our skin and makeup visionary. Her philosophy is to enhance natural facial symmetry while building an ethereal, luminous glow. She is the trusted makeup artist for high-profile weddings and gala events.',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=500',
    rating: 4.9,
    reviewsCount: 198,
    specialties: ['Imperial Gold Facials', 'Red Carpet Airbrush', 'Bridal Design'],
    availability: {
      days: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
      hours: ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30']
    }
  }
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'lb-1',
    title: 'Champagne Honey Balayage Melt',
    category: 'color',
    imageUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600',
    description: 'Multi-dimensional golden highlights carefully hand-painted, framing the face with an elegant, radiant shimmer.'
  },
  {
    id: 'lb-2',
    title: 'The Royal 24K Leaf Artistry',
    category: 'nails',
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=600',
    description: 'Sleek minimalist milky-white base decorated with organic 24K pure gold leaf accents and high gloss gel sealing.'
  },
  {
    id: 'lb-3',
    title: 'Red Carpet Golden Glow Glamour',
    category: 'makeup',
    imageUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=600',
    description: 'Ethereal glowing skin prep combined with champagne eye shimmer, structured bronze contouring, and glossy nude lips.'
  },
  {
    id: 'lb-4',
    title: 'Imperial Cellular Hydro-Glow',
    category: 'styling',
    imageUrl: 'https://images.unsplash.com/photo-1596178060810-72cb62334f54?auto=format&fit=crop&q=80&w=600',
    description: 'Deep nourishment session resulting in flawless skin clarity, enhanced structural bounce, and premium skin elasticity.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r-1',
    author: 'Seraphina Montgomery',
    rating: 5,
    text: 'Visiting this salon is an absolute religious experience. Evelyn Sterling is a genius—my balayage has never looked so multi-dimensional and luxurious! The golden champagne reflections are stunning.',
    date: 'June 12, 2026',
    service: 'Signature Golden Balayage & Melt'
  },
  {
    id: 'r-2',
    author: 'Victoria Sterling-Vanderbilt',
    rating: 5,
    text: 'The 24K Imperial Gold Mask Facial is worth every single dollar. My face felt completely sculpted and radiated a brilliant golden hour glow for days. The atmosphere of absolute calm is unmatched.',
    date: 'June 18, 2026',
    service: '24K Imperial Gold Mask Cellular Facial'
  },
  {
    id: 'r-3',
    author: 'Genevieve Du Pont',
    rating: 5,
    text: 'Sienna is the absolute queen of manicure artistry. The delicate 24K gold foil details on my white-gel nails are a literal masterpiece. Everyone keeps stopping me to ask where I got them done.',
    date: 'June 20, 2026',
    service: '24K Liquid Gold Leaf Manicure'
  }
];
