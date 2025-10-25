import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Separator } from '../components/ui/separator';

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty!</h2>
            <p className="text-gray-500 mb-6">Add items to get started</p>
            <Button
              onClick={() => navigate('/')}
              className="bg-[#2874F0] hover:bg-[#1c5bbf] px-8"
            >
              Shop Now
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const deliveryCharge = cartTotal > 500 ? 0 : 40;
  const finalTotal = cartTotal + deliveryCharge;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart ({cartItems.length} items)</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-sm p-5">
                <div className="flex gap-4">
                  {/* Product Image */}
                  <div className="w-28 h-28 bg-gray-50 rounded-lg flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-1">{item.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{item.description}</p>

                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xl font-bold text-gray-900">₹{item.price.toLocaleString()}</span>
                      <span className="text-sm text-gray-400 line-through">₹{item.originalPrice.toLocaleString()}</span>
                      <span className="text-sm text-green-600 font-medium">{item.discount}% off</span>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-gray-300 rounded">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1.5 hover:bg-gray-100 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 py-1.5 border-x border-gray-300 font-medium min-w-[3rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1.5 hover:bg-gray-100 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="flex items-center gap-1.5 text-gray-600 hover:text-red-600 transition-colors font-medium"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Subtotal */}
                  <div className="text-right">
                    <p className="font-bold text-lg text-gray-900">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Price Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-5 sticky top-24">
              <h3 className="font-bold text-lg text-gray-900 mb-4">PRICE DETAILS</h3>
              <Separator className="mb-4" />

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-gray-700">
                  <span>Price ({cartItems.length} items)</span>
                  <span>₹{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-gray-700">
                  <span>Delivery Charges</span>
                  <span className={deliveryCharge === 0 ? 'text-green-600 font-medium' : ''}>
                    {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                  </span>
                </div>
              </div>

              <Separator className="mb-4" />

              <div className="flex items-center justify-between text-lg font-bold text-gray-900 mb-4">
                <span>Total Amount</span>
                <span>₹{finalTotal.toLocaleString()}</span>
              </div>

              {deliveryCharge === 0 ? (
                <p className="text-green-600 text-sm mb-4">You will save ₹40 on this order</p>
              ) : (
                <p className="text-gray-600 text-sm mb-4">
                  Add items worth ₹{(500 - cartTotal).toLocaleString()} more to get FREE delivery
                </p>
              )}

              <Button
                onClick={() => {
                  alert('Order placed successfully! (This is a demo)');
                  clearCart();
                  navigate('/');
                }}
                className="w-full bg-[#FB641B] hover:bg-[#e05a17] text-white font-bold py-6 text-base"
              >
                PLACE ORDER
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Cart;