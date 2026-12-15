import { Clock, MapPin, Star, Wheat } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import { BUSINESS } from '../data/business'

/** Decorative bakery stall illustration — NOT a photograph of the bakery. */
function BakeryStallIllustration() {
  return (
    <svg
      viewBox="0 0 360 300"
      role="img"
      aria-label="Stylized illustration of a bakery stall"
      className="w-full h-auto"
    >
      {/* sky glow */}
      <ellipse cx="180" cy="90" rx="150" ry="80" fill="#EAD7BD" opacity="0.55" />
      {/* awning */}
      <g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <polygon
            key={i}
            points={`${i * 52 + 8},30  ${(i + 1) * 52 + 8},30  ${(i + 1) * 52 + 18},78  ${i * 52 + 18},78`}
            fill={i % 2 ? '#FFF4E3' : '#C87539'}
          />
        ))}
        <rect x="2" y="26" width="356" height="8" rx="3" fill="#4B2618" />
        <path
          d="M8 78 Q33 96 58 78 Q84 96 110 78 Q136 96 162 78 Q188 96 214 78 Q240 96 266 78 Q292 96 318 78 Q344 96 360 78 L360 84 L8 84 Z"
          fill="#4B2618"
        />
      </g>
      {/* counter */}
      <rect x="26" y="168" width="308" height="26" rx="6" fill="#8A5A33" />
      <rect x="26" y="194" width="308" height="66" rx="6" fill="#6D4526" />
      <rect x="26" y="194" width="308" height="5" fill="#5A371E" />
      {/* buns row */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <ellipse cx={70 + i * 76} cy="160" rx="22" ry="17" fill="#D99A45" />
          <path
            d={`M${54 + i * 76} 155 Q${70 + i * 76} 144 ${86 + i * 76} 155`}
            stroke="#8B5E2C"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      ))}
      {/* wheat stalk decoration */}
      <path d="M322 50 q-6 40 -2 78" stroke="#C68A3E" strokeWidth="3" fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M322 ${60 + i * 17} q-12 -4 -14 -14 M322 ${60 + i * 17} q12 -4 14 -14`}
          stroke="#C68A3E"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      ))}
      {/* small hanging lantern */}
      <line x1="58" y1="86" x2="58" y2="104" stroke="#4B2618" strokeWidth="2" />
      <path d="M46 106 L70 106 L64 134 L52 134 Z" fill="#D99A45" opacity="0.9" />
      <ellipse cx="58" cy="136" rx="8" ry="4" fill="#EAD7BD" />
      {/* baguette */}
      <g transform="rotate(-22 180 270)">
        <rect x="118" y="266" width="118" height="16" rx="8" fill="#D99A45" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={134 + i * 30} y="266" width="6" height="16" rx="3" fill="#B87838" />
        ))}
      </g>
    </svg>
  )
}

/** About — warm, honest copy; no invented history. */
export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28" aria-labelledby="about-title">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <SectionHeader
                align="left"
                kicker="About"
                title="A Latur bakery with a warm vibe"
                titleId="about-title"
                subtitle="We're a small, family-run bakery on Ausa Road — bread, cakes, croissants, cookies and pastries, baked to order every day. No big corporate story here — just fresh goods and friendly service."
              />
              <ul className="mt-8 space-y-3 text-sm text-muted-brown">
                <li className="flex items-center gap-3">
                  <Clock size={17} className="text-caramel shrink-0" aria-hidden="true" />
                  {BUSINESS.hours.days} · {BUSINESS.hours.openHour} – {BUSINESS.hours.closeHour}
                </li>
                <li className="flex items-center gap-3">
                  <MapPin size={17} className="text-caramel shrink-0" aria-hidden="true" />
                  {BUSINESS.address.line1}, {BUSINESS.address.city}
                </li>
                <li className="flex items-center gap-3">
                  <Star size={17} className="text-caramel shrink-0" aria-hidden="true" />
                  {BUSINESS.rating.value.toFixed(1)}/{BUSINESS.rating.max} on Google · {BUSINESS.rating.reviews} reviews
                </li>
                <li className="flex items-center gap-3">
                  <Wheat size={17} className="text-caramel shrink-0" aria-hidden="true" />
                  Sample menu: bread, cakes, cookies, pastries, puffs, biscuits, snacks
                </li>
              </ul>
              <p className="mt-8 text-[0.72rem] uppercase tracking-[0.2em] text-muted-brown">
                No official history or ownership story published yet
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="card-warm p-6 sm:p-8 float-slow" aria-hidden="true">
              <BakeryStallIllustration />
              <p className="mt-4 text-center text-[0.66rem] uppercase tracking-[0.22em] text-muted-brown">
                Illustrative — not a photograph of the actual bakery
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
