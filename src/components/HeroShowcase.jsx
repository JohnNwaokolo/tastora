import React, { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { formatNaira } from '../data/menu'

export default function HeroShowcase({
  category,
  items,
  selectedIndex,
  onSelectIndex,
  onPlaceOrder,
}) {
  const [exiting, setExiting] = useState(null)
  const [direction, setDirection] = useState('ccw')
  const [wheelAngle, setWheelAngle] = useState(0)
  const [textKey, setTextKey] = useState(`${category}-${selectedIndex}`)
  const prevIndexRef = useRef(selectedIndex)
  const prevCategoryRef = useRef(category)
  const timerRef = useRef(null)

  const currentDish = items[selectedIndex] || items[0]

  useEffect(() => {
    const prevIdx = prevIndexRef.current
    const prevCat = prevCategoryRef.current

    if (prevCat !== category) {
      setExiting(null)
      setDirection('ccw')
      setTextKey(`${category}-${selectedIndex}`)
      prevIndexRef.current = selectedIndex
      prevCategoryRef.current = category
      return
    }

    if (prevIdx !== selectedIndex) {
      const goingForward = selectedIndex > prevIdx
      setDirection(goingForward ? 'ccw' : 'cw')
      setWheelAngle((prev) => prev + (goingForward ? -102 : 102))
      setExiting({
        dish: items[prevIdx],
        key: `${category}-exit-${prevIdx}-${Date.now()}`,
      })
      setTextKey(`${category}-${selectedIndex}-${Date.now()}`)

      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        setExiting(null)
      }, 810)

      prevIndexRef.current = selectedIndex
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [category, selectedIndex, items])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      if (e.key === 'ArrowRight') {
        onSelectIndex((selectedIndex + 1) % items.length)
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((selectedIndex - 1 + items.length) % items.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIndex, items.length, onSelectIndex])

  const enterClass = direction === 'ccw' ? 'orbit-enter-ccw' : 'orbit-enter-cw'
  const exitClass = direction === 'ccw' ? 'orbit-exit-ccw' : 'orbit-exit-cw'

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#191c27]">
      {/* Desktop organic background matching the reference video */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
      >
        {/* Left organic light-grey wave blob */}
        <path
          d="M 0,0 L 502,0 C 542,74 636,80 682,130 C 736,190 718,266 672,302 C 626,338 614,380 658,424 C 712,478 712,568 654,606 C 602,640 536,618 474,660 C 414,700 374,770 290,774 C 204,778 158,690 92,690 C 46,690 20,702 0,710 Z"
          fill="#dfe0e2"
        />

        {/* Lower-right light-grey backing arc */}
        <circle cx="1220" cy="635" r="355" fill="#dfe0e2" />
      </svg>

      {/* Mobile & Tablet simplified organic accent (above yellow dotted ring so ring never slashes across thumbnails) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[54%] rounded-b-[48px] bg-[#dfe0e2] lg:hidden"
      />

      {/* Main Content Layer */}
      <div className="relative mx-auto flex min-h-screen w-full max-w-[1600px] flex-col justify-between px-6 pb-10 pt-24 sm:px-10 lg:px-16 lg:pb-12 lg:pt-28">
        <div className="grid flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-4">
          {/* Left Column: Category Title, Active Dish Info, Thumbnail Selector */}
          <div className="relative z-20 flex flex-col items-start lg:col-span-5">
            <h1 className="text-[clamp(2.6rem,4.6vw,4.35rem)] font-bold leading-[1.04] tracking-[-0.025em] text-[#09090b]">
              {category}
            </h1>

            <div key={textKey} className="text-fade-in mt-6 max-w-[420px] lg:mt-8">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="text-[clamp(1.65rem,2.5vw,2.2rem)] font-bold leading-tight tracking-[-0.02em] text-[#0a0a0c]">
                  {currentDish.name}
                </h2>
                <span className="text-[clamp(1.05rem,1.45vw,1.3rem)] font-bold text-[#14151c]">
                  ({formatNaira(currentDish.price)})
                </span>
              </div>

              <p className="mt-2.5 text-[0.9rem] leading-[1.58] text-[#22242c] sm:text-[0.94rem]">
                {currentDish.description}
              </p>
            </div>

            {/* Row of 5 Circular Thumbnails */}
            <div
              role="tablist"
              aria-label={`${category} dishes`}
              className="mt-7 flex flex-wrap items-center gap-3 lg:flex-nowrap lg:gap-2.5 xl:gap-3.5 lg:mt-8"
            >
              {items.map((dish, idx) => {
                const isSelected = idx === selectedIndex
                return (
                  <button
                    key={dish.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Select ${dish.name}`}
                    onClick={() => onSelectIndex(idx)}
                    className={`group relative h-[56px] w-[56px] shrink-0 overflow-hidden rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f08d1a] focus-visible:ring-offset-2 sm:h-[64px] sm:w-[64px] lg:h-[58px] lg:w-[58px] xl:h-[72px] xl:w-[72px] ${
                      isSelected
                        ? 'z-10 scale-[1.09] ring-[4px] ring-white shadow-[0_10px_22px_rgba(0,0,0,0.34)]'
                        : 'opacity-95 ring-[2px] ring-white/50 shadow-[0_6px_14px_rgba(0,0,0,0.22)] hover:scale-105 hover:ring-white'
                    }`}
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </button>
                )
              })}
            </div>

            {/* Dark Grey Helper Pill */}
            <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#4e4f52] px-4 py-1.5 text-[0.78rem] font-medium text-white shadow-sm">
              <span>Click to Select Food</span>
              <ArrowUp size={13} strokeWidth={2.4} />
            </div>
          </div>

          {/* Right Column: Large Circular Orbiting Dish Plate + Synced Yellow Dotted Ring */}
          <div className="relative flex items-center justify-center lg:col-span-7">
            <div className="relative aspect-square w-[min(78vw,340px)] shrink-0 sm:w-[370px] lg:w-[min(42vw,500px)] lg:max-h-[66vh] xl:w-[min(66vh,515px)] lg:translate-x-[6%] lg:translate-y-[4%]">
              {/* True circular yellow dotted orbit track sharing the exact rotation hub as the dishes */}
              <div
                aria-hidden="true"
                style={{
                  width: 'calc(var(--orbit-r) * 2)',
                  height: 'calc(var(--orbit-r) * 2)',
                  left: 'calc(50% + var(--orbit-r))',
                  top: '50%',
                  transform: `translate(-50%, -50%) rotate(${wheelAngle}deg)`,
                  transition: 'transform 760ms cubic-bezier(0.42, 0, 0.22, 1)',
                }}
                className="pointer-events-none absolute z-[2] rounded-full border-[5px] border-dashed border-[#f0a31a] lg:border-[6px]"
              />

              {/* Outgoing plate rigidly rotating along the exact yellow dotted circle */}
              {exiting && exiting.dish && (
                <div
                  key={exiting.key}
                  aria-hidden="true"
                  className={`orbit-plate ${exitClass} pointer-events-none absolute inset-0 z-[15] overflow-hidden rounded-full ring-[3px] ring-white/80 shadow-[0_28px_60px_rgba(0,0,0,0.5)]`}
                >
                  <img
                    src={exiting.dish.image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              {/* Active plate rigidly rotating onto the hero spot along the exact yellow dotted circle */}
              <div
                key={`${category}-${currentDish.id}`}
                className={`orbit-plate ${
                  exiting ? enterClass : ''
                } relative z-[15] h-full w-full overflow-hidden rounded-full bg-[#242834] ring-[3px] ring-white/85 shadow-[0_28px_65px_rgba(0,0,0,0.55)]`}
              >
                <img
                  src={currentDish.image}
                  alt={currentDish.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA: Exact white rounded Place Order button in bold serif */}
        <div className="relative z-20 mt-6 flex justify-center lg:mt-0 lg:justify-start lg:pl-[33%]">
          <button
            type="button"
            onClick={() => onPlaceOrder(currentDish, category)}
            className="font-serifBrand rounded-[14px] bg-white px-10 py-3 text-[1.45rem] font-extrabold tracking-[-0.01em] text-[#0c0e13] shadow-[0_14px_30px_rgba(0,0,0,0.3)] transition-all duration-200 hover:bg-[#d2d3d6] active:scale-[0.98] sm:px-11 sm:py-3.5 sm:text-[1.6rem]"
          >
            Place Order
          </button>
        </div>
      </div>
    </section>
  )
}
