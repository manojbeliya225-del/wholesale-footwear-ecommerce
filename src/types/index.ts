export interface PricingTier {
  min: number;
  max: number | null;
  price: number;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  images: string[];
  moq: number;
  tiers: PricingTier[];
  rating: number;
  reviews: number;
  stock: number;
  description: string;
  material: string;
  colors: string[];
  sizes: string[];
  occasion: string;
}

export interface CartItem {
  productId: number;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
  price: number;
}