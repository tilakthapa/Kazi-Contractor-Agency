import Header from './components/Header'
import Hero from './components/Hero'
import Testimonials from './components/Testimonials'
import BeforeAfter from './components/BeforeAfter'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import LeadForm from './components/LeadForm'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import TimedPopup from './components/TimedPopup'

export default function App() {

  return (
    <div className="bg-white">
      <Header />
      <main className="">
        <Hero />
        <TimedPopup />
        <section className="">
          <LeadForm />
          <Services />
          <Testimonials />
          <WhyChooseUs />
          <BeforeAfter />
          <FAQ />
        </section>
      </main>
      <Footer />
    </div>
  )
}