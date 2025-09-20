import { Product } from '@/types/product';

export const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'The Devil Is Real Tee',
    price: 750.00,
    originalPrice: 850.00,
    description: 'The devil is real - Premium quality cotton t-shirt with unique devil graphic design. Comfortable fit and durable print.',
    images: [
      '/api/placeholder/400/500',
      '/api/placeholder/400/500',
      '/api/placeholder/400/500'
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    category: 'T-Shirts',
    brand: 'SWANZI',
    inStock: true,
    featured: true
  },
  {
    id: '2',
    name: 'Urban Street Hoodie',
    price: 1200.00,
    originalPrice: 1400.00,
    description: 'Premium urban hoodie with street-style graphics. Made from high-quality cotton blend for maximum comfort.',
    images: [
      '/api/placeholder/400/500',
      '/api/placeholder/400/500'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'Hoodies',
    brand: 'NOVA',
    inStock: true,
    featured: false
  },
  {
    id: '3',
    name: 'Classic Black Tee',
    price: 650.00,
    description: 'Essential black t-shirt for your wardrobe. Simple, clean design with premium cotton fabric.',
    images: [
      '/api/placeholder/400/500'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    category: 'T-Shirts',
    brand: 'NOVA',
    inStock: true,
    featured: false
  }
];

export const getProductById = (id: string): Product | undefined => {
  return sampleProducts.find(product => product.id === id);
};
