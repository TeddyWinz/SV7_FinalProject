import { Product } from '../../models/product.model';

export const HOME_FEATURED_PRODUCTS: Product[] = [
  {
    id: 101,
    name: 'Apex Pro 15 (2025)',
    category: 'laptops',
    description: '15-inch performance laptop with Intel Core i7, RTX 4060.',
    price: 1599,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80', alt: 'Apex Pro 15 (2025)' }
    ],
    specs: {
      brand: 'Apex',
      processor: 'Intel Core i7-13700H',
      ramGb: 16,
      storage: '1TB SSD',
      gpu: 'NVIDIA RTX 4060 8GB',
      display: '15.6" 165Hz QHD',
      ports: ['USB-C', 'USB-A', 'HDMI', 'SD']
    },
    stock: 12,
    popularityScore: 90,
    createdAt: new Date().toISOString()
  },
  {
    id: 102,
    name: 'Quantum Station X',
    category: 'desktops',
    description: 'Compact desktop with Ryzen 7 and RX 7700 XT.',
    price: 1899,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1200&q=80', alt: 'Quantum Station X' }
    ],
    specs: {
      brand: 'Quantum',
      processor: 'AMD Ryzen 7 7800X',
      ramGb: 32,
      storage: '2TB SSD',
      gpu: 'Radeon RX 7700 XT',
      ports: ['USB-C', 'USB-A', 'DisplayPort', 'HDMI', 'Ethernet']
    },
    stock: 8,
    popularityScore: 75,
    createdAt: new Date().toISOString()
  },
  {
    id: 103,
    name: 'HyperDrive USB-C Hub',
    category: 'accessories',
    description: '7-in-1 hub with 100W PD, HDMI, and SD card reader.',
    price: 89,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=80', alt: 'HyperDrive USB-C Hub' }
    ],
    specs: {
      brand: 'Hyper',
      processor: 'N/A',
      ramGb: 0,
      storage: 'N/A'
    },
    stock: 42,
    popularityScore: 60,
    createdAt: new Date().toISOString()
  },
  {
    id: 104,
    name: 'Apex Ultralight 14',
    category: 'laptops',
    description: '14-inch ultralight with Intel Core Ultra 7, OLED display.',
    price: 1799,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1517331156700-3c241d2b4d83?auto=format&fit=crop&w=1200&q=80', alt: 'Apex Ultralight 14' }
    ],
    specs: {
      brand: 'Apex',
      processor: 'Intel Core Ultra 7',
      ramGb: 32,
      storage: '1TB SSD',
      display: '14" 120Hz OLED'
    },
    stock: 15,
    popularityScore: 85,
    createdAt: new Date().toISOString()
  }
];

export const HOME_NEW_ARRIVALS: Product[] = [
  {
    id: 105,
    name: 'Nebula Air 13',
    category: 'laptops',
    description: 'Ultra-portable 13" laptop with long battery life.',
    price: 1299,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1517059224940-d4af9eec41e5?auto=format&fit=crop&w=1200&q=80', alt: 'Nebula Air 13' }
    ],
    specs: {
      brand: 'Nebula',
      processor: 'Intel Core i5',
      ramGb: 16,
      storage: '512GB SSD',
      display: '13.3" 60Hz FHD'
    },
    stock: 20,
    popularityScore: 55,
    createdAt: new Date().toISOString()
  },
  {
    id: 106,
    name: 'Quantum Tower Pro',
    category: 'desktops',
    description: 'High-performance tower for creators and gamers.',
    price: 2399,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80', alt: 'Quantum Tower Pro' }
    ],
    specs: {
      brand: 'Quantum',
      processor: 'Intel Core i9',
      ramGb: 64,
      storage: '2TB SSD',
      gpu: 'NVIDIA RTX 4080'
    },
    stock: 5,
    popularityScore: 70,
    createdAt: new Date().toISOString()
  },
  {
    id: 107,
    name: 'Apex Wireless Mouse',
    category: 'accessories',
    description: 'Ergonomic wireless mouse with silent clicks.',
    price: 49,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1587825140400-49d6b0d4bbde?auto=format&fit=crop&w=1200&q=80', alt: 'Apex Wireless Mouse' }
    ],
    specs: {
      brand: 'Apex',
      processor: 'N/A',
      ramGb: 0,
      storage: 'N/A'
    },
    stock: 100,
    popularityScore: 40,
    createdAt: new Date().toISOString()
  }
];

export interface HomeBenefit { title: string; description: string; }
export const HOME_BENEFITS: HomeBenefit[] = [
  { title: 'Free Shipping', description: 'On orders over $1000 across the US.' },
  { title: '2-Year Warranty', description: 'Quality guaranteed on all devices.' },
  { title: '24/7 Support', description: 'Real humans ready to help anytime.' }
];

export interface HomeTestimonial { name: string; quote: string; }
export const HOME_TESTIMONIALS: HomeTestimonial[] = [
  { name: 'Jane D.', quote: 'Fantastic build quality and super fast shipping!' },
  { name: 'Mark R.', quote: 'Customer support solved my issue in minutes.' },
  { name: 'Aisha K.', quote: 'My new laptop handles everything I throw at it.' }
];

// Brand logo helpers (placeholder images for demo)
export const HOME_BRAND_LOGOS: Record<string, string> = {
  ASUS: 'https://logos-world.net/wp-content/uploads/2020/07/Asus-Logo.png',
  DELL: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Dell_Logo.png/1200px-Dell_Logo.png',
  ASER: 'https://logos-world.net/wp-content/uploads/2022/11/Acer-Logo.png',
  APPLE: 'https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.jpg'
};


