"use client";
import { useCart } from '@/contexts/CartContext';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { truncateWords } from '@/lib/text-utils';
import TruncatedText from '@/components/ui/truncated-text';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleQuantityUpdate = async (productId: string, size: string, newQuantity: number) => {
    try {
      setIsLoading(true);
      updateQuantity(productId, size, newQuantity);
    } catch (error) {
      console.error('Error updating quantity:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveItem = async (productId: string, size: string) => {
    try {
      setIsLoading(true);
      removeFromCart(productId, size);
    } catch (error) {
      console.error('Error removing item:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearCart = async () => {
    try {
      setIsLoading(true);
      clearCart();
    } catch (error) {
      console.error('Error clearing cart:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCheckout = () => {
    router.push('/checkout');
  };

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={64} className="mx-auto mb-4 text-gray-400" />
          <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
          <p className="text-gray-600 mb-6">Add some products to get started</p>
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
    <div className="container w-[95%] sm:w-[90%] mx-auto my-6 sm:my-10 px-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold">Shopping Cart</h1>
        <button
          onClick={handleClearCart}
          disabled={isLoading}
          className="text-red-500 hover:text-red-700 transition-colors flex items-center space-x-2 disabled:opacity-50 self-start sm:self-auto"
        >
          <Trash2 size={18} className="sm:w-5 sm:h-5" />
          <span className="text-sm sm:text-base">Clear Cart</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item) => (
            <div
              key={`${item.product.id}-${item.size}`}
              className="border p-3 sm:p-4 rounded-md shadow-lg border-gray-200"
            >
              {/* Mobile Layout */}
              <div className="flex flex-col sm:hidden space-y-3">
                <div className="flex items-start space-x-3">
                  {/* Product Image */}
                  <div className="w-16 h-16 bg-gray-200 rounded-md overflow-hidden flex-shrink-0">
                    <Image
                      src={item.product.images[0] || '/api/placeholder/80/80'}
                      alt={item.product.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/api/placeholder/80/80';
                      }}
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-grow">
                    <h3 className="font-semibold text-base">
                      <TruncatedText 
                        text={item.product.name} 
                        wordLimit={5}
                        className="block"
                      />
                    </h3>
                    <p className="text-gray-600 text-xs">Size: {item.size}</p>
                    <p className="text-gray-600 text-xs line-clamp-1" title={item.product.brand}>Brand: {item.product.brand}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-lg font-bold">
                        {item.product.price} EGP
                      </span>
                      {item.product.originalPrice && (
                        <span className="text-xs text-gray-400 line-through">
                          {item.product.originalPrice} EGP
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => handleRemoveItem(item.product.id, item.size)}
                    disabled={isLoading}
                    className="text-red-500 hover:text-red-700 transition-colors disabled:opacity-50 p-1"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Quantity Controls and Total */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleQuantityUpdate(item.product.id, item.size, item.quantity - 1)}
                      disabled={isLoading}
                      className="p-2 border border-gray-300 rounded hover:border-gray-500 transition-colors disabled:opacity-50"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityUpdate(item.product.id, item.size, item.quantity + 1)}
                      disabled={isLoading}
                      className="p-2 border border-gray-300 rounded hover:border-gray-500 transition-colors disabled:opacity-50"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="font-bold text-lg">
                    {(item.product.price * item.quantity).toFixed(2)} EGP
                  </p>
                </div>
              </div>

              {/* Desktop Layout */}
              <div className="hidden sm:flex items-center space-x-4">
                {/* Product Image */}
                <div className="w-20 h-20 bg-gray-200 rounded-md overflow-hidden flex-shrink-0">
                  <Image
                    src={item.product.images[0] || '/api/placeholder/80/80'}
                    alt={item.product.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/api/placeholder/80/80';
                    }}
                  />
                </div>

                {/* Product Info */}
                <div className="flex-grow">
                  <h3 className="font-semibold text-lg">
                    <TruncatedText 
                      text={item.product.name} 
                      wordLimit={5}
                      className="block"
                    />
                  </h3>
                  <p className="text-gray-600 text-sm">Size: {item.size}</p>
                  <p className="text-gray-600 text-sm line-clamp-1" title={item.product.brand}>Brand: {item.product.brand}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-xl font-bold">
                      {item.product.price} EGP
                    </span>
                    {item.product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">
                        {item.product.originalPrice} EGP
                      </span>
                    )}
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => handleQuantityUpdate(item.product.id, item.size, item.quantity - 1)}
                    disabled={isLoading}
                    className="p-1 border border-gray-300 rounded hover:border-gray-500 transition-colors disabled:opacity-50"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => handleQuantityUpdate(item.product.id, item.size, item.quantity + 1)}
                    disabled={isLoading}
                    className="p-1 border border-gray-300 rounded hover:border-gray-500 transition-colors disabled:opacity-50"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {/* Item Total */}
                <div className="text-right">
                  <p className="font-bold text-lg">
                    {(item.product.price * item.quantity).toFixed(2)} EGP
                  </p>
                  <button
                    onClick={() => handleRemoveItem(item.product.id, item.size)}
                    disabled={isLoading}
                    className="text-red-500 hover:text-red-700 transition-colors mt-2 disabled:opacity-50"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="border p-6 rounded-md shadow-lg border-gray-200 sticky top-4">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span>Items ({cart.itemCount})</span>
                <span>{cart.total.toFixed(2)} EGP</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>{cart.total.toFixed(2)} EGP</span>
                </div>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              disabled={isLoading}
              className="w-full bg-black text-white font-semibold py-3 rounded-md hover:bg-gray-800 transition-colors mb-4 disabled:opacity-50"
            >
              Proceed to Checkout
            </button>

            <Link 
              href="/products"
              className="block w-full text-center border border-gray-300 py-3 rounded-md hover:border-gray-500 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
