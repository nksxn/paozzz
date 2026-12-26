import { useEffect, useRef, type ReactNode } from 'react'
import { X, Phone, Download, ExternalLink, MessageCircle } from 'lucide-react'
import { brand } from '../../config/brand'
import { asset, site, tel, whatsapp } from '../../config/site'
import { franchise } from '../../config/franchise'

export function Logo({ large = false }: { large?: boolean }) {
  return (
    <img
      className="logo"
      src={asset(large ? brand.largeLogo : brand.logo)}
      width={large ? 640 : 200}
      height={large ? 754 : 236}
      alt="Paozzz"
      loading={large ? 'lazy' : 'eager'}
    />
  )
}
export function Veg() {
  return <span className="veg" role="img" aria-label="Vegetarian" />
}
export function Phones() {
  return (
    <div className="phones">
      {site.phones.map((phone) => (
        <a key={phone} href={tel(phone)}>
          <Phone size={16} />
          +91 {phone}
        </a>
      ))}
    </div>
  )
}
export function WhatsApp({ business = false }: { business?: boolean }) {
  const link = whatsapp(business)
  return link ? (
    <a className="btn" href={link}>
      <MessageCircle />
      WhatsApp<span className="sr-only"> enquiry</span>
    </a>
  ) : null
}
export function DownloadMenu({ view = false }: { view?: boolean }) {
  return (
    <a
      className="pdf"
      href={asset(site.pdf)}
      download={view ? undefined : true}
      target={view ? '_blank' : undefined}
      rel="noopener"
    >
      {view ? (
        <>
          <ExternalLink />
          View Menu PDF
        </>
      ) : (
        <>
          <Download />
          Download Menu
        </>
      )}
    </a>
  )
}
export function Own({ outline = false }: { outline?: boolean }) {
  return franchise.available ? (
    <a className={'btn own ' + (outline ? 'outline-btn' : '')} href="#franchise">
      Own a Paozzz <span aria-hidden>↗</span>
    </a>
  ) : null
}
export function Modal({
  label,
  close,
  children,
}: {
  label: string
  close: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current!,
      old = document.body.style.overflow
    el.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = old
      el.close()
    }
  }, [])
  return (
    <dialog
      aria-label={label}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="modal-body">
        <button type="button" className="icon close" onClick={close} aria-label="Close">
          <X />
        </button>
        {children}
      </div>
    </dialog>
  )
}
export function Privacy() {
  return (
    <details id="privacy">
      <summary>Privacy Policy</summary>
      <p>{site.privacy}</p>
      <Phones />
    </details>
  )
}
export function Chilli({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 96 72"
      fill="none"
      stroke="#32183c"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d="M6 59Q42 66 59 26C71 3 95 26 77 44Q49 76 6 59Z" fill="#ee4326" />
      <path d="M61 22 Q67 12 78 19Q82 10 77 5Q88 3 83 22L86 33L76 28L73 34L69 25Z" fill="#91bc37" />
      <path d="M49 51Q59 45 63 35" stroke="#ffbc65" strokeWidth="4" />
    </svg>
  )
}
