import { useMemo, useState } from 'react'
import { Boxes, MessageCircle } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import { buildWhatsAppLink } from '../lib/whatsapp'

/** Bulk / event enquiry; availability, minimum quantities and prices are confirmed directly. */
export default function BulkOrdersSection() {
  const [quantity, setQuantity] = useState('')
  const [occasion, setOccasion] = useState('')
  const [date, setDate] = useState('')
  const [requirements, setRequirements] = useState('')

  const link = useMemo(() => {
    const lines = [
      'Hi Bangalore Iyengar Bakery, I have a bulk order enquiry.',
      `Approximate quantity: ${quantity || 'Please advise'}`,
      `Occasion / organisation: ${occasion.trim() || 'Not specified'}`,
      `Needed by: ${date || 'Date to be discussed'}`,
      `Items / details: ${requirements.trim() || 'Please share available options'}`,
      'Please confirm availability, lead time and pricing. This is an enquiry, not a confirmed order.',
    ]
    return buildWhatsAppLink(lines.join('\n'))
  }, [quantity, occasion, date, requirements])

  return (
    <section id="bulk-orders" className="relative overflow-hidden py-20 sm:py-28" aria-labelledby="bulk-title">
      <div className="container-x">
        <Reveal>
          <SectionHeader
            kicker="Events · Offices · Celebrations"
            title="Planning a bulk order?"
            titleId="bulk-title"
            subtitle="Tell us what you need for a celebration, gathering or workplace. We’ll confirm availability, lead time and pricing directly—no unverified minimums or discounts promised."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <form
            className="card-warm mx-auto mt-10 grid max-w-4xl gap-5 p-6 sm:grid-cols-2 sm:p-8"
            onSubmit={(event) => {
              event.preventDefault()
              window.open(link, '_blank', 'noopener,noreferrer')
            }}
          >
            <label className="flex flex-col gap-2 text-sm font-semibold text-chocolate">
              Approximate quantity
              <input
                type="number"
                min="1"
                inputMode="numeric"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g. 50 pieces"
                className="rounded-xl border border-light-beige bg-soft-white px-4 py-3 font-normal"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-chocolate">
              Occasion or organisation
              <input
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                maxLength={100}
                placeholder="Birthday, office event…"
                className="rounded-xl border border-light-beige bg-soft-white px-4 py-3 font-normal"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-chocolate">
              Date needed (optional)
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="rounded-xl border border-light-beige bg-soft-white px-4 py-3 font-normal"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-chocolate">
              Items or requirements
              <input
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                maxLength={240}
                placeholder="Cakes, snacks, assorted items…"
                className="rounded-xl border border-light-beige bg-soft-white px-4 py-3 font-normal"
              />
            </label>
            <div className="sm:col-span-2 flex flex-col items-start gap-3 border-t border-light-beige pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-sm text-muted-brown">
                <Boxes size={18} aria-hidden="true" /> Enquiry only; the bakery confirms the order on WhatsApp.
              </p>
              <button type="submit" className="btn btn-primary w-full sm:w-auto">
                <MessageCircle size={17} aria-hidden="true" /> Send bulk enquiry
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
