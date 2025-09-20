"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogOut, CheckCircle, ArrowLeft } from 'lucide-react';

export default function Logout() {
  const router = useRouter();

  useEffect(() => {
    // Simulate logout process
    const logoutProcess = async () => {
      try {
        // Clear any stored user data
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        sessionStorage.clear();
        
        // Clear cart and wishlist if needed
        // You can add more cleanup here
        
        // Redirect to home after a short delay
        setTimeout(() => {
          router.push('/home');
        }, 2000);
      } catch (error) {
        console.error('Logout error:', error);
        // Still redirect even if there's an error
        router.push('/home');
      }
    };

    logoutProcess();
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
      <div className="max-w-md w-full mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          {/* Success Icon */}
          <div className="mb-6">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
          </div>

          {/* Logout Message */}
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Logged Out Successfully
          </h1>
          
          <p className="text-gray-600 mb-6">
            You have been logged out of your account. Thank you for shopping with Nova Shop!
          </p>

          {/* Action Buttons */}
          <div className="space-y-4">
            <Link
              href="/home"
              className="inline-flex items-center justify-center w-full bg-black text-white px-6 py-3 rounded-md font-semibold hover:bg-gray-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
            
            <Link
              href="/login"
              className="inline-flex items-center justify-center w-full border border-gray-300 text-gray-700 px-6 py-3 rounded-md font-semibold hover:border-gray-500 transition-colors"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Login Again
            </Link>
          </div>

          {/* Additional Info */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              You will be automatically redirected to the home page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
