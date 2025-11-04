import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// import './Producto1.css'; // Lo importaremos en el siguiente paso

function Producto1() {
  // --- Lógica de JavaScript migrada a React ---
  
  // 1. Hook para la redirección (reemplaza a window.location.href)
  const navigate = useNavigate(); 
  
  // 2. Hook de Estado (para manejar la animación del botón)
  const [isClicked, setIsClicked] = useState(false);

  // 3. Hooks de Estado para el acordeón (reemplaza a producto1.js)
  const [showDescription, setShowDescription] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  // 4. Esta función reemplaza tu script 'cartClick'
  const handleCartClick = () => {
    setIsClicked(true); // Añade la clase 'clicked'

    // Espera 1 segundo y luego redirige a la página del carrito
    setTimeout(() => {
      navigate('/carrito'); // Redirige a la nueva página /carrito
    }, 1000);
  };

  // 5. Estas funciones reemplazan tu lógica de acordeón
  const toggleDescription = () => {
    setShowDescription(!showDescription); // Invierte el estado (true/false)
  };

  const toggleInfo = () => {
    setShowInfo(!showInfo); // Invierte el estado (true/false)
  };


  // ¡Aquí empieza tu JSX!
  return (
    <> {/* Padding-top para que no quede oculto por el header */}
      <div className="container-title" style={{ paddingTop: '100px' }}>ALISADO BRASILEÑO</div>

      <main>
        <div className="container img">
          {/* Ruta de imagen actualizada a /public */}
          <img src="/IMAGENES/alisado brasileño.jpg" alt="Imagen-producto" />
        </div>
        <div className="container-info-product">
          <div className="container-price">
            <span>S/180.00</span>
            <i className="fa-solid fa-chevron-right"></i>
          </div>

          <div className="container-add-cart">
            {/* - Usamos la clase dinámica: si 'isClicked' es true, añade la clase 'clicked'
              - Usamos el onClick de React para llamar a nuestra función 
            */}
            <button 
              className={isClicked ? 'cart-button clicked' : 'cart-button'}
              onClick={handleCartClick}
            >
              <span className="add-to-cart">Add to cart</span>
              <span className="added">Added</span>
              <i className="fas fa-shopping-cart"></i>
              <i className="fas fa-box"></i>
            </button>
          </div>

          {/* --- Acordeón de Descripción --- */}
          <div className="container-description">
            <div className="title-description" onClick={toggleDescription}>
              <h4>Descripcion</h4>
              <i className="fa-solid fa-chevron-down"></i>
            </div>
            {/* Se muestra/oculta basado en el estado 'showDescription' */}
            <div className={showDescription ? 'text-description show' : 'text-description'}>
              <p>Transforma tu cabello con el alisado brasileño: la solución perfecta para un look suave, brillante y sin frizz. Este tratamiento innovador no solo alisa tu cabello, sino que también lo nutre y lo protege, dejándolo saludable y manejable. Ideal para cualquier tipo de cabello, el alisado brasileño te ahorra tiempo en tu rutina diaria, permitiéndote disfrutar de un estilo impecable durante semanas. ¡Dale a tu cabello el cuidado que se merece y deslumbra con un acabado profesional.
              </p>
            </div>
          </div>

          {/* --- Acordeón de Info Adicional --- */}
          <div className="container-additional-information">
            <div className="title-additional-information" onClick={toggleInfo}>
              <h4>Informacion Adicional</h4>
              <i className="fa-solid fa-chevron-down"></i>
            </div>
            {/* Se muestra/oculta basado en el estado 'showInfo' */}
            <div className={showInfo ? 'text-additional-information show' : 'text-additional-information'}>
              <p>---------------</p>
            </div>
          </div>

          <div className="container-social">
            <span>Compartir</span>
            <div className="container-buttons-social">
              {/* Enlaces externos actualizados con target y rel */}
              <a href="https://mail.google.com/mail/u/1/#sent?compose=DmwnWslvszkVMZpTMfhgRbqRNnfMQmLlTTjNCpcNfCvMKCqCfbdkZHnxvzFHwPjVqrNXgNHhbPhl" target="_blank" rel="noopener noreferrer"><i className="fa-solid fa-envelope"></i></a>
              <a href="https://www.facebook.com/profile.php?id=100076449272796" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-facebook"></i></a>
              {/* Corregido para el warning de 'eslint' */}
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-twitter"></i></a>
              <a href="https://www.instagram.com/yuditsalonhuancayo/" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-instagram"></i></a>
              <a href="https://www.tiktok.com/@yuditsalonhuancayo?_t=8q3mdqwOvSv&_r=1" target="_blank" rel="noopener noreferrer"><i className='bx bxl-tiktok'></i></a>
            </div>
          </div>
        </div>
      </main>

      <section className="container-related-products">
        <h2>Productos Relacionados</h2>
        <div className="card-list-products">
          {/* Productos relacionados ahora usan <Link> */}
          <Link to="/producto4" className="card"> {/* Asumiendo que este es el producto 4 */}
            <div className="card-img">
              <img src="/IMAGENES/cejas y pestañas.jpeg" alt="producto-1" />
            </div>
            <div className="info-card">
              <div className="text-product">
                <h3>PACK DE MIRADA</h3>
                <p className="category">Diseña las cejas</p>
              </div>
              <div className="price">S/80.00</div>
            </div>
          </Link>

          <Link to="/producto3" className="card"> {/* Asumiendo que este es el producto 3 */}
            <div className="card-img">
              <img src="/IMAGENES/alisado-japones.jpg" alt="producto-2" />
            </div>
            <div className="info-card">
              <div className="text-product">
                <h3>LACEADO JAPONES</h3>
                <p className="category">Laceado permanente</p>
              </div>
              <div className="price">S/180.00</div>
            </div>
          </Link>

          <Link to="/producto10" className="card"> {/* Asumiendo que este es el producto 10 */}
            <div className="card-img">
              <img src="/IMAGENES/tintes.jpeg" alt="producto-3" />
            </div>
            <div className="info-card">
              <div className="text-product">
                <h3>TINTES</h3>
                <p className="category">Cambio el color de tu cabello</p>
              </div>
              <div className="price">S/80.00</div>
            </div>
          </Link>

          <Link to="/producto7" className="card"> {/* Asumiendo que este es el producto 7 */}
            <div className="card-img">
              <img src="/IMAGENES/mechas balayage.jpeg" alt="producto-4" />
            </div>
            <div className="info-card">
              <div className="text-product">
                <h3>MECHAS BALAYAGE</h3>
                <p className="category">Decolorar el cabello</p>
              </div>
              <div className="price">S/240.00</div>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}

export default Producto1;