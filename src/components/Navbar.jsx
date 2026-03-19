import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#inicio" className="navbar-logo">Nottingham Prisa</a>
      <ul className="navbar-links">
        <li><a href="#carta">Carta</a></li>
        <li><a href="#galeria">Galería</a></li>
        <li><a href="#eventos">Eventos</a></li>
        <li><a href="#reservas">Reservas</a></li>
        <li><a href="#contacto">Contacto</a></li>
      </ul>
      <a href="#reservas" className="navbar-reserva">Reservar</a>
    </nav>
  )
}

export default Navbar