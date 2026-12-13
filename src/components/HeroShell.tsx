import { Star, Clock, ChefHat, ArrowDown } from 'lucide-react'
import { BUSINESS, WHATSAPP_ORDER_MESSAGE } from '../data/business'
import { buildWhatsAppLink } from '../lib/whatsapp'
import Reveal from './Reveal'
import { HeroParallax } from './HeroParallax'

export default function HeroShell() {
  const waLink = buildWhatsAppLink(WHATSAPP_ORDER_MESSAGE)

  return (
    <section id="hero" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* backdrop */}
      <div className="absolute inset-0" aria-hidden="true" style={{ background: 'linear-gradient(to bottom, rgba(255,244,227,.5) 0%, rgba(250,235,212,.48) 42%, rgba(241,223,194,.58) 58%, rgba(241,223,194,.7) 100%)' }} />
      <div className="grain z-[2]" aria-hidden="true" />

      {/* upper text zone */}
      <div className="hero-text-col relative z-10 flex flex-col items-center justify-center text-center container-x pt-[7vh] sm:pt-[8vh]">
        <div className="flex flex-col items-center max-w-3xl">
          <Reveal y={22}>
            <p className="kicker kicker--center inline-flex justify-center gap-2">
              <ChefHat size={15} aria-hidden="true" />
              {BUSINESS.name} · Latur
            </p>
          </Reveal>

          <Reveal delay={0.1} y={32}>
            <h1 className="display text-[2.5rem] sm:text-5xl lg:text-6xl leading-[1.02] mt-3">
              Fresh Bakes &
              <br className="hidden sm:block" /> <span className="text-bakery-orange">Celebration Cakes</span>
            </h1>
          </Reveal>

          <Reveal delay={0.2} y={28}>
            <p className="mt-4 max-w-xl text-muted-brown text-sm sm:text-lg leading-relaxed">
              Explore freshly baked favourites and celebration cakes. Message us to ask about the menu, prices and availability.
            </p>
          </Reveal>

          <Reveal delay={0.3} y={24}>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <span className="chip">
                <Star size={15} className="fill-caramel text-caramel" aria-hidden="true" />
                {BUSINESS.rating.value.toFixed(1)}/{BUSINESS.rating.max} · {BUSINESS.rating.reviews} Google reviews
              </span>
              <span className="chip">
                <Clock size={15} aria-hidden="true" />
                {BUSINESS.hours.days} · {BUSINESS.hours.openHour} – {BUSINESS.hours.closeHour}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.38} y={24}>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="#menu" className="btn btn-primary w-full sm:w-auto">
                Explore the Menu
                <ArrowDown size={16} aria-hidden="true" />
              </a>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-accent w-full sm:w-auto">
                Order on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <HeroParallax />

    </section>
  )
}
