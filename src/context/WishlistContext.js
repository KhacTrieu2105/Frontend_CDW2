import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

const WishlistContext = createContext(null);

function storageKey(user) {
  return `wishlist_${user ? user.userId : 'guest'}`;
}

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const [ids, setIds] = useState([]);

  // Load wishlist riêng theo từng user khi đăng nhập/đăng xuất
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey(user));
      setIds(raw ? JSON.parse(raw) : []);
    } catch {
      setIds([]);
    }
  }, [user]);

  const persist = (next) => {
    setIds(next);
    try {
      localStorage.setItem(storageKey(user), JSON.stringify(next));
    } catch {
      // bỏ qua nếu storage bị chặn
    }
  };

  const isWishlisted = (productId) => ids.includes(productId);

  const toggleWishlist = (productId) => {
    if (ids.includes(productId)) {
      persist(ids.filter((id) => id !== productId));
    } else {
      persist([...ids, productId]);
    }
  };

  return (
    <WishlistContext.Provider value={{ wishlistIds: ids, isWishlisted, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
