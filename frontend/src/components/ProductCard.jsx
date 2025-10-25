import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const ProductCard = ({ product }) => {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useCart();
  const inWishlist = isInWishlist(product.id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <Link to={`/product/${product.id}`}>
      <div className="bg-white rounded-lg border border-gray-200 hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 z-10 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform"
        >
          <Heart
            className={`w-5 h-5 ${inWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
          />
        </button>

        {/* Product Image */}
        <div className="relative h-56 overflow-hidden bg-gray-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-300"
          />
          {product.discount > 0 && (
            <Badge className="absolute top-3 left-3 bg-[#FF3F6C] text-white font-bold px-2 py-1 text-xs">
              {product.discount}% OFF
            </Badge>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          <h3 className="font-medium text-gray-800 text-sm mb-1.5 line-clamp-2 min-h-[2.5rem]">
            {product.name}
          </h3>
          
          <p className="text-xs text-gray-500 mb-2 line-clamp-1">{product.description}</p>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-2">
            <div className="flex items-center bg-green-600 text-white px-1.5 py-0.5 rounded text-xs font-medium">
              <span>{product.rating}</span>
              <Star className="w-3 h-3 ml-0.5 fill-white" />
            </div>
            <span className="text-gray-500 text-xs">({product.reviews.toLocaleString()})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
            <span className="text-sm text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
          </div>

          {product.freeDelivery && (
            <p className="text-green-600 text-xs font-medium">Free Delivery</p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;