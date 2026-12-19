import React, { useState } from 'react'
import { Menu as MenuIcon, X } from 'lucide-react'

const NAV_ITEMS = ['Menu', 'Breakfast', 'Lunch', 'Dinner', 'About Us']

export default function Navbar({ activeTab, onSelectTab }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const isLightLogo = activeTab === 'Menu'

  const handleSelect = (item) => {
    onSelectTab(item)
    setMobileOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-[76px] w-full max-w-[1600px] items-center justify-between px-6 sm:px-10 lg:px-16">
        <button
          type="button"
          onClick={() => handleSelect('Breakfast')}
          className={`font-serifBrand text-[1.6rem] font-extrabold tracking-[-0.02em] transition-colors sm:text-[1.75rem] ${
            isLightLogo ? 'text-white' : 'text-[#0a0b0e]'
          }`}
        >
          Tastora
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex lg:gap-11"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item
            return (
              <button
                key={item}
                type="button"
                onClick={() => handleSelect(item)}
                className={`rounded-[6px] px-3.5 py-1 text-[0.95rem] font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-[#191c27] shadow-sm'
                    : 'text-[#f2f3f5] hover:text-[#f08d1a]'
                }`}
              >
                {item}
              </button>
            )
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#191c27]/90 text-white backdrop-blur lg:hidden"
        >
          {mobileOpen ? <X size={20} /> : <MenuIcon size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#191c27]/95 px-6 pb-5 pt-3 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className={`rounded-lg px-4 py-2.5 text-left text-[0.95rem] font-medium transition-colors ${
                    isActive
                      ? 'bg-white text-[#191c27]'
                      : 'text-[#f2f3f5] hover:bg-white/10'
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
