import React from 'react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative bg-gray-900 text-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent z-10"></div>
        <div className="relative w-full h-[600px]">
          <Image
            src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&h=600&fit=crop"
            alt="Trucks and Trailers"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Premium Trucks & Trailers
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300">
            Find the perfect vehicle for your business. Quality trucks and trailers at competitive prices.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg">
              Browse Inventory
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white font-bold py-3 px-8 rounded-lg text-lg">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
