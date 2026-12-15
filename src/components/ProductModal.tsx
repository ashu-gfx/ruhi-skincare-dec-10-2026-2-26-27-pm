import { Check, Star, X } from 'lucide-react';
import { type Product } from '../data/ruhiData';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, useHeroPrice?: boolean) => void;
}

export function ProductModal({ product, onClose, onAddToBag }: ProductModalProps) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241D1A]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FAF8F5] rounded-2xl overflow-hidden shadow-2xl border border-[#241D1A]/10 grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-white/90 text-[#241D1A] flex items-center justify-center hover:bg-white transition-colors shadow-xs cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-square md:aspect-auto md:h-full bg-[#EFECE6] relative overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#8B502F] font-medium">
              {product.ritualStep}
            </p>
            <h3 id="product-modal-title" className="text-xl sm:text-2xl font-medium text-[#241D1A] mt-1.5">
              {product.name}
            </h3>

            <div className="flex items-center gap-2 mt-2 text-xs text-[#6E625C]">
              <span className="inline-flex items-center gap-0.5 text-[#241D1A]" aria-label={`Rated ${product.rating} out of 5`}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-[#241D1A] text-[#241D1A]" />
                ))}
              </span>
              <span className="tabular-nums">({product.reviewsCount} reviews)</span>
              <span aria-hidden="true">·</span>
              <span>{product.size}</span>
            </div>

            <p className="text-sm text-[#574C47] leading-relaxed mt-4">{product.fullDesc}</p>

            <div className="mt-5 pt-4 border-t border-[#241D1A]/10">
              <p className="text-xs font-semibold text-[#241D1A] mb-2">Key Botanicals & Actives</p>
              <ul className="space-y-1.5">
                {product.keyIngredients.map((ing) => (
                  <li key={ing} className="flex items-center gap-2 text-xs text-[#574C47]">
                    <Check className="w-3.5 h-3.5 text-[#8B502F] shrink-0" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#241D1A]/10 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs text-[#6E625C] block">Price</span>
              <span className="text-xl font-semibold text-[#241D1A] tabular-nums">
                ${product.price.toFixed(2)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToBag(product);
                onClose();
              }}
              className="flex-1 bg-[#8B502F] hover:bg-[#734024] text-white text-sm font-medium py-3 px-6 rounded-full transition-colors cursor-pointer whitespace-nowrap"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
