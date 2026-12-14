import { Gift, Sparkles, MessageCircle } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import { buildWhatsAppLink } from '../lib/whatsapp'

const PLACEHOLDERS: { title: string; description: string; badge: string }[] = [
  {
    title: 'Weekend Special',
    description: 'A seasonal treat — to be confirmed by the bakery.',
    badge: 'To be confirmed',
  },
  {
    title: 'Cake Season',
    description: 'Birthday & celebration combos — to be confirmed by the bakery.',
    badge: 'To be confirmed',
  },
  {
    title: 'Daily Deal',
    description: 'A fresh treat every morning — to be confirmed by the bakery.',
    badge: 'To be confirmed',
  },
]

/**
 * Special offers — rendered as editable placeholders.
 * No fictional discounts are published: the bakery has not published offers yet.
 */
export default function OffersSection() {
  const waLink = buildWhatsAppLink('Hi Bangalore Iyengar Bakery, do you have any special offers right now?')

  return (
    <section id="offers" className="relative py-20 sm:py-28 overflow-hidden" aria-labelledby="offers-title">
      <div className="absolute left-[-14rem] top-1/2 h-[34rem] w-[34rem] blob bg-caramel/25" aria-hidden="true" />

      <div className="relative container-x">
        <Reveal>
          <SectionHeader
            kicker="Special days"
            title="Special Offers"
            titleId="offers-title"
            subtitle="The bakery hasn't published confirmed offers yet — these cards are intentionally empty badges. The ask: a quick WhatsApp message when the offers go live."
          />
        </Reveal>

        {/* placeholder banner */}
        <Reveal delay={0.12}>
          <div className="gradient-shimmer relative mt-12 overflow-hidden rounded-2xl px-8 py-7 sm:px-12 flex flex-col sm:flex-row items-center gap-5 sm:gap-8 text-dark-chocolate">
            <Sparkles size={34} aria-hidden="true" className="shrink-0" />
            <p className="text-center sm:text-left font-display text-2xl sm:text-3xl font-semibold leading-tight">
              Seasonal &amp; weekly offers — coming soon
            </p>
            <span className="sm:ml-auto text-[0.72rem] uppercase tracking-[0.22em] font-bold rounded-full bg-dark-chocolate/85 text-cream px-4 py-2">
              Editable placeholder
            </span>
          </div>
        </Reveal>

        {/* placeholder cards */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PLACEHOLDERS.map((card, i) => (
            <Reveal key={card.title} delay={0.08 * i} y={32}>
              <article className="card-warm relative flex flex-col h-full border-dashed !border-2 p-6">
                <span className="absolute -top-3 left-5 inline-flex items-center gap-1.5 rounded-full bg-caramel px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.14em] text-dark-chocolate">
                  <Gift size={12} aria-hidden="true" />
                  {card.badge}
                </span>
                <h3 className="display mt-2 text-2xl text-chocolate">{card.title}</h3>
                <p className="mt-2.5 text-muted-brown leading-relaxed text-sm flex-1">{card.description}</p>
                <p className="mt-4 text-[0.68rem] uppercase tracking-[0.18em] text-muted-brown">
                  Add real offer details here
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.22}>
          <p className="mt-10 text-center">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline !py-2.5 text-sm inline-flex"
            >
              <MessageCircle size={16} aria-hidden="true" />
              Ask about current offers on WhatsApp
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
