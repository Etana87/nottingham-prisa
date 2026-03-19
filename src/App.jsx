import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Carta from './components/Carta'
import Galeria from './components/Galeria'
import Eventos from './components/Eventos'
import Reservas from './components/Reservas'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Carta />
        <Galeria />
        <Eventos />
        <Reservas />
        <Footer />
      </main>
    </>
  )
}

export default App