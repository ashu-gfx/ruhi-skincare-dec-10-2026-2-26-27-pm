import { Sparkles, X } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/ruhiData';

interface RoutineModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToBag: (product: Product) => void;
}

export function RoutineModal({ isOpen, onClose, onAddToBag }: RoutineModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241D1A]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="routine-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#FAF8F5] rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#241D1A]/10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close ritual guide"
          className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#241D1A]/5 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 text-[#8B502F] text-xs font-medium uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>3-Step Everyday Routine</span>
        </div>
        <h3 id="routine-modal-title" className="text-2xl font-medium text-[#241D1A] mt-1.5">
          Your Personal RUHI <span className="font-serif italic">Ritual</span>
        </h3>
        <p className="text-sm text-[#6E625C] mt-1.5">
          A balanced morning and evening routine built around gentle fruit extracts and barrier-first hydration.
        </p>

        <div className="mt-5 space-y-3">
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between gap-3 p-3 bg-white rounded-xl border border-[#241D1A]/8"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-lg object-cover shrink-0 bg-[#EFECE6]"
                />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#8B502F] font-medium">{product.concern}</p>
                  <p className="text-sm font-medium text-[#241D1A] truncate">{product.name}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onAddToBag(product);
                  onClose();
                }}
                className="shrink-0 bg-[#8B502F] hover:bg-[#734024] text-white text-xs font-medium px-4 py-2 rounded-full transition-colors cursor-pointer"
              >
                Add · ${product.price.toFixed(0)}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
