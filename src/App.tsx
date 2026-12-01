import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  calculatePriceForSize,
  PERFUMES,
  PERFUME_SIZES,
} from './data/perfumes';
import {
  CartItem,
  CategoryId,
  OrderRecord,
  PerfumeProduct,
  PerfumeSizeId,
  TabId,
  UserProfile,
} from './types/oud';
import {
  loadCart,
  loadCoupon,
  loadFavorites,
  loadOrders,
  loadProfile,
  saveCart,
  saveCoupon,
  saveFavorites,
  saveOrders,
  saveProfile,
} from './utils/oudStorage';
import { OudHeader } from './components/OudHeader';
import { OudBottomNav } from './components/OudBottomNav';
import { OudHomeView } from './components/OudHomeView';
import { OudStoreView } from './components/OudStoreView';
import { OudCartView } from './components/OudCartView';
import { OudFavoritesView } from './components/OudFavoritesView';
import { OudAccountView } from './components/OudAccountView';
import { PerfumeDetailView } from './components/PerfumeDetailView';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [storeCategory, setStoreCategory] = useState<CategoryId>('all');
  const [storeSearch, setStoreSearch] = useState('');
  const [detailProduct, setDetailProduct] = useState<PerfumeProduct | null>(
    null
  );

  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    loadFavorites()
  );
  const [coupon, setCoupon] = useState<string>(() => loadCoupon());
  const [orders, setOrders] = useState<OrderRecord[]>(() => loadOrders());
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const handleChangeTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoToStore = (category: CategoryId = 'all') => {
    setStoreCategory(category);
    handleChangeTab('store');
  };

  const handleToggleFavorite = (productId: string) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [productId, ...prev];
      saveFavorites(next);
      return next;
    });
  };

  const addConfiguredToCart = (
    product: PerfumeProduct,
    sizeId: PerfumeSizeId,
    quantity: number
  ) => {
    const sizeObj =
      PERFUME_SIZES.find((s) => s.id === sizeId) || PERFUME_SIZES[0];
    const unitPrice = calculatePriceForSize(product.basePrice30ml, sizeId);
    const key = `${product.id}__${sizeId}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      const next = existing
        ? prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [
            ...prev,
            {
              key,
              productId: product.id,
              sizeId,
              sizeLabel: sizeObj.label,
              unitPrice,
              quantity,
            },
          ];
      saveCart(next);
      return next;
    });

    showToast(`تمت إضافة "${product.name}" (${sizeObj.label}) إلى السلة`);
  };

  const handleUpdateCartQty = (key: string, delta: number) => {
    setCart((prev) => {
      const next = prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0);
      saveCart(next);
      return next;
    });
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => {
      const next = prev.filter((item) => item.key !== key);
      saveCart(next);
      return next;
    });
  };

  const handleApplyCoupon = (code: string) => {
    setCoupon(code);
    saveCoupon(code);
  };

  const handlePlaceOrder = (
    order: OrderRecord,
    updatedProfile: UserProfile
  ) => {
    setOrders((prev) => {
      const next = [order, ...prev];
      saveOrders(next);
      return next;
    });
    setProfile(updatedProfile);
    saveProfile(updatedProfile);
    setCart([]);
    saveCart([]);
    setCoupon('');
    saveCoupon('');
  };

  const handleSaveProfile = (nextProfile: UserProfile) => {
    setProfile(nextProfile);
    saveProfile(nextProfile);
    showToast('تم حفظ بيانات الحساب');
  };

  const handleReorder = (order: OrderRecord) => {
    setCart((prev) => {
      let next = [...prev];
      for (const orderItem of order.items) {
        const product = PERFUMES.find((p) => p.id === orderItem.productId);
        if (!product) continue;
        const sizeObj =
          PERFUME_SIZES.find((s) => s.label === orderItem.sizeLabel) ||
          PERFUME_SIZES[0];
        const key = `${product.id}__${sizeObj.id}`;
        const existing = next.find((c) => c.key === key);
        if (existing) {
          next = next.map((c) =>
            c.key === key
              ? { ...c, quantity: c.quantity + orderItem.quantity }
              : c
          );
        } else {
          next.push({
            key,
            productId: product.id,
            sizeId: sizeObj.id,
            sizeLabel: sizeObj.label,
            unitPrice: calculatePriceForSize(product.basePrice30ml, sizeObj.id),
            quantity: orderItem.quantity,
          });
        }
      }
      saveCart(next);
      return next;
    });
    handleChangeTab('cart');
    showToast('تمت إعادة إضافة عناصر الطلب إلى السلة');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#2B3223] text-[#EFE6D2]">
      <OudHeader onSelectHome={() => handleChangeTab('home')} />

      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'home' && (
              <OudHomeView
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
                onGoToStore={handleGoToStore}
                onOpenDetail={setDetailProduct}
              />
            )}

            {activeTab === 'store' && (
              <OudStoreView
                selectedCategory={storeCategory}
                searchQuery={storeSearch}
                favoriteIds={favoriteIds}
                onCategoryChange={setStoreCategory}
                onSearchChange={setStoreSearch}
                onToggleFavorite={handleToggleFavorite}
                onOpenDetail={setDetailProduct}
              />
            )}

            {activeTab === 'cart' && (
              <OudCartView
                cart={cart}
                appliedCoupon={coupon}
                profile={profile}
                onUpdateQty={handleUpdateCartQty}
                onRemoveItem={handleRemoveCartItem}
                onApplyCoupon={handleApplyCoupon}
                onPlaceOrder={handlePlaceOrder}
                onGoToStore={() => handleGoToStore('all')}
                onGoToHome={() => handleChangeTab('home')}
                onGoToAccount={() => handleChangeTab('account')}
              />
            )}

            {activeTab === 'favorites' && (
              <OudFavoritesView
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
                onOpenDetail={setDetailProduct}
                onGoToStore={() => handleGoToStore('all')}
              />
            )}

            {activeTab === 'account' && (
              <OudAccountView
                profile={profile}
                orders={orders}
                onSaveProfile={handleSaveProfile}
                onReorder={handleReorder}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="w-full max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-28">
        <div className="gold-rule mb-5" />
        <p className="text-xs text-[#B9B197] text-center">تصميم أحمد ديجتل</p>
      </footer>

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-sm rounded-md bg-[#363E2C]/95 backdrop-blur-xl border border-[#C9B88A]/35 px-4 py-3 shadow-[0_18px_40px_rgba(24,29,19,0.6)] flex items-center justify-between gap-3"
          >
            <span className="text-xs font-bold text-[#EFE6D2] truncate">
              {toastMessage}
            </span>
            {activeTab !== 'cart' && (
              <button
                type="button"
                onClick={() => {
                  setToastMessage(null);
                  handleChangeTab('cart');
                }}
                className="text-xs font-extrabold text-[#C9B88A] border-b border-[#C9B88A]/60 whitespace-nowrap shrink-0 cursor-pointer"
              >
                عرض السلة
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {!detailProduct && (
        <OudBottomNav
          activeTab={activeTab}
          cartCount={cartCount}
          favoritesCount={favoriteIds.length}
          onChangeTab={handleChangeTab}
        />
      )}

      <PerfumeDetailView
        product={detailProduct}
        isFavorite={
          detailProduct ? favoriteIds.includes(detailProduct.id) : false
        }
        onToggleFavorite={handleToggleFavorite}
        onClose={() => setDetailProduct(null)}
        onAddToCart={addConfiguredToCart}
      />
    </div>
  );
}
