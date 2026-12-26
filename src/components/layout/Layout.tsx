import { useEffect, useState } from 'react'
import { Menu, ArrowUp, ArrowUpRight, Phone, MapPin } from 'lucide-react'
import { DownloadMenu, Logo, Modal, Own, Phones, Privacy, Veg, WhatsApp } from '../ui/Common'
import { brand } from '../../config/brand'
import { franchise } from '../../config/franchise'
import { site, tel } from '../../config/site'
import { categories } from '../../data/categories'
const links = [
  ['home', 'Home'],
  ['about', 'Our Story'],
  ['menu', 'Menu'],
  ['paozza', 'Paozza'],
  ['franchise', 'Franchise'],
  ['visit', 'Visit Us'],
].filter(([id]) => id !== 'franchise' || franchise.available)
export function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const sections = [
      'home',
      'about',
      'featured',
      'paozza',
      'menu',
      'why-paozzz',
      'gallery',
      'franchise',
      'franchise-journey',
      'franchise-enquiry',
      'visit',
      'faq',
    ]
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    function update() {
      const id =
        sections.filter((el) => el!.getBoundingClientRect().top <= 145).at(-1)?.id || 'home'
      setActive(
        id.startsWith('franchise')
          ? 'franchise'
          : id === 'faq'
            ? 'visit'
            : id === 'featured'
              ? 'about'
              : id === 'why-paozzz' || id === 'gallery'
                ? 'menu'
                : id,
      )
    }
    function resize() {
      if (window.innerWidth >= 900) setOpen(false)
      update()
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', resize)
    }
  }, [])
  const nav = (
    <nav aria-label="Primary">
      {links.map(([id, title]) => (
        <a
          key={id}
          aria-current={id === active ? 'location' : undefined}
          href={'#' + id}
          onClick={() => setOpen(false)}
        >
          {title}
        </a>
      ))}
    </nav>
  )
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <div id="announcement">
        <Veg />
        100% PURE VEG <b>·</b> FRESH <b>·</b> HOT <b>·</b> DESI <b>·</b> MUMBAI-STYLE
      </div>
      <header id="header">
        <div className="wrap flex items-center justify-between">
          <a href="#home" aria-label="Paozzz home">
            <Logo />
          </a>
          {nav}
          <Own />
          <Floating />
          <button
            className="icon hamburger"
            aria-label="Open navigation"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
        {open && (
          <Modal close={() => setOpen(false)} label="Site navigation">
            <div className="drawer">
              <Logo />
              {nav}
              <a href="#visit" onClick={() => setOpen(false)}>
                <MapPin />
                Raidopur, Azamgarh
              </a>
            </div>
          </Modal>
        )}
      </header>
    </>
  )
}
export function Footer() {
  return (
    <footer id="footer" className="dark">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Logo />
            <h3>{brand.tagline}</h3>
            <p>{brand.description}</p>
          </div>
          <div>
            <h3>Explore</h3>
            {links.map(([id, text]) => (
              <a key={id} href={'#' + id}>
                {text}
              </a>
            ))}
            {franchise.available && <a href="#franchise-enquiry">Franchise enquiry</a>}
            <a href="#faq">FAQs</a>
          </div>
          <div>
            <h3>Our menu</h3>
            <div className="columns-2">
              {categories.map((c) => (
                <a key={c.id} href={'#menu-' + c.id}>
                  {c.name}
                </a>
              ))}
            </div>
            <DownloadMenu />
          </div>
          <div>
            <h3>{site.outlet}</h3>
            <p>{site.address}</p>
            <p>{site.services.join(' · ')}</p>
            <Phones />
            <a href={brand.instagram}>
              @paozzz.official <ArrowUpRight />
            </a>
          </div>
        </div>
        <Privacy />
        <div className="closing">
          <span>© {new Date().getFullYear()} Paozzz</span>
          <b>Made for Cravings. Built for Woww.</b>
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  )
}
function Floating() {
  const [show, set] = useState(false)
  useEffect(() => {
    const update = () => set(window.scrollY > window.innerHeight * 0.85)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return show ? (
    <div className="floating">
      <WhatsApp />
      <a href={tel()} aria-label="Call Paozzz">
        <Phone />
      </a>
      <a href="#home" aria-label="Back to top">
        <ArrowUp />
      </a>
    </div>
  ) : null
}
