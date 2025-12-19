import './App.css'
import NavBar from './components/navbar'
import Footer from './others/footer'
import AboutSection from './sections/about-section'
import BlogSection from './sections/blog-section'
import CostumersSection from './sections/costumers-section'
import FeaturesSection from './sections/features-section'
import HeroSection from './sections/hero-section'
import HowToUseSection from './sections/howtouse-section'
import ScreenshotSection from './sections/screenshot-section'
import TeamSection from './sections/team-section'

function App() {
  return (
    <div className='w-screen min-h-screen overflow-y-auto'>
      <NavBar />
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <ScreenshotSection />
      <HowToUseSection />
      <TeamSection />
      <CostumersSection />
      <BlogSection />
      <Footer />
    </div>
  )
}

export default App
