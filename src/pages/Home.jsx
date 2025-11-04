import React from 'react';
// Importaremos los estilos específicos de Home en el siguiente paso
import './Home.css';

function Home() {
  return (
    // Usamos un Fragment (<>) para agrupar los elementos
    <>
      {/* --- Sección Hero (Video) --- */}
      <div className="hero">
        <video autoPlay loop muted playsInline className="back-video">
          {/* Asegúrate de que este video esté en 'public/IMAGENES/' */}
          <source src="/IMAGENES/video web.mp4" type="video/mp4" />
        </video>

        <div className="content">
          <h1>MODA & ESTILO</h1>
          <p className="eslogan">Y u d i t h S a l o n E s t a b l e c i d o e n 2 0 2 2, B r i n d a n d o M u l t i p l e s S e r v i c i o s d e B e l l e z a</p>
        </div>
      </div>

      {/* --- Sección de Tarjetas de Servicios --- */}
      <div className="container1">
        
        <div className="card">
          <div className="img-box">
            <img className="destacados" src="/IMAGENES/A.jpeg" alt="Balayage" />
          </div>
          <div className="intro">
            <h2> BALAYAGE </h2>
            <p className="OD"> Consiste en <span>decolorar el cabello</span>de acuerdo al gusto del cliente.</p>
          </div>
        </div>

        <div className="card">
          <div className="img-box">
            <img className="destacados" src="/IMAGENES/B.jpeg" alt="Laceado Japones" />
          </div>
          <div className="intro">
            <h2> LACEADO JAPONES </h2>
            <p className="OD"> Laceado permanente que<span> dura un año </span>olo para cabellos naturales.</p>
          </div>
        </div>

        <div className="card">
          <div className="img-box">
            <img className="destacados" src="/IMAGENES/C.jpeg" alt="Corte y Tinte" />
          </div>
          <div className="intro">
            <h2> CORTE + TINTE </h2>
            <p className="OD"> Es un <span>pack de corte + tinte</span>dependiendo de lo que el cliente elija</p>
          </div>
        </div>

        <div className="card">
          <div className="img-box">
            <img className="destacados" src="/IMAGENES/D.jpg" alt="Uñas Acrílicas" />
          </div>
          <div className="intro">
            <h2> UÑAS ACRÍLICAS </h2>
            <p className="OD"> Extensiones que se ponen sobre<span> la uña natural </span>con distintas técnicas</p>
          </div>
        </div>

        <div className="card">
          <div className="img-box">
            <img className="destacados" src="/IMAGENES/G.jpg" alt="Cambio de Look" />
          </div>
          <div className="intro">
            <h2> CAMBIO DE LOOK </h2>
            <p className="OD"> Consiste en<span> reformular la estetica </span>de los clientes</p>
          </div>
        </div>

        <div className="card">
          <div className="img-box">
            <img className="destacados" src="/IMAGENES/H.jpg" alt="Pack de Mirada" />
          </div>
          <div className="intro">
            <h2> PACK DE MIRADA </h2>
            <p className="OD"> Se diseña<span> as cejas dandole forma de acuerdo a los ojos y incluye rizado de pestañas </span>dura 2 meses</p>
          </div>
        </div>

      </div>
    </>
  )
}

// ¡Lo más importante!
export default Home;