import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { useAuth } from "./AuthContext";
import * as cartApi from "../api/cartApi";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const refresh = async () => {
    if (!user) {
      setCartItems([]);
      return;
    }
    setLoading(true);
    try {
      const id = user.id ?? user.userId;
      const data = await cartApi.getUserCart(id);
      if (!mounted.current) return;
      setCartItems(data || []);
    } catch (err) {
      console.error("Failed to load cart", err);
    } finally {
      if (mounted.current) setLoading(false);
    }
  };

  useEffect(() => {
    // refresh whenever user changes
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const addItem = async (productId, quantity = 1) => {
    if (!user) throw new Error("Not authenticated");
    const userId = user.id ?? user.userId;
    const tempId = `temp-${Date.now()}`;
    const tempItem = { id: tempId, productId, quantity };
    // optimistic update
    setCartItems((s) => [...s, tempItem]);
    try {
      const server = await cartApi.addToCart(userId, productId, quantity);
      // server may return cart item or full cart; safest is to refresh
      await refresh();
      return server;
    } catch (err) {
      console.error("Add to cart failed", err);
      // rollback optimistic
      setCartItems((s) => s.filter((it) => it.id !== tempId));
      throw err;
    }
  };

  const updateItemQuantity = async (cartId, quantity) => {
    const prev = cartItems;
    setCartItems((s) => s.map((it) => (it.id === cartId ? { ...it, quantity } : it)));
    try {
      await cartApi.updateQuantity(cartId, quantity);
    } catch (err) {
      console.error("Update quantity failed", err);
      setCartItems(prev);
      throw err;
    }
  };

  const removeItem = async (cartId) => {
    const prev = cartItems;
    setCartItems((s) => s.filter((it) => it.id !== cartId));
    try {
      await cartApi.removeItem(cartId);
    } catch (err) {
      console.error("Remove failed", err);
      setCartItems(prev);
      throw err;
    }
  };

  const cartCount = (cartItems || []).reduce((s, it) => s + (it.quantity || 0), 0);

  return (
    <CartContext.Provider value={{ cartItems, loading, refresh, addItem, updateItemQuantity, removeItem, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
