import React, { createContext, useContext, useState } from 'react';
import { MENU_ITEMS as initialMenu } from '../data';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [menu, setMenu] = useState(initialMenu);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  
  // New State for Toast Notification
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000); // Hide after 3 seconds
  };

  const login = (role) => setUser({ name: "Demo User", role: role });
  const logout = () => setUser(null);

  const addNewMenuItem = (newItem) => {
    setMenu((prev) => [{ ...newItem, id: Date.now() }, ...prev]);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) => 
      prev.map(order => order.id === orderId ? { ...order, status: newStatus } : order)
    );
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
    // Trigger the notification
    showToast(`${item.name} added to cart! 🛒`);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const placeOrder = () => {
    const newOrder = {
      id: Math.floor(1000 + Math.random() * 9000),
      items: cart,
      status: 'Preparing',
      total: cart.reduce((acc, item) => acc + item.price * item.qty, 0),
      time: new Date().toLocaleTimeString(),
    };
    setOrders([newOrder, ...orders]);
    setCart([]);
    return newOrder.id;
  };

  return (
    <AppContext.Provider value={{ 
      user, login, logout, 
      menu, addNewMenuItem, 
      cart, addToCart, removeFromCart,
      orders, placeOrder, updateOrderStatus,
      toast // Exporting toast state
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);