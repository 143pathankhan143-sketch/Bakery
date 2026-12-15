import { useMemo, useState } from 'react'
import { CATEGORY_LABELS, CATEGORY_ORDER, PRODUCTS } from '../data/products'
import SectionHeader from './SectionHeader'
import ProductCard from './ProductCard'
import Reveal from './Reveal'
import type { Product } from '../types'

type FilterId = 'all' | Product['category']

export default function ProductsSection() {
  const [active, setActive] = useState<FilterId>('all')

  const counts = useMemo(() => {
    const map = new Map<FilterId, number>()
    map.set('all', PRODUCTS.length)
    for (const c of CATEGORY_ORDER) {
      map.set(c, PRODUCTS.filter((p) => p.category === c).length)
    }
    return map
  }, [])

  const filtered = useMemo(
    () => (active === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active)),
    [active],
  )

  const filters: { id: FilterId; label: string }[] = [
    { id: 'all', label: 'All' },
    ...CATEGORY_ORDER.map((c) => ({ id: c as FilterId, label: CATEGORY_LABELS[c] })),
  ]

  return (
    <section id="menu" className="relative overflow-hidden py-20 sm:py-28 bg-soft-white" aria-labelledby="menu-title">
      {/* decorative backdrop */}
      <div className="absolute top-10 right-[-10rem] w-[36rem] h-[36rem] blob bg-caramel/25" aria-hidden="true" />

      <div className="relative container-x">
        <Reveal>
          <SectionHeader
            kicker="Fresh daily"
            title="Our Menu"
            titleId="menu-title"
            subtitle="A sample menu of our classics. The bakery hasn't published confirmed prices yet — everything is confirmed over WhatsApp."
          />
        </Reveal>

        {/* category filter */}
        <Reveal delay={0.1}>
          <div
            role="group"
            aria-label="Filter menu by category"
            className="mt-10 flex flex-wrap justify-center gap-2.5"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={active === f.id}
                onClick={() => setActive(f.id)}
                className={`chip !py-2 !px-4 transition-all ${
                  active === f.id
                    ? '!bg-chocolate !text-cream !border-chocolate shadow-warm'
                    : 'hover:!bg-light-beige hover:!border-caramel'
                }`}
              >
                {f.label}
                <span className="opacity-80 text-xs">{counts.get(f.id)}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* product grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, index) => (
            <Reveal key={product.id} delay={0.08 * (index % 3)} y={34}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-10 text-center text-xs text-muted-brown uppercase tracking-[0.18em]">
            Sample menu · prices confirmed on WhatsApp
          </p>
        </Reveal>
      </div>
    </section>
  )
}
