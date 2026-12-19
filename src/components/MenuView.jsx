import React, { useState } from 'react'
import { Clock, Eye, ShoppingBag } from 'lucide-react'
import { ALL_DISHES, CATEGORIES, formatNaira } from '../data/menu'

export default function MenuView({ onInspectDish, onPlaceOrder }) {
  const [filter, setFilter] = useState('All')

  const filtered =
    filter === 'All'
      ? ALL_DISHES
      : ALL_DISHES.filter((dish) => dish.category === filter)

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#191c27] pb-20 pt-28 text-white">
      {/* Subtle amber dashed arc echoing the hero identity */}
      <svg
        viewBox="0 0 600 600"
        aria-hidden="true"
        className="pointer-events-none fixed right-[-120px] top-[-60px] h-[540px] w-[540px] opacity-35"
      >
        <circle
          cx="460"
          cy="220"
          r="290"
          fill="none"
          stroke="#f08d1a"
          strokeWidth="4"
          strokeDasharray="14 18"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-[#f08d1a]">
              Curated Kitchen
            </p>
            <h1 className="mt-2 text-[clamp(2.2rem,4vw,3.5rem)] font-bold leading-tight tracking-[-0.025em]">
              Full Menu
            </h1>
            <p className="mt-2 max-w-[520px] text-[0.95rem] text-[#c7cbd6]">
              Explore every Breakfast, Lunch, and Dinner plate prepared fresh at Tastora.
              Select any dish to view it on the showcase plate or order directly.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', ...CATEGORIES].map((cat) => {
              const active = filter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-[6px] px-4 py-1.5 text-[0.9rem] font-medium transition-all ${
                    active
                      ? 'bg-white text-[#191c27] shadow-sm'
                      : 'border border-white/15 bg-white/5 text-[#e6e8ee] hover:border-[#f08d1a]/70 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dish) => (
            <article
              key={`${dish.category}-${dish.id}`}
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#202433] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-[#252a3b]"
            >
              <div className="flex items-center gap-4">
                <div className="h-[88px] w-[88px] shrink-0 overflow-hidden rounded-full ring-2 ring-white/80 shadow-[0_10px_24px_rgba(0,0,0,0.4)]">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-full bg-[#f08d1a]/15 px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wide text-[#f08d1a]">
                    {dish.category}
                  </span>
                  <h2 className="mt-1.5 truncate text-[1.12rem] font-bold text-white">
                    {dish.name}
                  </h2>
                  <p className="text-[0.98rem] font-bold text-[#dfe0e2]">
                    {formatNaira(dish.price)}
                  </p>
                </div>
              </div>

              <p className="mt-4 flex-1 text-[0.86rem] leading-relaxed text-[#c4c8d4]">
                {dish.description}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                <span className="inline-flex items-center gap-1.5 text-[0.78rem] text-[#9fa5b6]">
                  <Clock size={14} />
                  {dish.prepTime}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onInspectDish(dish.category, dish.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-[0.8rem] font-medium text-[#e6e8ee] transition-colors hover:border-white/40 hover:text-white"
                  >
                    <Eye size={14} />
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => onPlaceOrder(dish, dish.category)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-[0.8rem] font-semibold text-[#191c27] transition-colors hover:bg-[#d2d3d6]"
                  >
                    <ShoppingBag size={14} />
                    Order
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
