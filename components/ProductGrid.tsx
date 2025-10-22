import React from 'react';
import Image from 'next/image';

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Heavy Duty Semi Truck',
    description: 'Powerful and reliable semi truck for long haul transportation',
    price: '$85,000',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&h=300&fit=crop',
    category: 'Trucks',
  },
  {
    id: 2,
    name: 'Flatbed Trailer',
    description: 'Versatile flatbed trailer for various cargo types',
    price: '$25,000',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=400&h=300&fit=crop',
    category: 'Trailers',
  },
  {
    id: 3,
    name: 'Refrigerated Truck',
    description: 'Temperature-controlled transport for perishable goods',
    price: '$95,000',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop',
    category: 'Trucks',
  },
  {
    id: 4,
    name: 'Enclosed Cargo Trailer',
    description: 'Secure enclosed trailer for protected cargo transport',
    price: '$18,000',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=300&fit=crop',
    category: 'Trailers',
  },
  {
    id: 5,
    name: 'Dump Truck',
    description: 'Heavy-duty dump truck for construction and mining',
    price: '$120,000',
    image: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=400&h=300&fit=crop',
    category: 'Trucks',
  },
  {
    id: 6,
    name: 'Lowboy Trailer',
    description: 'Specialized trailer for heavy equipment transportation',
    price: '$35,000',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&h=300&fit=crop',
    category: 'Trailers',
  },
];

export default function ProductGrid() {
  return (
    <section id="products" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Products
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Browse our extensive inventory of quality trucks and trailers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-blue-600 uppercase">
                    {product.category}
                  </span>
                  <span className="text-2xl font-bold text-gray-900">
                    {product.price}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
