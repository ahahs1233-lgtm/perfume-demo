import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { formatIqd, PERFUMES } from '../data/perfumes';
import { PerfumeProduct } from '../types/oud';
import { OudPhoto } from './OudPhoto';

interface OudFavoritesViewProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onOpenDetail: (product: PerfumeProduct) => void;
  onGoToStore: () => void;
}

export function OudFavoritesView({
  favoriteIds,
  onToggleFavorite,
  onOpenDetail,
  onGoToStore,
}: OudFavoritesViewProps) {
  const favoriteProducts = PERFUMES.filter((p) => favoriteIds.includes(p.id));

  const pairs: PerfumeProduct[][] = [];
  for (let i = 0; i < favoriteProducts.length; i += 2) {
    pairs.push(favoriteProducts.slice(i, i + 2));
  }

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-16 space-y-10">
      <div className="flex items-baseline justify-between border-b border-[#C9B88A]/20 pb-4">
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#EFE6D2]">
          المفضلة
        </h1>
        <span className="text-xs text-[#B9B197] tabular-nums">
          {favoriteProducts.length} إصدار
        </span>
      </div>

      {favoriteProducts.length > 0 ? (
        <div className="space-y-14">
          {pairs.map((pair, idx) => {
            const [first, second] = pair;
            const flip = idx % 2 === 1;

            const renderItem = (product: PerfumeProduct) => (
              <article className="group relative">
                <button
                  type="button"
                  onClick={() => onOpenDetail(product)}
                  className="block w-full text-right cursor-pointer relative overflow-hidden rounded-md"
                >
                  <OudPhoto
                    photoId={product.photoId}
                    alt={product.name}
                    className="w-full aspect-[3/4]"
                    imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    overlayClassName="bg-gradient-to-t from-[#21271B]/90 via-[#2B3223]/25 to-transparent"
                  />

                  <div className="pt-3.5 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[11px] text-[#B9B197]">
                        {product.categoryLabel}
                      </span>
                      <span className="font-editorial text-base sm:text-lg font-bold text-[#C9B88A] tabular-nums">
                        {formatIqd(product.basePrice30ml)}
                      </span>
                    </div>
                    <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#EFE6D2] group-hover:text-[#C9B88A] transition-colors">
                      {product.name}
                    </h2>
                    <p className="text-xs text-[#B9B197] line-clamp-2">
                      {product.shortDesc}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleFavorite(product.id)}
                  aria-label={`إزالة ${product.name} من المفضلة`}
                  className="absolute top-3 left-3 min-h-[44px] min-w-[44px] flex items-center justify-center text-[#C9B88A] hover:text-[#EFE6D2] transition-colors cursor-pointer"
                >
                  <Heart className="w-5 h-5 fill-[#C9B88A]" strokeWidth={1.6} />
                </button>
              </article>
            );

            return (
              <div key={first.id} className="space-y-14">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-12 gap-4 sm:gap-10 items-start"
                >
                  {second ? (
                    <>
                      <div
                        className={
                          flip ? 'col-span-5 mt-10 sm:mt-20' : 'col-span-7'
                        }
                      >
                        {renderItem(first)}
                      </div>
                      <div
                        className={
                          flip ? 'col-span-7' : 'col-span-5 mt-10 sm:mt-20'
                        }
                      >
                        {renderItem(second)}
                      </div>
                    </>
                  ) : (
                    <div className="col-span-12 sm:col-span-7">
                      {renderItem(first)}
                    </div>
                  )}
                </motion.div>

                {idx < pairs.length - 1 && <div className="gold-rule" />}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="max-w-md mx-auto bg-[#363E2C]/65 rounded-md py-14 px-6 text-center space-y-5">
          <Heart
            className="w-8 h-8 text-[#C9B88A] mx-auto"
            strokeWidth={1.4}
          />
          <div className="space-y-2">
            <h2 className="font-editorial text-2xl font-bold text-[#EFE6D2]">
              قائمة المفضلة فارغة
            </h2>
            <p className="text-sm text-[#B9B197] leading-relaxed">
              احفظ إصداراتك المفضلة للعودة إليها واقتنائها لاحقاً.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToStore}
            className="min-h-[46px] px-6 py-2.5 rounded-md bg-[#EFE6D2] hover:bg-[#E4D8BE] text-[#2B3223] text-sm font-extrabold transition-colors cursor-pointer"
          >
            استكشف الإصدارات
          </button>
        </div>
      )}
    </div>
  );
}
