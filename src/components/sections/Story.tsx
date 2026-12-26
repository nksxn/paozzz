import { ArrowRight, Leaf, MapPin, Heart, Lightbulb, IndianRupee, Store, Pizza } from 'lucide-react'
import { brand } from '../../config/brand'
import { asset } from '../../config/site'
import { featured, formatPrice, signature, startingPrice } from '../../data/menu'
import { categoryFor } from '../../data/categories'
import { Logo, Veg, Chilli } from '../ui/Common'
export function Story() {
  return (
    <>
      <section id="about" className="wrap block-pad">
        <div className="story">
          <div className="poster">
            <Logo large />
            <Chilli />
            <strong>
              Desi at Heart.
              <br />
              Woww in Every Bite.
            </strong>
          </div>
          <div>
            <div className="label">Our Story</div>
            <h2>From the Streets of Mumbai to the Heart of Azamgarh.</h2>
            <p>Paozzz was born from a simple idea — great street food should know no boundaries.</p>
            <p>
              Inspired by the vibrant food culture of Maharashtra and the bustling streets of
              Mumbai, Paozzz brings iconic regional favourites together with modern vegetarian fast
              food.
            </p>
            <p>
              From our OG Vada Pao and Bombay Classic Pao Bhaji to our signature Paozza, every dish
              celebrates bold flavours, everyday cravings and the joy of sharing good food.
            </p>
            <p>
              Starting our journey in Azamgarh, Uttar Pradesh, our ambition is to bring the Paozzz
              experience to cities across India.
            </p>
          </div>
        </div>
        <div className="pillars">
          <div>
            <h3>Our Motto</h3>
            <b>{brand.motto}</b>
            <p>
              Bring excitement and joy to everyday food experiences through memorable vegetarian
              street-food flavours.
            </p>
          </div>
          <div>
            <h3>Our Mission</h3>
            <p>{brand.mission}</p>
          </div>
          <div>
            <h3>Our Vision</h3>
            <p>{brand.vision}</p>
          </div>
        </div>
        <p className="values">
          <b>Our values</b> Vegetarian food, regional inspiration, affordability, creativity and a
          focus on customer experience, quality and consistency.
        </p>
      </section>
      <section id="featured" className="block-pad">
        <div className="wrap">
          <div className="label">Mumbai Classics</div>
          <h2>Straight from the Streets of Mumbai.</h2>
          <p>Iconic flavours. Desi favourites. A whole lot of Woww.</p>
          <div className="food-grid">
            {featured.map((dish) => {
              const cat = categoryFor(dish.categoryId)
              return (
                <article key={dish.id}>
                  {dish.image && (
                    <img
                      src={asset(dish.image)}
                      loading="lazy"
                      width="520"
                      height="520"
                      alt={dish.imageAlt}
                    />
                  )}
                  <div className="flex items-center justify-between">
                    <Veg />
                    <strong className="price">{formatPrice(dish)}</strong>
                  </div>
                  <h3>{dish.name}</h3>
                  <p>{dish.description}</p>
                  <small>
                    {dish.servingSize || cat.servingSize}{' '}
                    {cat.notes && (
                      <>
                        <br />
                        {cat.notes}
                      </>
                    )}{' '}
                    {dish.isAvailable === false && 'Unavailable'}
                  </small>
                </article>
              )
            })}
          </div>
          <small>Food artwork is illustrative.</small>
        </div>
      </section>
      <section className="dark" id="paozza">
        <div className="wrap promo block-pad">
          <div>
            <div className="label">Our signature</div>
            <h2>
              Meet the <br />
              <span>{signature.name}.</span>
            </h2>
            <h3>Pao Meets Pizza. Cravings Meet Woww.</h3>
            <p>{signature.description}</p>
            <a className="btn" href="#menu">
              Discover Our Menu <ArrowRight />
            </a>
          </div>
          <div className="paozza-art">
            <svg
              viewBox="0 0 360 310"
              aria-hidden="true"
              stroke="#441e57"
              strokeWidth="7"
              strokeLinejoin="round"
              fill="#fff7e6"
            >
              <path d="M42 71Q146-2 303 68L196 273Q184 293 177 271L151 229V254Q139 275 130 248L129 194Z" />
              <path
                d="M39 90Q12 70 39 48Q158-21 312 47Q344 65 309 93Q169 35 39 90Z"
                fill="#ef472c"
              />
              <path
                d="M98 161V123Q101 86 173 85Q247 86 250 123V161Q164 184 98 161Z"
                fill="#fbbb14"
              />
              <path
                d="M139 90Q103 113 161 134Q197 137 182 99M98 144Q181 157 249 143M170 208L184 224L209 189"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
            <strong>{formatPrice(signature)}</strong>
          </div>
        </div>
      </section>
    </>
  )
}
const reasons = [
  [Leaf, '100% Pure Veg', 'A completely vegetarian street-food menu.'],
  [
    MapPin,
    'Mumbai-Inspired Flavours',
    'Iconic Maharashtrian favourites and modern street-food combinations.',
  ],
  [
    Heart,
    'Something for Every Craving',
    'From Vada Pao and Pao Bhaji to pizza, momos, Chinese food and refreshing beverages.',
  ],
  [Lightbulb, 'Signature Creativity', 'Discover Paozza, our distinctive pao-meets-pizza creation.'],
  [
    IndianRupee,
    'Everyday Affordability',
    Number.isFinite(startingPrice)
      ? 'Explore a wide range of food choices, with Vada Pao starting at ₹' + startingPrice + '.'
      : 'Explore our full range of street food.',
  ],
  [
    Store,
    'Dine-in or Takeaway',
    'Enjoy the Paozzz experience at our Azamgarh outlet or take your favourites with you.',
  ],
] as const
export function Why() {
  return (
    <section id="why-paozzz" className="block-pad">
      <div className="wrap">
        <div className="label">
          <Pizza />
          Why Paozzz
        </div>
        <h2>Not Just Another Bite.</h2>
        <div className="reasons">
          {reasons.map(([Icon, title, body]) => (
            <article key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
