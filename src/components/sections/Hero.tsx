import { ArrowDown, MapPin, Utensils, Flame, Leaf, Heart, Star, Store } from 'lucide-react'
import { Chilli, Own, Veg } from '../ui/Common'
import { asset } from '../../config/site'
import { startingPrice, featured } from '../../data/menu'

function HeroArt() {
  return (
    <figure className="hero-art">
      <div className="sun" />
      <svg
        className="confetti"
        aria-hidden="true"
        viewBox="0 0 600 530"
        fill="none"
        strokeLinecap="round"
      >
        <path
          d="M-5 438C-76 307 96 321 55 377S-51 254 60 178 M496 380C704 318 579 208 580 297S686 322 749 187"
          stroke="#fbbb14"
          opacity=".78"
          strokeWidth="2"
          strokeDasharray="4 8"
        />
        <path
          d="M43 78 Q45 106 65 106Q45 108 43 135Q41 108 20 106Q41 104 43 78 M555 347q0 20 19 22q-18 0-19 23q-2-23-19-23q18-1 19-22M410 8q0 15 12 15q-12 1-12 17q-1-16-12-17q12 0 12-15"
          fill="#fbbb14"
        />
        <path d="m106 145 -18 -24m36 11 -7 -32m-26 58 -31 -12" stroke="#fff7e6" strokeWidth="6" />
      </svg>
      <Chilli className="hero-chilli" />
      <img
        className="hero-food"
        fetchPriority="high"
        width="1402"
        height="1122"
        src={asset('images/menu/og-750.avif')}
        srcSet={[520, 750, 1250]
          .map((w) => asset('images/menu/og-' + w + '.avif') + ' ' + w + 'w')
          .join(', ')}
        sizes="(max-width:760px) 92vw, (max-width:1350px) 46vw, 620px"
        alt="Illustration of Mumbai-style Vada Pao with green chillies"
      />
      {Number.isFinite(startingPrice) && (
        <div className="burst">
          <span>Vada Pao</span>
          <small>starting at</small>
          <strong>₹{startingPrice}</strong>
        </div>
      )}
      <figcaption>
        <svg
          aria-hidden="true"
          viewBox="0 0 88 47"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <path d="M85 35Q38 53 9 6M5 25L7 4L29 10" />
        </svg>
        {featured[0].name}
        <small>Illustration</small>
      </figcaption>
    </figure>
  )
}
export function Hero() {
  return (
    <>
      <section id="home" className="dark">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">
              <Veg />
              100% Pure Veg · Mumbai-Inspired Street Food
            </div>
            <h1>
              Woww in <br />
              <span>
                Every{' '}
                <em>
                  Pao.
                  <svg aria-hidden="true" viewBox="0 0 240 26">
                    <path
                      fill="#fa5030"
                      d="M2 22Q81 -9 238 9Q121 8 8 26ZM47 24Q112 7 229 15Q115 18 47 24"
                    />
                  </svg>
                </em>
              </span>
            </h1>
            <h2>Mumbai ke flavours. Azamgarh ka apna Paozzz.</h2>
            <p>
              From iconic Mumbai-style Vada Pao to buttery Pao Bhaji, fiery Misal Pao and our
              signature Paozza, discover a world of vegetarian street-food flavours made for every
              craving.
            </p>
            <div className="actions">
              <a href="#menu" className="btn">
                <Utensils />
                Explore Our Menu
                <ArrowDown />
              </a>
              <Own outline />
            </div>
            <a className="location" href="#visit">
              <MapPin />
              Now serving in Raidopur, Azamgarh.
            </a>
          </div>
          <HeroArt />
        </div>
      </section>
      <div id="highlights">
        <div className="wrap">
          {(
            [
              [Leaf, '100% Veg'],
              [Flame, 'Big Flavours'],
              [Store, 'Mumbai-Style'],
              [Heart, 'Everyday Cravings'],
              [Star, 'Woww in Every Pao'],
            ] as const
          ).map(([Icon, title]) => (
            <span key={title}>
              <Icon />
              {title}
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
