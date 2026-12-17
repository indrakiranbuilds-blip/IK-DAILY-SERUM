import { useState } from 'react';
import { Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { VideoFrame } from './VideoFrame';
import { MagneticButton } from './MagneticButton';

export interface ProductSize {
  id: string;
  label: string;
  volume: string;
  /** Leave null until verified retail pricing is configured */
  price: number | null;
}

export const PRODUCT_SIZES: ProductSize[] = [
  { id: '30ml', label: '30 ML', volume: '1.0 FL. OZ. · PLACEHOLDER', price: null },
  { id: '50ml', label: '50 ML', volume: '1.7 FL. OZ. · PLACEHOLDER', price: null },
];

interface ShopSectionProps {
  onAddToBag: (size: ProductSize, quantity: number) => void;
}

export function ShopSection({ onAddToBag }: ShopSectionProps) {
  const [selectedSize, setSelectedSize] = useState<ProductSize>(PRODUCT_SIZES[0]);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAdd = () => {
    onAddToBag(selectedSize, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <section
      id="shop"
      className="relative overflow-hidden border-t border-[#C7CCD2]/60 bg-[#F5F2EC] py-20 sm:py-28 md:py-36 text-[#151B24]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Studio Product Photograph */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-[#C7CCD2]/60 bg-[#FAFAF8] shadow-[0_28px_64px_-28px_rgba(21,27,36,0.16)]">
              <VideoFrame
                timestamp={5.6}
                cropFocus="bottle"
                alt="IK Daily Serum crystal glass bottle"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Right: Refined Ecommerce Presentation */}
          <div className="lg:col-span-6 lg:pl-8">
            <span className="block text-[10px] font-medium tracking-[0.34em] text-[#416C9E] uppercase">
              06 — ACQUIRE
            </span>

            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#C7CCD2]/70 pb-6">
              <h2 className="font-serif-editorial text-4xl md:text-5xl font-light text-[#151B24]">
                IK Daily Serum
              </h2>
              <span className="text-xs font-medium tracking-[0.22em] text-[#416C9E] uppercase">
                {selectedSize.price !== null
                  ? `$${selectedSize.price}`
                  : 'PRICE PLACEHOLDER'}
              </span>
            </div>

            <p className="mt-6 text-sm leading-[1.85] font-light text-[#151B24]/75">
              Heavy-base crystal glass bottle with brushed-silver closure.
              Verified product specifications, batch details, and retail
              pricing can be inserted here upon launch.
            </p>

            {/* Edition / Volume Selection */}
            <div className="mt-8">
              <span className="block text-[10px] font-medium tracking-[0.28em] text-[#151B24]/60 uppercase">
                SELECT EDITION
              </span>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {PRODUCT_SIZES.map((size) => {
                  const active = size.id === selectedSize.id;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`border px-4 py-3.5 text-left transition-all duration-300 ${
                        active
                          ? 'border-[#151B24] bg-[#151B24] text-white'
                          : 'border-[#C7CCD2] bg-[#FAFAF8] text-[#151B24] hover:border-[#416C9E]'
                      }`}
                    >
                      <span className="block text-xs font-medium tracking-[0.2em]">
                        {size.label}
                      </span>
                      <span
                        className={`mt-0.5 block text-[10px] tracking-[0.16em] ${
                          active ? 'text-white/75' : 'text-[#151B24]/55'
                        }`}
                      >
                        {size.volume}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Bag */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="flex items-center justify-between border border-[#C7CCD2] bg-[#FAFAF8] px-4 py-3.5 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-1 text-[#151B24]/70 hover:text-[#416C9E]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="text-xs font-medium tracking-[0.2em] text-[#151B24]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="p-1 text-[#151B24]/70 hover:text-[#416C9E]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <MagneticButton
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#151B24] px-7 py-4 text-[11px] font-medium tracking-[0.24em] text-white uppercase transition-colors duration-300 hover:bg-[#416C9E]"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>ADDED TO BAG</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4 stroke-[1.6]" />
                    <span>
                      ADD TO BAG
                      {selectedSize.price !== null
                        ? ` — $${selectedSize.price * quantity}`
                        : ''}
                    </span>
                  </>
                )}
              </MagneticButton>
            </div>

            <p className="mt-5 text-[11px] leading-relaxed font-light text-[#151B24]/55">
              Preview shopping bag. Checkout integration connects once your live
              storefront &amp; verified pricing are configured.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
