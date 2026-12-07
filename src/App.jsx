import Footer from './components/layout/Footer.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Hero from './components/home/Hero.jsx'
import Services from './components/home/Services.jsx'
import Fleet from './components/home/Fleet.jsx'
import HowItWorks from './components/home/HowItWorks.jsx'
import Partner from './components/home/Partner.jsx'
import Faq from './components/home/Faq.jsx'
import KpiSection from './components/kpi/KpiSection.jsx'
import NetworkSection from './components/network/NetworkSection.jsx'
import ScrollProgress from './components/ui/ScrollProgress.jsx'

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main-content" tabIndex="-1">
        <Hero />
        <Services />
        <Fleet />
        <HowItWorks />
        <KpiSection />
        <NetworkSection />
        <Partner />
        <Faq />
      </main>
      <Footer />
    </>
  )
}

export default App
