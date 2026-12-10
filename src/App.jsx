import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, reduced } from './lib/gsap'
import { BrandDefs } from './components/ui'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Services from './components/Services'
import Grow from './components/Grow'
import Statement from './components/Statement'
import Products from './components/Products'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  // Rolagem suave com Lenis, sincronizada ao ScrollTrigger. Desligada com prefers-reduced-motion.
  useEffect(() => {
    if (reduced()) return
    const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -72 }, autoRaf: false })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => { gsap.ticker.remove(tick); lenis.destroy() }
  }, [])

  return (
    <>
      <BrandDefs />
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Nav />
      <main id="conteudo">
        <Hero />
        <Services />
        <Grow />
        <Statement />
        <Products />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
