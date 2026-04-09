import React from 'react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const Research: React.FC = () => {
  return (
    <div className="min-h-screen pt-12 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-16 text-center max-w-3xl mx-auto">
        <h1 className="font-display text-5xl md:text-6xl font-black uppercase tracking-tighter mb-6">
          Research & Collection
        </h1>
        <p className="text-gray-500 text-lg">
          Explore our complete collection of meticulously crafted headwear. Each piece is the result of extensive research into materials, fit, and durability.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
