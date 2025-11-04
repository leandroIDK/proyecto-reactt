import React from 'react';
import { Link } from 'react-router-dom';
// Los estilos para este componente ya están en src/index.css

function Header() {
  return (
    <header className="header">
      <div className="logo-img">
        {/* Enlace a la página de inicio */}
        <Link to="/">
          {/* Asegúrate de que esta imagen esté en tu carpeta 'public/IMAGENES/' */}
          <img src="/IMAGENES/logo-negro.webp" alt="Logo Yudit Salon" />
        </Link>
      </div>

      {/* Lógica del menú móvil (checkbox hack) */}
      <input type="checkbox" id="check" />
      <label htmlFor="check" className="icons">
        <i className='bx bx-menu' id="menu-icon"></i>
        <i className='bx bx-x' id="close-icon"></i>
      </label>

      {/* Barra de navegación actualizada con las rutas de React */}
      <nav className="navbar">
        {/* "Servicios" apunta al inicio */}
        <Link to="/" style={{'--i': 0}}>Servicios</Link>
        
        {/* Enlaces a las páginas que hemos creado */}
        <Link to="/tienda" style={{'--i': 1}}>Tienda</Link>
        <Link to="/reservar" style={{'--i': 2}}>Reservar</Link>
        <Link to="/ubicanos" style={{'--i': 3}}>Ubicanos</Link>
        
        {/* "Contactanos" por ahora apunta al inicio */}
        <Link to="/" style={{'--i': 4}}>Contactanos</Link>
      </nav>
    </header>
  )
}

export default Header;