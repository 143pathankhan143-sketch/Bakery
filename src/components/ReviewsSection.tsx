import { Star, MapPin, MessageCircle } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import { BUSINESS } from '../data/business'
import { WHATSAPP_ORDER_MESSAGE } from '../data/business'
import { buildWhatsAppLink } from '../lib/whatsapp'

/** Reviews — shows the verified Google rating and links out. Never fabricated. */
export default function ReviewsSection() {
  const value = BUSINESS.rating.value
  const fullStars = Math.floor(value)
  const waLink = buildWhatsAppLink(WHATSAPP_ORDER_MESSAGE)

  return (
    <section id="reviews" className="relative overflow-hidden py-20 sm:py-28" aria-labelledby="reviews-title">
      <div className="absolute right-[-10rem] top-20 w-[30rem] h-[30rem] blob bg-bakery-orange/20" aria-hidden="true" />

      <div className="relative container-x text-center">
        <Reveal>
          <SectionHeader
            kicker="Reviews"
            title="What people say"
            titleId="reviews-title"
            subtitle="The bakery's rating comes from its Google listing — we don't quote reviews or invent testimonials."
          />
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mx-auto mt-12 max-w-xl card-warm p-8 sm:p-10 text-center">
            <div className="flex items-center justify-center gap-1.5" role="img" aria-label={`${value} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={26}
                  aria-hidden="true"
                  className={i < fullStars ? 'fill-caramel text-caramel' : 'fill-light-beige text-light-beige'}
                />
              ))}
            </div>
            <p className="display mt-4 text-6xl text-chocolate leading-none">
              {value.toFixed(1)}
              <span className="text-2xl text-muted-brown font-normal"> / {BUSINESS.rating.max}</span>
            </p>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-muted-brown">
              {BUSINESS.rating.reviews} Google reviews
            </p>
            <p className="mt-4 text-sm text-muted-brown leading-relaxed">
              We show the verified rating and link straight to the source — Google Maps — so you can read the real
              reviews yourself. No copies, no invented quotes.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary !py-3">
                <MapPin size={17} aria-hidden="true" />
                View Google reviews
              </a>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline !py-3 text-sm">
                <MessageCircle size={16} aria-hidden="true" />
                Or ask on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mt-8 text-[0.72rem] uppercase tracking-[0.2em] text-muted-brown">
            Reviews link to the official Google listing — not from this site
          </p>
        </Reveal>
      </div>
    </section>
  )
}
