import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Stiletto Block Heels",
    category: "Heels",
    image: "https://picsum.photos/id/1015/300/300",
    images: ["https://picsum.photos/id/1015/600/600", "https://picsum.photos/id/102/600/600"],
    moq: 50,
    tiers: [
      { min: 50, max: 99, price: 185 },
      { min: 100, max: 199, price: 165 },
      { min: 200, max: null, price: 145 }
    ],
    rating: 4.5,
    reviews: 124,
    stock: 450,
    description: "Premium synthetic leather block heels perfect for parties and office wear.",
    material: "Synthetic Leather",
    colors: ["Black", "Nude", "Red"],
    sizes: ["3-8 Set"],
    occasion: "Party, Office"
  },
  {
    id: 2,
    name: "Classic Ballet Flats",
    category: "Flats",
    image: "https://picsum.photos/id/106/300/300",
    images: ["https://picsum.photos/id/106/600/600", "https://picsum.photos/id/107/600/600"],
    moq: 50,
    tiers: [
      { min: 50, max: 99, price: 95 },
      { min: 100, max: 199, price: 85 },
      { min: 200, max: null, price: 75 }
    ],
    rating: 4.2,
    reviews: 89,
    stock: 320,
    description: "Comfortable everyday flats with cushioned insoles.",
    material: "Vegan Leather",
    colors: ["Beige", "Black", "Brown"],
    sizes: ["3-8 Set"],
    occasion: "Casual, Office"
  },
  {
    id: 3,
    name: "Strappy Fashion Sandals",
    category: "Sandals",
    image: "https://picsum.photos/id/160/300/300",
    images: ["https://picsum.photos/id/160/600/600", "https://picsum.photos/id/201/600/600"],
    moq: 50,
    tiers: [
      { min: 50, max: 99, price: 135 },
      { min: 100, max: 199, price: 120 },
      { min: 200, max: null, price: 105 }
    ],
    rating: 4.7,
    reviews: 203,
    stock: 680,
    description: "Trendy strappy sandals with comfortable footbed.",
    material: "Faux Leather",
    colors: ["Gold", "Silver", "Tan"],
    sizes: ["3-8 Set"],
    occasion: "Casual, Party"
  },
  {
    id: 4,
    name: "Memory Foam Slippers",
    category: "Slippers",
    image: "https://picsum.photos/id/201/300/300",
    images: ["https://picsum.photos/id/201/600/600", "https://picsum.photos/id/29/600/600"],
    moq: 50,
    tiers: [
      { min: 50, max: 99, price: 65 },
      { min: 100, max: 199, price: 58 },
      { min: 200, max: null, price: 49 }
    ],
    rating: 4.8,
    reviews: 312,
    stock: 1250,
    description: "Ultra comfortable indoor slippers with anti-slip soles.",
    material: "Soft Fabric",
    colors: ["Pink", "Blue", "Grey"],
    sizes: ["Free Size"],
    occasion: "Home"
  },
  {
    id: 5,
    name: "Embroidered Juttis",
    category: "Ethnic",
    image: "https://picsum.photos/id/211/300/300",
    images: ["https://picsum.photos/id/211/600/600", "https://picsum.photos/id/133/600/600"],
    moq: 50,
    tiers: [
      { min: 50, max: 99, price: 175 },
      { min: 100, max: 199, price: 155 },
      { min: 200, max: null, price: 135 }
    ],
    rating: 4.4,
    reviews: 76,
    stock: 210,
    description: "Traditional embroidered ethnic juttis with leather sole.",
    material: "Fabric & Leather",
    colors: ["Maroon", "Gold", "Navy"],
    sizes: ["3-8 Set"],
    occasion: "Ethnic Wear, Festive"
  },
  {
    id: 6,
    name: "Kitten Heel Pumps",
    category: "Heels",
    image: "https://picsum.photos/id/29/300/300",
    images: ["https://picsum.photos/id/29/600/600", "https://picsum.photos/id/30/600/600"],
    moq: 50,
    tiers: [
      { min: 50, max: 99, price: 155 },
      { min: 100, max: 199, price: 140 },
      { min: 200, max: null, price: 125 }
    ],
    rating: 4.3,
    reviews: 145,
    stock: 390,
    description: "Elegant kitten heels for all day comfort.",
    material: "Patent Leather",
    colors: ["Black", "Nude"],
    sizes: ["3-8 Set"],
    occasion: "Office, Party"
  },
  {
    id: 7,
    name: "Kolhapuri Chappals",
    category: "Ethnic",
    image: "https://picsum.photos/id/133/300/300",
    images: ["https://picsum.photos/id/133/600/600", "https://picsum.photos/id/160/600/600"],
    moq: 50,
    tiers: [
      { min: 50, max: 99, price: 110 },
      { min: 100, max: 199, price: 98 },
      { min: 200, max: null, price: 85 }
    ],
    rating: 4.6,
    reviews: 98,
    stock: 520,
    description: "Authentic handcrafted Kolhapuri chappals.",
    material: "Leather",
    colors: ["Brown", "Black"],
    sizes: ["3-8 Set"],
    occasion: "Ethnic, Casual"
  },
  {
    id: 8,
    name: "Wedge Heel Sandals",
    category: "Sandals",
    image: "https://picsum.photos/id/201/300/300",
    images: ["https://picsum.photos/id/201/600/600", "https://picsum.photos/id/106/600/600"],
    moq: 50,
    tiers: [
      { min: 50, max: 99, price: 165 },
      { min: 100, max: 199, price: 150 },
      { min: 200, max: null, price: 135 }
    ],
    rating: 4.1,
    reviews: 67,
    stock: 180,
    description: "Stylish wedge sandals with ankle strap.",
    material: "Suede",
    colors: ["Tan", "Black"],
    sizes: ["3-8 Set"],
    occasion: "Casual, Outdoor"
  }
];