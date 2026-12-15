import { Clock, MapPin, MessageCircle, Phone, Star } from 'lucide-react'
import { BUSINESS } from '../data/business'
import { buildWhatsAppLink, phoneHref } from '../lib/whatsapp'

export default function Footer() {
  const waLink = buildWhatsAppLink('Hi Bangalore Iyengar Bakery, I have a question about an order.')
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark-chocolate text-cream relative overflow-hidden" aria-label="Footer">
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-bakery-orange/15 blur-[70px] pointer-events-none" />
      <div className="container-x py-12 sm:py-16 relative">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-cream text-chocolate font-display font-bold text-lg">
                BI
              </span>
              <div>
                <p className="font-display font-bold text-lg leading-tight">{BUSINESS.name}</p>
                <p className="text-cream/60 text-xs uppercase tracking-[0.2em] mt-0.5">Freshly baked · daily</p>
              </div>
            </div>
            <p className="mt-5 text-cream/70 text-sm leading-relaxed">
              A local bakery in Latur — bread, cakes, croissants, cookies &amp; pastries, served every day of the year.
            </p>
            <div className="chip mt-5 bg-cream/10 border-cream/25 text-cream">
              <Star size={15} className="fill-caramel text-caramel" aria-hidden="true" />
              {BUSINESS.rating.value.toFixed(1)}/{BUSINESS.rating.max} · {BUSINESS.rating.reviews} Google reviews
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h3 className="text-xs uppercase tracking-[0.25em] text-caramel font-semibold">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a className="text-cream/80 hover:text-caramel transition-colors" href="#menu">
                  Menu
                </a>
              </li>
              <li>
                <a className="text-cream/80 hover:text-caramel transition-colors" href="#offers">
                  Special offers
                </a>
              </li>
              <li>
                <a className="text-cream/80 hover:text-caramel transition-colors" href="#about">
                  About us
                </a>
              </li>
              <li>
                <a className="text-cream/80 hover:text-caramel transition-colors" href="#gallery">
                  Gallery
                </a>
              </li>
              <li>
                <a className="text-cream/80 hover:text-caramel transition-colors" href="#reviews">
                  Reviews
                </a>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] text-caramel font-semibold">Contact</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-cream/85">
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-caramel" aria-hidden="true" />
                <span>
                  {BUSINESS.address.line1},<br />
                  {BUSINESS.address.city}, {BUSINESS.address.state} {BUSINESS.address.pin}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-caramel" aria-hidden="true" />
                <a href={phoneHref(BUSINESS.phoneTel)} className="hover:text-caramel transition-colors">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <MessageCircle size={18} className="mt-0.5 shrink-0 text-caramel" aria-hidden="true" />
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-caramel transition-colors"
                >
                  WhatsApp us
                </a>
              </li>
              <li className="flex gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-caramel" aria-hidden="true" />
                <span>
                  {BUSINESS.hours.days} · {BUSINESS.hours.openHour} – {BUSINESS.hours.closeHour}
                  <br />
                  <span className="text-xs text-cream/60">{BUSINESS.weeklyHoursApproximate}</span>
                </span>
              </li>
            </ul>
          </div>

          {/* Visit / map */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] text-caramel font-semibold">Visit us</h3>
            <p className="mt-4 text-sm text-cream/80 leading-relaxed">
              Find us on Google Maps for directions and the latest hours.
            </p>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent !py-2.5 mt-4 text-sm"
            >
              <MapPin size={17} aria-hidden="true" />
              Open in Google Maps
            </a>
            <p className="mt-4 text-xs text-cream/50">No website, no app — just walk in or tap WhatsApp.</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/60">
          <p>
            © {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p>
            {BUSINESS.address.city}, {BUSINESS.address.state}, {BUSINESS.address.country}
          </p>
        </div>
      </div>
    </footer>
  )
}
