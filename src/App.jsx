import React, { useState } from 'react'
import Navbar from './components/Navbar'
import HeroShowcase from './components/HeroShowcase'
import MenuView from './components/MenuView'
import AboutView from './components/AboutView'
import OrderModal from './components/OrderModal'
import { CATEGORIES, MENU_DATA } from './data/menu'

export default function App() {
  const [activeTab, setActiveTab] = useState('Breakfast')
  const [selectedIndices, setSelectedIndices] = useState({
    Breakfast: 0,
    Lunch: 0,
    Dinner: 0,
  })
  const [orderItem, setOrderItem] = useState(null)

  const handleSelectDishIndex = (category, index) => {
    setSelectedIndices((prev) => ({
      ...prev,
      [category]: index,
    }))
  }

  const handleInspectDish = (category, dishId) => {
    const idx = MENU_DATA[category].findIndex((item) => item.id === dishId)
    if (idx !== -1) {
      handleSelectDishIndex(category, idx)
    }
    setActiveTab(category)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePlaceOrder = (dish, category) => {
    setOrderItem({ dish, category })
  }

  const isShowcaseTab = CATEGORIES.includes(activeTab)

  return (
    <div className="min-h-screen w-full bg-[#191c27]">
      <Navbar activeTab={activeTab} onSelectTab={setActiveTab} />

      <main>
        {isShowcaseTab && (
          <HeroShowcase
            category={activeTab}
            items={MENU_DATA[activeTab]}
            selectedIndex={selectedIndices[activeTab]}
            onSelectIndex={(idx) => handleSelectDishIndex(activeTab, idx)}
            onPlaceOrder={handlePlaceOrder}
          />
        )}

        {activeTab === 'Menu' && (
          <MenuView
            onInspectDish={handleInspectDish}
            onPlaceOrder={handlePlaceOrder}
          />
        )}

        {activeTab === 'About Us' && (
          <AboutView onExploreBreakfast={() => setActiveTab('Breakfast')} />
        )}
      </main>

      <OrderModal orderItem={orderItem} onClose={() => setOrderItem(null)} />
    </div>
  )
}
