import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="inicio">
      <p className="hero-subtitulo">Bar · Restaurante</p>
      <h1 className="hero-titulo">Nottingham<br />Prisa</h1>
      <p className="hero-descripcion">
        Cocina con personalidad, ambiente de barrio y las mejores hamburguesas de la ciudad.
      </p>
      <a href="#carta" className="hero-boton">Ver la carta</a>
      <div className="hero-separador"></div>
    </section>
  )
}

export default Hero