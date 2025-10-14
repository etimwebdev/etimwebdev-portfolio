import dynamic from 'next/dynamic'
import Hero from './components/Hero'

// Lazy load components that are not immediately visible
const About = dynamic(() => import('./components/About'), {
  loading: () => <div className="h-96 bg-gray-100 dark:bg-gray-800 animate-pulse" />
})
const Skills = dynamic(() => import('./components/Skills'), {
  loading: () => <div className="h-96 bg-gray-50 dark:bg-gray-900 animate-pulse" />
})
const Experience = dynamic(() => import('./components/Experience'), {
  loading: () => <div className="h-96 bg-gray-100 dark:bg-gray-800 animate-pulse" />
})
const Portfolio = dynamic(() => import('./components/Portfolio'), {
  loading: () => <div className="h-96 bg-gray-50 dark:bg-gray-800 animate-pulse" />
})
const Testimonials = dynamic(() => import('./components/Testimonials'), {
  loading: () => <div className="h-96 bg-gray-100 dark:bg-gray-900 animate-pulse" />
})
const Contact = dynamic(() => import('./components/Contact'), {
  loading: () => <div className="h-96 bg-gray-50 dark:bg-gray-900 animate-pulse" />
})
const Footer = dynamic(() => import('./components/Footer'), {
  loading: () => <div className="h-32 bg-gray-800 animate-pulse" />
})

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}