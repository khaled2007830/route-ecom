"use client";
import React, { useEffect, useState } from "react";
import getAllProducts from "../../Api/product.api";
import { PoductType } from "../../interface/product.interface";
import Image from "next/image";
import { StarIcon, Heart, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { truncateWords } from "@/lib/text-utils";
import TruncatedText from "@/components/ui/truncated-text";

export default function Products() {
  const [dataList, setDataList] = useState<PoductType[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<PoductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const searchParams = useSearchParams();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const products = await getAllProducts();
        setDataList(products);
        setFilteredProducts(products);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter products based on URL parameters
  useEffect(() => {
    const category = searchParams.get('category');
    const brand = searchParams.get('brand');
    
    let filtered = dataList;
    
    if (category) {
      filtered = filtered.filter(product => 
        product.category.name.toLowerCase().includes(category.toLowerCase())
      );
    }
    
    if (brand) {
      filtered = filtered.filter(product => 
        product.brand.name.toLowerCase().includes(brand.toLowerCase())
      );
    }
    
    setFilteredProducts(filtered);
  }, [dataList, searchParams]);

  const handleAddToCart = (product: PoductType) => {

    const convertedProduct = {
      id: product.id,
      name: product.title,
      price: product.price,
      description: product.description,
      images: [product.imageCover, ...product.images],
      sizes: ['M'],
      category: product.category.name,
      brand: product.brand.name,
      inStock: product.quantity > 0,
    };
    
    addToCart(convertedProduct, 'M', 1);
    alert('Added to cart!');
  };

  const handleWishlistToggle = (product: PoductType) => {
    const convertedProduct = {
      id: product.id,
      name: product.title,
      price: product.price,
      description: product.description,
      images: [product.imageCover, ...product.images],
      sizes: ['M'],
      category: product.category.name,
      brand: product.brand.name,
      inStock: product.quantity > 0,
    };

    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(convertedProduct);
    }
  };

  if (loading) {
    return (
      <div className="container w-[90%] mx-auto my-10">
        <div className="text-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-4 sm:py-8">
        {/* Filter Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              {searchParams.get('category') ? `${searchParams.get('category')} Products` : 
               searchParams.get('brand') ? `${searchParams.get('brand')} Products` : 
               'All Products'}
            </h1>
            <p className="text-gray-600 text-sm sm:text-base">
              {filteredProducts.length} products found
            </p>
          </div>
          
          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="sm:hidden flex items-center space-x-2 bg-white px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-50 transition-colors"
          >
            <Filter size={16} />
            <span>Filters</span>
          </button>
        </div>

        {/* Active Filters */}
        {(searchParams.get('category') || searchParams.get('brand')) && (
          <div className="mb-6">
            <div className="flex flex-wrap gap-2">
              {searchParams.get('category') && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-black text-white">
                  Category: {searchParams.get('category')}
                  <Link href="/products" className="ml-2 hover:text-gray-300">
                    <X size={14} />
                  </Link>
                </span>
              )}
              {searchParams.get('brand') && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-black text-white">
                  Brand: {searchParams.get('brand')}
                  <Link href="/products" className="ml-2 hover:text-gray-300">
                    <X size={14} />
                  </Link>
                </span>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product: PoductType) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
              <Link href={`/products/${product.id}`} className="block">
                <div className="p-4">
                  {/* Product Image */}
                  <div className="aspect-square mb-3 sm:mb-4 bg-gray-100 rounded-lg overflow-hidden relative">
                    <Image
                      src={product.imageCover}
                      alt={product.title}
                      width={300}
                      height={300}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/api/placeholder/300/300';
                      }}
                    />
                    {/* Wishlist Heart Button */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleWishlistToggle(product);
                      }}
                      className="absolute top-2 right-2 bg-white rounded-full p-1.5 sm:p-2 shadow-md hover:bg-gray-100 transition-colors"
                    >
                      <Heart 
                        size={14} 
                        className={`${isInWishlist(product.id) ? 'text-red-500 fill-current' : 'text-gray-400'} transition-colors`}
                      />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="space-y-1 sm:space-y-2">
                    <h3 className="font-semibold text-gray-900 text-sm sm:text-base leading-tight">
                      <TruncatedText 
                        text={product.title} 
                        wordLimit={5}
                        className="block"
                      />
                    </h3>
                    
                    <p className="text-xs sm:text-sm text-gray-500 line-clamp-1" title={product.category.name}>
                      {product.category.name}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <StarIcon className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500 fill-current" />
                        <span className="text-xs sm:text-sm text-gray-600">{product.ratingsAverage}</span>
                      </div>
                      <span className="text-sm sm:text-lg font-bold text-gray-900">{product.price} EGP</span>
                    </div>
                  </div>
                </div>
              </Link>
              
              {/* Add to Cart Button */}
              <div className="px-3 sm:px-4 pb-3 sm:pb-4">
                <Button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleAddToCart(product);
                  }}
                  disabled={product.quantity === 0}
                  className="w-full bg-black hover:bg-gray-800 text-white disabled:bg-gray-300 disabled:cursor-not-allowed rounded-md py-2 text-xs sm:text-sm font-medium"
                >
                  {product.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && !loading && (
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg">
              {searchParams.get('category') || searchParams.get('brand') 
                ? 'No products found for the selected filter.' 
                : 'No products found.'}
            </p>
            {(searchParams.get('category') || searchParams.get('brand')) && (
              <Link 
                href="/products" 
                className="mt-4 inline-block bg-black text-white px-6 py-3 rounded-md font-semibold hover:bg-gray-800 transition-colors"
              >
                View All Products
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
