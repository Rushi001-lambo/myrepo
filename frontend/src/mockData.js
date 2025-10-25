export const categories = [
  { id: 1, name: 'Electronics', icon: 'Laptop' },
  { id: 2, name: 'Fashion', icon: 'Shirt' },
  { id: 3, name: 'Home & Furniture', icon: 'Home' },
  { id: 4, name: 'Appliances', icon: 'Tv' },
  { id: 5, name: 'Books', icon: 'BookOpen' },
  { id: 6, name: 'Toys', icon: 'Gift' },
  { id: 7, name: 'Sports', icon: 'Trophy' },
  { id: 8, name: 'Beauty', icon: 'Sparkles' },
];

export const banners = [
  {
    id: 1,
    title: 'Super Value Days',
    subtitle: 'Up to 80% Off',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=400&fit=crop',
    color: '#FFE600'
  },
  {
    id: 2,
    title: 'Electronics Sale',
    subtitle: 'Best Deals on Gadgets',
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1200&h=400&fit=crop',
    color: '#2874F0'
  },
  {
    id: 3,
    title: 'Fashion Fest',
    subtitle: 'Trending Styles',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&h=400&fit=crop',
    color: '#FF3F6C'
  },
];

export const products = [
  {
    id: 1,
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Electronics',
    price: 89999,
    originalPrice: 124999,
    discount: 28,
    rating: 4.5,
    reviews: 12543,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop',
    description: '12GB RAM | 256GB Storage | 200MP Camera',
    specs: ['6.8" Dynamic AMOLED Display', 'Snapdragon 8 Gen 3', '5000mAh Battery', '200MP + 50MP + 12MP + 10MP'],
    inStock: true,
    freeDelivery: true
  },
  {
    id: 2,
    name: 'Apple iPhone 15 Pro',
    category: 'Electronics',
    price: 129900,
    originalPrice: 139900,
    discount: 7,
    rating: 4.7,
    reviews: 8932,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&h=500&fit=crop',
    description: '256GB | Titanium Design | A17 Pro Chip',
    specs: ['6.1" Super Retina XDR', 'A17 Pro Chip', '48MP Main Camera', 'Action Button'],
    inStock: true,
    freeDelivery: true
  },
  {
    id: 3,
    name: 'Sony WH-1000XM5 Headphones',
    category: 'Electronics',
    price: 24990,
    originalPrice: 34990,
    discount: 29,
    rating: 4.6,
    reviews: 5421,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop',
    description: 'Industry Leading Noise Cancellation',
    specs: ['30Hr Battery Life', 'Multipoint Connection', 'Premium Sound Quality', 'Lightweight Design'],
    inStock: true,
    freeDelivery: true
  },
  {
    id: 4,
    name: 'Dell XPS 13 Laptop',
    category: 'Electronics',
    price: 89990,
    originalPrice: 109990,
    discount: 18,
    rating: 4.4,
    reviews: 2156,
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop',
    description: 'Intel Core i7 | 16GB RAM | 512GB SSD',
    specs: ['13.4" FHD+ Display', '12th Gen Intel i7', '16GB DDR5 RAM', '512GB NVMe SSD'],
    inStock: true,
    freeDelivery: true
  },
  {
    id: 5,
    name: 'Nike Air Max 270',
    category: 'Fashion',
    price: 8995,
    originalPrice: 12995,
    discount: 31,
    rating: 4.3,
    reviews: 3287,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
    description: 'Men Running Shoes | Comfortable & Stylish',
    specs: ['Air Max Technology', 'Breathable Mesh', 'Durable Rubber Sole', 'Multiple Colors'],
    inStock: true,
    freeDelivery: false
  },
  {
    id: 6,
    name: 'Levi\'s Men\'s Jeans',
    category: 'Fashion',
    price: 1999,
    originalPrice: 3499,
    discount: 43,
    rating: 4.2,
    reviews: 8765,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop',
    description: 'Regular Fit | Stretchable Denim',
    specs: ['98% Cotton, 2% Elastane', 'Regular Fit', 'Multiple Sizes', 'Machine Washable'],
    inStock: true,
    freeDelivery: false
  },
  {
    id: 7,
    name: 'LG 55" 4K Smart TV',
    category: 'Appliances',
    price: 54990,
    originalPrice: 84990,
    discount: 35,
    rating: 4.5,
    reviews: 1876,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=500&fit=crop',
    description: '4K Ultra HD | WebOS | Magic Remote',
    specs: ['55" 4K Display', 'WebOS Smart TV', 'HDR10 Support', 'Built-in Alexa'],
    inStock: true,
    freeDelivery: true
  },
  {
    id: 8,
    name: 'Wooden Study Table',
    category: 'Home & Furniture',
    price: 6999,
    originalPrice: 12999,
    discount: 46,
    rating: 4.1,
    reviews: 987,
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=500&h=500&fit=crop',
    description: 'Engineered Wood | With Storage Drawer',
    specs: ['Engineered Wood', 'Compact Design', 'Easy Assembly', '1 Year Warranty'],
    inStock: true,
    freeDelivery: true
  },
  {
    id: 9,
    name: 'Kindle Paperwhite',
    category: 'Books',
    price: 10999,
    originalPrice: 13999,
    discount: 21,
    rating: 4.6,
    reviews: 15234,
    image: 'https://images.unsplash.com/photo-1592290007135-c5fb2ba5f2d3?w=500&h=500&fit=crop',
    description: '8GB Storage | Waterproof | Glare-free Display',
    specs: ['6.8" Display', 'Adjustable Warm Light', 'Weeks of Battery', 'IPX8 Waterproof'],
    inStock: true,
    freeDelivery: true
  },
  {
    id: 10,
    name: 'Boat Smartwatch',
    category: 'Electronics',
    price: 2499,
    originalPrice: 6999,
    discount: 64,
    rating: 4.0,
    reviews: 24567,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop',
    description: 'Heart Rate Monitor | 7 Days Battery',
    specs: ['1.69" Display', 'SpO2 Monitor', 'Multiple Sports Modes', 'IP68 Water Resistant'],
    inStock: true,
    freeDelivery: false
  },
  {
    id: 11,
    name: 'Canon EOS R6',
    category: 'Electronics',
    price: 229990,
    originalPrice: 259990,
    discount: 12,
    rating: 4.8,
    reviews: 432,
    image: 'https://images.unsplash.com/photo-1606980707965-74c254465f7e?w=500&h=500&fit=crop',
    description: 'Full Frame Mirrorless | 20MP | 4K60',
    specs: ['20.1MP Sensor', '4K 60fps Video', 'In-Body Stabilization', 'Dual Card Slots'],
    inStock: true,
    freeDelivery: true
  },
  {
    id: 12,
    name: 'Adidas Gym Bag',
    category: 'Sports',
    price: 1299,
    originalPrice: 2499,
    discount: 48,
    rating: 4.2,
    reviews: 5678,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
    description: 'Polyester | Water Resistant | Multiple Pockets',
    specs: ['Water Resistant', 'Adjustable Strap', 'Multiple Compartments', 'Lightweight'],
    inStock: true,
    freeDelivery: false
  },
];

export const deals = [
  {
    id: 1,
    title: 'Top Offers',
    products: [1, 3, 10]
  },
  {
    id: 2,
    title: 'Electronics',
    products: [2, 4, 11]
  },
  {
    id: 3,
    title: 'Fashion',
    products: [5, 6]
  },
];