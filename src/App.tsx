import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandStorySection } from './components/BrandStorySection';
import { PhilosophySection } from './components/PhilosophySection';
import { ProductExperienceSection } from './components/ProductExperienceSection';
import { FormulaSection } from './components/FormulaSection';
import { RitualSection } from './components/RitualSection';
import { ShopSection, type ProductSize } from './components/ShopSection';
import { BagDrawer, type BagItem } from './components/BagDrawer';
import { Footer } from './components/Footer';

export default function App() {
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);

  const handleAddToBag = (size: ProductSize, quantity: number) => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.size.id === size.id);
      if (existing) {
        return prev.map((i) =>
          i.size.id === size.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { size, quantity }];
    });
    setBagOpen(true);
  };

  const handleUpdateQty = (sizeId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.size.id === sizeId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (sizeId: string) => {
    setBagItems((prev) => prev.filter((item) => item.size.id !== sizeId));
  };

  const totalCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="relative min-h-screen bg-[#FAFAF8] text-[#151B24]">
      <Navbar bagCount={totalCount} onOpenBag={() => setBagOpen(true)} />

      <main className="relative z-10">
        <HeroSection />
        <BrandStorySection />
        <PhilosophySection />
        <ProductExperienceSection />
        <FormulaSection />
        <RitualSection />
        <ShopSection onAddToBag={handleAddToBag} />
      </main>

      <Footer />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
      />
    </div>
  );
}
