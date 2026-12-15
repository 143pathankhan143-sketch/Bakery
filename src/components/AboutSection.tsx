import { Clock, MapPin, Star, Wheat } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import { BUSINESS } from '../data/business'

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
            <div className="card-warm p-6 sm:p-8 float-slow">
              <img
                src={`${import.meta.env.BASE_URL}images/about-bakery.jpg`}
                alt="Cozy bakery counter stacked with fresh breads, croissants and cakes (illustrative image)"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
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
