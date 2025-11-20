import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium over-ear wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and professionals.',
    price: 199.99,
    category: 'Electronics',
    subCategory: 'Audio',
    brand: 'AudioPro',
    stock: 50,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        alt: 'Wireless Headphones'
      }
    ],
    featured: true,
    tags: ['wireless', 'bluetooth', 'noise-cancelling', 'headphones'],
    rating: { average: 4.5, count: 128 }
  },
  {
    name: 'Smart Watch Series 5',
    description: 'Advanced fitness tracking smartwatch with heart rate monitor, GPS, water resistance, and 7-day battery life. Stay connected and healthy.',
    price: 299.99,
    category: 'Electronics',
    subCategory: 'Wearables',
    brand: 'TechTime',
    stock: 75,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
        alt: 'Smart Watch'
      }
    ],
    featured: true,
    tags: ['smartwatch', 'fitness', 'gps', 'health'],
    rating: { average: 4.7, count: 245 }
  },
  {
    name: 'Professional DSLR Camera',
    description: '24MP full-frame DSLR camera with 4K video recording, advanced autofocus system, and weather-sealed body. Ideal for professional photographers.',
    price: 1499.99,
    category: 'Electronics',
    subCategory: 'Cameras',
    brand: 'PhotoMaster',
    stock: 20,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500',
        alt: 'DSLR Camera'
      }
    ],
    featured: true,
    tags: ['camera', 'dslr', '4k', 'photography'],
    rating: { average: 4.8, count: 89 }
  },
  {
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and sustainable organic cotton t-shirt. Available in multiple colors. Perfect for everyday wear with a classic fit.',
    price: 29.99,
    category: 'Clothing',
    subCategory: 'Tops',
    brand: 'EcoWear',
    stock: 200,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
        alt: 'Cotton T-Shirt'
      }
    ],
    featured: false,
    tags: ['organic', 'cotton', 't-shirt', 'sustainable'],
    rating: { average: 4.3, count: 312 }
  },
  {
    name: 'Running Shoes Pro',
    description: 'High-performance running shoes with responsive cushioning, breathable mesh upper, and durable rubber outsole. Engineered for speed and comfort.',
    price: 129.99,
    category: 'Sports & Outdoors',
    subCategory: 'Footwear',
    brand: 'RunFast',
    stock: 100,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
        alt: 'Running Shoes'
      }
    ],
    featured: true,
    tags: ['running', 'shoes', 'athletic', 'sports'],
    rating: { average: 4.6, count: 456 }
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Insulated stainless steel water bottle keeps drinks cold for 24 hours or hot for 12 hours. BPA-free, leak-proof design with wide mouth opening.',
    price: 34.99,
    category: 'Sports & Outdoors',
    subCategory: 'Accessories',
    brand: 'HydroLife',
    stock: 150,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
        alt: 'Water Bottle'
      }
    ],
    featured: false,
    tags: ['water bottle', 'insulated', 'stainless steel', 'eco-friendly'],
    rating: { average: 4.4, count: 189 }
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Extra-thick yoga mat with superior cushioning and non-slip surface. Eco-friendly TPE material, comes with carrying strap. Perfect for all yoga styles.',
    price: 49.99,
    category: 'Sports & Outdoors',
    subCategory: 'Fitness',
    brand: 'ZenFit',
    stock: 80,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
        alt: 'Yoga Mat'
      }
    ],
    featured: false,
    tags: ['yoga', 'mat', 'fitness', 'exercise'],
    rating: { average: 4.5, count: 234 }
  },
  {
    name: 'Leather Messenger Bag',
    description: 'Handcrafted genuine leather messenger bag with padded laptop compartment, multiple pockets, and adjustable shoulder strap. Professional and stylish.',
    price: 159.99,
    category: 'Other',
    subCategory: 'Bags',
    brand: 'UrbanCarry',
    stock: 45,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
        alt: 'Messenger Bag'
      }
    ],
    featured: true,
    tags: ['leather', 'bag', 'messenger', 'laptop'],
    rating: { average: 4.7, count: 167 }
  },
  {
    name: 'Portable Bluetooth Speaker',
    description: 'Compact waterproof Bluetooth speaker with 360-degree sound, 12-hour battery life, and built-in microphone. Perfect for outdoor adventures.',
    price: 79.99,
    category: 'Electronics',
    subCategory: 'Audio',
    brand: 'SoundWave',
    stock: 120,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
        alt: 'Bluetooth Speaker'
      }
    ],
    featured: true,
    tags: ['speaker', 'bluetooth', 'portable', 'waterproof'],
    rating: { average: 4.4, count: 278 }
  },
  {
    name: 'Coffee Maker Deluxe',
    description: 'Programmable coffee maker with thermal carafe, brew strength control, and auto shut-off. Makes perfect coffee every time with 12-cup capacity.',
    price: 89.99,
    category: 'Home & Garden',
    subCategory: 'Kitchen',
    brand: 'BrewMaster',
    stock: 60,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
        alt: 'Coffee Maker'
      }
    ],
    featured: false,
    tags: ['coffee', 'maker', 'kitchen', 'appliance'],
    rating: { average: 4.3, count: 145 }
  },
  {
    name: 'LED Desk Lamp',
    description: 'Modern LED desk lamp with adjustable brightness, color temperature control, and USB charging port. Energy-efficient and eye-friendly lighting.',
    price: 45.99,
    category: 'Home & Garden',
    subCategory: 'Lighting',
    brand: 'BrightHome',
    stock: 90,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
        alt: 'Desk Lamp'
      }
    ],
    featured: false,
    tags: ['lamp', 'led', 'desk', 'lighting'],
    rating: { average: 4.2, count: 201 }
  },
  {
    name: 'Gaming Mouse RGB',
    description: 'High-precision gaming mouse with 16,000 DPI sensor, customizable RGB lighting, and programmable buttons. Ergonomic design for extended gaming sessions.',
    price: 69.99,
    category: 'Electronics',
    subCategory: 'Gaming',
    brand: 'GameGear',
    stock: 85,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
        alt: 'Gaming Mouse'
      }
    ],
    featured: true,
    tags: ['gaming', 'mouse', 'rgb', 'computer'],
    rating: { average: 4.6, count: 342 }
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    const products = await Product.insertMany(sampleProducts);
    console.log(`Added ${products.length} sample products`);

    console.log('\nSample products added successfully:');
    products.forEach(p => console.log(`- ${p.name} ($${p.price})`));

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();
