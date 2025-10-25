import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { products } from '../mockData';
import { useCart } from '../context/CartContext';
import { Star, Heart, ShoppingCart, Truck, Shield, RotateCcw } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { toast } from '../hooks/use-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
          <Button onClick={() => navigate('/')} className="bg-[#2874F0] hover:bg-[#1c5bbf]">
            Go to Home
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: 'Added to Cart',
      description: `${product.name} has been added to your cart`,
    });
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  const toggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
      toast({
        title: 'Removed from Wishlist',
        description: `${product.name} has been removed from your wishlist`,
      });
    } else {
      addToWishlist(product);
      toast({
        title: 'Added to Wishlist',
        description: `${product.name} has been added to your wishlist`,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="relative">
              <div className="sticky top-24">
                <div className="bg-gray-50 rounded-lg p-8 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-96 object-contain"
                  />
                </div>
                <div className="flex gap-3 mt-4">
                  <Button
                    onClick={handleAddToCart}
                    className="flex-1 bg-[#FF9F00] hover:bg-[#e08e00] text-white font-bold py-6 text-base"
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    ADD TO CART
                  </Button>
                  <Button
                    onClick={handleBuyNow}
                    className="flex-1 bg-[#FB641B] hover:bg-[#e05a17] text-white font-bold py-6 text-base"
                  >
                    <Truck className="w-5 h-5 mr-2" />
                    BUY NOW
                  </Button>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-2xl font-medium text-gray-900 mb-2">{product.name}</h1>
                  <p className="text-gray-600 mb-3">{product.description}</p>
                </div>
                <button
                  onClick={toggleWishlist}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <Heart
                    className={`w-6 h-6 ${inWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
                  />
                </button>
              </div>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center bg-green-600 text-white px-2 py-1 rounded text-sm font-medium">
                  <span>{product.rating}</span>
                  <Star className="w-3.5 h-3.5 ml-1 fill-white" />
                </div>
                <span className="text-gray-600 font-medium">
                  {product.reviews.toLocaleString()} Ratings & Reviews
                </span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                  <span className="text-xl text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                  <Badge className="bg-green-600 text-white font-bold px-2 py-1">
                    {product.discount}% OFF
                  </Badge>
                </div>
                {product.freeDelivery && (
                  <p className="text-green-600 font-medium">Free Delivery Available</p>
                )}
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="font-semibold text-gray-900 mb-2 block">Quantity</label>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10"
                  >
                    -
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10"
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* Features */}
              <div className="border-t border-gray-200 pt-6 mb-6">
                <h3 className="font-semibold text-gray-900 mb-4 text-lg">Highlights</h3>
                <ul className="space-y-2">
                  {product.specs.map((spec, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-700">
                      <span className="text-gray-400 mt-1">•</span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Services */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-semibold text-gray-900 mb-4 text-lg">Services</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-700">
                    <Truck className="w-5 h-5 text-[#2874F0]" />
                    <span>Free Delivery</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <RotateCcw className="w-5 h-5 text-[#2874F0]" />
                    <span>7 Days Replacement Policy</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <Shield className="w-5 h-5 text-[#2874F0]" />
                    <span>1 Year Warranty</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;