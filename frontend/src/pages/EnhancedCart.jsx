import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Trash2, Plus, Minus, ShoppingBag, Tag, MapPin, Bookmark } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { toast } from '../hooks/use-toast';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const COUPONS = [
  { code: 'SAVE10', discount: 10, minAmount: 500, description: '10% off on orders above ₹500' },
  { code: 'SAVE20', discount: 20, minAmount: 1000, description: '20% off on orders above ₹1000' },
  { code: 'FLAT100', discount: 100, minAmount: 1500, description: '₹100 off on orders above ₹1500' },
];

const EnhancedCart = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  
  const [savedForLater, setSavedForLater] = useState([]);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponCode, setCouponCode] = useState('');
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [newAddress, setNewAddress] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [showAddressDialog, setShowAddressDialog] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('flipkart_saved_later');
    if (saved) setSavedForLater(JSON.parse(saved));
    
    if (isAuthenticated) {
      fetchAddresses();
    }
  }, [isAuthenticated]);

  const fetchAddresses = async () => {
    try {
      const response = await axios.get(`${API}/addresses`);
      setAddresses(response.data);
      if (response.data.length > 0) {
        setSelectedAddress(response.data[0].id);
      }
    } catch (error) {
      console.error('Error fetching addresses:', error);
    }
  };

  const saveForLater = (item) => {
    const updated = [...savedForLater, item];
    setSavedForLater(updated);
    localStorage.setItem('flipkart_saved_later', JSON.stringify(updated));
    removeFromCart(item.id);
    toast({
      title: 'Saved for Later',
      description: `${item.name} has been moved to saved items`,
    });
  };

  const moveToCart = (item) => {
    setSavedForLater(savedForLater.filter(i => i.id !== item.id));
    localStorage.setItem('flipkart_saved_later', JSON.stringify(savedForLater.filter(i => i.id !== item.id)));
    // Add back to cart logic would go here
    toast({
      title: 'Moved to Cart',
      description: `${item.name} has been moved back to cart`,
    });
  };

  const removeSavedItem = (itemId) => {
    const updated = savedForLater.filter(i => i.id !== itemId);
    setSavedForLater(updated);
    localStorage.setItem('flipkart_saved_later', JSON.stringify(updated));
  };

  const applyCoupon = () => {
    const coupon = COUPONS.find(c => c.code === couponCode.toUpperCase());
    if (!coupon) {
      toast({
        title: 'Invalid Coupon',
        description: 'The coupon code you entered is not valid',
        variant: 'destructive',
      });
      return;
    }
    if (cartTotal < coupon.minAmount) {
      toast({
        title: 'Minimum Amount Not Met',
        description: `Add items worth ₹${coupon.minAmount - cartTotal} more to use this coupon`,
        variant: 'destructive',
      });
      return;
    }
    setAppliedCoupon(coupon);
    toast({
      title: 'Coupon Applied',
      description: `You saved ₹${coupon.discount}!`,
    });
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${API}/addresses`, newAddress);
      setAddresses([...addresses, response.data]);
      setSelectedAddress(response.data.id);
      setShowAddressDialog(false);
      setNewAddress({
        name: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
      });
      toast({
        title: 'Address Added',
        description: 'New address has been saved successfully',
      });
    } catch (error) {
      toast({
        title: 'Failed to Add Address',
        description: error.response?.data?.message || 'Please try again',
        variant: 'destructive',
      });
    }
  };

  const handlePlaceOrder = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/cart' } } });
      return;
    }

    if (!selectedAddress && addresses.length === 0) {
      toast({
        title: 'Address Required',
        description: 'Please add a delivery address',
        variant: 'destructive',
      });
      return;
    }

    try {
      const orderData = {
        items: cartItems,
        total: finalTotal,
        addressId: selectedAddress,
        coupon: appliedCoupon?.code,
      };
      
      await axios.post(`${API}/orders`, orderData);
      
      toast({
        title: 'Order Placed Successfully!',
        description: 'Your order has been confirmed',
      });
      
      clearCart();
      navigate('/profile');
    } catch (error) {
      toast({
        title: 'Order Failed',
        description: error.response?.data?.message || 'Please try again',
        variant: 'destructive',
      });
    }
  };

  if (cartItems.length === 0 && savedForLater.length === 0) {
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
  const discount = appliedCoupon ? (appliedCoupon.discount > 100 ? appliedCoupon.discount : Math.round((cartTotal * appliedCoupon.discount) / 100)) : 0;
  const finalTotal = cartTotal + deliveryCharge - discount;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart ({cartItems.length} items)</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Delivery Address */}
            {isAuthenticated && (
              <div className="bg-white rounded-lg shadow-sm p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Delivery Address
                  </h3>
                  <Dialog open={showAddressDialog} onOpenChange={setShowAddressDialog}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">Add New</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Add Delivery Address</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleAddAddress} className="space-y-4 mt-4">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label htmlFor="name">Name</Label>
                            <Input
                              id="name"
                              value={newAddress.name}
                              onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="phone">Phone</Label>
                            <Input
                              id="phone"
                              value={newAddress.phone}
                              onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                              required
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="address">Address</Label>
                          <Input
                            id="address"
                            value={newAddress.address}
                            onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
                            required
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          <div>
                            <Label htmlFor="city">City</Label>
                            <Input
                              id="city"
                              value={newAddress.city}
                              onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="state">State</Label>
                            <Input
                              id="state"
                              value={newAddress.state}
                              onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="pincode">Pincode</Label>
                            <Input
                              id="pincode"
                              value={newAddress.pincode}
                              onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                              required
                            />
                          </div>
                        </div>
                        <Button type="submit" className="w-full bg-[#2874F0] hover:bg-[#1c5bbf]">
                          Save Address
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
                {addresses.length > 0 ? (
                  <RadioGroup value={selectedAddress} onValueChange={setSelectedAddress}>
                    {addresses.map((addr) => (
                      <div key={addr.id} className="flex items-start gap-3 p-3 border rounded hover:bg-gray-50">
                        <RadioGroupItem value={addr.id} id={addr.id} className="mt-1" />
                        <Label htmlFor={addr.id} className="flex-1 cursor-pointer">
                          <p className="font-medium">{addr.name}</p>
                          <p className="text-sm text-gray-600">{addr.address}</p>
                          <p className="text-sm text-gray-600">{addr.city}, {addr.state} - {addr.pincode}</p>
                          <p className="text-sm text-gray-600">Phone: {addr.phone}</p>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                ) : (
                  <p className="text-gray-500 text-sm">No saved addresses. Please add one to continue.</p>
                )}
              </div>
            )}

            {/* Cart Items */}
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-sm p-5">
                <div className="flex gap-4">
                  <div className="w-28 h-28 bg-gray-50 rounded-lg flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-1">{item.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{item.description}</p>

                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xl font-bold text-gray-900">₹{item.price.toLocaleString()}</span>
                      <span className="text-sm text-gray-400 line-through">₹{item.originalPrice.toLocaleString()}</span>
                      <span className="text-sm text-green-600 font-medium">{item.discount}% off</span>
                    </div>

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
                        onClick={() => saveForLater(item)}
                        className="flex items-center gap-1.5 text-gray-600 hover:text-[#2874F0] transition-colors font-medium"
                      >
                        <Bookmark className="w-4 h-4" />
                        Save for Later
                      </button>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="flex items-center gap-1.5 text-gray-600 hover:text-red-600 transition-colors font-medium"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-lg text-gray-900">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Saved for Later */}
            {savedForLater.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-5">
                <h3 className="font-bold text-lg text-gray-900 mb-4">Saved for Later ({savedForLater.length})</h3>
                <div className="space-y-4">
                  {savedForLater.map((item) => (
                    <div key={item.id} className="flex gap-4 pb-4 border-b last:border-0 last:pb-0">
                      <div className="w-20 h-20 bg-gray-50 rounded flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm text-gray-900 mb-1">{item.name}</h4>
                        <p className="text-lg font-bold text-gray-900">₹{item.price.toLocaleString()}</p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button
                          onClick={() => moveToCart(item)}
                          size="sm"
                          variant="outline"
                          className="text-xs"
                        >
                          Move to Cart
                        </Button>
                        <Button
                          onClick={() => removeSavedItem(item.id)}
                          size="sm"
                          variant="outline"
                          className="text-xs text-red-600 hover:text-red-700"
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Price Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-5 sticky top-24 space-y-4">
              {/* Coupon Section */}
              <div>
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  Apply Coupon
                </h3>
                <div className="flex gap-2 mb-3">
                  <Input
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="text-sm"
                  />
                  <Button
                    onClick={applyCoupon}
                    size="sm"
                    className="bg-[#2874F0] hover:bg-[#1c5bbf]"
                  >
                    Apply
                  </Button>
                </div>
                {appliedCoupon && (
                  <div className="bg-green-50 border border-green-200 rounded p-2 flex items-center justify-between">
                    <span className="text-sm text-green-700 font-medium">{appliedCoupon.code} applied</span>
                    <button onClick={removeCoupon} className="text-red-600 text-sm font-medium">
                      Remove
                    </button>
                  </div>
                )}
                <div className="mt-2 space-y-1">
                  {COUPONS.map((coupon) => (
                    <button
                      key={coupon.code}
                      onClick={() => {
                        setCouponCode(coupon.code);
                        applyCoupon();
                      }}
                      className="w-full text-left p-2 border rounded hover:bg-gray-50 text-xs"
                    >
                      <span className="font-medium text-[#2874F0]">{coupon.code}</span>
                      <p className="text-gray-600">{coupon.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Price Details */}
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-4">PRICE DETAILS</h3>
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
                  {appliedCoupon && (
                    <div className="flex items-center justify-between text-green-600 font-medium">
                      <span>Coupon Discount</span>
                      <span>-₹{discount.toLocaleString()}</span>
                    </div>
                  )}
                </div>

                <Separator className="mb-4" />

                <div className="flex items-center justify-between text-lg font-bold text-gray-900 mb-4">
                  <span>Total Amount</span>
                  <span>₹{finalTotal.toLocaleString()}</span>
                </div>

                {discount > 0 && (
                  <p className="text-green-600 text-sm mb-4">
                    You will save ₹{discount.toLocaleString()} on this order
                  </p>
                )}

                <Button
                  onClick={handlePlaceOrder}
                  className="w-full bg-[#FB641B] hover:bg-[#e05a17] text-white font-bold py-6 text-base"
                >
                  {isAuthenticated ? 'PLACE ORDER' : 'LOGIN TO CONTINUE'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default EnhancedCart;
