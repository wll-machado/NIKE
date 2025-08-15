import './App.css'
import CustomerReviews from './sections/CustomerReviews'
import Footer from './sections/Footer'
import Hero from './sections/Hero'
import Nav from './sections/Nav'
import PopularProducts from './sections/PopularProducts'
import Services from './sections/Services'
import SpecialOffers from './sections/SpecialOffers'
import Subscriber from './sections/Subscriber'
import SuperQuality from './sections/SuperQuality'

function App() {
  

  return (
    <main className="relative ">
       <Nav/>
      <section className='xl:padding-1 wide:padding-r padding-b'>
        <Hero/>
      </section>
      
      <section className='padding'>
        <PopularProducts/>
      </section>

      <section className='padding'>
        <SuperQuality/>
      </section>

      <section className='padding-x py-10'>
        <Services/>
      </section>

      <section className='padding'>
        <SpecialOffers/>
      </section>

      <section className='bg-pale-blue padding '>
        <CustomerReviews/>
      </section>

      <section className='padding-x sm:py-32 py-16 w-full'>
        <Subscriber/>
      </section>

      <section className='padding-x bg-black padding-t pb-8'>
        <Footer/>
      </section>
    </main>
  )
}

export default App
