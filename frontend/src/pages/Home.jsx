import React from 'react';
import Header from '../components/Header';
import CategoryNav from '../components/CategoryNav';
import BannerCarousel from '../components/BannerCarousel';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import { products, deals } from '../mockData';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const topDeals = products.filter(p => p.discount >= 30).slice(0, 6);
  const electronics = products.filter(p => p.category === 'Electronics').slice(0, 6);
  const fashion = products.filter(p => p.category === 'Fashion');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CategoryNav />

      {/* Banner Section */}
      <div className="container mx-auto px-4 py-4">
        <BannerCarousel />
      </div>

      {/* Top Deals Section */}
      <section className="container mx-auto px-4 py-6">
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Best Deals on Top Brands</h2>
            <Link
              to="/products"
              className="flex items-center text-[#2874F0] font-medium hover:underline"
            >
              View All
              <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {topDeals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Electronics Section */}
      <section className="container mx-auto px-4 py-6">
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Electronics</h2>
            <Link
              to="/products?category=Electronics"
              className="flex items-center text-[#2874F0] font-medium hover:underline"
            >
              View All
              <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {electronics.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Fashion Section */}
      {fashion.length > 0 && (
        <section className="container mx-auto px-4 py-6">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Fashion</h2>
              <Link
                to="/products?category=Fashion"
                className="flex items-center text-[#2874F0] font-medium hover:underline"
              >
                View All
                <ChevronRight className="w-5 h-5 ml-1" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {fashion.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Promotional Banner */}
      <section className="container mx-auto px-4 py-6">
        <div className="bg-gradient-to-r from-[#2874F0] to-[#1c5bbf] rounded-lg p-12 text-white text-center shadow-lg">
          <h2 className="text-4xl font-bold mb-4">Download Flipkart App</h2>
          <p className="text-lg mb-6">Get exclusive deals and offers on your mobile</p>
          <div className="flex items-center justify-center gap-4">
            <button className="bg-white text-[#2874F0] px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
              Download on App Store
            </button>
            <button className="bg-white text-[#2874F0] px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
              Get it on Google Play
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;