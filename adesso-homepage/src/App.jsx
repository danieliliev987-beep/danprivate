import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CosaFacciamo from './components/Services'
import ChiSiamo from './components/About'
import SuCosaLavoriamo from './components/News'
import Contattaci from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CosaFacciamo />
        <ChiSiamo />
        <SuCosaLavoriamo />
        <Contattaci />
      </main>
      <Footer />
    </>
  )
}

export default App
