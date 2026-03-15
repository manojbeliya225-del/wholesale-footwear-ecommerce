import { useState, useEffect } from 'react';
import { 
  ShoppingCart, Search, User, Menu, X, Phone, 
  Star, Truck, Shield, Award 
} from 'lucide-react';

interface PricingTier {
  min: number;
  max: number | null;
  price: number;
}

interface Product {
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

interface CartItem {
  productId: number;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
  price: number;
}

const INITIAL_PRODUCTS: Product[] = [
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

const WHATSAPP_NUMBER = "919876543210";

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'shop' | 'product' | 'cart' | 'checkout' | 'admin'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [filterStock, setFilterStock] = useState(false);
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high' | 'rating'>('rating');
  const [showCart, setShowCart] = useState(false);
  const [quantity, setQuantity] = useState(50);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [heroSlide, setHeroSlide] = useState(0);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Hero slides content
  const heroSlides = [
    {
      title: "BULK DEALS ON LADIES FOOTWEAR",
      subtitle: "Minimum order 50 pairs • Best wholesale prices",
      cta: "Shop Now",
      image: "https://picsum.photos/id/1015/1200/600"
    },
    {
      title: "PREMIUM ETHNIC COLLECTION",
      subtitle: "Juttis, Kolhapuris & more in bulk",
      cta: "Explore Ethnic",
      image: "https://picsum.photos/id/133/1200/600"
    },
    {
      title: "COMFORT MEETS STYLE",
      subtitle: "Sandals, Heels & Flats at factory prices",
      cta: "View Collection",
      image: "https://picsum.photos/id/201/1200/600"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Calculate price for quantity
  const getPriceForQuantity = (tiers: PricingTier[], qty: number): number => {
    const applicableTier = tiers.find(tier => 
      qty >= tier.min && (tier.max === null || qty <= tier.max)
    ) || tiers[tiers.length - 1];
    return applicableTier.price;
  };

  const addToCart = (product: Product, qty: number, color: string, size: string) => {
    const price = getPriceForQuantity(product.tiers, qty);
    const existingItemIndex = cart.findIndex(item => 
      item.productId === product.id && 
      item.selectedColor === color && 
      item.selectedSize === size
    );
    
    if (existingItemIndex !== -1) {
      const updatedCart = [...cart];
      updatedCart[existingItemIndex].quantity += qty;
      setCart(updatedCart);
    } else {
      setCart([...cart, {
        productId: product.id,
        quantity: qty,
        selectedColor: color,
        selectedSize: size,
        price
      }]);
    }
    
    alert(`Added ${qty} pairs to cart!`);
  };

  const removeFromCart = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const updateCartQuantity = (index: number, newQty: number) => {
    if (newQty < 50) return;
    const newCart = [...cart];
    const product = products.find(p => p.id === newCart[index].productId);
    if (product) {
      newCart[index].quantity = newQty;
      newCart[index].price = getPriceForQuantity(product.tiers, newQty);
    }
    setCart(newCart);
  };

  const getProductById = (id: number): Product | undefined => {
    return products.find(p => p.id === id);
  };

  const calculateCartTotals = () => {
    let subtotal = 0;
    cart.forEach(item => {
      const product = getProductById(item.productId);
      if (product) {
        const price = getPriceForQuantity(product.tiers, item.quantity);
        subtotal += price * item.quantity;
      }
    });
    const gst = subtotal * 0.18;
    const total = subtotal + gst;
    return { subtotal, gst, total };
  };

  const totals = calculateCartTotals();

  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesStock = !filterStock || product.stock > 0;
      return matchesSearch && matchesCategory && matchesStock;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') {
        return a.tiers[2].price - b.tiers[2].price;
      } else if (sortBy === 'price-high') {
        return b.tiers[2].price - a.tiers[2].price;
      } else {
        return b.rating - a.rating;
      }
    });

