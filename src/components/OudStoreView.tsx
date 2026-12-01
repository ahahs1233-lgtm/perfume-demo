import { motion } from 'motion/react';
import { Heart, Search, X } from 'lucide-react';
import { CATEGORIES, formatIqd, PERFUMES } from '../data/perfumes';
import { CategoryId, PerfumeProduct } from '../types/oud';
import { OudPhoto } from './OudPhoto';

interface OudStoreViewProps {
  selectedCategory: CategoryId;
  searchQuery: string;
  favoriteIds: string[];
  onCategoryChange: (category: CategoryId) => void;
  onSearchChange: (query: string) => void;
  onToggleFavorite: (id: string) => void;
  onOpenDetail: (product: PerfumeProduct) => void;
}

export function OudStoreView({
  selectedCategory,
  searchQuery,
  favoriteIds,
  onCategoryChange,
  onSearchChange,
  onToggleFavorite,
  onOpenDetail,
}: OudStoreViewProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = PERFUMES.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.shortDesc.toLowerCase().includes(normalizedQuery) ||
      item.notes.toLowerCase().includes(normalizedQuery) ||
      item.categoryLabel.toLowerCase().includes(normalizedQuery)
    );
  });

  const chapters: PerfumeProduct[][] = [];
  for (let i = 0; i < filteredProducts.length; i += 3) {
    chapters.push(filteredProducts.slice(i, i + 3));
  }

  const renderProductFigure = (
    product: PerfumeProduct,
    aspectClass: string,
    overlayStyle = false
  ) => {
    const isFav = favoriteIds.includes(product.id);
    return (
      <article className="group relative">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="block w-full text-right cursor-pointer relative overflow-hidden rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9B88A]"
        >
          <OudPhoto
            photoId={product.photoId}
            alt={product.name}
            className={`w-full ${aspectClass}`}
            imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
            overlayClassName={
              overlayStyle
                ? 'bg-gradient-to-t from-[#21271B]/95 via-[#2B3223]/45 to-transparent'
                : 'bg-gradient-to-t from-[#21271B]/85 via-[#2B3223]/20 to-transparent'
            }
          />

          {overlayStyle ? (
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1.5 max-w-lg">
                <span className="text-xs tracking-wider text-[#C9B88A]">
                  {product.categoryLabel}
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#EFE6D2]">
                  {product.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#EFE6D2]/85 leading-relaxed">
                  {product.shortDesc}
                </p>
              </div>
              <span className="font-editorial text-2xl font-bold text-[#C9B88A] tabular-nums shrink-0">
                {formatIqd(product.basePrice30ml)}
              </span>
            </div>
          ) : (
            <div className="pt-3.5 space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[11px] text-[#B9B197]">
                  {product.categoryLabel}
                </span>
                <span className="font-editorial text-base sm:text-lg font-bold text-[#C9B88A] tabular-nums">
                  {formatIqd(product.basePrice30ml)}
                </span>
              </div>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#EFE6D2] group-hover:text-[#C9B88A] transition-colors leading-snug">
                {product.name}
              </h2>
              <p className="text-xs text-[#B9B197] leading-relaxed line-clamp-2">
                {product.shortDesc}
              </p>
            </div>
          )}
        </button>

        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-label={
            isFav
              ? `إزالة ${product.name} من المفضلة`
              : `إضافة ${product.name} إلى المفضلة`
          }
          className="absolute top-3 left-3 min-h-[44px] min-w-[44px] flex items-center justify-center text-[#EFE6D2]/90 hover:text-[#C9B88A] transition-colors cursor-pointer"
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
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-16 space-y-10">
      {/* Editorial Title & Search Section */}
      <div className="bg-[#363E2C]/65 rounded-md p-5 sm:p-6 space-y-5">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#EFE6D2]">
            المتجر
          </h1>
          <span className="text-xs text-[#B9B197] tabular-nums">
            {filteredProducts.length} إصدار
          </span>
        </div>

        {/* Minimalist Hairline Search */}
        <div className="relative border-b border-[#C9B88A]/25 focus-within:border-[#C9B88A] transition-colors">
          <Search className="w-4 h-4 text-[#B9B197] absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="ابحث عن عطر، دهن عود، بخور..."
            aria-label="البحث في المتجر"
            className="w-full min-h-[46px] pr-8 pl-10 bg-transparent focus:outline-none text-sm text-[#EFE6D2] placeholder:text-[#B9B197]/75"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="مسح البحث"
              className="absolute left-0 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center text-[#B9B197] hover:text-[#EFE6D2] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Simple Text Category Bar with Thin Beige-Gold Underline */}
        <div
          role="tablist"
          aria-label="تصفية حسب القسم"
          className="flex items-center gap-6 sm:gap-9 overflow-x-auto no-scrollbar border-b border-[#C9B88A]/15"
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(cat.id)}
                className={`relative min-h-[44px] pb-2.5 text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'font-bold text-[#C9B88A]'
                    : 'font-medium text-[#B9B197] hover:text-[#EFE6D2]'
                }`}
              >
                {cat.label}
                {isActive && (
                  <span className="absolute bottom-0 inset-x-0 h-[1.5px] bg-[#C9B88A]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Editorial Catalog */}
      {filteredProducts.length > 0 ? (
        <div className="space-y-14 sm:space-y-20">
          {chapters.map((chapter, chapterIdx) => {
            const [first, second, third] = chapter;
            const flipPair = chapterIdx % 2 === 1;

            return (
              <div key={first.id} className="space-y-14 sm:space-y-20">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  {renderProductFigure(first, 'h-[62svh] sm:h-[68svh]', true)}
                </motion.div>

                {(second || third) && (
                  <>
                    <div className="gold-rule" />
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="grid grid-cols-12 gap-4 sm:gap-10 items-start"
                    >
                      {second && third ? (
                        <>
                          <div
                            className={
                              flipPair
                                ? 'col-span-5 mt-10 sm:mt-20'
                                : 'col-span-7'
                            }
                          >
                            {renderProductFigure(second, 'aspect-[3/4]')}
                          </div>
                          <div
                            className={
                              flipPair
                                ? 'col-span-7'
                                : 'col-span-5 mt-10 sm:mt-20'
                            }
                          >
                            {renderProductFigure(third, 'aspect-[3/4]')}
                          </div>
                        </>
                      ) : second ? (
                        <div className="col-span-12 sm:col-span-8 sm:col-start-3">
                          {renderProductFigure(second, 'aspect-[4/3]')}
                        </div>
                      ) : null}
                    </motion.div>
                  </>
                )}

                {chapterIdx < chapters.length - 1 && (
                  <div className="gold-rule" />
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-14 text-center space-y-5">
          <p className="font-editorial text-2xl text-[#EFE6D2]">
            لم نعثر على إصدارات مطابقة لبحثك
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onCategoryChange('all');
            }}
            className="min-h-[44px] px-6 py-2.5 rounded-md bg-[#EFE6D2] text-[#2B3223] text-xs font-extrabold cursor-pointer"
          >
            عرض جميع العطور
          </button>
        </div>
      )}
    </div>
  );
}
