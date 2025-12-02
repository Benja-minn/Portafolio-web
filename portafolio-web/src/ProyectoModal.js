import React from "react";

export default function ProyectoModal({ abierto, onClose, imagenes, titulo, descripcion }) {
  if (!abierto) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-contenido">

        {/* BOTÓN CERRAR */}
        <button className="modal-cerrar" onClick={onClose}>X</button>

        {/* TÍTULO DEL PROYECTO */}
        <h2 className="modal-titulo">{titulo}</h2>

        {/* CARRUSEL */}
        <div className="carousel">
          {imagenes.map((img, i) => (
            <img key={i} src={img} alt={`imagen ${i}`} className="carousel-img" />
          ))}
        </div>

        {/* DESCRIPCIÓN */}
        <p className="modal-descripcion">{descripcion}</p>

      </div>
    </div>
  );
}
