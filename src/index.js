import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// 1. Importa tu CSS Global
import './index.css'; 

// 2. IMPORTAMOS EL "CEREBRO" DEL CARRITO
// (Asegúrate de que este archivo SÍ exista en 'src/context/CartContext.jsx')
import { CartProvider } from './context/CartContext.jsx';

// 3. Importa tus componentes y páginas
import App from './App';
import Home from './pages/Home.jsx';
import Tienda from './pages/Tienda.jsx'; 
import Ubicanos from './pages/Ubicanos.jsx';
import Producto1 from './pages/Producto1.jsx';
import Carrito from './pages/Carrito.jsx';   
import Reservar from './pages/Reservar.jsx'; 

// 4. Define tus rutas
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // App.jsx es el "layout"
    children: [
      {
        index: true, // Home es la página por defecto
        element: <Home />,
      },
      {
        path: 'tienda', 
        element: <Tienda />,
      },
      { 
        path: 'ubicanos', 
        element: <Ubicanos />,
      },
      { 
        path: 'producto1', 
        element: <Producto1 />,
      },
      // (Aquí pondremos producto2, 3, etc. cuando los creemos)
      { 
        path: 'carrito', 
        element: <Carrito />,
      },
      { 
        path: 'reservar', 
        element: <Reservar />,
      },
    ],
  },
]);

// 5. Renderiza la aplicación
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* 6. ENVOLVEMOS LA APP CON EL "CEREBRO" DEL CARRITO */}
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </React.StrictMode>
);