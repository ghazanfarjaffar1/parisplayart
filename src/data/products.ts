import { Product, Category } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'kids', name: 'Kids World', icon: 'Baby' },
  { id: 'decor', name: 'Home Decor', icon: 'Home' },
  { id: 'characters', name: 'Characters', icon: 'Ghost' },
  { id: 'diy', name: 'DIY Kits', icon: 'Palette' },
  { id: 'gifts', name: 'Gift Items', icon: 'Gift' },
  { id: 'new', name: 'New Arrivals', icon: 'Sparkles' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Dinosaur PoP Figurine - T-Rex',
    price: 450,
    originalPrice: 600,
    discount: 25,
    rating: 4.8,
    reviews: 124,
    image: 'https://picsum.photos/seed/dinosaur/400/400',
    category: 'Kids',
    description: 'Handcrafted T-Rex figurine made from high-quality Plaster of Paris. Perfect for kids to paint and display.'
  },
  {
    id: '2',
    name: 'Classic Sports Car Model',
    price: 350,
    originalPrice: 500,
    discount: 30,
    rating: 4.5,
    reviews: 89,
    image: 'https://picsum.photos/seed/car/400/400',
    category: 'Kids',
    description: 'Detailed sports car model. Durable and smooth finish, ready for custom colors.'
  },
  {
    id: '3',
    name: 'Elegant Flower Vase - Minimalist',
    price: 1200,
    originalPrice: 1500,
    discount: 20,
    rating: 4.9,
    reviews: 56,
    image: 'https://picsum.photos/seed/vase/400/400',
    category: 'Home Decor',
    description: 'A modern, minimalist flower vase that adds a touch of elegance to any room.'
  },
  {
    id: '4',
    name: 'Cartoon Ship Adventure',
    price: 400,
    originalPrice: 400,
    rating: 4.2,
    reviews: 45,
    image: 'https://picsum.photos/seed/ship/400/400',
    category: 'Kids',
    description: 'Sail the high seas with this cute cartoon ship PoP model.'
  },
  {
    id: '5',
    name: 'Vintage Jeep 4x4',
    price: 550,
    originalPrice: 700,
    discount: 21,
    rating: 4.7,
    reviews: 78,
    image: 'https://picsum.photos/seed/jeep/400/400',
    category: 'Kids',
    description: 'Rugged jeep model for the little adventurers.'
  },
  {
    id: '6',
    name: 'Wall Hanging - Mandala Art',
    price: 1800,
    originalPrice: 2200,
    discount: 18,
    rating: 5.0,
    reviews: 32,
    image: 'https://picsum.photos/seed/mandala/400/400',
    category: 'Home Decor',
    description: 'Intricate mandala wall hanging, handcrafted with precision.'
  },
  {
    id: '7',
    name: 'Super Hero Figurine - Action Pose',
    price: 650,
    originalPrice: 800,
    discount: 19,
    rating: 4.6,
    reviews: 112,
    image: 'https://picsum.photos/seed/hero/400/400',
    category: 'Characters',
    description: 'Your favorite superhero in a dynamic action pose.'
  },
  {
    id: '8',
    name: 'Geometric Bookends (Pair)',
    price: 1500,
    originalPrice: 1800,
    discount: 17,
    rating: 4.8,
    reviews: 24,
    image: 'https://picsum.photos/seed/books/400/400',
    category: 'Home Decor',
    description: 'Functional and stylish geometric bookends for your library.'
  }
];
