import { Clock, MapPin, Store, Wheat } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import { BUSINESS } from '../data/business'
import { CATEGORY_ORDER } from '../data/products'

const HIGHLIGHTS = [
  {
    icon: Clock,
    title: 'Open daily',
    text: `${BUSINESS.hours.openHour} – ${BUSINESS.hours.closeHour}, ${BUSINESS.hours.days.toLowerCase()}. ${BUSINESS.weeklyHoursApproximate}.`,
  },
  {
    icon: Wheat,
    title: 'Fresh baked daily',
    text: 'Bread, cakes, croissants and pastries — baked and served every day.',
  },
  {
    icon: Store,
    title: 'Many categories',
    text: `${CATEGORY_ORDER.length} sample categories: bread, cakes, cookies, pastries, puffs, biscuits & snacks.`,
  },
  {
    icon: MapPin,
    title: 'Right in Latur',
    text: `${BUSINESS.address.line1}, ${BUSINESS.address.city}.`,
  },
]

/** Why Choose Us — only claims backed by real business facts. */
export default function WhyUsSection() {
  return (
    <section id="why-us" className="relative py-20 sm:py-28 bg-soft-white" aria-labelledby="why-us-title">
      <div className="container-x">
        <Reveal>
          <SectionHeader
            kicker="Why choose us"
            title="Simple reasons we keep coming here"
            titleId="why-us-title"
            subtitle="Based on what's actually true about Bangalore Iyengar Bakery — options, hours, location."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, i) => (
            <Reveal key={item.title} delay={0.08 * i} y={28}>
              <article className="card-warm group p-6 h-full">
                <div className="grid place-items-center w-14 h-14 rounded-2xl bg-chocolate text-caramel mb-5 group-hover:bg-bakery-orange group-hover:text-dark-chocolate transition-colors duration-300">
                  <item.icon size={26} aria-hidden="true" />
                </div>
                <h3 className="display text-xl text-chocolate">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-brown">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <p className="mt-10 text-center text-[0.72rem] uppercase tracking-[0.2em] text-muted-brown">
            Sample categories — final menu may vary. No unsupported quality claims.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
