import { useEffect, useState } from 'react'
import { Navigation, Phone, ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import { faq } from '../../data/faq'
import { brand } from '../../config/brand'
import { gallery } from '../../data/gallery'
import { asset, site, tel } from '../../config/site'
import { DownloadMenu, Modal, Phones } from '../ui/Common'
export function Gallery() {
  const [index, set] = useState<number | null>(null)

  const step = (by: number) => set((i) => ((i ?? 0) + by + gallery.length) % gallery.length)
  useEffect(() => {
    if (index === null) return
    function arrow(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }
    window.addEventListener('keydown', arrow)
    return () => window.removeEventListener('keydown', arrow)
  }, [index])
  if (!site.showGallery || !gallery.length) return null
  return (
    <section id="gallery" className="wrap block-pad">
      <h2>Inside the World of Paozzz.</h2>
      <div className="columns-2 md:columns-3">
        {gallery.map((g, i) => (
          <button key={g.image} onClick={() => set(i)} className="mb-4">
            <img
              width={g.width}
              height={g.height}
              loading="lazy"
              src={asset(g.image)}
              alt={g.alt}
            />
          </button>
        ))}
      </div>
      {index !== null && (
        <Modal label="Outlet photos" close={() => set(null)}>
          <div className="lightbox">
            <img src={asset(gallery[index].image)} alt={gallery[index].alt} />
            <div className="actions">
              <button autoFocus aria-label="Previous photo" onClick={() => step(-1)}>
                <ChevronLeft />
              </button>
              <span aria-live="polite">
                {index + 1} / {gallery.length} · {gallery[index].alt}
              </span>
              <button aria-label="Next photo" onClick={() => step(1)}>
                <ChevronRight />
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  )
}
export function Visit() {
  return (
    <>
      <section id="visit" className="wrap block-pad partnership">
        <div>
          <div className="label">
            <MapPin />
            Visit Us
          </div>
          <h2>Your Little Mumbai in Azamgarh.</h2>
          <p>Come hungry. Leave with a little more Woww.</p>
          <div className="actions">
            <a className="btn" href={site.directions}>
              <Navigation />
              Get Directions
            </a>
            <a href={tel()}>
              <Phone />
              Call Paozzz
            </a>
          </div>
        </div>
        <address>
          <h3>{site.outlet}</h3>
          <p>{site.address}</p>
          <b>{site.services.join(' · ')}</b>
          {site.hours && <p>{site.hours}</p>}
          <Phones />
          <div className="actions">
            <a href={brand.instagram}>
              View Instagram <ArrowUpRight />
            </a>
            <DownloadMenu />
          </div>
        </address>
        {site.embed && (
          <iframe
            className="full"
            title="Paozzz location"
            src={site.embed}
            loading="lazy"
            width="100%"
            height="360"
            allowFullScreen
          />
        )}
      </section>
      <section id="faq" className="block-pad">
        <div className="wrap partnership">
          <div>
            <div className="label">FAQs</div>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div>
            {faq.map(([question, answer], i) => (
              <details name="faq" key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
                {i === 5 && <DownloadMenu />}
                {i === 8 && <Phones />}
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
