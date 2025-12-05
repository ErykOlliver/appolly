import './App.css'
import NavBar from './components/navbar'
import AboutSection from './sections/about-section'
import HeroSection from './sections/hero-section'

function App() {
  return (
    <div className='w-screen overflow-y-auto'>
      <NavBar />
      <HeroSection />
      <AboutSection />
    </div>
  )
}

export default App
