export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  image: string;
  category: 'Kids' | 'Home Decor' | 'Characters';
  description: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}
