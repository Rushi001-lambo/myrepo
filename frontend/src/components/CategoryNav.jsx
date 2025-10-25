import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../mockData';
import { Laptop, Shirt, Home, Tv, BookOpen, Gift, Trophy, Sparkles } from 'lucide-react';

const iconMap = {
  Laptop,
  Shirt,
  Home,
  Tv,
  BookOpen,
  Gift,
  Trophy,
  Sparkles,
};

const CategoryNav = () => {
  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3 overflow-x-auto scrollbar-hide">
          {categories.map((category) => {
            const Icon = iconMap[category.icon];
            return (
              <Link
                key={category.id}
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="flex flex-col items-center min-w-fit px-4 group hover:text-[#2874F0] transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-2 group-hover:bg-[#2874F0] group-hover:text-white transition-all">
                  <Icon className="w-7 h-7" />
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-[#2874F0] whitespace-nowrap">
                  {category.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryNav;