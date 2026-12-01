import { useState } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { isCutoutImage } from '../data/demosData';

export default function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
  } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      clearCart();
    }, 400);
  };

  const closeDrawer = () => {
    setCheckedOut(false);
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={closeDrawer}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
      />
      <aside className="relative w-full max-w-md bg-[var(--bg-primary)] border-l border-[var(--border-subtle)] h-full flex flex-col justify-between p-6 z-10 shadow-2xl">
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-[var(--border-subtle)]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                Pre-Order Reservation
              </p>
              <h3 className="font-display text-xl font-semibold mt-0.5">
                Your Bag
              </h3>
            </div>
            <button
              onClick={closeDrawer}
              className="w-9 h-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center hover:border-[var(--accent-gold)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {checkedOut ? (
            <div className="py-16 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[var(--accent-gold)] mx-auto" />
              <h4 className="font-display text-2xl font-semibold">
                Reservation Confirmed
              </h4>
              <p className="text-sm text-[var(--text-secondary)] max-w-xs mx-auto leading-relaxed">
                Thank you for reserving AURELE Studio One. Your priority
                dispatch details have been prepared.
              </p>
              <button
                onClick={closeDrawer}
                className="mt-4 px-6 py-3 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <p className="text-sm text-[var(--text-secondary)]">
                Your reservation bag is currently empty.
              </p>
              <p className="text-xs text-[var(--text-secondary)]/70">
                Select a Studio One finish or edition to begin.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)] mt-2 max-h-[60vh] overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.finish}`}
                  className="py-4 flex gap-4 items-center"
                >
                  <img
                    width={1000}
                    height={1000}
                    src={item.image}
                    alt={item.name}
                    className={`w-16 h-16 rounded-xl border border-[var(--border-subtle)] ${
                      isCutoutImage(item.image) ? 'object-contain p-1 studio-backdrop' : 'object-cover'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display text-sm font-semibold truncate">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {item.finish}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.finish, -1)
                        }
                        className="w-6 h-6 rounded-full border border-[var(--border-subtle)] flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.finish, 1)}
                        className="w-6 h-6 rounded-full border border-[var(--border-subtle)] flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right space-y-2">
                    <p className="font-display text-sm font-semibold">
                      ${(item.price * item.quantity).toLocaleString()}
                    </p>
                    <button
                      onClick={() => removeItem(item.id, item.finish)}
                      className="text-[var(--text-secondary)] hover:text-red-400 transition-colors cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5 ml-auto" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && !checkedOut && (
          <div className="pt-5 border-t border-[var(--border-subtle)] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--text-secondary)]">
                Insured Express Shipping
              </span>
              <span className="font-medium text-[var(--accent-gold)]">
                Complimentary
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[var(--text-secondary)]">
                Subtotal
              </span>
              <span className="font-display text-xl font-semibold">
                ${subtotal.toLocaleString()}
              </span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] font-semibold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
            >
              Complete Reservation
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
