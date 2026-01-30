import React from 'react';
import { ProductCard } from '../components/ui/ProductCard';

const MOCK_PRODUCTS = [
  {
    id: '1',
    title: 'Minimalist Wooden Chair',
    price: 129.00,
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=1000',
    isNew: true,
  },
  {
    id: '2',
    title: 'Ceramic Vase Set',
    price: 45.50,
    image: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&q=80&w=1000',
    originalPrice: 65.00,
    isSale: true,
  },
  {
    id: '3',
    title: 'Cotton Throw Pillow',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: '4',
    title: 'Bamboo Pendant Light',
    price: 89.00,
    image: 'https://images.unsplash.com/photo-1513506003011-3b614491216d?auto=format&fit=crop&q=80&w=1000',
  },
];

export const Home: React.FC = () => {
  return (
    <div className="space-y-8 pb-8">
      {/* Hero / Collections Banner */}
      <section className="px-4 pt-4">
        <div className="rounded-xl overflow-hidden relative aspect-[4/3]">
          <img 
            src="./assets/images/collection-banner.png" 
            alt="Collections" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
            <h2 className="text-white text-3xl font-bold">New Collections</h2>
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-charcoal-100">Trending Now</h2>
          <button className="text-sm font-semibold text-charcoal-50 hover:text-charcoal-100">View All</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {MOCK_PRODUCTS.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      {/* Product Recommendations Banner */}
      <section className="px-4">
        <div className="rounded-xl overflow-hidden relative">
          <img 
            src="./assets/images/product-recs.png" 
            alt="Recommendations" 
            className="w-full h-auto object-cover"
          />
        </div>
      </section>
      
      {/* More Products */}
      <section className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-charcoal-100">Just For You</h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {MOCK_PRODUCTS.slice(0, 2).map((product) => (
            <ProductCard key={`rec-${product.id}`} {...product} />
          ))}
        </div>
      </section>
    </div>
  );
};