  const categories = ['All', 'Heels', 'Sandals', 'Flats', 'Slippers', 'Ethnic'];

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    setQuantity(product.moq);
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes[0]);
    setActiveImageIndex(0);
    setCurrentPage('product');
  };

  const handleWhatsAppOrder = (product?: Product, qty?: number) => {
    let message = "Hello, I would like to place a wholesale order.%0A%0A";
    
    if (product && qty) {
      const price = getPriceForQuantity(product.tiers, qty);
      message += `Product: ${product.name}%0A`;
      message += `Quantity: ${qty} pairs%0A`;
      message += `Price: ₹${price} per pair (Total: ₹${price * qty})%0A`;
      message += `Color: ${selectedColor}%0A`;
      message += `Size: ${selectedSize}%0A%0A`;
    } else if (cart.length > 0) {
      message += "Cart Order:%0A";
      cart.forEach(item => {
        const prod = getProductById(item.productId);
        if (prod) {
          message += `- ${prod.name} x ${item.quantity} pairs @ ₹${item.price}/pair%0A`;
        }
      });
      message += `%0ATotal Items: ${cart.length}%0A`;
    }
    
    message += "Please provide your best quote.";
    
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star 
        key={i} 
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`} 
      />
    ));
  };

  const ProductCard = ({ product }: { product: Product }) => {
    const currentPrice = getPriceForQuantity(product.tiers, 50);
    
    return (
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group">
        <div className="relative">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" 
          />
          {product.stock < 100 && (
            <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-3 py-1 rounded-full font-medium">
              Low Stock
            </div>
          )}
          <div className="absolute top-3 left-3 bg-white/90 text-xs font-semibold px-3 py-1 rounded-xl flex items-center gap-1 shadow">
            MOQ: {product.moq}
          </div>
        </div>
        
        <div className="p-5">
          <div className="flex justify-between items-start mb-2">
            <div>
              <div className="font-semibold text-lg leading-tight text-gray-900">{product.name}</div>
              <div className="text-xs text-gray-500 mt-0.5">{product.category}</div>
            </div>
            <div className="text-right">
              <div className="text-emerald-600 font-bold text-lg">₹{currentPrice}</div>
              <div className="text-[10px] text-gray-400 -mt-1">/pair</div>
            </div>
          </div>
          
          <div className="flex items-center gap-1 mb-4">
            {renderStars(product.rating)}
            <span className="text-xs text-gray-500 ml-1.5">({product.reviews})</span>
          </div>

          <div className="text-xs bg-gray-50 border border-gray-100 rounded-xl p-3 mb-5 space-y-1">
            {product.tiers.map((tier, idx) => (
              <div key={idx} className="flex justify-between text-[10px]">
                <span className="text-gray-500">{tier.min}-{tier.max || '∞'} pairs</span>
                <span className="font-medium text-gray-700">₹{tier.price}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <button 
              onClick={() => openProduct(product)}
              className="flex-1 py-3 text-sm border border-gray-300 hover:bg-gray-50 rounded-2xl font-medium transition-colors"
            >
              View Details
            </button>
            <button 
              onClick={() => {
                setSelectedProduct(product);
                setQuantity(product.moq);
                setSelectedColor(product.colors[0]);
                setSelectedSize(product.sizes[0]);
                addToCart(product, product.moq, product.colors[0], product.sizes[0]);
              }}
              className="flex-1 py-3 bg-orange-500 hover:bg-orange-600 text-white text-sm rounded-2xl font-semibold transition-all active:scale-[0.985]"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans">
      {/* HEADER */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between px-6 py-5">
            {/* Logo */}
            <div className="flex items-center gap-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-rose-500 rounded-2xl flex items-center justify-center">
                <span className="text-white text-3xl leading-none mt-0.5">👠</span>
              </div>
              <div>
                <div className="font-bold text-3xl tracking-tighter text-gray-900">VELORA</div>
                <div className="text-[10px] text-gray-400 -mt-1.5 font-medium">WHOLESALE</div>
              </div>
            </div>

            {/* Search */}
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search heels, sandals, flats..."
                  className="w-full bg-zinc-100 border border-transparent focus:border-orange-200 pl-12 py-3.5 rounded-3xl text-sm focus:outline-none"
                />
                <Search className="w-5 h-5 text-gray-400 absolute left-5 top-4" />
              </div>
            </div>

            <div className="flex items-center gap-x-8">
              <nav className="hidden md:flex items-center gap-x-8 text-sm font-medium">
                <button onClick={() => {setCurrentPage('home'); setSearchTerm('');}} className={`hover:text-orange-500 transition-colors ${currentPage === 'home' ? 'text-orange-500' : 'text-gray-700'}`}>Home</button>
                <button onClick={() => {setCurrentPage('shop'); setSelectedCategory('All');}} className={`hover:text-orange-500 transition-colors ${currentPage === 'shop' ? 'text-orange-500' : 'text-gray-700'}`}>Shop</button>
                <button onClick={() => setCurrentPage('admin')} className="hover:text-orange-500 transition-colors text-gray-700">Admin</button>
              </nav>

              <div className="flex items-center gap-x-6">
                <button className="text-gray-700 hover:text-gray-900">
                  <User className="w-5 h-5" />
                </button>
                
                <button 
                  onClick={() => setShowCart(true)}
                  className="relative text-gray-700 hover:text-gray-900"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {cart.length > 0 && (
                    <div className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white text-[10px] font-mono w-5 h-5 flex items-center justify-center rounded-full ring-2 ring-white">
                      {cart.length}
                    </div>
                  )}
                </button>

                <button 
                  onClick={() => handleWhatsAppOrder()}
                  className="hidden md:flex items-center gap-x-2 bg-emerald-600 hover:bg-emerald-700 transition-colors text-white text-sm font-semibold px-6 py-2.5 rounded-3xl"
                >
                  <Phone className="w-4 h-4" /> WhatsApp
                </button>

                <button 
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="md:hidden"
                >
                  <Menu className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-white px-6 py-6 space-y-6">
            <button onClick={() => {setCurrentPage('home'); setIsMobileMenuOpen(false);}} className="block w-full text-left py-2 font-medium">Home</button>
            <button onClick={() => {setCurrentPage('shop'); setIsMobileMenuOpen(false);}} className="block w-full text-left py-2 font-medium">Shop All</button>
            <button onClick={() => {setCurrentPage('admin'); setIsMobileMenuOpen(false);}} className="block w-full text-left py-2 font-medium">Admin Panel</button>
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main>
        {currentPage === 'home' && (
          <>
            {/* HERO SLIDER */}
            <div className="relative h-[560px] overflow-hidden">
              {heroSlides.map((slide, index) => (
                <div 
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ${index === heroSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                  style={{ backgroundImage: `url(${slide.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
                  
                  <div className="absolute inset-0 flex items-center">
                    <div className="max-w-3xl px-8 md:pl-20 text-white">
                      <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-5 py-2 rounded-3xl text-xs tracking-[2px] mb-6">BULK • WHOLESALE • INDIA</div>
                      <h1 className="text-6xl md:text-7xl font-semibold tracking-tighter leading-none mb-6">{slide.title}</h1>
                      <p className="text-2xl text-white/90 max-w-md mb-10">{slide.subtitle}</p>
                      
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={() => setCurrentPage('shop')}
                          className="bg-white text-gray-900 px-10 py-4 rounded-3xl font-semibold flex items-center gap-x-3 hover:bg-amber-200 active:scale-95 transition-all"
                        >
                          {slide.cta} <span className="text-xl">→</span>
                        </button>
                        <div onClick={() => handleWhatsAppOrder()} className="flex items-center justify-center w-14 h-14 bg-white/10 hover:bg-white/30 backdrop-blur border border-white/40 rounded-3xl cursor-pointer transition-all">
                          <Phone className="w-6 h-6" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Slider Controls */}
              <div className="absolute bottom-12 left-12 flex gap-3 z-10">
                {heroSlides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setHeroSlide(idx)}
                    className={`w-3 h-3 rounded-full transition-all ${heroSlide === idx ? 'bg-white scale-125' : 'bg-white/40'}`}
                  />
                ))}
              </div>
            </div>

            {/* TRUST BAR */}
            <div className="bg-white py-5 border-b">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 md:grid-cols-6 gap-8 text-center text-xs">
                <div className="flex items-center justify-center gap-3">
                  <Truck className="text-emerald-500" /> <span className="font-medium">Free Shipping over ₹50,000</span>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <Shield className="text-emerald-500" /> <span className="font-medium">Secure Payments</span>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <Award className="text-emerald-500" /> <span className="font-medium">GST Invoices</span>
                </div>
                <div className="flex items-center justify-center gap-3 col-span-3 md:col-span-1">
                  <div className="text-orange-500 font-mono text-xl font-bold tracking-tighter">5000+</div>
                  <div className="text-left text-xs leading-none">Products<br />in catalog</div>
                </div>
              </div>
            </div>

            {/* CATEGORIES */}
            <div className="max-w-7xl mx-auto px-6 py-16">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <div className="uppercase text-orange-500 text-xs tracking-[1px] font-semibold">CATEGORIES</div>
                  <h2 className="text-4xl font-semibold tracking-tight">Shop by Style</h2>
                </div>
                <button onClick={() => setCurrentPage('shop')} className="text-sm flex items-center gap-2 hover:text-orange-500">All Products <span>→</span></button>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {['Heels', 'Sandals', 'Flats', 'Slippers', 'Ethnic', 'Combo Packs'].map((cat, index) => (
                  <div 
                    key={index}
                    onClick={() => {
                      setSelectedCategory(cat === 'Combo Packs' ? 'All' : cat);
                      setCurrentPage('shop');
                    }}
                    className="group bg-white rounded-3xl overflow-hidden border border-transparent hover:border-orange-200 cursor-pointer transition-all hover:-translate-y-1 shadow-sm"
                  >
                    <div className="h-52 bg-zinc-100 flex items-center justify-center text-7xl group-hover:scale-110 transition-transform">
                      {cat === 'Heels' && '👠'}
                      {cat === 'Sandals' && '🥿'}
                      {cat === 'Flats' && '👟'}
                      {cat === 'Slippers' && '🩴'}
                      {cat === 'Ethnic' && '🪭'}
                      {cat === 'Combo Packs' && '📦'}
                    </div>
                    <div className="p-6 text-center">
                      <div className="font-semibold text-xl">{cat}</div>
                      <div className="text-xs text-gray-500">Bulk from ₹49</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FEATURED PRODUCTS */}
            <div className="bg-white py-16">
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-baseline mb-8">
                  <div>
                    <div className="text-orange-500 text-xs font-bold tracking-widest">THIS WEEK'S FAVORITES</div>
                    <h3 className="text-4xl font-semibold tracking-tighter">Featured Bulk Deals</h3>
                  </div>
                  <button onClick={() => setCurrentPage('shop')} className="flex items-center gap-x-3 group text-sm font-medium">
                    SEE ALL 
                    <div className="w-8 h-8 rounded-2xl border flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">→</div>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {products.slice(0, 4).map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            </div>

            {/* MIN ORDER BANNER */}
            <div className="bg-gradient-to-r from-orange-500 to-rose-500 py-8 text-white">
              <div className="max-w-4xl mx-auto text-center px-6">
                <div className="inline-flex items-center gap-x-4 bg-white/20 rounded-3xl px-7 py-2 mb-6">
                  <div className="px-4 py-1 bg-white text-orange-600 text-xs font-bold rounded-3xl">NEW</div>
                  <span className="font-medium">Minimum order quantity only 50 pairs</span>
                </div>
                <h2 className="text-4xl font-semibold tracking-tight mb-3">Ready to scale your retail business?</h2>
                <p className="text-lg opacity-90 max-w-xs mx-auto">Join 1200+ retailers across India getting the best deals on ladies footwear</p>
              </div>
            </div>

            {/* TESTIMONIALS / MORE DEALS */}
            <div className="max-w-7xl mx-auto px-6 py-20">
              <h2 className="text-center text-3xl font-semibold mb-12">What our retailers say</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { quote: "The quality of the heels is unmatched for the price. My customers keep coming back.", from: "Ritu Sharma, Delhi" },
                  { quote: "Fast delivery and very responsive team. The sandals sell like hot cakes!", from: "Preeti Agarwal, Mumbai" },
                  { quote: "The ethnic juttis collection is beautiful. Very good margins.", from: "Meena Patel, Ahmedabad" }
                ].map((t, i) => (
                  <div key={i} className="bg-white p-8 rounded-3xl border">
                    <div className="text-7xl text-orange-200 -mt-6 mb-3">“</div>
                    <p className="text-lg leading-snug mb-8">{t.quote}</p>
                    <div className="flex items-center gap-x-3">
                      <div className="w-9 h-9 bg-zinc-200 rounded-full"></div>
                      <div>
                        <div className="font-medium text-sm">{t.from.split(',')[0]}</div>
                        <div className="text-xs text-gray-400">{t.from.split(',')[1]}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {currentPage === 'shop' && (
          <div className="max-w-7xl mx-auto px-5 pt-8 pb-12">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl font-semibold tracking-tighter">All Footwear</h1>
              <div className="flex items-center gap-x-3">
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-white border border-gray-200 text-sm rounded-2xl px-5 py-3"
                >
                  <option value="rating">Sort by Popularity</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            <div className="flex gap-8">
              {/* FILTER SIDEBAR */}
              <div className="w-64 hidden lg:block bg-white border border-gray-100 p-6 rounded-3xl h-fit sticky top-24">
                <div className="uppercase text-xs font-semibold tracking-wider mb-6 text-gray-400">FILTERS</div>
                
                <div className="mb-8">
                  <div className="font-medium mb-4">Categories</div>
                  {categories.map(cat => (
                    <div 
                      key={cat} 
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-3 text-sm rounded-2xl mb-1 cursor-pointer transition-all ${selectedCategory === cat ? 'bg-orange-100 text-orange-700 font-medium' : 'hover:bg-zinc-100'}`}
                    >
                      {cat}
                    </div>
                  ))}
                </div>

                <div>
                  <div className="font-medium mb-4 flex items-center justify-between">
                    <span>Stock Status</span>
                    <label className="relative inline-flex cursor-pointer">
                      <input type="checkbox" checked={filterStock} onChange={() => setFilterStock(!filterStock)} className="sr-only peer" />
                      <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-orange-300 rounded-full peer peer-checked:bg-emerald-500"></div>
                      <div className="absolute left-0.5 top-0.5 bg-white w-4 h-4 rounded-full transition-all peer-checked:translate-x-4"></div>
                    </label>
                  </div>
                  <div className="text-xs text-gray-500">Only show items in stock</div>
                </div>

                <div className="h-px bg-gray-100 my-8"></div>

                <button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
                    setFilterStock(false);
                  }}
                  className="w-full py-4 text-sm border border-gray-300 rounded-3xl hover:bg-gray-100"
                >
                  Clear Filters
                </button>
              </div>

              {/* PRODUCTS GRID */}
              <div className="flex-1">
                <div className="mb-4 text-sm text-gray-500">
                  {filteredProducts.length} products • Min. order 50 pairs
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                
                {filteredProducts.length === 0 && (
                  <div className="text-center py-20">
                    <div className="mx-auto w-16 h-16 bg-orange-100 text-orange-400 rounded-3xl flex items-center justify-center text-4xl mb-6">🔎</div>
                    <div className="font-medium">No products found</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {currentPage === 'product' && selectedProduct && (
          <div className="max-w-7xl mx-auto px-6 py-12">
            <button 
              onClick={() => setCurrentPage('shop')}
              className="flex items-center gap-x-2 text-sm mb-8 hover:text-orange-500"
            >
              ← Back to Shop
            </button>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* IMAGE GALLERY */}
              <div className="lg:col-span-7">
                <div className="rounded-3xl overflow-hidden border bg-white shadow">
                  <img 
                    src={selectedProduct.images[activeImageIndex]} 
                    alt={selectedProduct.name}
                    className="w-full aspect-square object-cover" 
                  />
                </div>
                
                <div className="flex gap-4 mt-6">
                  {selectedProduct.images.map((img, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setActiveImageIndex(idx)}
                      className={`rounded-2xl overflow-hidden border-2 transition-all ${activeImageIndex === idx ? 'border-orange-500' : 'border-transparent'}`}
                    >
                      <img src={img} alt="" className="w-24 h-24 object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* DETAILS */}
              <div className="lg:col-span-5">
                <div className="flex gap-x-3">
                  <div className="uppercase text-xs bg-teal-100 text-teal-700 px-4 py-2 rounded-3xl font-medium tracking-widest">NEW ARRIVAL</div>
                  {selectedProduct.stock > 200 && <div className="uppercase text-xs bg-emerald-100 text-emerald-700 px-4 py-2 rounded-3xl font-medium tracking-widest">IN STOCK</div>}
                </div>
                
                <h1 className="text-4xl font-semibold mt-5 leading-none tracking-tighter">{selectedProduct.name}</h1>
                
                <div className="flex items-center gap-x-4 mt-4">
                  <div className="flex">{renderStars(selectedProduct.rating)}</div>
                  <div className="text-sm text-gray-500">{selectedProduct.reviews} reviews</div>
                </div>

                <div className="mt-8">
                  <div className="flex justify-between items-baseline">
                    <div className="text-xs uppercase tracking-widest text-gray-400">BULK PRICE TIERS</div>
                    <div className="text-xs text-emerald-500">MOQ {selectedProduct.moq} pairs</div>
                  </div>
                  
                  <div className="mt-4 border border-dashed rounded-3xl p-6 space-y-4">
                    {selectedProduct.tiers.map((tier, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <div>
                          <span className="font-mono text-xl font-semibold text-gray-700">{tier.min}</span>
                          <span className="text-gray-400"> — </span>
                          <span className="font-mono text-xl font-semibold text-gray-700">{tier.max || '∞'}</span>
                          <span className="ml-3 text-sm text-gray-500">pairs</span>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-semibold text-orange-600">₹{tier.price}</div>
                          <div className="text-xs -mt-1 text-gray-400">per pair</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div className="mt-8">
                  <div className="text-xs uppercase font-medium text-gray-500 mb-3">QUANTITY (PAIRS)</div>
                  <div className="flex items-center border border-gray-200 bg-white rounded-3xl px-2">
                    <button onClick={() => setQuantity(Math.max(selectedProduct.moq, quantity - 25))} className="w-12 h-12 flex items-center justify-center text-xl active:bg-gray-100 rounded-3xl">-</button>
                    <input 
                      type="text" 
                      value={quantity} 
                      onChange={(e) => setQuantity(Math.max(selectedProduct.moq, parseInt(e.target.value) || selectedProduct.moq))} 
                      className="flex-1 text-center font-mono text-4xl font-semibold focus:outline-none bg-transparent py-5" 
                    />
                    <button onClick={() => setQuantity(quantity + 25)} className="w-12 h-12 flex items-center justify-center text-xl active:bg-gray-100 rounded-3xl">+</button>
                  </div>
                  <div className="text-xs mt-2 text-gray-400">Total: <span className="font-semibold text-gray-700">₹{(getPriceForQuantity(selectedProduct.tiers, quantity) * quantity).toLocaleString('en-IN')}</span></div>
                </div>

                {/* Color */}
                <div className="mt-8">
                  <div className="text-xs uppercase font-medium text-gray-500 mb-3">COLOR</div>
                  <div className="flex gap-3">
                    {selectedProduct.colors.map((colorOption, index) => (
                      <button 
                        key={index}
                        onClick={() => setSelectedColor(colorOption)}
                        className={`px-6 py-3 text-sm border-2 transition-all rounded-2xl ${selectedColor === colorOption ? 'border-orange-400 bg-orange-50' : 'border-gray-200'}`}
                      >
                        {colorOption}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size */}
                <div className="mt-8">
                  <div className="text-xs uppercase font-medium text-gray-500 mb-3">SIZE SET</div>
                  <div className="inline-flex border border-gray-200 bg-white rounded-3xl px-7 py-4 text-lg font-medium">
                    {selectedProduct.sizes[0]}
                  </div>
                </div>

                <div className="mt-12 flex flex-col gap-y-4">
                  <button 
                    onClick={() => addToCart(selectedProduct, quantity, selectedColor, selectedProduct.sizes[0])}
                    className="h-16 bg-gradient-to-r from-orange-500 to-amber-500 hover:brightness-110 transition-all text-white text-xl font-semibold rounded-3xl flex items-center justify-center gap-x-3 shadow-inner active:scale-[0.985]"
                  >
                    ADD TO CART — ₹{getPriceForQuantity(selectedProduct.tiers, quantity) * quantity}
                  </button>
                  
                  <button 
                    onClick={() => handleWhatsAppOrder(selectedProduct, quantity)}
                    className="h-16 border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 transition-all font-semibold rounded-3xl flex items-center justify-center gap-x-2 text-lg"
                  >
                    <Phone className="inline" /> ORDER VIA WHATSAPP
                  </button>
                </div>

                <div className="mt-10 text-xs leading-relaxed text-gray-500">
                  {selectedProduct.description}<br /><br />
                  Material: {selectedProduct.material}<br />
                  Best for: {selectedProduct.occasion}
                </div>
              </div>
            </div>
          </div>
        )}

        {currentPage === 'cart' && (
          <div className="max-w-4xl mx-auto px-6 py-12">
            <h1 className="text-4xl font-semibold mb-2">Your Cart</h1>
            <p className="text-gray-500">Review your bulk order before checkout</p>
            
            {cart.length === 0 ? (
              <div className="bg-white mt-8 py-20 rounded-3xl text-center">
                <ShoppingCart className="mx-auto text-gray-300 w-20 h-20 mb-6" />
                <div className="text-2xl font-medium text-gray-300">Cart is empty</div>
                <button onClick={() => setCurrentPage('shop')} className="mt-6 text-orange-500 underline">Browse products</button>
              </div>
            ) : (
              <div className="mt-8">
                {cart.map((item, index) => {
                  const prod = getProductById(item.productId);
                  if (!prod) return null;
                  
                  return (
                    <div key={index} className="bg-white mb-5 rounded-3xl p-6 flex gap-6">
                      <img src={prod.image} className="w-28 h-28 object-cover rounded-2xl" alt="" />
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <div>
                            <div className="font-semibold">{prod.name}</div>
                            <div className="text-xs text-gray-500 mt-px">{item.selectedColor} • {item.selectedSize}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-mono">₹{item.price}</div>
                            <div className="text-xs text-gray-400">per pair</div>
                          </div>
                        </div>
                        
                        <div className="mt-6 flex justify-between items-end">
                          <div className="flex items-center border rounded-3xl">
                            <button onClick={() => updateCartQuantity(index, item.quantity - 25)} className="px-4 py-2 text-xl">-</button>
                            <div className="px-6 font-semibold text-lg tabular-nums">{item.quantity}</div>
                            <button onClick={() => updateCartQuantity(index, item.quantity + 25)} className="px-4 py-2 text-xl">+</button>
                          </div>
                          
                          <div className="text-right">
                            <div className="font-semibold text-xl">₹{(item.price * item.quantity).toLocaleString('en-IN')}</div>
                            <button onClick={() => removeFromCart(index)} className="text-xs text-red-500 mt-2">Remove</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}

                <div className="bg-white border border-gray-100 rounded-3xl p-8 mt-6">
                  <div className="flex justify-between py-4 border-b text-sm">
                    <div>Subtotal ({cart.length} items)</div>
                    <div>₹{totals.subtotal}</div>
                  </div>
                  <div className="flex justify-between py-4 border-b text-sm">
                    <div>GST (18%)</div>
                    <div>₹{totals.gst.toFixed(0)}</div>
                  </div>
                  <div className="flex justify-between py-6 text-xl font-semibold">
                    <div>Total</div>
                    <div>₹{totals.total.toFixed(0)}</div>
                  </div>
                  
                  <div className="text-xs bg-emerald-50 border border-emerald-200 text-emerald-700 p-4 rounded-2xl mb-8">
                    You save ₹{(totals.subtotal * 0.15).toFixed(0)} on this bulk order compared to retail price
                  </div>
                  
                  <div className="flex flex-col gap-y-4">
                    <button 
                      onClick={() => setCurrentPage('checkout')}
                      className="py-6 bg-orange-500 text-white font-semibold text-xl rounded-3xl"
                    >
                      PROCEED TO CHECKOUT
                    </button>
                    <button 
                      onClick={() => handleWhatsAppOrder()}
                      className="py-6 border-2 border-emerald-600 text-emerald-700 font-medium rounded-3xl flex items-center justify-center gap-x-3"
                    >
                      SEND ORDER VIA WHATSAPP
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {currentPage === 'checkout' && (
          <div className="max-w-2xl mx-auto px-6 pt-12 pb-20">
            <h2 className="text-4xl font-semibold tracking-tight">Checkout</h2>
            <p className="text-gray-500">Complete your wholesale order</p>
            
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-12">
              <div className="lg:col-span-3 space-y-10">
                <div>
                  <div className="text-xs tracking-widest font-semibold text-gray-400 mb-4">BUSINESS DETAILS</div>
                  <div className="space-y-5">
                    <input type="text" placeholder="Shop / Business Name" className="w-full border border-gray-200 rounded-3xl px-7 py-6 text-lg placeholder:text-gray-400" />
                    <div className="grid grid-cols-2 gap-5">
                      <input type="text" placeholder="Your Name" className="border border-gray-200 rounded-3xl px-7 py-6 text-lg placeholder:text-gray-400" />
                      <input type="tel" placeholder="Mobile Number" className="border border-gray-200 rounded-3xl px-7 py-6 text-lg placeholder:text-gray-400" />
                    </div>
                    <input type="text" placeholder="GST Number (optional)" className="w-full border border-gray-200 rounded-3xl px-7 py-6 text-lg placeholder:text-gray-400" />
                  </div>
                </div>

                <div>
                  <div className="text-xs tracking-widest font-semibold text-gray-400 mb-4">DELIVERY ADDRESS</div>
                  <textarea placeholder="Full Address" rows={4} className="border border-gray-200 w-full rounded-3xl p-7"></textarea>
                  <div className="grid grid-cols-2 gap-5 mt-5">
                    <input type="text" placeholder="City" className="border border-gray-200 rounded-3xl px-7 py-6" />
                    <input type="text" placeholder="Pincode" className="border border-gray-200 rounded-3xl px-7 py-6" />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 bg-white border rounded-3xl p-8 h-fit">
                <div className="text-xs font-semibold mb-6">ORDER SUMMARY</div>
                
                {cart.map((item, idx) => {
                  const p = getProductById(item.productId);
                  return p ? (
                    <div key={idx} className="flex justify-between text-sm mb-4">
                      <div>{p.name} × {item.quantity}</div>
                      <div>₹{(item.price * item.quantity)}</div>
                    </div>
                  ) : null;
                })}

                <div className="border-t pt-6 mt-6 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{totals.subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST @18%</span>
                    <span>₹{totals.gst}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-base pt-4 border-t">
                    <span>Grand Total</span>
                    <span>₹{totals.total}</span>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    alert("Order placed successfully! Our team will contact you shortly.");
                    setCart([]);
                    setCurrentPage('home');
                  }}
                  className="mt-10 w-full py-8 bg-gradient-to-b from-emerald-500 to-teal-600 text-white font-semibold rounded-3xl text-xl shadow-inner"
                >
                  PLACE ORDER
                </button>
                
                <div className="text-center text-xs mt-8 text-gray-400">or</div>
                <button onClick={() => handleWhatsAppOrder()} className="mt-4 text-emerald-600 w-full py-4 border border-emerald-600 rounded-3xl">Send order details on WhatsApp</button>
              </div>
            </div>
          </div>
        )}

        {currentPage === 'admin' && (
          <div className="max-w-6xl mx-auto px-8 py-12">
            <div className="flex justify-between items-center mb-10">
              <div>
                <div className="uppercase text-orange-600 text-xs font-bold">MANAGEMENT</div>
                <h1 className="text-5xl font-bold tracking-tighter">Admin Dashboard</h1>
              </div>
              <button onClick={() => setCurrentPage('shop')} className="px-8 py-4 bg-black text-white rounded-3xl text-sm">Exit Admin</button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Product List */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-8">
                <div className="flex justify-between items-center mb-6">
                  <div className="font-semibold text-xl">Products ({products.length})</div>
                  <button 
                    onClick={() => {
                      const newProduct: Product = {
                        id: Date.now(),
                        name: "New Footwear Style",
                        category: "Heels",
                        image: "https://picsum.photos/id/30/300/300",
                        images: ["https://picsum.photos/id/30/600/600"],
                        moq: 50,
                        tiers: [{min:50,max:99,price:150},{min:100,max:null,price:130}],
                        rating: 4.3,
                        reviews: 12,
                        stock: 200,
                        description: "New arrival.",
                        material: "Leather",
                        colors: ["Black"],
                        sizes: ["3-8 Set"],
                        occasion: "Casual"
                      };
                      setProducts([...products, newProduct]);
                    }}
                    className="text-xs border px-5 py-3.5 rounded-3xl hover:bg-zinc-50"
                  >
                    + Add New Product
                  </button>
                </div>
                
                <div className="max-h-[560px] overflow-auto text-sm">
                  {products.map((product, idx) => (
                    <div key={idx} className="flex items-center py-5 border-b last:border-none gap-6">
                      <img src={product.image} className="w-14 h-14 object-cover rounded-2xl" />
                      <div className="flex-1">
                        <div className="font-medium">{product.name}</div>
                        <div className="text-xs text-gray-400">{product.category} • {product.stock} pairs left</div>
                      </div>
                      <div className="text-right font-mono text-lg">₹{product.tiers[0].price}</div>
                      <button 
                        onClick={() => {
                          if (confirm("Delete this product?")) {
                            setProducts(products.filter((_, i) => i !== idx));
                          }
                        }}
                        className="ml-3 text-xs px-4 py-2 text-red-500 hover:bg-red-50 rounded-2xl"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Quick Stats */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white rounded-3xl p-8">
                  <div className="uppercase text-xs font-semibold mb-2 text-gray-400">Today's Orders</div>
                  <div className="text-7xl font-semibold tabular-nums tracking-tighter text-orange-500">14</div>
                  <div className="text-emerald-500 text-sm">↑ 3 from yesterday</div>
                </div>
                
                <div className="bg-white rounded-3xl p-8">
                  <div className="flex justify-between">
                    <div>
                      <div className="uppercase text-xs font-semibold mb-2 text-gray-400">LOW STOCK</div>
                      <div className="text-6xl font-semibold text-rose-500">3</div>
                    </div>
                    <div className="text-7xl">⚠️</div>
                  </div>
                </div>
                
                <div className="bg-white rounded-3xl p-8 text-xs">
                  <div className="font-semibold mb-6">Recent Orders</div>
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <div>Classic Ballet Flats - 120 pairs</div>
                      <div className="font-medium">₹10,200</div>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>Stiletto Block Heels - 85 pairs</div>
                      <div className="font-medium">₹13,090</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-zinc-950 text-zinc-400 pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-y-16">
          <div>
            <div className="flex items-center gap-x-3 text-white mb-6">
              <div className="w-9 h-9 bg-white rounded-2xl flex items-center justify-center text-xl">👠</div>
              <div className="font-bold text-3xl tracking-[-2px]">VELORA</div>
            </div>
            <div className="text-xs leading-loose">
              Premium ladies footwear<br />wholesale since 2013.<br />Pune, Maharashtra.
            </div>
          </div>
          
          <div>
            <div className="text-white text-sm font-medium mb-6">SHOP</div>
            <div className="space-y-3 text-sm">
              {categories.slice(1).map(c => <div key={c}>{c}</div>)}
            </div>
          </div>
          
          <div>
            <div className="text-white text-sm font-medium mb-6">COMPANY</div>
            <div className="space-y-3 text-sm">
              <div>About Us</div>
              <div>Bulk Inquiry</div>
              <div>Careers</div>
              <div>Contact</div>
            </div>
          </div>
          
          <div>
            <div className="text-white text-sm font-medium mb-6">LEGAL</div>
            <div className="space-y-3 text-sm">
              <div>Privacy Policy</div>
              <div>Terms of Service</div>
              <div>Shipping Policy</div>
              <div>Returns</div>
            </div>
            
            <div className="mt-10">
              <div className="text-xs text-white/70">Connect with us</div>
              <div className="flex gap-x-6 mt-5">
                <div className="w-8 h-8 border border-white/30 hover:border-white/70 rounded-2xl"></div>
                <div className="w-8 h-8 border border-white/30 hover:border-white/70 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-center text-[10px] mt-20 opacity-30">© Velora Wholesale 2025. All rights reserved. Made for demonstration.</div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <button 
        onClick={() => handleWhatsAppOrder()}
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl z-50 text-white"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.485-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.571-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.355l-.14.083-3.107 1.05 1.075-3.166-.093-.15a9.79 9.79 0 01-1.48-5.24c.003-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.986 2.894a9.825 9.825 0 012.893 6.986c-.003 5.45-4.437 9.884-9.887 9.884m8.413-18.297A11.815 11.815 0 0012 0C5.373 0 0 5.373 0 12c0 2.096.54 4.057 1.48 5.74L0 24l6.29-1.65c1.664.91 3.545 1.39 5.51 1.39 6.627 0 12-5.373 12-12 0-3.19-1.24-6.19-3.487-8.437z"/></svg>
      </button>

      {/* CART SLIDEOVER */}
      {showCart && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex justify-end" onClick={() => setShowCart(false)}>
          <div 
            onClick={e => e.stopPropagation()}
            className="bg-white w-full max-w-md h-full shadow-2xl overflow-auto"
          >
            <div className="p-8">
              <div className="flex items-center justify-between">
                <div className="font-semibold text-3xl">Cart</div>
                <button onClick={() => setShowCart(false)}><X /></button>
              </div>
              
              {cart.length > 0 ? (
                <>
                  <div className="mt-10">
                    {cart.map((item, index) => {
                      const prod = products.find(p => p.id === item.productId);
                      return prod ? (
                        <div key={index} className="flex gap-5 mb-8 last:mb-0">
                          <img src={prod.image} alt="" className="w-20 h-20 object-cover rounded-2xl" />
                          <div className="flex-1">
                            <div>{prod.name}</div>
                            <div className="text-xs text-gray-400">Qty: {item.quantity} • {item.selectedColor}</div>
                            <div className="font-semibold mt-3">₹{item.price * item.quantity}</div>
                          </div>
                          <button onClick={() => removeFromCart(index)} className="text-xs self-start text-red-400">×</button>
                        </div>
                      ) : null;
                    })}
                  </div>
                  
                  <div className="border-t pt-8 mt-auto">
                    <div className="flex justify-between text-xl">
                      <div>Total</div>
                      <div>₹{totals.total}</div>
                    </div>
                    <button 
                      onClick={() => {
                        setShowCart(false);
                        setCurrentPage('cart');
                      }}
                      className="mt-6 w-full py-6 text-lg font-semibold bg-black text-white rounded-3xl"
                    >
                      VIEW FULL CART
                    </button>
                  </div>
                </>
              ) : (
                <div className="h-[400px] flex items-center justify-center text-gray-400">Your cart is empty</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
