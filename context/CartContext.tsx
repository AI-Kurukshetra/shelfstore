"use client";

import { createContext, useContext, useEffect, useState } from "react";

type CartItem = {
  id: string | number;
  name: string;
  price: number;
  image: string;
  image_url?: string;
  quantity: number;
};

type CartProduct = {
  id: CartItem["id"];
  name: string;
  price: number;
  image?: string;
  image_url?: string | null;
};

type CartContextType = {
  cartItems: CartItem[];
  addToCart: (product: CartProduct) => void;
  removeFromCart: (id: CartItem["id"]) => void;
  increaseQuantity: (id: CartItem["id"]) => void;
  decreaseQuantity: (id: CartItem["id"]) => void;
  clearCart: () => void;
};

const CART_STORAGE_KEY = "shelfstore-cart";

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!storedCart) {
      return;
    }

    try {
      const parsedCart = JSON.parse(storedCart) as CartItem[];
      if (Array.isArray(parsedCart)) {
        setCartItems(parsedCart);
      }
    } catch {
      localStorage.removeItem(CART_STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product: CartProduct) => {
    const normalizedImage = product.image ?? product.image_url ?? "";
    const normalizedImageUrl = product.image_url ?? normalizedImage;

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [
        ...prevItems,
        { id: product.id, name: product.name, price: product.price, image: normalizedImage, image_url: normalizedImageUrl, quantity: 1 }
      ];
    });
  };

  const removeFromCart = (id: CartItem["id"]) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const increaseQuantity = (id: CartItem["id"]) => {
    setCartItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    );
  };

  const decreaseQuantity = (id: CartItem["id"]) => {
    setCartItems((prevItems) =>
      prevItems.flatMap((item) => {
        if (item.id !== id) {
          return item;
        }

        if (item.quantity <= 1) {
          return [];
        }

        return { ...item, quantity: item.quantity - 1 };
      })
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
