import { lazy, Suspense } from 'react'
import { ArrowRight, Phone, Send, MessagesSquare, MapPinned, Handshake, Store } from 'lucide-react'
import { franchise } from '../../config/franchise'
import { tel } from '../../config/site'
import { endpoint } from '../../services/franchiseService'
import { Phones, WhatsApp } from '../ui/Common'
const Form = lazy(() => import('./FranchiseForm'))
const icons = [Send, MessagesSquare, MapPinned, Handshake, Store]
export function Franchise() {
  if (!franchise.available) return null
  return (
    <>
      <section className="dark" id="franchise">
        <div className="wrap block-pad">
          <div className="label">Franchise opportunities · India</div>
          <div className="partnership">
            <div>
              <h2>
                Own the <span>Woww.</span>
              </h2>
              <h3>Bring Paozzz to Your City.</h3>
              <p>
                Paozzz is on a mission to bring Mumbai-inspired vegetarian street food to more
                cities across India. We are looking to connect with passionate entrepreneurs who
                share our vision of building a distinctive and memorable Indian fast-food brand.
              </p>
              <div className="actions">
                <a href="#franchise-enquiry" className="btn">
                  Become a Franchise Partner <ArrowRight />
                </a>
                <a href={tel()}>
                  <Phone />
                  Talk to Our Team
                </a>
              </div>
            </div>
            <div>
              <h3>The Paozzz concept</h3>
              <p>
                A vegetarian quick-service restaurant with Maharashtrian favourites at its heart, a
                wide range of affordable street food, a distinctive mascot and a signature dish of
                its own, Paozza.
              </p>
              <details>
                <summary>Potential franchise support</summary>
                <p>
                  These are areas for discussion. Specific support depends on the final partnership
                  agreement.
                </p>
                <ul>
                  {franchise.support.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </details>
              {franchise.showFormats && (
                <details>
                  <summary>Outlet formats</summary>
                  {franchise.formats.map(([name, description]) => (
                    <p key={name}>
                      <b>{name}</b> — {description}
                    </p>
                  ))}
                </details>
              )}
              <details>
                <summary>Investment & outlet requirements</summary>
                <p>
                  Contact our team to discuss franchise investment, outlet requirements and
                  partnership opportunities.
                </p>
                {Object.entries(franchise.terms).map(
                  ([title, value]) =>
                    value && (
                      <p key={title}>
                        {title} — {value}
                      </p>
                    ),
                )}
              </details>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap block-pad" id="franchise-journey">
        <div className="label">How it works</div>
        <h2>Your Journey to Owning a Paozzz.</h2>
        <p>Here’s what the process could look like. Each enquiry is reviewed individually.</p>
        <ol>
          {franchise.steps.map((step, i) => {
            const Icon = icons[i] || Store
            return (
              <li key={step}>
                <Icon />
                <b>
                  {i + 1}. {step}
                </b>
              </li>
            )
          })}
        </ol>
      </section>
      <section id="franchise-enquiry">
        <div className="wrap block-pad partnership">
          <div>
            <div className="label">Franchise enquiry</div>
            <h2>Let’s Bring the Woww to Your City.</h2>
            <p>
              Contact our team to discuss franchise investment, outlet requirements and partnership
              opportunities.
            </p>
          </div>
          <div>
            {endpoint() ? (
              <Suspense fallback={<p>Loading enquiry form…</p>}>
                <Form />
              </Suspense>
            ) : (
              <>
                <h3>Talk to Our Team</h3>
                <p>
                  Online enquiry submission isn’t configured yet. Please call us directly to discuss
                  your city and plans.
                </p>
              </>
            )}
            <Phones />
            <WhatsApp business />
          </div>
        </div>
      </section>
    </>
  )
}
