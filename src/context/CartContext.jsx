import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'aurele-bag';

function loadItems() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadItems);

  // Keep the bag across page reloads.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable (private mode) — bag still works for this visit */
    }
  }, [items]);
  const [isOpen, setIsOpen] = useState(false);

  const addToCart = (product) => {
    setItems((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.finish === product.finish
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.finish === product.finish
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsOpen(true);
  };

  const updateQuantity = (id, finish, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id && item.finish === finish
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id, finish) => {
    setItems((prev) =>
      prev.filter((item) => !(item.id === id && item.finish === finish))
    );
  };

  const clearCart = () => setItems([]);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        setIsOpen,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        totalCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
