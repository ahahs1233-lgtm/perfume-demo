import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  DELIVERY_FEE_IQD,
  DEMO_COUPON_CODE,
  DEMO_COUPON_RATE,
  formatIqd,
  PERFUMES,
} from '../data/perfumes';
import { CartItem, OrderRecord, UserProfile } from '../types/oud';
import { OudPhoto } from './OudPhoto';

interface OudCartViewProps {
  cart: CartItem[];
  appliedCoupon: string;
  profile: UserProfile;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onApplyCoupon: (code: string) => void;
  onPlaceOrder: (order: OrderRecord, updatedProfile: UserProfile) => void;
  onGoToStore: () => void;
  onGoToHome: () => void;
  onGoToAccount: () => void;
}

export function OudCartView({
  cart,
  appliedCoupon,
  profile,
  onUpdateQty,
  onRemoveItem,
  onApplyCoupon,
  onPlaceOrder,
  onGoToStore,
  onGoToHome,
  onGoToAccount,
}: OudCartViewProps) {
  const [couponInput, setCouponInput] = useState(appliedCoupon);
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(
    null
  );

  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const enrichedCart = cart
    .map((item) => {
      const product = PERFUMES.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is CartItem & { product: (typeof PERFUMES)[number] } =>
      Boolean(entry)
    );

  const subtotal = enrichedCart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const isCouponValid = appliedCoupon.trim() === DEMO_COUPON_CODE;
  const discount = isCouponValid
    ? Math.round((subtotal * DEMO_COUPON_RATE) / 1000) * 1000
    : 0;
  const deliveryFee = enrichedCart.length > 0 ? DELIVERY_FEE_IQD : 0;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const handleCouponSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = couponInput.trim();
    if (!cleaned) {
      onApplyCoupon('');
      setCouponFeedback(null);
      return;
    }
    if (cleaned === DEMO_COUPON_CODE) {
      onApplyCoupon(DEMO_COUPON_CODE);
      setCouponFeedback('تم تفعيل خصم 10% بكود عود10');
    } else {
      setCouponFeedback('الكود غير صالح — جرّب: عود10');
    }
  };

  const handleConfirmOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setFormError('يرجى إدخال الاسم والهاتف والعنوان لإتمام النموذج التجريبي.');
      return;
    }
    setFormError(null);

    const newOrder: OrderRecord = {
      id: `MO-${Math.floor(5000 + Math.random() * 4900)}`,
      dateLabel: 'اليوم',
      statusLabel: 'طلب تجريبي محفوظ محلياً',
      customerName: name.trim(),
      customerPhone: phone.trim(),
      customerAddress: address.trim(),
      notes: notes.trim(),
      couponCode: isCouponValid ? DEMO_COUPON_CODE : undefined,
      subtotal,
      discount,
      deliveryFee,
      total,
      items: enrichedCart.map((item) => ({
        productId: item.productId,
        name: item.product.name,
        sizeLabel: item.sizeLabel,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      })),
    };

    const updatedProfile: UserProfile = {
      ...profile,
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
    };

    onPlaceOrder(newOrder, updatedProfile);
    setCompletedOrder(newOrder);
    setShowCheckoutForm(false);
  };

  if (completedOrder) {
    return (
      <div className="max-w-xl mx-auto px-5 sm:px-8 pt-12 pb-16 space-y-8 text-center">
        <CheckCircle2
          className="w-10 h-10 text-[#C9B88A] mx-auto"
          strokeWidth={1.4}
        />

        <div className="space-y-3">
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#EFE6D2]">
            تم استلام طلبك (نموذج تجريبي)
          </h1>
          <p className="text-sm text-[#B9B197] leading-loose">
            هذا عرض تجريبي تفاعلي للتصميم فقط؛ تم حفظ تفاصيل الطلب محلياً في
            حسابك دون إرسال بيانات إلى أي خادم خارجي.
          </p>
        </div>

        <div className="gold-rule" />

        <div className="bg-[#363E2C] rounded-md px-5 py-2 divide-y divide-[#C9B88A]/15 text-right text-sm">
          <div className="py-3 flex items-center justify-between">
            <span className="text-[#B9B197]">رقم المرجع</span>
            <span className="font-bold text-[#C9B88A] tabular-nums">
              {completedOrder.id}
            </span>
          </div>
          <div className="py-3 flex items-center justify-between">
            <span className="text-[#B9B197]">الاسم</span>
            <span className="font-medium text-[#EFE6D2]">
              {completedOrder.customerName}
            </span>
          </div>
          <div className="py-3 flex items-center justify-between">
            <span className="text-[#B9B197]">العنوان</span>
            <span className="font-medium text-[#EFE6D2]">
              {completedOrder.customerAddress}
            </span>
          </div>
          <div className="py-3.5 flex items-center justify-between">
            <span className="font-bold text-[#EFE6D2]">الإجمالي</span>
            <span className="font-editorial text-2xl font-bold text-[#C9B88A] tabular-nums">
              {formatIqd(completedOrder.total)}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <button
            type="button"
            onClick={() => {
              setCompletedOrder(null);
              onGoToAccount();
            }}
            className="flex-1 min-h-[48px] px-5 py-3 rounded-md bg-[#EFE6D2] hover:bg-[#E4D8BE] text-[#2B3223] text-sm font-extrabold cursor-pointer"
          >
            عرض طلباتي في حسابي
          </button>
          <button
            type="button"
            onClick={() => {
              setCompletedOrder(null);
              onGoToHome();
            }}
            className="flex-1 min-h-[48px] px-5 py-3 border-b border-[#C9B88A]/45 text-[#EFE6D2] hover:text-[#C9B88A] text-sm font-bold cursor-pointer"
          >
            العودة للرئيسية
          </button>
        </div>
      </div>
    );
  }

  if (enrichedCart.length === 0) {
    return (
      <div className="max-w-md mx-auto px-5 py-16">
        <div className="bg-[#363E2C]/65 rounded-md py-14 px-6 text-center space-y-5">
          <ShoppingBag
            className="w-8 h-8 text-[#C9B88A] mx-auto"
            strokeWidth={1.4}
          />
          <div className="space-y-2">
            <h1 className="font-editorial text-3xl font-bold text-[#EFE6D2]">
              السلة فارغة
            </h1>
            <p className="text-sm text-[#B9B197] leading-relaxed">
              اختر عطرك المفضل أو تشكيلة دهن العود لإضافتها إلى السلة.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToStore}
            className="min-h-[46px] px-6 py-2.5 rounded-md bg-[#EFE6D2] hover:bg-[#E4D8BE] text-[#2B3223] text-sm font-extrabold transition-colors cursor-pointer"
          >
            تصفح الإصدارات
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 pt-8 pb-16 space-y-10">
      <div className="flex items-baseline justify-between border-b border-[#C9B88A]/20 pb-4">
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#EFE6D2]">
          السلة
        </h1>
        <span className="text-xs text-[#B9B197] tabular-nums">
          {enrichedCart.reduce((s, i) => s + i.quantity, 0)} قطعة
        </span>
      </div>

      {/* Cart Items */}
      <div className="divide-y divide-[#C9B88A]/15">
        {enrichedCart.map((item) => (
          <div
            key={item.key}
            className="py-5 first:pt-0 flex items-center gap-4 sm:gap-6"
          >
            <OudPhoto
              photoId={item.product.photoId}
              alt={item.product.name}
              className="w-20 h-26 sm:w-24 sm:h-30 rounded-md shrink-0"
              overlayClassName="bg-gradient-to-t from-[#21271B]/55 to-transparent"
            />

            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#EFE6D2] truncate">
                    {item.product.name}
                  </h2>
                  <p className="text-xs text-[#B9B197]">
                    السعة: {item.sizeLabel}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onRemoveItem(item.key)}
                  aria-label={`حذف ${item.product.name}`}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center text-[#B9B197] hover:text-[#EFE6D2] transition-colors shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="font-editorial text-xl font-bold text-[#C9B88A] tabular-nums">
                  {formatIqd(item.unitPrice * item.quantity)}
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.key, -1)}
                    aria-label="إنقاص الكمية"
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center text-[#EFE6D2] hover:text-[#C9B88A] border-b border-[#C9B88A]/25 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="min-w-[20px] text-center text-sm font-bold tabular-nums text-[#EFE6D2]">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.key, 1)}
                    aria-label="زيادة الكمية"
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center text-[#EFE6D2] hover:text-[#C9B88A] border-b border-[#C9B88A]/25 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="gold-rule" />

      {/* Minimalist Coupon Line */}
      <form
        onSubmit={handleCouponSubmit}
        className="bg-[#363E2C]/65 rounded-md p-5 space-y-2.5"
      >
        <label
          htmlFor="coupon-code"
          className="text-xs font-medium text-[#B9B197] block"
        >
          كود الخصم (جرّب: عود10)
        </label>
        <div className="flex items-end gap-4">
          <input
            id="coupon-code"
            type="text"
            value={couponInput}
            onChange={(e) => setCouponInput(e.target.value)}
            placeholder="أدخل الكود..."
            className="flex-1 min-h-[44px] bg-transparent border-b border-[#C9B88A]/25 focus:border-[#C9B88A] focus:outline-none text-sm text-[#EFE6D2] placeholder:text-[#B9B197]/70"
          />
          <button
            type="submit"
            className="min-h-[42px] px-4 py-2 rounded-md bg-[#EFE6D2] hover:bg-[#E4D8BE] text-xs font-extrabold text-[#2B3223] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            تطبيق الكود
          </button>
        </div>
        {(couponFeedback || isCouponValid) && (
          <p
            className={`text-xs ${
              isCouponValid ? 'text-[#C9B88A]' : 'text-[#B9B197]'
            }`}
          >
            {couponFeedback || 'تم تطبيق خصم 10% بكود عود10'}
          </p>
        )}
      </form>

      {/* Totals Summary */}
      <div className="bg-[#363E2C] rounded-md p-5 sm:p-6 space-y-3.5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#B9B197]">المجموع الفرعي</span>
          <span className="font-bold text-[#EFE6D2] tabular-nums">
            {formatIqd(subtotal)}
          </span>
        </div>

        {discount > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#C9B88A]">خصم كوبون (عود10 - 10%)</span>
            <span className="font-bold text-[#C9B88A] tabular-nums">
              - {formatIqd(discount)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between text-sm">
          <span className="text-[#B9B197]">التوصيل</span>
          <span className="font-bold text-[#EFE6D2] tabular-nums">
            {formatIqd(deliveryFee)}
          </span>
        </div>

        <div className="flex items-baseline justify-between pt-4 border-t border-[#C9B88A]/20">
          <span className="font-editorial text-xl font-bold text-[#EFE6D2]">
            الإجمالي
          </span>
          <span className="font-editorial text-3xl font-bold text-[#C9B88A] tabular-nums">
            {formatIqd(total)}
          </span>
        </div>

        {!showCheckoutForm && (
          <button
            type="button"
            onClick={() => setShowCheckoutForm(true)}
            className="w-full min-h-[52px] mt-4 rounded-md bg-[#EFE6D2] hover:bg-[#E4D8BE] active:scale-[0.99] text-[#2B3223] text-sm font-extrabold transition-all cursor-pointer"
          >
            اطلب الآن
          </button>
        )}
      </div>

      {/* Checkout Form */}
      {showCheckoutForm && (
        <form
          onSubmit={handleConfirmOrder}
          className="bg-[#363E2C] rounded-md p-5 sm:p-6 space-y-5"
        >
          <div className="flex items-baseline justify-between border-b border-[#C9B88A]/20 pb-3">
            <h2 className="font-editorial text-2xl font-bold text-[#EFE6D2]">
              بيانات التوصيل
            </h2>
            <button
              type="button"
              onClick={() => setShowCheckoutForm(false)}
              className="text-xs text-[#B9B197] hover:text-[#EFE6D2] cursor-pointer"
            >
              إلغاء
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="checkout-name"
                className="block text-xs text-[#B9B197] mb-1"
              >
                الاسم
              </label>
              <input
                id="checkout-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="الاسم الكامل"
                className="w-full min-h-[44px] bg-transparent border-b border-[#C9B88A]/25 focus:border-[#C9B88A] focus:outline-none text-sm text-[#EFE6D2] placeholder:text-[#B9B197]/65"
              />
            </div>

            <div>
              <label
                htmlFor="checkout-phone"
                className="block text-xs text-[#B9B197] mb-1"
              >
                الهاتف
              </label>
              <input
                id="checkout-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0770 000 0000"
                className="w-full min-h-[44px] bg-transparent border-b border-[#C9B88A]/25 focus:border-[#C9B88A] focus:outline-none text-sm text-[#EFE6D2] text-right tabular-nums placeholder:text-[#B9B197]/65"
              />
            </div>

            <div>
              <label
                htmlFor="checkout-address"
                className="block text-xs text-[#B9B197] mb-1"
              >
                العنوان
              </label>
              <input
                id="checkout-address"
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="المحافظة، المنطقة، أقرب نقطة دالة"
                className="w-full min-h-[44px] bg-transparent border-b border-[#C9B88A]/25 focus:border-[#C9B88A] focus:outline-none text-sm text-[#EFE6D2] placeholder:text-[#B9B197]/65"
              />
            </div>

            <div>
              <label
                htmlFor="checkout-notes"
                className="block text-xs text-[#B9B197] mb-1"
              >
                ملاحظات
              </label>
              <input
                id="checkout-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="تغليف هدية، موعد توصيل مفضل..."
                className="w-full min-h-[44px] bg-transparent border-b border-[#C9B88A]/25 focus:border-[#C9B88A] focus:outline-none text-sm text-[#EFE6D2] placeholder:text-[#B9B197]/65"
              />
            </div>
          </div>

          {formError && (
            <p className="text-xs text-[#C9B88A]">{formError}</p>
          )}

          <button
            type="submit"
            className="w-full min-h-[52px] rounded-md bg-[#EFE6D2] hover:bg-[#E4D8BE] active:scale-[0.99] text-[#2B3223] text-sm font-extrabold transition-all cursor-pointer"
          >
            تأكيد الطلب ({formatIqd(total)})
          </button>
        </form>
      )}
    </div>
  );
}
