import { useState } from 'react'
import Navigation from './Components/Navigation'
import Hero from './Components/Hero'
import FeaturedCakes from './Components/FeaturedCakes'
import About from './Components/About'
import Testimonials from './Components/Testimonials'
import OrderForm from './Components/OrderForm'
import Footer from './Components/Footer'

function App() {
  const [showOrderForm, setShowOrderForm] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation onOrderClick={() => setShowOrderForm(true)} />
      <Hero id="hero" onOrderClick={() => setShowOrderForm(true)} />
      <FeaturedCakes id="cakes" onOrderClick={() => setShowOrderForm(true)} />
      <About id="about" />
      <Testimonials id="testimonials" />
      <Footer />
      <OrderForm open={showOrderForm} onClose={() => setShowOrderForm(false)} />
    </div>
  )
}

export default App
