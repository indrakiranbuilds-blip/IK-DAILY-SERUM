import { Minus, Plus, Trash2, X } from 'lucide-react';
import type { ProductSize } from './ShopSection';

export interface BagItem {
  size: ProductSize;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (sizeId: string, delta: number) => void;
  onRemove: (sizeId: string) => void;
}

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
}: BagDrawerProps) {
  const hasPricing = items.some((i) => i.size.price !== null);
  const subtotal = items.reduce(
    (sum, item) => sum + (item.size.price ?? 0) * item.quantity,
    0
  );

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-400 ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#151B24]/35 backdrop-blur-sm"
      />

      <aside
        aria-label="Shopping Bag"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col justify-between bg-[#FAFAF8] border-l border-[#C7CCD2]/60 p-7 md:p-9 shadow-2xl transition-transform duration-500 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#C7CCD2]/60 pb-5">
            <div>
              <span className="text-[10px] font-medium tracking-[0.3em] text-[#416C9E] uppercase">
                IK SKINCARE
              </span>
              <h2 className="mt-1 font-serif-editorial text-2xl font-light text-[#151B24]">
                Your Bag
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close shopping bag"
              className="rounded-full p-2 text-[#151B24]/60 transition-colors hover:bg-[#F5F2EC] hover:text-[#151B24]"
            >
              <X className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-serif-editorial text-2xl font-light text-[#151B24]">
                Your bag is empty.
              </p>
              <p className="mt-2 text-xs leading-relaxed font-light text-[#151B24]/60">
                Select IK Daily Serum to preview your order bag.
              </p>
            </div>
          ) : (
            <ul className="mt-6 divide-y divide-[#C7CCD2]/50">
              {items.map((item) => (
                <li
                  key={item.size.id}
                  className="py-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="font-serif-editorial text-xl text-[#151B24]">
                      IK Daily Serum
                    </p>
                    <p className="mt-0.5 text-[10px] tracking-[0.22em] text-[#151B24]/60 uppercase">
                      {item.size.label} · {item.size.volume}
                    </p>
                    <div className="mt-3 inline-flex items-center gap-3 border border-[#C7CCD2] bg-[#F5F2EC] px-3 py-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.size.id, -1)}
                        aria-label="Decrease item quantity"
                        className="text-[#151B24]/70 hover:text-[#416C9E]"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-xs font-medium text-[#151B24]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.size.id, 1)}
                        aria-label="Increase item quantity"
                        className="text-[#151B24]/70 hover:text-[#416C9E]"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-between gap-4">
                    <span className="text-xs font-medium tracking-[0.16em] text-[#416C9E] uppercase">
                      {item.size.price !== null
                        ? `$${item.size.price * item.quantity}`
                        : 'TBD'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemove(item.size.id)}
                      aria-label="Remove item"
                      className="text-[#151B24]/50 transition-colors hover:text-[#151B24]"
                    >
                      <Trash2 className="h-4 w-4 stroke-[1.5]" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#C7CCD2]/60 pt-6">
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] font-medium tracking-[0.26em] text-[#151B24]/70 uppercase">
                ESTIMATED SUBTOTAL
              </span>
              <span className="font-serif-editorial text-2xl font-light text-[#151B24]">
                {hasPricing ? `$${subtotal}` : 'Price Placeholder'}
              </span>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed font-light text-[#151B24]/60">
              Preview bag — payment processing activates once live storefront
              checkout and verified pricing are connected.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full rounded-full bg-[#151B24] py-3.5 text-[11px] font-medium tracking-[0.24em] text-white uppercase transition-colors hover:bg-[#416C9E]"
            >
              CONTINUE EXPLORING
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
