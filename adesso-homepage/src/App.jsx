import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Stats from './components/Stats'
import Industries from './components/Industries'
import CaseStudies from './components/CaseStudies'
import About from './components/About'
import News from './components/News'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Stats />
        <Industries />
        <CaseStudies />
        <About />
        <News />
        <CTA />
      </main>
      <Footer />
    </>
  )
}

export default App
