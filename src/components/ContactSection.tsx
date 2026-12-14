import { Phone, MessageCircle, MapPin, Clock, ExternalLink } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import { BUSINESS, WHATSAPP_ORDER_MESSAGE } from '../data/business'
import { buildWhatsAppLink, phoneHref } from '../lib/whatsapp'

/** Contact — informational only. No fake form. */
export default function ContactSection() {
  const waLink = buildWhatsAppLink(WHATSAPP_ORDER_MESSAGE)

  const ctaCards = [
    {
      icon: Phone,
      title: 'Call us',
      text: 'For quick orders and the latest hours.',
      cta: BUSINESS.phoneDisplay,
      href: phoneHref(BUSINESS.phoneTel),
      external: false,
      tone: 'btn-primary',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      text: 'Send your order — we confirm prices and availability.',
      cta: 'Chat with us',
      href: waLink,
      external: true,
      tone: 'btn-accent',
    },
    {
      icon: MapPin,
      title: 'Visit',
      text: 'Ausa Road in Latur — directions on Google Maps.',
      cta: 'Open in Google Maps',
      href: BUSINESS.mapsUrl,
      external: true,
      tone: 'btn-outline',
    },
  ]

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 sm:py-28 bg-soft-white"
      aria-labelledby="contact-title"
    >
      <div className="absolute right-[-10rem] top-10 w-[28rem] h-[28rem] blob bg-bakery-orange/18" aria-hidden="true" />

      <div className="relative container-x">
        <Reveal>
          <SectionHeader
            kicker="Contact"
            title="Let's connect"
            titleId="contact-title"
            subtitle="The best way to order is through a phone call, a walk-in, or WhatsApp — we're a small bakery, not a big chain."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ctaCards.map((card, i) => (
            <Reveal key={card.title} delay={0.08 * i} y={28}>
              <article className="card-warm h-full flex flex-col p-6 text-center">
                <div className="mx-auto grid place-items-center w-16 h-16 rounded-2xl bg-chocolate text-caramel">
                  <card.icon size={28} aria-hidden="true" />
                </div>
                <h3 className="display mt-4 text-2xl text-chocolate">{card.title}</h3>
                <p className="mt-2 text-sm text-muted-brown flex-1 leading-relaxed">{card.text}</p>
                <a
                  href={card.href}
                  {...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={`btn ${card.tone} mt-5 w-full !py-3 text-sm`}
                >
                  {card.external && <ExternalLink size={15} aria-hidden="true" />}
                  {card.cta}
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-light-beige bg-cream/70 px-6 py-4 text-sm text-muted-brown">
            <p className="inline-flex items-center gap-2.5">
              <Clock size={16} aria-hidden="true" />
              {BUSINESS.hours.days} · {BUSINESS.hours.openHour} – {BUSINESS.hours.closeHour}
            </p>
            <p className="uppercase text-[0.66rem] tracking-[0.2em] font-semibold">
              No email · No form — order via phone or WhatsApp
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
