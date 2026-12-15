import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { type Product } from '../data/ruhiData';

export interface BagItem {
  product: Product;
  quantity: number;
  unitPrice: number;
}

interface BagDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClearBag: () => void;
}

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearBag,
}: BagDrawerProps) {
  const [checkedOutOrder, setCheckedOutOrder] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const freeShippingThreshold = 50;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleCheckout = () => {
    const orderNum = `RH-${Math.floor(1000 + Math.random() * 9000)}`;
    setCheckedOutOrder(orderNum);
    onClearBag();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#241D1A]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#FAF8F5] shadow-2xl flex flex-col justify-between border-l border-[#241D1A]/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#241D1A]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#8B502F]" />
            <h2 className="text-base font-medium text-[#241D1A]">
              Your Bag ({items.reduce((acc, i) => acc + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setCheckedOutOrder(null);
              onClose();
            }}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-full hover:bg-[#241D1A]/5 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free shipping indicator */}
        {items.length > 0 && !checkedOutOrder && (
          <div className="px-6 py-3 bg-[#F3EFEA] border-b border-[#241D1A]/8">
            <p className="text-xs text-[#574C47]">
              {remainingForFreeShipping === 0
                ? 'Complimentary standard shipping unlocked.'
                : `Add $${remainingForFreeShipping.toFixed(2)} more for complimentary shipping.`}
            </p>
            <div className="w-full h-1.5 bg-[#241D1A]/10 rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-[#8B502F] rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {checkedOutOrder ? (
            <div className="py-14 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#8B502F] mx-auto" />
              <h3 className="text-lg font-medium text-[#241D1A]">Order {checkedOutOrder} Confirmed</h3>
              <p className="text-sm text-[#6E625C] max-w-xs mx-auto">
                Thank you for choosing RUHI. Your daily skin ritual essentials are being prepared for dispatch.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCheckedOutOrder(null);
                  onClose();
                }}
                className="mt-4 inline-flex items-center justify-center bg-[#8B502F] text-white text-xs font-medium px-6 py-2.5 rounded-full hover:bg-[#734024] transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-9 h-9 text-[#6E625C]/50 mx-auto" />
              <p className="text-sm font-medium text-[#241D1A]">Your bag is currently empty</p>
              <p className="text-xs text-[#6E625C] max-w-[240px] mx-auto">
                Explore our fruit-inspired cleansers and creams to build your everyday skin ritual.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 inline-flex items-center justify-center bg-[#8B502F] text-white text-xs font-medium px-5 py-2.5 rounded-full hover:bg-[#734024] transition-colors cursor-pointer"
              >
                Explore Products
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-4 bg-white p-3.5 rounded-xl border border-[#241D1A]/8"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-lg object-cover bg-[#EFECE6] shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-medium text-[#241D1A] truncate">
                        {item.product.name}
                      </h4>
                      <p className="text-xs text-[#6E625C]">{item.product.size}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.product.id)}
                      aria-label={`Remove ${item.product.name}`}
                      className="text-[#6E625C] hover:text-[#49140E] p-1 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#241D1A]/15 rounded-full">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.product.id, -1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 flex items-center justify-center text-[#241D1A] hover:bg-[#241D1A]/5 rounded-l-full cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-medium tabular-nums">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.product.id, 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 flex items-center justify-center text-[#241D1A] hover:bg-[#241D1A]/5 rounded-r-full cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-sm font-semibold text-[#241D1A] tabular-nums">
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && !checkedOutOrder && (
          <div className="p-6 bg-white border-t border-[#241D1A]/10 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6E625C]">Subtotal</span>
              <span className="text-lg font-semibold text-[#241D1A] tabular-nums">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full bg-[#8B502F] hover:bg-[#734024] text-white text-sm font-medium py-3.5 rounded-full transition-colors cursor-pointer"
            >
              Complete Ritual Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
