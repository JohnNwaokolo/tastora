import React, { useEffect, useState } from 'react'
import { CheckCircle2, Minus, Plus, X } from 'lucide-react'
import { formatNaira } from '../data/menu'

export default function OrderModal({ orderItem, onClose }) {
  const [quantity, setQuantity] = useState(1)
  const [note, setNote] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    setQuantity(1)
    setNote('')
    setConfirmed(false)
  }, [orderItem])

  useEffect(() => {
    if (!orderItem) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [orderItem, onClose])

  if (!orderItem) return null

  const { dish, category } = orderItem
  const total = dish.price * quantity

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="modal-in relative w-full max-w-[460px] rounded-3xl border border-white/10 bg-[#1e2230] p-6 text-white shadow-[0_30px_80px_rgba(0,0,0,0.65)] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close order modal"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[#dfe0e2] transition-colors hover:bg-white/20 hover:text-white"
        >
          <X size={18} />
        </button>

        {!confirmed ? (
          <>
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#f08d1a]">
              {category} Order
            </p>
            <h2
              id="order-modal-title"
              className="mt-1 text-[1.6rem] font-bold tracking-[-0.02em]"
            >
              {dish.name}
            </h2>

            <div className="mt-5 flex items-center gap-4 rounded-2xl bg-[#161924] p-3.5">
              <img
                src={dish.image}
                alt={dish.name}
                className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-white/80"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[0.84rem] leading-snug text-[#c5c9d5] line-clamp-2">
                  {dish.description}
                </p>
                <p className="mt-1.5 text-[0.95rem] font-bold text-white">
                  {formatNaira(dish.price)}{' '}
                  <span className="text-[0.78rem] font-normal text-[#9aa0b2]">
                    / {dish.serving}
                  </span>
                </p>
              </div>
            </div>

            {/* Quantity selector */}
            <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3">
              <span className="text-[0.92rem] font-medium text-[#dfe0e2]">
                Quantity
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 disabled:opacity-40"
                  disabled={quantity <= 1}
                >
                  <Minus size={15} />
                </button>
                <span className="w-6 text-center text-[1rem] font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#191c27] transition-colors hover:bg-[#d2d3d6]"
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>

            {/* Optional kitchen note */}
            <div className="mt-4">
              <label
                htmlFor="order-note"
                className="mb-1.5 block text-[0.8rem] font-medium text-[#b9bfd0]"
              >
                Kitchen note (optional)
              </label>
              <input
                id="order-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. extra pepper, no onions..."
                className="w-full rounded-xl border border-white/10 bg-[#161924] px-3.5 py-2.5 text-[0.88rem] text-white placeholder-[#6f7588] focus:border-[#f08d1a] focus:outline-none"
              />
            </div>

            {/* Total */}
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-[0.92rem] text-[#b9bfd0]">Total</span>
              <span className="text-[1.4rem] font-bold tabular-nums text-white">
                {formatNaira(total)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setConfirmed(true)}
              className="font-serifBrand mt-5 w-full rounded-[14px] bg-white py-3.5 text-[1.25rem] font-extrabold text-[#0c0e13] shadow-lg transition-colors hover:bg-[#d2d3d6] active:scale-[0.99]"
            >
              Confirm Order
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center py-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f08d1a]/15 text-[#f08d1a]">
              <CheckCircle2 size={32} />
            </div>
            <h2 className="mt-4 text-[1.5rem] font-bold">Order Summary Ready</h2>
            <p className="mt-2 max-w-[330px] text-[0.9rem] leading-relaxed text-[#c5c9d5]">
              {quantity} × <strong className="text-white">{dish.name}</strong> ({formatNaira(total)})
              {note.trim() ? ` — “${note.trim()}”` : ''}.
            </p>
            <p className="mt-3 text-[0.78rem] text-[#9096a8]">
              Demo preview: connect a payment gateway or WhatsApp link to process live orders.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="font-serifBrand mt-6 rounded-[12px] bg-white px-8 py-2.5 text-[1.1rem] font-bold text-[#0c0e13] transition-colors hover:bg-[#d2d3d6]"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
