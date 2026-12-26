import { useEffect } from 'react'
import { inView, animate } from 'motion'
import { Header, Footer } from './components/layout/Layout'
import { Hero } from './components/sections/Hero'
import { Story, Why } from './components/sections/Story'
import { Menu } from './components/sections/Menu'
import { Franchise } from './components/sections/Franchise'
import { Gallery, Visit } from './components/sections/Visit'

export default function App() {
  useEffect(() => {
    if (
      !window.IntersectionObserver ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    return inView('.block-pad h2,.poster,.paozza-art,#franchise-journey li', (el) => {
      animate(el, { opacity: [0.75, 1], y: [14, 0] }, { duration: 0.38, ease: 'easeOut' })
    })
  }, [])
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Story />
        <Menu />
        <Why />
        <Gallery />
        <Franchise />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
