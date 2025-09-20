"use client";
import React, { useEffect, useState } from "react";
import getAllCategories from "../../Api/category.api";
import { Icategory } from "../../interface/categories.interface";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FallbackImage from "@/components/ui/fallback-image";
import TestImage from "@/components/ui/test-image";

export default function Categories() {
  const [categories, setCategories] = useState<Icategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getAllCategories();
        console.log('Categories data:', data);
        console.log('First category:', data[0]);
        console.log('First category image URL:', data[0]?.image);
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-6 sm:py-12">
        <div className="container mx-auto px-4">
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading categories...</p>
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
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Shop by Category</h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Discover our wide range of product categories
          </p>
        </div>

        {/* Categories Count */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-sm text-gray-600">
            {categories.length} categories found
          </div>
        </div>

        {/* Categories List */}
        <div className="space-y-4">
          {categories.map((category: Icategory) => (
            <Link
              key={category._id}
              href={`/products?category=${category.name}`}
              className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex items-center"
            >
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 bg-gray-100">
                <FallbackImage
                  src={category.image || '/api/placeholder/300/300'}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex-grow p-4 sm:p-6">
                <h3 className="font-semibold text-lg text-gray-900 mb-2 group-hover:text-black transition-colors line-clamp-2" title={category.name}>
                  {category.name}
                </h3>
                <p className="text-xs text-gray-400 mb-2 break-all line-clamp-1" title={category.image}>
                  {category.image}
                </p>
                <div className="flex items-center text-sm text-gray-500 group-hover:text-gray-700 transition-colors">
                  <span>Shop now</span>
                  <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Debug Section - Remove this after testing */}
        {categories.length > 0 && (
          <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h3 className="font-bold text-yellow-800 mb-4">Debug: Testing Image Loading</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {categories.slice(0, 2).map((category) => (
                <div key={category._id} className="border border-gray-300 rounded p-4">
                  <h4 className="font-semibold mb-2">{category.name}</h4>
                  <TestImage src={category.image} alt={category.name} />
                </div>
              ))}
            </div>
          </div>
        )}

        {categories.length === 0 && !loading && (
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg">No categories found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
