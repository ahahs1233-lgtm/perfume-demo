import { motion } from 'motion/react';
import { ArrowLeft, Heart } from 'lucide-react';
import {
  formatIqd,
  HERO_PHOTO_ID,
  HOME_CATEGORIES,
  PERFUMES,
} from '../data/perfumes';
import { CategoryId, PerfumeProduct } from '../types/oud';
import { OudPhoto } from './OudPhoto';

interface OudHomeViewProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onGoToStore: (category?: CategoryId) => void;
  onOpenDetail: (product: PerfumeProduct) => void;
}

export function OudHomeView({
  favoriteIds,
  onToggleFavorite,
  onGoToStore,
  onOpenDetail,
}: OudHomeViewProps) {
  const heroFeatured = PERFUMES[0];
  const carouselItems = PERFUMES.slice(1, 7);
  const spreadOneLarge = PERFUMES[6];
  const spreadOneSmall = PERFUMES[10];
  const spreadTwoSmall = PERFUMES[3];
  const spreadTwoLarge = PERFUMES[19];

  const renderEditorialTile = (
    product: PerfumeProduct,
    aspectClass: string,
    indexLabel?: string
  ) => {
    const isFav = favoriteIds.includes(product.id);
    return (
      <div className="group relative">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="block w-full text-right cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9B88A]"
        >
          <OudPhoto
            photoId={product.photoId}
            alt={product.name}
            className={`w-full ${aspectClass} rounded-md`}
            imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            overlayClassName="bg-gradient-to-t from-[#21271B]/90 via-[#2B3223]/25 to-transparent"
          />

          <div className="pt-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] tracking-wider text-[#C9B88A]">
                {indexLabel ? `${indexLabel} · ` : ''}
                {product.categoryLabel}
              </span>
              <span className="font-editorial text-base font-bold text-[#C9B88A] tabular-nums">
                {formatIqd(product.basePrice30ml)}
              </span>
            </div>
            <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#EFE6D2] group-hover:text-[#C9B88A] transition-colors leading-snug">
              {product.name}
            </h3>
            <p className="text-xs text-[#B9B197] leading-relaxed line-clamp-2">
              {product.shortDesc}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-label={
            isFav
              ? `إزالة ${product.name} من المفضلة`
              : `إضافة ${product.name} إلى المفضلة`
          }
          className="absolute top-2 left-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-[#EFE6D2]/90 hover:text-[#C9B88A] transition-colors cursor-pointer"
        >
          <Heart
            className={`w-5 h-5 ${
              isFav ? 'fill-[#C9B88A] text-[#C9B88A]' : ''
            }`}
            strokeWidth={1.6}
          />
        </button>
      </div>
    );
  };

  return (
    <div className="pb-16 space-y-14 sm:space-y-20">
      {/* 1. Full-Screen Magazine Cover with Gentle Zoom */}
      <section className="relative min-h-[88svh] flex items-end overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <OudPhoto
            photoId={HERO_PHOTO_ID}
            alt="ميزون عود — غلاف المجلة العطرية"
            loading="eager"
            className="h-full w-full"
            imgClassName="animate-hero-zoom"
            overlayClassName="bg-gradient-to-t from-[#2B3223] via-[#21271B]/55 to-[#21271B]/35"
          />
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 pb-14 pt-28">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl space-y-5"
          >
            <p className="text-xs tracking-[0.28em] text-[#C9B88A] uppercase">
              Maison Oud · العدد الشتوي
            </p>

            <h1 className="font-editorial text-6xl sm:text-8xl font-bold text-[#EFE6D2] leading-[1.02] text-balance">
              ميزون عود
            </h1>

            <p className="font-editorial text-2xl sm:text-3xl text-[#EFE6D2]/90 leading-relaxed">
              عطر يترك أثر
            </p>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onGoToStore('all')}
                className="min-h-[46px] px-6 py-2.5 rounded-md bg-[#EFE6D2] hover:bg-[#E4D8BE] active:scale-[0.98] text-sm font-extrabold text-[#2B3223] inline-flex items-center gap-2.5 transition-all cursor-pointer"
              >
                <span>تسوق الإصدارات</span>
                <ArrowLeft className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Simple Text Category Strip with Thin Beige-Gold Underline */}
      <section
        aria-label="أقسام الدار"
        className="max-w-6xl mx-auto px-5 sm:px-8"
      >
        <div className="flex items-center gap-6 sm:gap-10 overflow-x-auto no-scrollbar border-b border-[#C9B88A]/25 pb-3">
          {HOME_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onGoToStore(cat.id)}
              className="min-h-[44px] text-sm sm:text-base font-medium text-[#EFE6D2]/90 hover:text-[#C9B88A] border-b border-transparent hover:border-[#C9B88A] pb-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* 3. Full-Width Featured Fragrance (70% viewport height, text overlaid on dark olive gradient) */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        aria-label="إصدار العدد المميز"
        className="w-full max-w-6xl mx-auto px-0 sm:px-8"
      >
        <div className="relative group">
          <button
            type="button"
            onClick={() => onOpenDetail(heroFeatured)}
            className="block w-full text-right cursor-pointer relative overflow-hidden sm:rounded-md"
          >
            <OudPhoto
              photoId={heroFeatured.photoId}
              alt={heroFeatured.name}
              className="w-full h-[70svh]"
              imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
              overlayClassName="bg-gradient-to-t from-[#21271B]/95 via-[#2B3223]/45 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-lg">
                <span className="text-xs tracking-widest text-[#C9B88A]">
                  اختيار الدار · {heroFeatured.categoryLabel}
                </span>
                <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-[#EFE6D2]">
                  {heroFeatured.name}
                </h2>
                <p className="text-sm text-[#EFE6D2]/85 leading-relaxed">
                  {heroFeatured.shortDesc}
                </p>
              </div>

              <div className="flex items-baseline gap-3 shrink-0">
                <span className="font-editorial text-2xl sm:text-3xl font-bold text-[#C9B88A] tabular-nums">
                  {formatIqd(heroFeatured.basePrice30ml)}
                </span>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(heroFeatured.id)}
            aria-label={
              favoriteIds.includes(heroFeatured.id)
                ? `إزالة ${heroFeatured.name} من المفضلة`
                : `إضافة ${heroFeatured.name} إلى المفضلة`
            }
            className="absolute top-4 left-4 min-h-[44px] min-w-[44px] flex items-center justify-center text-[#EFE6D2] hover:text-[#C9B88A] transition-colors cursor-pointer"
          >
            <Heart
              className={`w-5 h-5 ${
                favoriteIds.includes(heroFeatured.id)
                  ? 'fill-[#C9B88A] text-[#C9B88A]'
                  : ''
              }`}
              strokeWidth={1.6}
            />
          </button>
        </div>
      </motion.section>

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="gold-rule" />
      </div>

      {/* 4. Horizontal Editorial Carousel (Lighter Olive Section Surface) */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        aria-label="الأكثر مبيعاً"
        className="w-full bg-[#363E2C]/65 py-12"
      >
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="px-5 sm:px-8 flex items-baseline justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#EFE6D2]">
                الأكثر مبيعاً
              </h2>
              <p className="text-xs text-[#B9B197]">
                توليفات مختارة اسحب لاستعراضها
              </p>
            </div>
            <button
              type="button"
              onClick={() => onGoToStore('all')}
              className="text-xs font-bold text-[#C9B88A] border-b border-[#C9B88A]/55 pb-0.5 hover:text-[#EFE6D2] hover:border-[#EFE6D2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              كل الإصدارات
            </button>
          </div>

          <div className="flex gap-5 overflow-x-auto no-scrollbar px-5 sm:px-8 pb-2 snap-x snap-mandatory">
            {carouselItems.map((product) => {
              const isFav = favoriteIds.includes(product.id);
              return (
                <article
                  key={product.id}
                  className="snap-start shrink-0 w-[68vw] max-w-[270px] sm:w-[290px] relative group"
                >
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
                      overlayClassName="bg-gradient-to-t from-[#21271B]/95 via-[#2B3223]/35 to-transparent"
                    />

                    <div className="absolute inset-x-0 bottom-0 p-4 space-y-1">
                      <span className="text-[11px] text-[#C9B88A]">
                        {product.categoryLabel}
                      </span>
                      <h3 className="font-editorial text-2xl font-bold text-[#EFE6D2] leading-tight">
                        {product.name}
                      </h3>
                      <p className="font-editorial text-lg font-bold text-[#C9B88A] tabular-nums">
                        {formatIqd(product.basePrice30ml)}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(product.id)}
                    aria-label={
                      isFav
                        ? `إزالة ${product.name} من المفضلة`
                        : `إضافة ${product.name} إلى المفضلة`
                    }
                    className="absolute top-2.5 left-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center text-[#EFE6D2]/90 hover:text-[#C9B88A] transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        isFav ? 'fill-[#C9B88A] text-[#C9B88A]' : ''
                      }`}
                      strokeWidth={1.6}
                    />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </motion.section>

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="gold-rule" />
      </div>

      {/* 5. Asymmetric Editorial Spreads (Large + Small, alternating) */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-12 gap-4 sm:gap-10 items-start"
        >
          <div className="col-span-7">
            {renderEditorialTile(spreadOneLarge, 'aspect-[3/4]', '01')}
          </div>
          <div className="col-span-5 mt-12 sm:mt-24">
            {renderEditorialTile(spreadOneSmall, 'aspect-[3/4]', '02')}
          </div>
        </motion.div>

        <div className="gold-rule" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-12 gap-4 sm:gap-10 items-start"
        >
          <div className="col-span-5 mt-10 sm:mt-20">
            {renderEditorialTile(spreadTwoSmall, 'aspect-[3/4]', '03')}
          </div>
          <div className="col-span-7">
            {renderEditorialTile(spreadTwoLarge, 'aspect-[3/4]', '04')}
          </div>
        </motion.div>
      </section>

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="gold-rule" />
      </div>

      {/* 6. Editorial Offer Banner (Lighter Olive Surface) */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto px-5 sm:px-8"
      >
        <div className="bg-[#363E2C] rounded-md px-6 sm:px-10 py-10 text-center space-y-5">
          <p className="text-xs tracking-[0.22em] text-[#C9B88A]">
            إصدارات الإهداء الفاخرة
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-[#EFE6D2] leading-snug text-balance">
            خصم 15% على الهدايا
          </h2>
          <p className="text-sm sm:text-base text-[#B9B197] max-w-lg mx-auto leading-loose">
            صناديق فاخرة وتغليف أنيق مهيأ لتقديم أرقى أنواع دهن العود والعطور
            الشرقية في مناسباتكم.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onGoToStore('gifts')}
              className="min-h-[46px] px-6 py-2.5 rounded-md bg-[#EFE6D2] hover:bg-[#E4D8BE] active:scale-[0.98] text-sm font-extrabold text-[#2B3223] inline-flex items-center gap-2 transition-all cursor-pointer"
            >
              <span>تصفح مجموعة الهدايا</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
