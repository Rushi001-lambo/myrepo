import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, ChevronDown, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

const Header = () => {
  const navigate = useNavigate();
  const { cartCount, wishlistItems } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-[#2874F0] sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-2.5">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="flex flex-col">
              <span className="text-white font-bold text-xl italic">Flipkart</span>
              <span className="text-[#FFE600] text-[11px] italic font-medium">Explore <span className="text-white">Plus</span></span>
            </div>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl mx-8">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search for products, brands and more"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white pl-4 pr-12 py-2.5 rounded-sm border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-sm"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-full px-4 bg-white hover:bg-gray-50 rounded-r-sm transition-colors"
              >
                <Search className="w-5 h-5 text-[#2874F0]" />
              </button>
            </div>
          </form>

          {/* Right Side Actions */}
          <div className="flex items-center gap-6">
            {/* Login / User Menu */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="text-white hover:bg-[#1c5bbf] hover:text-white font-medium text-base h-auto py-1.5 px-6"
                  >
                    <User className="w-4 h-4 mr-1.5" />
                    {user?.name?.split(' ')[0] || 'Account'}
                    <ChevronDown className="w-4 h-4 ml-1" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    <User className="w-4 h-4 mr-2" />
                    My Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    My Orders
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                onClick={() => navigate('/login')}
                variant="ghost"
                className="text-white hover:bg-[#1c5bbf] hover:text-white font-medium text-base h-auto py-1.5 px-6"
              >
                <User className="w-4 h-4 mr-1.5" />
                Login
              </Button>
            )}

            {/* Wishlist */}
            <Link to="/wishlist" className="relative group">
              <div className="flex items-center text-white hover:text-[#FFE600] transition-colors">
                <Heart className="w-5 h-5 mr-1.5" />
                <span className="font-medium text-base">Wishlist</span>
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#FFE600] text-[#2874F0] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {wishlistItems.length}
                  </span>
                )}
              </div>
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative group">
              <div className="flex items-center text-white hover:text-[#FFE600] transition-colors">
                <ShoppingCart className="w-5 h-5 mr-1.5" />
                <span className="font-medium text-base">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#FFE600] text-[#2874F0] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;