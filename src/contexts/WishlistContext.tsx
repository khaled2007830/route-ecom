"use client";
import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Product } from '@/types/product';

interface WishlistItem {
  product: Product;
  addedAt: Date;
}

interface Wishlist {
  items: WishlistItem[];
  itemCount: number;
}

interface WishlistContextType {
  wishlist: Wishlist;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

type WishlistAction =
  | { type: 'ADD_TO_WISHLIST'; payload: Product }
  | { type: 'REMOVE_FROM_WISHLIST'; payload: string }
  | { type: 'CLEAR_WISHLIST' };

const wishlistReducer = (state: Wishlist, action: WishlistAction): Wishlist => {
  switch (action.type) {
    case 'ADD_TO_WISHLIST': {
      const product = action.payload;
      const existingItemIndex = state.items.findIndex(
        item => item.product.id === product.id
      );

      if (existingItemIndex > -1) {
        // Item already in wishlist, don't add duplicate
        return state;
      }

      const newItems = [...state.items, { product, addedAt: new Date() }];
      return { items: newItems, itemCount: newItems.length };
    }

    case 'REMOVE_FROM_WISHLIST': {
      const productId = action.payload;
      const newItems = state.items.filter(item => item.product.id !== productId);
      return { items: newItems, itemCount: newItems.length };
    }

    case 'CLEAR_WISHLIST':
      return { items: [], itemCount: 0 };

    default:
      return state;
  }
};

const initialWishlist: Wishlist = {
  items: [],
  itemCount: 0,
};

export const WishlistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [wishlist, dispatch] = useReducer(wishlistReducer, initialWishlist);

  const addToWishlist = (product: Product) => {
    dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
  };

  const removeFromWishlist = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: productId });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.items.some(item => item.product.id === productId);
  };

  const clearWishlist = () => {
    dispatch({ type: 'CLEAR_WISHLIST' });
  };

  return (
    <WishlistContext.Provider value={{ 
      wishlist, 
      addToWishlist, 
      removeFromWishlist, 
      isInWishlist, 
      clearWishlist 
    }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
