import './App.css'
import NavBar from './components/navbar'
import HeroSection from './sections/hero-section'

function App() {
  return (
    <div className='w-screen overflow-y-auto'>
      <NavBar />
      <HeroSection />
    </div>
  )
}

export default App
