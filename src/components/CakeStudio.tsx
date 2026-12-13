import { useMemo, useState } from 'react'
import { MessageCircle, Palette, Ruler, CakeSlice, Sparkle } from 'lucide-react'
import {
  CAKE_FLAVORS,
  CAKE_SIZES,
  CAKE_FROSTINGS,
  CAKE_TOPPINGS,
  DEFAULT_CAKE_SPEC,
  flavorLabel,
  sizeLabel,
  frostingLabel,
  toppingLabels,
  type CustomCakeSpec,
} from '../data/cakeStudio'
import { buildCustomCakeLink } from '../lib/whatsapp'
import BakeryHeroCanvas from './BakeryHeroCanvas'

function toggleInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((t) => t !== id) : [...list, id]
}

/**
 * Make Your Own Cake — the live 3D studio.
 * Left: live 3D cake (procedural, reacts to every option).
 * Right: the builder panel — flavor, size, frosting, toppings, message.
 * Nothing is sold or confirmed here; everything is confirmed on WhatsApp.
 */
export default function CakeStudio() {
  const [spec, setSpec] = useState<CustomCakeSpec>(DEFAULT_CAKE_SPEC)

  const setFlavor = (flavor: string) => setSpec((s) => ({ ...s, flavor }))
  const setSize = (size: string) => setSpec((s) => ({ ...s, size }))
  const setFrosting = (frosting: string) => setSpec((s) => ({ ...s, frosting }))
  const toggleTopping = (id: string) => setSpec((s) => ({ ...s, toppings: toggleInList(s.toppings, id) }))
  const setMessage = (message: string) => setSpec((s) => ({ ...s, message }))

  const waLink = useMemo(
    () =>
      buildCustomCakeLink({
        flavorLabel: flavorLabel(spec.flavor),
        sizeLabel: sizeLabel(spec.size),
        frostingLabel: frostingLabel(spec.frosting),
        toppingLabels: toppingLabels(spec.toppings),
        message: spec.message,
      }),
    [spec],
  )

  return (
    <div id="custom-studio" className="relative z-[1] w-full shrink-0 scroll-mt-24">
      <div className="container-x pb-8 pt-3">
        <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_1fr]">
          {/* live 3D preview */}
          <div
            className="relative h-[40svh] sm:h-[44svh] lg:h-[min(56svh,480px)] overflow-hidden rounded-3xl border border-light-beige shadow-[0_30px_60px_-30px_rgba(75,38,24,0.45)]"
            style={{ background: 'linear-gradient(to bottom, #FBF2E0 0%, #F1DFC2 100%)' }}
          >
            <BakeryHeroCanvas cake={spec} className="absolute inset-0" />
            <span className="absolute left-3 top-3 z-10 chip bg-soft-white/85 backdrop-blur text-chocolate">
              <Palette size={14} aria-hidden="true" />
              Live 3D preview
            </span>
            <span className="absolute right-3 bottom-3 z-10 chip bg-chocolate/80 backdrop-blur text-cream">
              Sample design — bakery confirms
            </span>
          </div>

          {/* builder panel */}
          <div className="card-warm flex flex-col gap-3 rounded-3xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-chocolate sm:text-xl">
                Build your cake
              </h2>
              <span className="chip text-[0.68rem] uppercase tracking-widest text-muted-brown">
                Sample · price on WhatsApp
              </span>
            </div>

            {/* flavour */}
            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-1.5 flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-brown">
                <CakeSlice size={13} aria-hidden="true" /> Flavour
              </legend>
              <div className="flex flex-wrap gap-1.5">
                {CAKE_FLAVORS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={spec.flavor === f.id}
                    onClick={() => setFlavor(f.id)}
                    className="studio-chip"
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* size */}
            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-1.5 flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-brown">
                <Ruler size={13} aria-hidden="true" /> Size
              </legend>
              <div className="flex flex-wrap gap-1.5">
                {CAKE_SIZES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={spec.size === s.id}
                    onClick={() => setSize(s.id)}
                    className="studio-chip"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* frosting */}
            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-1.5 flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-brown">
                <Sparkle size={13} aria-hidden="true" /> Frosting
              </legend>
              <div className="flex flex-wrap gap-1.5">
                {CAKE_FROSTINGS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={spec.frosting === f.id}
                    onClick={() => setFrosting(f.id)}
                    className="studio-chip"
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* toppings */}
            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-brown">
                Toppings
              </legend>
              <div className="flex flex-wrap gap-1.5">
                {CAKE_TOPPINGS.map((t) => {
                  const on = spec.toppings.includes(t.id)
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleTopping(t.id)}
                      className="studio-chip"
                    >
                      {t.label}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            {/* message */}
            <div>
              <label htmlFor="cake-message" className="mb-1 block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-brown">
                Cake message <span className="font-normal normal-case tracking-normal">(optional)</span>
              </label>
              <input
                id="cake-message"
                type="text"
                maxLength={60}
                value={spec.message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Happy Birthday!"
                className="studio-input"
              />
            </div>

            {/* CTA */}
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent w-full"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Send Request on WhatsApp
            </a>
            <p className="text-center text-xs leading-relaxed text-muted-brown">
              No price is listed here — the bakery confirms design, price &amp; availability on WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
