"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle, ArrowLeft, ShoppingBag, Package } from 'lucide-react';

export default function CheckoutSuccess() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 text-center">
          {/* Success Icon */}
          <div className="mb-6">
            <CheckCircle className="w-16 h-16 sm:w-20 sm:h-20 text-green-500 mx-auto" />
          </div>

          {/* Success Message */}
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Order Placed Successfully!
          </h1>
          
          <p className="text-gray-600 mb-6 text-sm sm:text-base">
            Thank you for your order! We have received your order and will process it shortly. You will receive a confirmation email with order details.
          </p>

          <div className="bg-gray-100 rounded-md p-4 mb-6">
            <div className="flex items-center space-x-2 mb-2">
              <Package className="w-5 h-5 text-green-500" />
              <span className="font-semibold text-gray-900">Order Status: Confirmed</span>
            </div>
            <p className="text-sm text-gray-600">
              Your order will be prepared and shipped within 1-2 business days.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center w-full sm:w-auto bg-black text-white px-6 py-3 rounded-md font-semibold hover:bg-gray-800 transition-colors"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Continue Shopping
            </Link>
            
            <Link
              href="/home"
              className="inline-flex items-center justify-center w-full sm:w-auto border border-gray-300 text-gray-700 px-6 py-3 rounded-md font-semibold hover:border-gray-500 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </div>

          {/* Additional Info */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              If you have any questions about your order, please contact our customer service.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
