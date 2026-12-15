import heroStrawberryImg from '../assets/images/hero_strawberry_cleanser_1796892826600.jpg';
import aloeCreamImg from '../assets/images/product_aloe_cream_1796892826629.jpg';
import watermelonCreamImg from '../assets/images/product_watermelon_cream_1796892828495.jpg';
import aboutPortraitImg from '../assets/images/about_skincare_portrait_1796892829137.jpg';
import beforeAfterImg from '../assets/images/before_after_skin_1796892828193.jpg';
import bottomBannerImg from '../assets/images/bottom_banner_glow_skin_1796892829281.jpg';

export interface Product {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  price: number;
  heroPrice?: number;
  size: string;
  rating: number;
  reviewsCount: string;
  image: string;
  concern: 'Gentle Cleansing' | 'Skin Brightening' | 'Overnight Hydration';
  keyIngredients: string[];
  ritualStep: string;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  image: string;
  imagePosition?: string;
  skinType: string;
}

export const IMAGES = {
  heroStrawberry: heroStrawberryImg,
  aloeCream: aloeCreamImg,
  watermelonCream: watermelonCreamImg,
  aboutPortrait: aboutPortraitImg,
  beforeAfter: beforeAfterImg,
  bottomBanner: bottomBannerImg,
};

export const PRODUCTS: Product[] = [
  {
    id: 'strawberry-glow-cleanser',
    name: 'Strawberry Glow Cleanser',
    shortDesc: 'Gently removes impurities for soft, fresh, naturally radiant skin.',
    fullDesc:
      'A gentle strawberry cleanser that washes away daily impurities, excess oil, and sunscreen while protecting your skin barrier—leaving skin feeling fresh, soft, and radiant.',
    price: 24.0,
    heroPrice: 39.0,
    size: '150 ml',
    rating: 4.9,
    reviewsCount: '2.6k',
    image: heroStrawberryImg,
    concern: 'Gentle Cleansing',
    keyIngredients: ['Wild Strawberry Extract', 'PHA Gentle Exfoliant', 'Oat Amino Surfactants'],
    ritualStep: 'Step 01 · Morning & Evening Cleanse',
  },
  {
    id: 'aloe-vera-glow-cream',
    name: 'Aloe Vera Glow Cream',
    shortDesc: 'Lightweight hydration for a fresh, smooth, radiant-looking complexion.',
    fullDesc:
      'Weightless daily moisture powered by cold-pressed aloe vera leaf juice and niacinamide to calm redness, smooth texture, and give skin an effortless dewy bounce.',
    price: 28.0,
    size: '50 ml',
    rating: 4.9,
    reviewsCount: '1.4k',
    image: aloeCreamImg,
    concern: 'Skin Brightening',
    keyIngredients: ['Cold-Pressed Aloe Vera', 'Niacinamide 4%', 'Squalane'],
    ritualStep: 'Step 02 · Daily Hydration & Glow',
  },
  {
    id: 'watermelon-glow-night-cream',
    name: 'Watermelon Glow Night Cream',
    shortDesc: 'Hydrates overnight for soft, plump, refreshed-looking skin.',
    fullDesc:
      'A cushiony overnight recovery cream infused with watermelon seed extract and hyaluronic complex that replenishes moisture reserves while you sleep.',
    price: 32.0,
    size: '50 ml',
    rating: 4.8,
    reviewsCount: '1.8k',
    image: watermelonCreamImg,
    concern: 'Overnight Hydration',
    keyIngredients: ['Watermelon Fruit Extract', 'Multi-Weight Hyaluronic Acid', 'Ceramide NP'],
    ritualStep: 'Step 03 · Overnight Barrier Repair',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'emma-d',
    name: 'Emma D.',
    quote:
      'RUHI helped me simplify my skincare routine into 3 essential products. My skin feels softer, looks brighter, and has never felt more refreshed.',
    image: aboutPortraitImg,
    imagePosition: 'object-center',
    skinType: 'Combination Skin · 8 Weeks',
  },
  {
    id: 'clara-b',
    name: 'Clara B.',
    quote:
      'Switching to the Strawberry Glow Cleanser and Aloe Vera Cream calmed my redness within two weeks. It feels gentle, clean, and never heavy.',
    image: beforeAfterImg,
    imagePosition: 'object-right-top',
    skinType: 'Sensitive & Acne-Prone · 12 Weeks',
  },
  {
    id: 'maya-r',
    name: 'Maya R.',
    quote:
      'The Watermelon Night Cream is my favorite step before bed. I wake up with plump, hydrated skin that stays balanced all morning.',
    image: bottomBannerImg,
    imagePosition: 'object-center',
    skinType: 'Dry Skin · 6 Weeks',
  },
];
