/**
 * Garcias Auto Repair — marketing site
 * Sections: Hero, Trust, Services, About, Reviews, Location/Contact, Footer
 */
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { TrustSection } from './components/TrustSection'
import { Services } from './components/Services'
import { About } from './components/About'
import { Reviews } from './components/Reviews'
import { LocationContact } from './components/LocationContact'
import { Footer } from './components/Footer'
import { MobileCtaBar } from './components/MobileCtaBar'

export default function App() {
  return (
    <>
      <Navbar />
      <MobileCtaBar />
      <main>
        <Hero />
        <TrustSection />
        <Services />
        <About />
        <Reviews />
        <LocationContact />
      </main>
      <Footer />
    </>
  )
}
