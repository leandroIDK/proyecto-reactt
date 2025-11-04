import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx'; // Importamos el hook
// import './Carrito.css'; // Lo importaremos en el siguiente paso

// Datos de los productos (de tu HTML)
const products = [
  { titulo: "Alisado Brasileño", img: "/IMAGENES/alisado brasileño.jpg", precio: "S/180" },
  { titulo: "Corte y tinte", img: "/IMAGENES/corte y tinte.jpg", precio: "S/110" },
  { titulo: "UÑAS ACRÍLICAS", img: "/IMAGENES/uñas.jpeg", precio: "S/80" },
  { titulo: "LACEADO JAPONES", img: "/IMAGENES/alisado-japones.jpg", precio: "S/180" },
  { titulo: "MECHAS BALAYAGE", img: "/IMAGENES/mechas balayage.jpeg", precio: "S/240" },
  { titulo: "MECHAS LOCALIZADAS", img: "/IMAGENES/mechas localizadas.jpeg", precio: "S/180" },
  { titulo: "CORTE PARA VARON", img: "/IMAGENES/varon.jpeg", precio: "S/20" },
  { titulo: "TINTES", img: "/IMAGENES/tintes.jpeg", precio: "S/80" },
  { titulo: "MAQUILLAJE", img: "/IMAGENES/maquillaje.jpg", precio: "S/120" },
];

function Carrito() {
  // --- Lógica de JavaScript migrada a React ---

  // 1. Obtenemos todo del "cerebro" (CartContext)
  const { 
    cartItems, 
    addToCart,
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    isCartVisible, 
    hideCart,
    getTotalPrice // Usamos la función corregida
  } = useCart();

  // 2. Hook para la redirección (reemplaza a window.location.href)
  const navigate = useNavigate(); 
  
  // 3. Estado local para mostrar el mensaje de agradecimiento (reemplaza el alert)
  const [showGracias, setShowGracias] = useState(false);

  // 4. Esta función reemplaza tu 'pagarClicked'
  const handlePagarClick = () => {
    // 1. Muestra el mensaje de agradecimiento
    setShowGracias(true);
    // 2. Limpia el carrito
    clearCart();
    
    // 3. Oculta el mensaje después de 3 segundos y redirige a Reservar
    setTimeout(() => {
      setShowGracias(false);
      navigate('/reservar'); // Redirige a la página de Reservar
    }, 3000);
  };

  // 5. Esta función reemplaza tu 'ocultarCarrito'
  const handleCloseCart = () => {
    hideCart();
  };

  // --- HTML migrado a JSX ---
  return (
    <>
      {/* Este es el mensaje de "Gracias" que reemplaza tu alert.
        Solo se muestra si 'showGracias' es true.
      */}
      {showGracias && (
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: 'green',
          color: 'white',
          padding: '20px',
          borderRadius: '10px',
          zIndex: 200,
          fontSize: '24px',
          textAlign: 'center'
        }}>
          <p>¡Gracias por tu compra!</p>
        </div>
      )}

      {/* Este es el 'header' de tu página de carrito.
        Lo cambiamos a un 'div' con una clase para que no choque con el Header principal.
      */}
      <div className="carrito-banner" style={{ paddingTop: '100px' }}>
        <h1>Carrito de compras</h1>
      </div>

      {/* Contenedor principal.
        Añadimos la clase 'cart-visible' dinámicamente
        basado en el estado del "cerebro" (CartContext).
      */}
      <section className={isCartVisible ? 'contenedor cart-visible' : 'contenedor'}>
        
        {/* === Contenedor de items (LOS PRODUCTOS DE LA TIENDA) === */}
        <div className="contenedor-items">
          {products.map((product) => (
            <div className="item" key={product.titulo}>
              <span className="titulo-item">{product.titulo}</span>
              <img src={product.img} alt={product.titulo} className="img-item" />
              <span className="precio-item">{product.precio}</span>
              <button 
                className="boton-item" 
                // addToCart ahora también hace visible el carrito
                onClick={() => addToCart(product)}
              >
                Agregar al Carrito
              </button>
            </div>
          ))}
        </div>

        {/* === Carrito de Compras === */}
        <div className="carrito" id="carrito">
          <div className="header-carrito">
            <h2>Tu Carrito</h2>
            
            {/* Botón para cerrar (ocultar) el carrito */}
            <button 
              className="btn-cerrar" 
              onClick={handleCloseCart} 
              style={{
                background: 'none', 
                border: 'none', 
                color: 'white', 
                fontSize: '20px', 
                cursor: 'pointer',
                position: 'absolute',
                right: '20px',
                top: '30px'
              }}
            >
              <i className="fa-solid fa-xmark"></i>
            </button> 
            
          </div>

          <div className="carrito-items">
            {/* Aquí es donde React "dibuja" los items del carrito.
              Si el carrito está vacío, muestra un mensaje.
            */}
            {cartItems.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '20px' }}>Tu carrito está vacío</p>
            ) : (
              cartItems.map((item) => (
                <div className="carrito-item" key={item.titulo}>
                  <img src={item.img} width="80px" alt={item.titulo} />
                  <div className="carrito-item-detalles">
                    <span className="carrito-item-titulo">{item.titulo}</span>
                    <div className="selector-cantidad">
                      <i 
                        className="fa-solid fa-minus restar-cantidad"
                        onClick={() => updateQuantity(item.titulo, -1)} // Resta 1
                      ></i>
                      <input 
                        type="text" 
                        value={item.cantidad} 
                        className="carrito-item-cantidad" 
                        readOnly 
                      />
                      <i 
                        className="fa-solid fa-plus sumar-cantidad"
                        onClick={() => updateQuantity(item.titulo, 1)} // Suma 1
                      ></i>
                    </div>
                    <span className="carrito-item-precio">
                      S/{ (parseFloat(item.precio.replace('S/', '')) * item.cantidad).toFixed(2) }
                    </span>
                  </div>
                  <button 
                    className="btn-eliminar"
                    onClick={() => removeFromCart(item.titulo)}
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </div>
              ))
            )}
          </div>
          
          <div className="carrito-total">
            <div className="fila">
              <strong>Tu Total</strong>
              <span className="carrito-precio-total">
                S/{getTotalPrice().toFixed(2)}
              </span>
            </div>
            <button 
              className="btn-pagar" 
              onClick={handlePagarClick}
              disabled={cartItems.length === 0} // Deshabilita si el carrito está vacío
            >
              Pagar <i className="fa-solid fa-bag-shopping"></i>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Carrito;