import { Calendar, Instagram } from 'lucide-react'
import './Eventos.css'

const EVENTOS = [
  {
    id: 1,
    nombre: 'Noche de Jazz',
    fecha: '2026-03-28',
    fechaTexto: '28 Mar 2026',
    desc: 'Una noche especial con música en directo. Ven a disfrutar del mejor jazz acompañado de nuestras tapas y cócteles.',
    tag: 'Música en directo',
  },
  {
    id: 2,
    nombre: 'Burger Challenge',
    fecha: '2026-04-05',
    fechaTexto: '5 Abr 2026',
    desc: '¿Te atreves con nuestra hamburguesa más grande? Participa en el reto y gana una cena para dos.',
    tag: 'Concurso',
  },
  {
    id: 3,
    nombre: 'Cata de cervezas artesanas',
    fecha: '2026-04-12',
    fechaTexto: '12 Abr 2026',
    desc: 'Descubre las mejores cervezas artesanas de la región de la mano de nuestros expertos.',
    tag: 'Degustación',
  },
]

function Eventos() {
  const hoy = new Date().toISOString().split('T')[0]
  const eventosFuturos = EVENTOS.filter(evento => evento.fecha >= hoy)

  return (
    <section className="eventos" id="eventos">
      <div className="eventos-inner">
        <div className="eventos-header">
          <span className="eventos-etiqueta">Agenda</span>
          <h2 className="eventos-titulo">Próximos eventos</h2>
        </div>

        <div className="eventos-grid">
          {eventosFuturos.length > 0 ? (
            eventosFuturos.map(evento => (
              <div key={evento.id} className="evento-card">
                <p className="evento-fecha">
                  <Calendar size={14} />
                  {evento.fechaTexto}
                </p>
                <h3 className="evento-nombre">{evento.nombre}</h3>
                <p className="evento-desc">{evento.desc}</p>
                <span className="evento-tag">{evento.tag}</span>
              </div>
            ))
          ) : (
            <p className="eventos-vacio">
              Próximamente nuevos eventos. Síguenos en Instagram para estar al tanto.
            </p>
          )}
        </div>

        <div className="eventos-instagram">
          <a href="https://instagram.com/nottingham.prisa" target="_blank">
            <Instagram size={16} />
            Síguenos en Instagram para no perderte nada
          </a>
        </div>
      </div>
    </section>
  )
}

export default Eventos