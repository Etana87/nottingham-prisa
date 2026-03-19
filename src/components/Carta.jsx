import { useState } from 'react'
import './Carta.css'

const MENU = {
  'Para abrir boca': [
    { nombre: 'Morcilla de Burgos', desc: 'Con cebolla caramelizada y pimiento de piquillo', precio: '9\'50€' },
    { nombre: 'Nachos', desc: 'Con guacamole y queso', precio: '10€' },
    { nombre: 'Nachos Mexicanos', desc: 'Con carne, crema agria, queso, guacamole y salsa mexicana', precio: '12\'50€' },
    { nombre: 'Tequeños', desc: 'Rellenos de queso con salsa de curry al mango', precio: '9\'50€' },
    { nombre: 'Queso de cabra frito', desc: 'Con salsa de frambuesa', precio: '9\'50€' },
    { nombre: 'Croquetas de jamón', desc: '', precio: '9€' },
    { nombre: 'Croquetas de queso', desc: '', precio: '9€' },
    { nombre: 'Croquetas de pollo de corral', desc: '', precio: '9€' },
    { nombre: 'Croquetas de boletus', desc: '', precio: '9€' },
    { nombre: 'Croquetas de cecina', desc: '', precio: '9\'50€' },
    { nombre: 'Mix de croquetas', desc: '', precio: '11€' },
  ],
  'Las de siempre': [
    { nombre: 'Patatas con brava, all i oli o bravio li', desc: '', precio: '8\'50€' },
    { nombre: 'Patatas de la abuela', desc: 'Fundidas con queso, bacon y salsa ranchera', precio: '10€' },
    { nombre: 'Patatas Nottingham', desc: 'Fundidas con queso, pulled pork y salsa ranchera', precio: '11\'50€' },
    { nombre: 'Crujientes de pollo', desc: 'Con mostaza y miel, y barbacoa', precio: '10€' },
    { nombre: 'Alitas BBQ', desc: '', precio: '10€' },
    { nombre: 'Berenjenas', desc: 'Rebozadas con miel de caña', precio: '9€' },
    { nombre: 'Huevos rotos con jamón', desc: '', precio: '12\'50€' },
    { nombre: 'Huevos rotos con chistorra y pimientos de padrón', desc: '', precio: '12\'50€' },
    { nombre: 'Oreja', desc: '', precio: '9\'50€' },
    { nombre: 'Oreja en salsa', desc: '', precio: '10\'50€' },
  ],
  'Tostas': [
    { nombre: 'Nottingham', desc: 'Solomillo, queso de cabra, cebolla caramelizada y salsa de ajo negro', precio: '11€' },
    { nombre: 'Gotham', desc: 'Crema de queso, aguacate y salmón', precio: '12€' },
    { nombre: 'Ruddington', desc: 'Tomate, queso, champiñones y pesto', precio: '9\'50€' },
    { nombre: 'Carlton', desc: 'Queso, pollo a la barbacoa y cebolla crujiente', precio: '10€' },
    { nombre: 'Bunny', desc: 'Bacon, queso, huevo y cebolla crujiente', precio: '9\'50€' },
    { nombre: 'Lenton', desc: 'Gulas con alioli', precio: '12\'50€' },
    { nombre: 'Wilford', desc: 'Queso brie, pollo y cebolla caramelizada', precio: '10€' },
  ],
  'Hamburguesas': [
    { nombre: 'Hamburguesa Clásica', desc: 'Carne de buey 200gr con lechuga, tomate, bacon, queso y cebolla', precio: '11€' },
    { nombre: 'Hamburguesa Nottingham', desc: 'Carne de buey 200gr con lechuga, queso de cabra, cebolla caramelizada y salsa de ajo negro', precio: '12\'50€' },
    { nombre: 'Ye Sheriff (Vegetariana)', desc: 'De champiñones con queso de cabra, manzana confitada, lechuga, tomate y cebolla', precio: '12€' },
    { nombre: 'Robin Hood', desc: 'Carne de buey 200gr con queso frito, bacon, queso, lechuga, tomate y salsa BBQ', precio: '11\'50€' },
    { nombre: 'Lady Marian', desc: 'Carne de buey 200gr con lechuga, tomate, cebolla, pepinillo bañado en queso cheddar con crujiente de bacon', precio: '11\'50€' },
    { nombre: 'Little Jhon', desc: 'Hamburguesa de pollo crujiente con lechuga, tomate, queso, bacon y salsa ranchera', precio: '12€' },
    { nombre: 'Byron', desc: 'Carne de buey 200gr con lechuga, tomate, cebolla, queso, mayonesa, bacon, jamón york y huevo frito', precio: '12€' },
    { nombre: 'Sir Hiss', desc: 'Carne de buey 200gr con queso, lechuga, daditos de queso de cabra, bacon, cebolla caramelizada, salsa trufada y chips de bacon', precio: '14€' },
    { nombre: 'Fray Tuck (Mexicana)', desc: 'Carne de buey 200gr con 4 quesos, chili de carne, pico de gallo y guacamole', precio: '13\'50€' },
    { nombre: 'Will Scarlet', desc: 'Carne de buey 200gr con queso cheddar, bacon crujiente, pulled pork, salsa Jack Daniel\'s y doritos bits', precio: '14€' },
    { nombre: 'Alan "Gofresa"', desc: 'Hamburguesa de pollo crujiente con lechuga, tomate, queso, bacon, crujiente de jamón y salsa baconnaise', precio: '13\'50€' },
    { nombre: 'Lady Kluck', desc: 'Carne de buey 200gr con queso cheddar, bacon caramelizado y salsa de huevo frito en nuestro especial pan de donuts', precio: '13\'50€' },
    { nombre: 'Gisborne', desc: 'Hamburguesa smash con mezcla de quesos, pepinillos, bacon, cebolla crujiente y mayonesa de chorizo', precio: '13\'50€' },
  ],
  'Raciones de mar': [
    { nombre: 'Boquerones fritos', desc: '', precio: '9€' },
    { nombre: 'Calamares a la andaluza', desc: '', precio: '11\'50€' },
    { nombre: 'Chopitos', desc: '', precio: '12\'50€' },
    { nombre: 'Rejos de pota', desc: '', precio: '13€' },
    { nombre: 'Sepia a la plancha', desc: '', precio: '14€' },
  ],
  'Ensaladas': [
    { nombre: 'Ensalada César', desc: 'Mezclum, pollo, queso, bacon, picatostes y salsa césar', precio: '10\'50€' },
    { nombre: 'Ensalada de tomate', desc: 'Tomate, ventresca y cebolla morada', precio: '11\'50€' },
    { nombre: 'Ensalada de la casa', desc: 'Mezclum, queso de cabra, bacon, nueces, pasas y crema de módena', precio: '12€' },
    { nombre: 'Ensalada frutos del bosque', desc: 'Lechuga, cebolla, cherry, pasas, queso, crujiente de jamón y balsámico de frutos rojos', precio: '11\'50€' },
  ],
  'Bocadillos': [
    { nombre: 'Chivito', desc: 'Lomo, bacon, queso, lechuga, tomate y mayonesa', precio: '10€' },
    { nombre: 'Almussafes', desc: 'Sobrasada, queso y cebolla pochada', precio: '9€' },
    { nombre: 'El Típico', desc: 'Bocadillo de calamares', precio: '10€' },
  ],
  'Postres': [
    { nombre: 'Tartas caseras', desc: '', precio: '5\'50€' },
    { nombre: 'Gofre con helado', desc: '', precio: '5€' },
    { nombre: 'Tortitas', desc: '', precio: '4\'50€' },
    { nombre: 'Brownie con helado', desc: '', precio: '5€' },
    { nombre: 'Coulant de chocolate con helado', desc: '', precio: '5€' },
  ],
}

function Carta() {
  const [categoriaActiva, setCategoriaActiva] = useState('Para abrir boca')

  const platos = MENU[categoriaActiva]

  return (
    <section className="carta" id="carta">
      <div className="carta-header">
        <span className="carta-etiqueta">Nuestra carta</span>
        <h2 className="carta-titulo">¿Qué te apetece hoy?</h2>
      </div>

      <div className="carta-tabs">
        {Object.keys(MENU).map((categoria) => (
          <button
            key={categoria}
            className={`carta-tab ${categoriaActiva === categoria ? 'activo' : ''}`}
            onClick={() => setCategoriaActiva(categoria)}
          >
            {categoria}
          </button>
        ))}
      </div>

      <div className="carta-platos">
        {platos.map((plato, index) => (
          <div key={index} className="carta-plato">
            <div className="carta-plato-info">
              <p className="carta-plato-nombre">{plato.nombre}</p>
              {plato.desc && <p className="carta-plato-desc">{plato.desc}</p>}
            </div>
            <span className="carta-plato-precio">{plato.precio}</span>
          </div>
        ))}
      </div>

      <p className="carta-nota">Consulta por nuestra carta de alérgenos</p>
    </section>
  )
}

export default Carta