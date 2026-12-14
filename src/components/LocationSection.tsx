import { Clock, MapPin, Phone, MessageCircle, ExternalLink } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import { BUSINESS } from '../data/business'
import { buildWhatsAppLink, phoneHref } from '../lib/whatsapp'
import { WHATSAPP_ORDER_MESSAGE } from '../data/business'

/** Decorative schematic map — NOT a live Google Maps embed. */
function SchematicMap() {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="Schematic illustration of the Latur area"
      className="w-full h-auto rounded-2xl"
    >
      <rect width="400" height="300" rx="16" fill="#F3E5CE" />
      {/* blocks */}
      <g fill="#E7D9BE">
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2].map((col) => (
            <rect key={`${row}-${col}`} x={18 + col * 125} y={18 + row * 72} width={108} height={60} rx={8} />
          )),
        )}
      </g>
      {/* streets */}
      <g stroke="#D4B98F" strokeWidth="7" strokeLinecap="round">
        <line x1="0" y1="150" x2="400" y2="150" />
        <line x1="198" y1="0" x2="198" y2="300" />
        <line x1="140" y1="150" x2="140" y2="300" />
        <line x1="260" y1="0" x2="260" y2="150" />
      </g>
      {/* river */}
      <path d="M0 258 Q100 226 210 246 T400 238 L400 300 L0 300 Z" fill="#BFE0E4" opacity="0.85" />
      <text x="205" y="288" textAnchor="middle" fontSize="11" fill="#5B8B94" fontWeight="600">
        Musi River (illustrative)
      </text>
      {/* pin */}
      <g transform="translate(150,140)">
        <g className="float-slow">
          <circle r="26" fill="#C87539" opacity="0.22" />
          <path
            d="M0 -20 a13 13 0 0 1 13 13 c0 9 -13 20 -13 20 s-13 -11 -13 -20 a13 13 0 0 1 13 -13 z"
            fill="#C87539"
            stroke="#FFFCF6"
            strokeWidth="2.5"
          />
          <circle cy="-8" r="4.5" fill="#FFFCF6" />
        </g>
      </g>
      <text x="150" y="118" textAnchor="middle" fontSize="13" fontWeight="700" fill="#4B2618">
        Bangalore Iyengar Bakery
      </text>
      <text x="150" y="182" textAnchor="middle" fontSize="9.5" fill="#8B6651">
        Ausa Road, Adarsh Nagar, Latur
      </text>
      <text x="40" y="36" fontSize="11" fontWeight="700" fill="#C87539">
        Latur
      </text>
      {/* compass rose */}
      <g transform="translate(362,42)">
        <circle r="12" fill="#FFFCF6" stroke="#C87539" strokeWidth="1.6" />
        <path d="M0 -8 L4 4 L-4 4 Z" fill="#C87539" />
        <text y="-16" textAnchor="middle" fontSize="8" fontWeight="800" fill="#4B2618">
          N
        </text>
      </g>
    </svg>
  )
}

/** Location & opening hours — real data, Google Maps link, directions. */
export default function LocationSection() {
  const waLink = buildWhatsAppLink(WHATSAPP_ORDER_MESSAGE)

  return (
    <section id="location" className="relative overflow-hidden py-20 sm:py-28" aria-labelledby="location-title">
      <div className="absolute left-[-10rem] bottom-0 w-[32rem] h-[32rem] blob bg-caramel/22" aria-hidden="true" />

      <div className="relative container-x">
        <Reveal>
          <SectionHeader
            kicker="Visit"
            title="Find us in Latur"
            titleId="location-title"
            subtitle="Right on Ausa Road — walk in, order at the counter or on WhatsApp."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 items-stretch">
          {/* left: info */}
          <Reveal>
            <div className="flex flex-col h-full gap-5">
              <div className="card-warm p-6 flex items-start gap-4">
                <MapPin size={22} className="text-bakery-orange shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="display text-xl">Bangalore Iyengar Bakery</h3>
                  <p className="mt-1.5 text-muted-brown leading-relaxed">
                    {BUSINESS.address.line1},<br />
                    {BUSINESS.address.city}, {BUSINESS.address.state} {BUSINESS.address.pin}
                  </p>
                </div>
              </div>

              <div className="card-warm p-6 flex items-start gap-4">
                <Clock size={22} className="text-bakery-orange shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="display text-xl">Opening hours</h3>
                  <p className="mt-1.5 text-muted-brown">
                    {BUSINESS.hours.days} · {BUSINESS.hours.openHour} – {BUSINESS.hours.closeHour}
                  </p>
                  <p className="text-sm text-muted-brown">{BUSINESS.weeklyHoursApproximate}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-accent !py-3">
                  <ExternalLink size={17} aria-hidden="true" />
                  Open in Google Maps
                </a>
                <a href={phoneHref(BUSINESS.phoneTel)} className="btn btn-outline !py-3">
                  <Phone size={17} aria-hidden="true" />
                  Call now
                </a>
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary !py-3">
                  <MessageCircle size={17} aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </Reveal>

          {/* right: schematic illustration */}
          <Reveal delay={0.15}>
            <div className="card-warm p-5 h-full">
              <SchematicMap />
              <p className="mt-3 text-center text-[0.66rem] uppercase tracking-[0.22em] text-muted-brown italic">
                Illustrative — use Google Maps for precise directions
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
