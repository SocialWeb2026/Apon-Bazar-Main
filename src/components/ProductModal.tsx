import { useEffect, useState } from 'react';
import { Minus, Plus, X, ArrowRight } from 'lucide-react';
import { Product, ProductVariant, formatBDT } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, variant: ProductVariant, quantity: number) => void;
}

export function ProductModal({ product, onClose, onAddToBag }: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const handleConfirm = () => {
    onAddToBag(product, activeVariant, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FAF9F7] border border-[#E5E3DD] rounded-xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 flex items-center justify-center w-10 h-10 rounded-lg bg-[#FAF9F7]/90 border border-[#E5E3DD] text-[#18181B] hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-[#1B4332]"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Gallery */}
        <div className="bg-[#EFECE6] aspect-[4/3] md:aspect-auto md:min-h-[460px]">
          <ProductVisual product={product} className="w-full h-full" />
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#64615B]">
              <span className="font-medium text-[#18181B]">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.origin}</span>
              <span aria-hidden="true">·</span>
              <span>{product.statusText}</span>
            </div>

            <h2
              id="pdp-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#18181B] leading-tight"
            >
              {product.name}
            </h2>

            <p className="text-xl font-semibold text-[#18181B] tabular-nums">
              {formatBDT(activeVariant.price)}
            </p>

            <p className="text-sm leading-relaxed text-[#46443F]">{product.description}</p>

            <div className="pt-2 border-t border-[#E5E3DD] space-y-1.5 text-xs text-[#64615B]">
              <p>{product.craftNote}</p>
              <p className="font-medium text-[#18181B]">{product.dimensionsOrWeight}</p>
            </div>

            {/* Variant Selection */}
            <div className="pt-2 space-y-2">
              <span className="block text-xs font-medium text-[#64615B]">Select option</span>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const selected = variant.id === activeVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1B4332] ${
                        selected
                          ? 'bg-[#1B4332] text-white border-[#1B4332]'
                          : 'bg-white text-[#18181B] border-[#E5E3DD] hover:border-[#18181B]'
                      }`}
                    >
                      {variant.label} · <span className="tabular-nums">{formatBDT(variant.price)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quantity + Primary Buy CTA */}
          <div className="pt-4 border-t border-[#E5E3DD] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center justify-between border border-[#E5E3DD] bg-white rounded-lg px-2 h-11 sm:w-32 shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-8 flex items-center justify-center rounded text-[#18181B] hover:bg-[#F3F2EE] transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-sm font-semibold tabular-nums text-[#18181B]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="w-8 h-8 flex items-center justify-center rounded text-[#18181B] hover:bg-[#F3F2EE] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleConfirm}
              className="flex-1 h-11 px-5 rounded-lg bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              <span>Add to Bag · {formatBDT(activeVariant.price * quantity)}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
