"use client";
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';
import { Trash2, ShoppingBag, Heart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Wishlist() {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (item : any) => {
    addToCart(item.product, item.product.sizes?.[0] || 'M', 1);
    alert('Added to cart!');
  };

  const handleRemoveFromWishlist = (productId: string) => {
    removeFromWishlist(productId);
  };

  const handleClearWishlist = () => {
    clearWishlist();
  };

  if (wishlist.items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Heart size={64} className="mx-auto mb-4 text-gray-400" />
          <h1 className="text-2xl font-bold mb-2">Your wishlist is empty</h1>
          <p className="text-gray-600 mb-6">Save items you love to buy them later</p>
          <Link 
            href="/products" 
            className="bg-black text-white px-6 py-3 rounded-md font-semibold hover:bg-gray-800 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">My Wishlist</h1>
          <button
            onClick={handleClearWishlist}
            className="text-red-500 hover:text-red-700 transition-colors flex items-center space-x-2"
          >
            <Trash2 size={20} />
            <span>Clear Wishlist</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.items.map((item) => (
            <div key={item.product.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
              <Link href={`/products/${item.product.id}`} className="block">
                <div className="p-4">
                  {/* Product Image */}
                  <div className="aspect-square mb-4 bg-gray-100 rounded-lg overflow-hidden relative">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      width={300}
                      height={300}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/api/placeholder/300/300';
                      }}
                    />
                    {/* Remove from wishlist button */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleRemoveFromWishlist(item.product.id);
                      }}
                      className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors"
                    >
                      <Trash2 size={16} className="text-red-500" />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="space-y-2">
                    <h3 className="font-semibold text-gray-900 text-base leading-tight">
                      {item.product.name}
                    </h3>
                    
                    <p className="text-sm text-gray-500">{item.product.category}</p>
                    <p className="text-sm text-gray-600">{item.product.brand}</p>

                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900">
                        EGP {item.product.price.toFixed(2)}
                      </span>
                      {item.product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          EGP {item.product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-gray-400">
                      Added {new Date(item.addedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </Link>
              
              {/* Add to Cart Button */}
              <div className="px-4 pb-4">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleAddToCart(item);
                  }}
                  disabled={!item.product.inStock}
                  className="w-full bg-black hover:bg-gray-800 text-white disabled:bg-gray-300 disabled:cursor-not-allowed rounded-md py-2 text-sm font-medium flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={16} />
                  {item.product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link 
            href="/products"
            className="bg-transparent border border-black text-black px-8 py-3 rounded-md font-semibold hover:bg-black hover:text-white transition-colors inline-block"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
