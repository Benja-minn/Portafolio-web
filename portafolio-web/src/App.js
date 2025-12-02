import './App.css';
import { useState } from "react";
import ProyectoModal from "./ProyectoModal"; // Componente modal

function App() {
  // Estado para manejar modal
  const [modalAbierto, setModalAbierto] = useState(false);
  const [proyectoActual, setProyectoActual] = useState(null);

  // Datos de los 4 proyectos (orden actualizado: 4,3,2,1)
  const proyectos = [
    {
      titulo: "SUTURA",
      descripcion: "En el proyecto editorial SUTURA participé como responsable de la dirección fotográfica, aportando la visión visual y estética que dio coherencia al contenido y al tono de la revista. Mientras el equipo se concentró en el desarrollo editorial, la curaduría de textos y la composición gráfica, mi labor se centró en construir una narrativa visual sólida que acompañara y potenciara el discurso conceptual de la publicación.",
      imagenes: ["/proyecto4-1.jpg", "/proyecto4-2.jpg"],
    },
    {
      titulo: "AUKI",
      descripcion: "Auki es un proyecto de branding y diseño de packaging inspirado en la energía, símbolos y tradición visual de la Fiesta de La Tirana, una de las celebraciones culturales más emblemáticas del norte de Chile.La propuesta busca capturar la devoción y la fuerza ritual de esta fiesta a través de una identidad vibrante que combina elementos folclóricos con una estética contemporánea.",
      imagenes: ["/proyecto3-1.jpg", "/proyecto3-2.jpg", "/proyecto3-3.jpg"],
    },
    {
      titulo: "FALLEN ANGELS",
      descripcion: "Este proyecto consisio en la creación de pósters inspirados en Fallen Angels, la icónica película de Wong Kar-wai. La propuesta busca reinterpretar la atmósfera melancólica, fragmentada y luminosa del film a través de un enfoque gráfico contemporáneo.",
      imagenes: ["/proyecto2-1.jpg", "/proyecto2-2.jpg"],
    },
    {
      titulo: "TATUAJES",
      descripcion: "A lo largo del tiempo he desarrollado tatuajes en diversos estilos, explorando enfoques gráficos que van desde líneas finas hasta estilos mas solidos. Aunque he trabajado con variedad de técnicas y propuestas visuales, mi fortaleza se encuentra en el uso del negro, donde domino la creación de contrastes, profundidad y volumen a través del sombreado y la línea",
      imagenes: ["/proyecto1-1.jpg", "/proyecto1-2.jpg", "/proyecto1-3.jpg"],
    },
  ];

  // Función para abrir modal con proyecto seleccionado
  function abrirProyecto(i) {
    setProyectoActual(proyectos[i]);
    setModalAbierto(true);
  }

  return (
    <div className="App">

      {/* SECCIÓN INICIO */}
      <section className="inicio">
        <h1 className="nombre">Ignacio.B</h1>
        <h2 className="titulo-proyectos-grande">Proyectos</h2>

        <img src="/cruces-rojas.png" alt="cruces rojas" className="img-cruces" />
        <img src="/idiomas.png" alt="idiomas" className="img-idiomas" />
        <img src="/parentaladvisory.png" alt="parentaladvisory" className="img-inicio" />
      </section>

      {/* SECCIÓN INFORMACIÓN */}
      <section className="info">
        <div className="lado-derecho">
          <p className="texto-info">
            Soy diseñador gráfico freelance orientado al branding, dirección de arte
            y diseño digital en general. Trabajo el diseño como un proceso colaborativo: entender y
            crear para dar forma a ideas que perduren. Si estás construyendo algo y
            necesitas una mirada visual y sólida, trabajemos juntos.
          </p>

          <p className="texto-info2">
            Adobe Photoshop<br/>
            Adobe Illustrator<br/>
            Adobe After Effects<br/>
            Adobe InDesign
          </p>

          <p className="texto-info3">
            Español Ingles
          </p>
        </div>
      </section>




      {/* SECCIÓN LÍNEAS PERSONALIZADAS */}
      <section className="lineas-libres">
        <div className="linea linea-1"></div>
        <div className="linea linea-2"></div>
        <div className="linea linea-3"></div>
        <div className="linea linea-4"></div>
        <div className="linea linea-5"></div>
        <div className="linea linea-6"></div>
      </section>

      {/* SECCIÓN PROYECTOS */}
      <section className="proyectos">
        <div className="grid-proyectos">

          {/* Columna 1: Proyectos 4 y 3 */}
          <div className="columna">
            {proyectos.slice(0,2).map((p, i) => (
              <div
                key={i}
                className="proyecto-container"
                onClick={() => abrirProyecto(i)}
              >
                <img src={p.imagenes[0]} alt={p.titulo} className="proyecto-img" />
                <div className="proyecto-overlay">
                  <span className="proyecto-titulo">{p.titulo}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Columna 2: Proyectos 2 y 1 */}
          <div className="columna">
            {proyectos.slice(2,4).map((p, i) => (
              <div
                key={i + 2}
                className="proyecto-container"
                onClick={() => abrirProyecto(i + 2)}
              >
                <img src={p.imagenes[0]} alt={p.titulo} className="proyecto-img" />
                <div className="proyecto-overlay">
                  <span className="proyecto-titulo">{p.titulo}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

{/* SECCIÓN FINAL */}
<section className="seccion-final">
  <h2 className="final-titulo">Contacto</h2>

  <p className="final-texto">Benja.chamorroh@gmail.com</p>
  <p className="final-texto">Benja.chamorroh@gmail.com</p>
  <p className="final-texto">Benja.chamorroh@gmail.com</p>


  
</section>

{/* SECCIÓN LÍNEAS FINALES */}
<section className="lineas-finales">
  <div className="linea-final linea-final-1"></div>
  <div className="linea-final linea-final-2"></div>
  <div className="linea-final linea-final-3"></div>
  <div className="linea-final linea-final-4"></div>
  <div className="linea-final linea-final-5"></div>
  <div className="linea-final linea-final-6"></div>
</section>


      {/* Modal que muestra carrusel y descripción */}
      <ProyectoModal
        abierto={modalAbierto}
        onClose={() => setModalAbierto(false)}
        imagenes={proyectoActual?.imagenes || []}
        titulo={proyectoActual?.titulo}
        descripcion={proyectoActual?.descripcion}
      />

    </div>
  );
}

export default App;
