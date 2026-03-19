import { useState } from 'react'
import './Reservas.css'

function Reservas() {
  const [form, setForm] = useState({
    nombre: '',
    telefono: '',
    fecha: '',
    hora: '',
    personas: '2',
    notas: '',
  })

  const [enviado, setEnviado] = useState(false)

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setEnviado(true)
  }

  return (
    <section className="reservas" id="reservas">
      <div className="reservas-inner">
        <span className="reservas-etiqueta">Reservas</span>
        <h2 className="reservas-titulo">¿Nos visitas?</h2>
        <p className="reservas-subtitulo">
          Reserva tu mesa y te esperamos con todo listo.
          También puedes llamarnos directamente.
        </p>

        {!enviado ? (
          <form className="reservas-form" onSubmit={handleSubmit}>
            <div className="reservas-fila">
              <div className="reservas-campo">
                <label>Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="reservas-campo">
                <label>Teléfono</label>
                <input
                  type="tel"
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="reservas-fila">
              <div className="reservas-campo">
                <label>Fecha</label>
                <input
                  type="date"
                  name="fecha"
                  value={form.fecha}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="reservas-campo">
                <label>Hora</label>
                <input
                  type="time"
                  name="hora"
                  value={form.hora}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="reservas-campo">
              <label>Número de personas</label>
              <select name="personas" value={form.personas} onChange={handleChange}>
                {[1,2,3,4,5,6,7,8].map(n => (
                  <option key={n} value={n}>{n} {n === 1 ? 'persona' : 'personas'}</option>
                ))}
              </select>
            </div>

            <div className="reservas-campo">
              <label>Notas o alergias</label>
              <textarea
                name="notas"
                value={form.notas}
                onChange={handleChange}
                placeholder="Opcional"
              />
            </div>

            <button type="submit" className="reservas-boton">
              Solicitar reserva
            </button>
          </form>
        ) : (
          <div className="reservas-confirmacion">
            ¡Gracias {form.nombre}! Hemos recibido tu solicitud para el {form.fecha} a las {form.hora} para {form.personas} {form.personas === '1' ? 'persona' : 'personas'}. Nos pondremos en contacto contigo pronto.
          </div>
        )}
      </div>
    </section>
  )
}

export default Reservas