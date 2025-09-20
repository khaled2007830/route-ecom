"use client";
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getProductById } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { ChevronLeft, ChevronRight, Minus, Plus, Star, Heart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function ProductDetails() {
  const params = useParams();
  const productId = params.id as string;
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isExternalProduct, setIsExternalProduct] = useState(false);

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        // First try to get from local products
        const localProduct = getProductById(productId);
        if (localProduct) {
          setProduct(localProduct);
          setIsExternalProduct(false);
        } else {
          // If not found locally, fetch from external API
          const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${productId}`);
          if (response.ok) {
            const { data } = await response.json();
            setProduct(data);
            setIsExternalProduct(true);
            setSelectedSize('M'); // Default size for external products
          }
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p>Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <Link href="/products" className="text-blue-400 hover:underline">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }

    if (isExternalProduct) {
      // Convert external product to internal format for cart
      const convertedProduct = {
        id: product.id,
        name: product.title,
        price: product.price,
        description: product.description,
        images: [product.imageCover, ...product.images],
        sizes: ['XS', 'S', 'M', 'L', 'XL'], // Default sizes for external products
        category: product.category?.name || 'Unknown',
        brand: product.brand?.name || 'Unknown',
        inStock: product.quantity > 0,
      };
      addToCart(convertedProduct, selectedSize, quantity);
    } else {
      addToCart(product, selectedSize, quantity);
    }
    
    alert('Added to cart!');
  };

  const handleWishlistToggle = () => {
    let productToWishlist;
    
    if (isExternalProduct) {
      // Convert external product to internal format for wishlist
      productToWishlist = {
        id: product.id,
        name: product.title,
        price: product.price,
        description: product.description,
        images: [product.imageCover, ...product.images],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        category: product.category?.name || 'Unknown',
        brand: product.brand?.name || 'Unknown',
        inStock: product.quantity > 0,
      };
    } else {
      productToWishlist = product;
    }

    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(productToWishlist);
    }
  };

  const nextImage = () => {
    const images = isExternalProduct ? [product.imageCover, ...product.images] : product.images;
    setCurrentImageIndex((prev) => 
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    const images = isExternalProduct ? [product.imageCover, ...product.images] : product.images;
    setCurrentImageIndex((prev) => 
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <nav className="text-sm text-gray-600">
          <Link href="/" className="hover:text-gray-900">HOME</Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-gray-900">SHOP</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 uppercase">{isExternalProduct ? product.title : product.name}</span>
        </nav>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="relative">
            <div className="relative aspect-square bg-white rounded-lg overflow-hidden shadow-sm border">
              <Image
                src={isExternalProduct ? 
                  (currentImageIndex === 0 ? product.imageCover : product.images[currentImageIndex - 1]) :
                  product.images[currentImageIndex]
                }
                alt={isExternalProduct ? product.title : product.name}
                width={600}
                height={600}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/api/placeholder/600/600';
                }}
              />
              
              {/* Navigation Arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 text-gray-900 p-2 rounded-full hover:bg-white shadow-md transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 text-gray-900 p-2 rounded-full hover:bg-white shadow-md transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Image Indicators */}
              {(isExternalProduct ? [product.imageCover, ...product.images] : product.images).length > 1 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {(isExternalProduct ? [product.imageCover, ...product.images] : product.images).map((_: any, index: number) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full ${
                        index === currentImageIndex ? 'bg-gray-900' : 'bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Brand Logo */}
            <div className="absolute top-4 left-4 bg-gray-900/90 px-3 py-1 rounded">
              <span className="text-white font-bold text-sm">{isExternalProduct ? product.brand.name : product.brand}</span>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">{isExternalProduct ? product.title : product.name}</h1>
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-red-500">
                  EGP{product.price.toFixed(2)}
                </span>
                {!isExternalProduct && product.originalPrice && (
                  <span className="text-xl text-gray-400 line-through">
                    EGP{product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            {/* Size Selection */}
            {!isExternalProduct && product.sizes && (
              <div>
                <h3 className="text-lg font-semibold mb-3 text-gray-900">Size:</h3>
                <div className="flex space-x-3">
                  {product.sizes.map((size: string) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded transition-colors ${
                        selectedSize === size
                          ? 'border-gray-900 bg-gray-900 text-white'
                          : 'border-gray-300 hover:border-gray-900 text-gray-900'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* External Product Info */}
            {isExternalProduct && (
              <div className="space-y-4">
                <div>
                  <span className="text-gray-600">Category:</span>
                  <span className="ml-2 text-gray-900">{product.category.name}</span>
                </div>
                <div>
                  <span className="text-gray-600">Brand:</span>
                  <span className="ml-2 text-gray-900">{product.brand.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-gray-900">{product.ratingsAverage}</span>
                  <span className="text-gray-600">({product.ratingsQuantity} reviews)</span>
                </div>
                <div>
                  <span className="text-gray-600">Availability:</span>
                  <span className={`ml-2 ${product.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {product.quantity > 0 ? `In Stock (${product.quantity} available)` : 'Out of Stock'}
                  </span>
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-gray-900">Quantity:</h3>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 border border-gray-300 rounded hover:border-gray-900 transition-colors text-gray-900"
                >
                  <Minus size={16} />
                </button>
                <span className="text-xl font-semibold w-12 text-center text-gray-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 border border-gray-300 rounded hover:border-gray-900 transition-colors text-gray-900"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
                className="w-full bg-gray-900 text-white font-semibold py-4 rounded-md hover:bg-gray-800 transition-colors text-lg"
              >
                Add to Cart
              </button>
              
              <button
                onClick={handleWishlistToggle}
                className={`w-full border-2 font-semibold py-4 rounded-md transition-colors text-lg flex items-center justify-center gap-2 ${
                  isInWishlist(product.id) 
                    ? 'border-red-500 text-red-500 hover:bg-red-500 hover:text-white' 
                    : 'border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
                }`}
              >
                <Heart 
                  size={20} 
                  className={isInWishlist(product.id) ? 'fill-current' : ''} 
                />
                {isInWishlist(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </button>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-gray-900">Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Product Details */}
            {!isExternalProduct && (
              <div className="border-t border-gray-200 pt-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Category:</span>
                    <span className="ml-2 text-gray-900">{product.category}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Brand:</span>
                    <span className="ml-2 text-gray-900">{product.brand}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Availability:</span>
                    <span className={`ml-2 ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
