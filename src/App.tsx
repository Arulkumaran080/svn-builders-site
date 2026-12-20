import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Services from './components/sections/Services'
import Capabilities from './components/sections/Capabilities'
import Projects from './components/sections/Projects'
import WhyChooseUs from './components/sections/WhyChooseUs'
import Contact from './components/sections/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Capabilities />
        <Projects />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
