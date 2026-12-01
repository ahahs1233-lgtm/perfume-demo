import { Heart, Home, ShoppingBag, Store, User } from 'lucide-react';
import { TabId } from '../types/oud';

interface OudBottomNavProps {
  activeTab: TabId;
  cartCount: number;
  favoritesCount: number;
  onChangeTab: (tab: TabId) => void;
}

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'الرئيسية', icon: Home },
  { id: 'store', label: 'المتجر', icon: Store },
  { id: 'cart', label: 'السلة', icon: ShoppingBag },
  { id: 'favorites', label: 'المفضلة', icon: Heart },
  { id: 'account', label: 'حسابي', icon: User },
];

export function OudBottomNav({
  activeTab,
  cartCount,
  favoritesCount,
  onChangeTab,
}: OudBottomNavProps) {
  return (
    <nav
      aria-label="التنقل الرئيسي"
      className="fixed bottom-3 inset-x-3 max-w-md mx-auto z-40 rounded-lg bg-[#363E2C]/90 backdrop-blur-2xl border border-[#C9B88A]/25 shadow-[0_18px_42px_rgba(24,29,19,0.55)] pb-safe"
    >
      <div className="grid grid-cols-5 items-center h-15 px-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const badgeCount =
            item.id === 'cart'
              ? cartCount
              : item.id === 'favorites'
              ? favoritesCount
              : 0;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] rounded-md transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#EFE6D2]'
                  : 'text-[#B9B197] hover:text-[#EFE6D2]'
              }`}
            >
              <div className="relative flex items-center justify-center">
                <Icon
                  className={`w-[19px] h-[19px] transition-transform duration-150 ${
                    isActive ? 'text-[#C9B88A]' : ''
                  }`}
                  strokeWidth={isActive ? 2.1 : 1.5}
                />
                {badgeCount > 0 && (
                  <span className="absolute -top-1.5 -left-2.5 min-w-[16px] h-[16px] px-1 rounded-sm bg-[#EFE6D2] text-[#2B3223] text-[10px] font-extrabold flex items-center justify-center tabular-nums leading-none">
                    {badgeCount > 99 ? '99+' : badgeCount}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] whitespace-nowrap leading-tight ${
                  isActive ? 'font-bold text-[#EFE6D2]' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
