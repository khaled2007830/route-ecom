"use client";
import React, { useEffect, useState } from "react";
import getAllBrands from "../../Api/brand.api";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import FallbackImage from "@/components/ui/fallback-image";

interface Brand {
  _id: string;
  name: string;
  image: string;
  slug: string;
}

export default function Brands() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const data = await getAllBrands();
        console.log('Brands data:', data);
        console.log('First brand:', data[0]);
        console.log('First brand image URL:', data[0]?.image);
        setBrands(data);
      } catch (error) {
        console.error('Error fetching brands:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBrands();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-6 sm:py-12">
        <div className="container mx-auto px-4">
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading brands...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Shop by Brand</h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Discover products from your favorite brands
          </p>
        </div>

        {/* Brands Count */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-sm text-gray-600">
            {brands.length} brands found
          </div>
        </div>

        {/* Brands List */}
        <div className="space-y-4">
          {brands.map((brand: Brand) => (
            <Link
              key={brand._id}
              href={`/products?brand=${brand.name}`}
              className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex items-center"
            >
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 bg-gray-100">
                <FallbackImage
                  src={brand.image || '/api/placeholder/300/300'}
                  alt={brand.name}
                  fill
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex-grow p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2 group-hover:text-black transition-colors line-clamp-2" title={brand.name}>
                    {brand.name}
                  </h3>
                  <div className="flex items-center text-yellow-500">
                    <Star size={14} className="fill-current" />
                    <span className="text-xs ml-1">Premium</span>
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-500 group-hover:text-gray-700 transition-colors">
                  <span>Shop now</span>
                  <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {brands.length === 0 && !loading && (
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg">No brands found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
