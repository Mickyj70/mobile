import React, { createContext, useState, useContext, ReactNode } from "react";
import { CartItem, MenuItem } from "../types";

interface CartContextType {
  items: CartItem[];
  restaurantId: number | null;
  addItem: (menuItem: MenuItem, restaurantId: number) => void;
  removeItem: (menuItemId: number) => void;
  updateQuantity: (menuItemId: number, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [restaurantId, setRestaurantId] = useState<number | null>(null);

  const addItem = (menuItem: MenuItem, newRestaurantId: number) => {
    // Check if adding from different restaurant
    if (restaurantId && restaurantId !== newRestaurantId) {
      // Clear cart if switching restaurants
      setItems([]);
      setRestaurantId(newRestaurantId);
    } else if (!restaurantId) {
      setRestaurantId(newRestaurantId);
    }

    setItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.menuItem.id === menuItem.id
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.menuItem.id === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prevItems,
        { menuItem, quantity: 1, restaurantId: newRestaurantId },
      ];
    });
  };

  const removeItem = (menuItemId: number) => {
    setItems((prevItems) => {
      const newItems = prevItems.filter(
        (item) => item.menuItem.id !== menuItemId
      );
      if (newItems.length === 0) {
        setRestaurantId(null);
      }
      return newItems;
    });
  };

  const updateQuantity = (menuItemId: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(menuItemId);
      return;
    }

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.menuItem.id === menuItemId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setRestaurantId(null);
  };

  const getTotal = (): number => {
    return items.reduce(
      (total, item) => total + item.menuItem.price * item.quantity,
      0
    );
  };

  const getItemCount = (): number => {
    return items.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        restaurantId,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getTotal,
        getItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
