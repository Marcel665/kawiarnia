import './App.scss'
import Navbar from './components/Navbar'
import Intro from './components/Intro'
import Menu from './components/Menu'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import { useRef } from 'react'

function App() {
  const introRef = useRef(null);
  return (
    <>
      <Navbar/>
      <header>
        <div className='banner-box'>
          <p className='sub_text'>Spokojna przestrzeń dla każdego</p>
          <h1>Kropla Nocy</h1>
          <p>Najwyższej jakości kawa.</p>
          <div>
            <button onClick={() => {
              introRef.current.scrollIntoView();
            }}>O nas</button>
            <button className='btn_og'>Menu</button>
          </div>
        </div>
      </header>
      <main>
        <Intro ref={introRef}/>
        <Menu/>
        <Testimonials/>
        <Contact/>
      </main>
      <footer>
        <div className='footer-box'>
          <div>
            <p>Gdzie jesteśmy?</p>
            <p><b>*lokalizacja*</b></p>
          </div>
          <div>
            <p>Godziny pracy</p>
            <p>
              <span>Poniedzialek - Piątek</span>
              <span></span>
              <span>07:00 - 18:00</span>
            </p>
            <p>
              <span>Sobota</span>
              <span></span>
              <span>08:00 - 14:00</span>
            </p>
            <p>
              <span>Niedziela</span>
              <span></span>
              <span>Zamknięte</span>
            </p>
          </div>
          <div>
            <p>Kontakt</p>
            <p><b>Tel:</b> 233 211 233</p>
            <p><b>Email:</b> kropla@nocy.pl</p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
