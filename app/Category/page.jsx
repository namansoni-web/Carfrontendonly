'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

const categories = [
  { name: 'Car', icon: '🚗', slug: 'car' },
  { name: 'HCV/LCV', icon: '🚛', slug: 'hcv-lcv' },
  { name: 'Construction Equipment’s', icon: '🏗️', slug: 'construction-equipments' },
  { name: 'Tractors', icon: '🚜', slug: 'tractors' },
  { name: 'Bike/2 Wheelers', icon: '🏍️', slug: 'bike-2-wheelers' },
];

export default function CategoryPage() {
  const router = useRouter();

  const handleCategoryClick = (slug) => {
    router.push(`/auction?category=${slug}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <h1 className="text-4xl font-bold text-center text-blue-900 dark:text-blue-300 mb-2">
        Browse Vehicle Categories
      </h1>
      <p className="text-center text-gray-700 dark:text-gray-300 mb-10">
        Select your preferred vehicle category to explore live auctions
      </p>

      {/* Category Cards */}
      <div className="flex flex-wrap justify-center gap-8 mb-16">
        {categories.map((cat) => (
          <div
            key={cat.name}
            onClick={() => handleCategoryClick(cat.slug)}
            className="w-52 h-52 bg-white dark:bg-gray-800 rounded-xl shadow-lg cursor-pointer hover:scale-105 transition-transform flex flex-col items-center justify-center text-blue-900 dark:text-blue-300"
          >
            <div className="text-5xl mb-4">{cat.icon}</div>
            <p className="text-lg font-semibold text-center">{cat.name}</p>
          </div>
        ))}
      </div>

      {/* Extra Content Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-purple-700 dark:text-purple-400 mb-6">
          Why Choose Our Auctions?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm bg-blue-50 dark:bg-gray-700 hover:shadow-md transition">
            <div className="text-4xl mb-3">💰</div>
            <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">Best Prices</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Bid on vehicles at competitive prices and save big on your purchase.
            </p>
          </div>

          <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm bg-blue-50 dark:bg-gray-700 hover:shadow-md transition">
            <div className="text-4xl mb-3">📦</div>
            <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">Wide Variety</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Cars, trucks, tractors, bikes, and more—browse all types of vehicles.
            </p>
          </div>

          <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm bg-blue-50 dark:bg-gray-700 hover:shadow-md transition">
            <div className="text-4xl mb-3">🕒</div>
            <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">24/7 Access</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Explore listings and place bids anytime, from any device.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
