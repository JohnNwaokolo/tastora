import React from 'react'
import { Clock, Flame, Leaf } from 'lucide-react'

const PILLARS = [
  {
    icon: Flame,
    title: 'Cooked to Order',
    text: 'Every plate is prepared fresh when your order comes in — from crisp fried plantain to slow-simmered pepper soup.',
  },
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    text: 'Ripe avocados, crisp peppers, sweet plantains, and aromatic spices balanced for bold, everyday comfort.',
  },
  {
    icon: Clock,
    title: 'All-Day Kitchen',
    text: 'Seamless Breakfast, Lunch, and Dinner plates designed around real cravings morning through evening.',
  },
]

export default function AboutView({ onExploreBreakfast }) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#191c27]">
      {/* Organic left wave matching the main identity */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      >
        <path
          d="M 0,0 L 520,0 C 570,90 660,110 695,180 C 735,260 675,335 635,380 C 590,430 620,520 665,575 C 705,625 650,740 530,780 C 390,828 280,745 140,775 C 70,790 25,815 0,840 Z"
          fill="#dfe0e2"
        />
        <circle cx="1230" cy="640" r="330" fill="#dfe0e2" />
        <path
          d="M 1425,-10 C 1220,160 1068,382 1030,628 C 1014,734 1020,835 1044,915"
          fill="none"
          stroke="#f08d1a"
          strokeWidth="6"
          strokeDasharray="16 20"
          strokeLinecap="round"
        />
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[56%] rounded-b-[48px] bg-[#dfe0e2] lg:hidden"
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1600px] flex-col justify-center px-6 pb-16 pt-28 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="text-[clamp(2.5rem,4.5vw,4rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#09090b]">
              About Us
            </h1>
            <p className="mt-5 max-w-[440px] text-[0.95rem] leading-[1.68] text-[#22242c]">
              <strong className="font-serifBrand text-[#09090b]">Tastora</strong>{' '}
              brings together familiar West African favorites and modern comfort
              plates in one clean, honest kitchen. Simple presentation, bold
              flavor, and zero shortcuts on freshness.
            </p>

            <div className="mt-8 space-y-4 max-w-[440px]">
              {PILLARS.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#191c27] text-[#f08d1a]">
                    <Icon size={17} />
                  </div>
                  <div>
                    <h2 className="text-[0.95rem] font-bold text-[#0c0e13]">
                      {title}
                    </h2>
                    <p className="text-[0.84rem] leading-relaxed text-[#2b2d36]">
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={onExploreBreakfast}
                className="font-serifBrand rounded-[14px] bg-[#191c27] px-8 py-3 text-[1.2rem] font-bold text-white shadow-lg transition-all hover:bg-[#2a2f42] active:scale-[0.98]"
              >
                Explore Breakfast
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center lg:col-span-7">
            <div className="relative aspect-square w-[min(78vw,340px)] shrink-0 overflow-hidden rounded-full ring-[4px] ring-white/85 shadow-[0_28px_65px_rgba(0,0,0,0.5)] sm:w-[370px] lg:w-[min(40vw,460px)] lg:translate-x-[5%]">
              <img
                src="/images/kitchen-about.jpg"
                alt="Chef plating a dish in the Tastora kitchen"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-8 grid w-full max-w-[440px] grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-[#191c27]/90 p-4 text-center backdrop-blur lg:translate-x-[5%]">
              <div>
                <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-[#f08d1a]">
                  Breakfast
                </p>
                <p className="mt-1 text-[0.85rem] font-medium text-white">
                  7am – 11am
                </p>
              </div>
              <div className="border-x border-white/10">
                <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-[#f08d1a]">
                  Lunch
                </p>
                <p className="mt-1 text-[0.85rem] font-medium text-white">
                  12pm – 4pm
                </p>
              </div>
              <div>
                <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-[#f08d1a]">
                  Dinner
                </p>
                <p className="mt-1 text-[0.85rem] font-medium text-white">
                  5pm – 10pm
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
