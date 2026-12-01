import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Heart, Minus, Plus } from 'lucide-react';
import {
  calculatePriceForSize,
  formatIqd,
  PERFUME_SIZES,
} from '../data/perfumes';
import { PerfumeProduct, PerfumeSizeId } from '../types/oud';
import { OudPhoto } from './OudPhoto';

interface PerfumeDetailViewProps {
  product: PerfumeProduct | null;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
  onAddToCart: (
    product: PerfumeProduct,
    sizeId: PerfumeSizeId,
    quantity: number
  ) => void;
}

export function PerfumeDetailView({
  product,
  isFavorite,
  onToggleFavorite,
  onClose,
  onAddToCart,
}: PerfumeDetailViewProps) {
  const [selectedSize, setSelectedSize] = useState<PerfumeSizeId>('50ml');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedSize('50ml');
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

  const unitPrice = product
    ? calculatePriceForSize(product.basePrice30ml, selectedSize)
    : 0;
  const totalPrice = unitPrice * quantity;

  const handleConfirm = () => {
    if (!product) return;
    onAddToCart(product, selectedSize, quantity);
    onClose();
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
          className="fixed inset-0 z-50 bg-[#2B3223] overflow-y-auto no-scrollbar"
        >
          {/* Floating Editorial Top Controls */}
          <div className="fixed top-0 inset-x-0 z-30 pointer-events-none bg-gradient-to-b from-[#21271B]/80 to-transparent">
            <div className="max-w-3xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
              <button
                type="button"
                onClick={onClose}
                aria-label="رجوع"
                className="pointer-events-auto min-h-[44px] px-3 flex items-center gap-2 text-sm font-medium text-[#EFE6D2] hover:text-[#C9B88A] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" strokeWidth={1.6} />
                <span>رجوع</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(product.id)}
                aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                className="pointer-events-auto min-h-[44px] min-w-[44px] flex items-center justify-center text-[#EFE6D2] hover:text-[#C9B88A] transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isFavorite
                      ? 'fill-[#C9B88A] text-[#C9B88A]'
                      : 'text-[#EFE6D2]'
                  }`}
                  strokeWidth={1.6}
                />
              </button>
            </div>
          </div>

          {/* Full-Width Edge-to-Edge Hero Photo */}
          <div className="w-full h-[56svh] sm:h-[62svh] relative">
            <OudPhoto
              photoId={product.photoId}
              alt={product.name}
              loading="eager"
              className="w-full h-full"
              overlayClassName="bg-gradient-to-t from-[#2B3223] via-[#21271B]/45 to-[#21271B]/30"
            />
          </div>

          {/* Editorial Content */}
          <div className="max-w-2xl mx-auto px-5 sm:px-8 -mt-12 relative z-10 pb-36 space-y-8">
            {/* Title & Price */}
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-widest text-[#C9B88A]">
                {product.categoryLabel}
              </p>

              <div className="flex items-baseline justify-between gap-4">
                <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#EFE6D2] leading-tight">
                  {product.name}
                </h1>
                <span className="font-editorial text-2xl sm:text-3xl font-bold text-[#C9B88A] tabular-nums whitespace-nowrap shrink-0">
                  {formatIqd(unitPrice)}
                </span>
              </div>

              <p className="text-base text-[#EFE6D2]/90 leading-relaxed pt-1">
                {product.shortDesc}
              </p>
              <p className="text-sm text-[#B9B197] leading-loose">
                {product.fullDesc}
              </p>
            </div>

            <div className="gold-rule" />

            {/* Structured Fragrance Notes (Top, Heart, Base) */}
            <section
              aria-label="مكونات العطر"
              className="bg-[#363E2C] rounded-md px-5 py-5 space-y-4"
            >
              <h2 className="font-editorial text-2xl text-[#EFE6D2]">
                مكونات العطر
              </h2>

              <div className="divide-y divide-[#C9B88A]/15">
                <div className="py-3.5 flex items-baseline justify-between gap-6">
                  <span className="text-xs font-bold text-[#C9B88A] whitespace-nowrap shrink-0">
                    القمة
                  </span>
                  <span className="text-sm text-[#EFE6D2] text-left leading-relaxed">
                    {product.topNotes}
                  </span>
                </div>

                <div className="py-3.5 flex items-baseline justify-between gap-6">
                  <span className="text-xs font-bold text-[#C9B88A] whitespace-nowrap shrink-0">
                    القلب
                  </span>
                  <span className="text-sm text-[#EFE6D2] text-left leading-relaxed">
                    {product.heartNotes}
                  </span>
                </div>

                <div className="py-3.5 pb-1 flex items-baseline justify-between gap-6">
                  <span className="text-xs font-bold text-[#C9B88A] whitespace-nowrap shrink-0">
                    القاعدة
                  </span>
                  <span className="text-sm text-[#EFE6D2] text-left leading-relaxed">
                    {product.baseNotes}
                  </span>
                </div>
              </div>
            </section>

            <div className="gold-rule" />

            {/* Size Selection (30 / 50 / 100 ml) */}
            <section aria-label="اختيار الحجم" className="space-y-4">
              <div className="flex items-baseline justify-between">
                <h2 className="font-editorial text-2xl text-[#EFE6D2]">الحجم</h2>
                <span className="text-xs text-[#B9B197]">
                  اختر السعة المناسبة
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 border-b border-[#C9B88A]/20">
                {PERFUME_SIZES.map((size) => {
                  const price = calculatePriceForSize(
                    product.basePrice30ml,
                    size.id
                  );
                  const isSelected = selectedSize === size.id;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSelectedSize(size.id)}
                      className={`min-h-[60px] pb-3 pt-1 text-center transition-colors relative cursor-pointer ${
                        isSelected
                          ? 'text-[#EFE6D2]'
                          : 'text-[#B9B197] hover:text-[#EFE6D2]'
                      }`}
                    >
                      <div className="text-base font-bold">{size.label}</div>
                      <div
                        className={`text-xs tabular-nums mt-1 ${
                          isSelected ? 'text-[#C9B88A]' : 'text-[#B9B197]'
                        }`}
                      >
                        {formatIqd(price)}
                      </div>
                      {isSelected && (
                        <span className="absolute bottom-0 inset-x-2 h-[1.5px] bg-[#C9B88A]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Quantity Stepper */}
            <div className="flex items-center justify-between pt-2">
              <span className="font-editorial text-xl text-[#EFE6D2]">
                الكمية
              </span>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="إنقاص الكمية"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#EFE6D2] hover:text-[#C9B88A] border-b border-[#C9B88A]/30 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="min-w-[24px] text-center text-lg font-bold tabular-nums text-[#EFE6D2]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="زيادة الكمية"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#EFE6D2] hover:text-[#C9B88A] border-b border-[#C9B88A]/30 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Sticky Fixed Bottom "أضف للسلة" Button */}
          <div className="fixed bottom-0 inset-x-0 z-40 bg-gradient-to-t from-[#2B3223] via-[#2B3223]/95 to-transparent pt-6 pb-4 px-5 pb-safe">
            <div className="max-w-2xl mx-auto">
              <button
                type="button"
                onClick={handleConfirm}
                className="w-full min-h-[52px] px-7 py-3.5 rounded-md bg-[#EFE6D2] hover:bg-[#E4D8BE] active:scale-[0.99] text-[#2B3223] text-sm font-extrabold flex items-center justify-between transition-all shadow-[0_14px_34px_rgba(24,29,19,0.5)] cursor-pointer"
              >
                <span>أضف للسلة</span>
                <span className="tabular-nums text-base">
                  {formatIqd(totalPrice)}
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
