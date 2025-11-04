import React from 'react';
import { Link } from 'react-router-dom';
// Los estilos para este componente ya están en src/index.css

function Footer() {
  return (
    // Usamos un Fragment (<>) porque el footer ya es el contenedor principal
    <>
      <footer className="pie-pagina">
        <div className="grupo-1">
          <div className="box">
            <figure>
              {/* Enlace al inicio */}
              <Link to="/">
                <img src="/IMAGENES/logo-blanco.webp" alt="Logo de yudit" />
              </Link>
            </figure>
          </div>

          <div className="box">
            <h2>CONTACTANOS</h2>
            <p><b>WHATSAPP:
              <br /> {/* <br> auto-cerrado */}
            </b> 949108461</p>
            <p><b>CORREO:</b> yuditsalon.y@gmail.com </p>
          </div>

          <div className="ubicacion">
            <h2>UBICANOS</h2>
            <p>Av. San Carlos N° 1219 - <br /> ( Esquina con San Antonio ) <br />San Carlos, Huancayo, Peru</p>
          </div>

          <div className="box">
            <h2>NUESTRAS REDES</h2>
            {/* El div 'container' es para los íconos sociales */}
            <div className="container">
              {/* Enlaces externos con target y rel por seguridad */}
              <a href="https://www.tiktok.com/@yuditsalonhuancayo?_t=8q3mdqwOvSv&_r=1" target="_blank" rel="noopener noreferrer">
                <div className="iconst tiktok">
                  <i className='bx bxl-tiktok'></i>
                </div>
              </a>

              <a href="https://www.instagram.com/yuditsalonhuancayo/profilecard/?igsh=Z200eTkwMHJteTNp" target="_blank" rel="noopener noreferrer">
                <div className="iconst instagram">
                  <i className='bx bxl-instagram'></i>
                </div>
              </a>

              <a href="https://www.facebook.com/profile.php?id=100076449272796" target="_blank" rel="noopener noreferrer">
                <div className="iconst facebook">
                  <i className='bx bxl-facebook'></i>
                </div>
              </a>
            </div>
          </div>
          {/* Aquí estaba el error </div class= QUIENES> en tu HTML, ya está corregido */}
        </div>
        
        <div className="grupo-2">
          <small>&copy; 2024 <b>YUDIT SALON</b> - Todos los Derechos Reservados.</small>
        </div>
      </footer>
    </>
  )
}

export default Footer;