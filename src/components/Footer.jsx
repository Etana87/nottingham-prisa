import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer" id="contacto">
      <div className="footer-inner">
        <div className="footer-grid">

          <div>
            <p className="footer-logo">Nottingham Prisa</p>
            <p className="footer-descripcion">
              Bar y restaurante de barrio con personalidad. Cocina honesta, ambiente acogedor y las mejores hamburguesas de la ciudad.
            </p>
          </div>

          <div className="footer-columna">
            <h4>Encuéntranos</h4>
            <ul>
              <li>
                <MapPin size={14} />
                Tu dirección aquí
              </li>
              <li>
                <Phone size={14} />
                <a href="tel:+34000000000">000 000 000</a>
              </li>
              <li>
                <Instagram size={14} />
                <a href="https://instagram.com/nottingham.prisa" target="_blank">
                  @nottingham.prisa
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-columna">
            <h4>Horarios</h4>
            <ul>
              <li><Clock size={14} />Lun – Vie: 12:00 – 00:00</li>
              <li><Clock size={14} />Sáb – Dom: 11:00 – 01:00</li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Nottingham Prisa</p>
          <div className="footer-social">
            <a href="https://instagram.com/nottingham.prisa" target="_blank">
              <Instagram size={18} />
            </a>
            <a href="#" target="_blank">
              <Facebook size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer