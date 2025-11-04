import React, { useState, createContext, useContext } from 'react';

// 1. Crear el Contexto
const CartContext = createContext();

// 2. Crear un Hook personalizado para usar el contexto fácilmente
export const useCart = () => useContext(CartContext);

// 3. Crear el Proveedor (El "Cerebro")
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartVisible, setIsCartVisible] = useState(false);

  // --- Lógica de visibilidad ---
  const showCart = () => setIsCartVisible(true);
  
  const hideCart = () => {
    // Solo oculta si el carrito está vacío
    if(cartItems.length === 0) {
      setIsCartVisible(false);
    }
  };

  // --- Lógica del Carrito (Migrada de app.js) ---

  // Añadir al carrito (usado en Carrito.jsx y ProductoX.jsx)
  const addToCart = (product) => {
    setCartItems(prevItems => {
      // 1. Revisar si el item ya existe
      const existingItem = prevItems.find(item => item.titulo === product.titulo);

      if (existingItem) {
        // Si existe, solo aumenta la cantidad
        return prevItems.map(item =>
          item.titulo === product.titulo
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      } else {
        // Si no existe, añádelo al array con cantidad 1
        return [...prevItems, { ...product, cantidad: 1 }];
      }
    });
    // Mostrar el carrito automáticamente al añadir algo
    showCart();
  };

  // Quitar del carrito (usado en Carrito.jsx)
  const removeFromCart = (titulo) => {
    setCartItems(prevItems => {
      const newItems = prevItems.filter(item => item.titulo !== titulo);
      
      // Si el carrito queda vacío, ocultarlo
      if (newItems.length === 0) {
        setIsCartVisible(false);
      }
      return newItems;
    });
  };

  // Actualizar cantidad (usado en Carrito.jsx)
  const updateQuantity = (titulo, amount) => {
    setCartItems(prevItems => {
      return prevItems.map(item => {
        if (item.titulo === titulo) {
          const newQuantity = item.cantidad + amount;
          // No permitir que la cantidad baje de 1
          return { ...item, cantidad: newQuantity < 1 ? 1 : newQuantity };
        }
        return item;
      }).filter(item => item.cantidad > 0); // (Opcional) Quitar si la cantidad es 0
    });
  };

  // Limpiar el carrito (usado en Carrito.jsx al pagar)
  const clearCart = () => {
    setCartItems([]);
    setIsCartVisible(false); // Ocultar el carrito después de pagar
  };

  // Calcular el total
  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      // Limpiamos el string de precio (ej. "S/180" -> 180)
      const price = parseFloat(item.precio.replace('S/', ''));
      return total + (price * item.cantidad);
    }, 0);
  };

  // 4. Compartir los valores (estado y funciones) con toda la app
  const value = {
    cartItems,
    isCartVisible,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    showCart,
    hideCart
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

