import { Star } from 'lucide-react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  getPriceForQuantity: (tiers: Product['tiers'], qty: number) => number;
  openProduct: (product: Product) => void;
  addToCart: (product: Product, qty: number, color: string, size: string) => void;
  setSelectedProduct: (product: Product) => void;
  setQuantity: (qty: number) => void;
  setSelectedColor: (color: string) => void;
  setSelectedSize: (size: string) => void;
}

function ProductCard({
  product,
  getPriceForQuantity,
  openProduct,
  addToCart,
  setSelectedProduct,
  setQuantity,
  setSelectedColor,
  setSelectedSize
}: ProductCardProps) {
  const currentPrice = getPriceForQuantity(product.tiers, 50);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? 'text-amber-400 fill-amber-400'
            : 'text-gray-300'
        }`}
      />
    ));
  };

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
            <div className="font-semibold text-lg leading-tight text-gray-900">
              {product.name}
            </div>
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
              <span className="text-gray-500">
                {tier.min}-{tier.max || '∞'} pairs
              </span>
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
}

export default ProductCard;