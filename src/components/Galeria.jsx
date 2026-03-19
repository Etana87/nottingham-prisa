import { useState } from 'react'
import { X } from 'lucide-react'
import './Galeria.css'

import foto1 from '../assets/galeria/local1.webp'
import foto2 from '../assets/galeria/local2.webp'
import foto3 from '../assets/galeria/local3.webp'
import foto4 from '../assets/galeria/food1.webp'
import foto5 from '../assets/galeria/food2.webp'
import foto6 from '../assets/galeria/food3.webp'
import foto7 from '../assets/galeria/food4.webp'
import foto8 from '../assets/galeria/food5.webp'
import foto9 from '../assets/galeria/food6.webp'
import foto10 from '../assets/galeria/food7.webp'
import foto11 from '../assets/galeria/food8.webp'
import foto12 from '../assets/galeria/food9.webp'
import foto13 from '../assets/galeria/food10.webp'

const FOTOS = [foto1, foto2, foto3, foto4, foto5, foto6, foto7, foto8, foto9, foto10, foto11, foto12, foto13]

function Galeria() {
  const [fotoActiva, setFotoActiva] = useState(null)

  return (
    <section className="galeria" id="galeria">
      <div className="galeria-header">
        <span className="galeria-etiqueta">Galería</span>
        <h2 className="galeria-titulo">El ambiente del Nottingham</h2>
      </div>

      <div className="galeria-grid">
        {FOTOS.map((foto, index) => (
          <div
            key={index}
            className="galeria-item"
            onClick={() => setFotoActiva(foto)}
          >
            <img src={foto} alt={`Foto ${index + 1} de Nottingham Prisa`} />
          </div>
        ))}
      </div>

      {fotoActiva && (
        <div className="galeria-overlay" onClick={() => setFotoActiva(null)}>
          <button
            className="galeria-overlay-cerrar"
            onClick={() => setFotoActiva(null)}
          >
            <X size={32} />
          </button>
          <img src={fotoActiva} alt="Foto ampliada" />
        </div>
      )}
    </section>
  )
}

export default Galeria