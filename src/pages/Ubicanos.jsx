import React from 'react';
// import './Ubicanos.css'; // Lo importaremos en el siguiente paso

function Ubicanos() {
  return (
    // Usamos un Fragment (<>) para agrupar las secciones
    <>
      {/* Añadí un padding-top para que el título no quede oculto por el Header */}
      <section style={{ paddingTop: '100px' }}>
        <h2 className="titulo">Nuestra Ubicación</h2>
        <div className="mapa">
          <iframe 
            src="http://googleusercontent.com/maps/google.com/0" 
            width="100%" 
            height="400" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            aria-hidden="false" 
            tabIndex={0}
            title="Mapa de Ubicación de Yudit Salón"
          >
          </iframe>
        </div>
      </section>

      <section>
        <div className="galeria">
          {/* Actualicé las rutas para que carguen desde la carpeta /public */}
          <img src="/IMAGENES/mapa 1.jpeg" alt="Referencia de mapa 1" />
          <img src="/IMAGENES/mapa 2.jpeg" alt="Referencia de mapa 2" />
          <img src="/IMAGENES/mapa 3.jpeg" alt="Referencia de mapa 3" />
          <img src="/IMAGENES/mapa 4.jpeg" alt="Referencia de mapa 4" />
        </div>
      </section>
    </>
  );
}

export default Ubicanos;