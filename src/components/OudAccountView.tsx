import { FormEvent, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatIqd } from '../data/perfumes';
import { OrderRecord, UserProfile } from '../types/oud';

interface OudAccountViewProps {
  profile: UserProfile;
  orders: OrderRecord[];
  onSaveProfile: (profile: UserProfile) => void;
  onReorder: (order: OrderRecord) => void;
}

export function OudAccountView({
  profile,
  orders,
  onSaveProfile,
  onReorder,
}: OudAccountViewProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [city, setCity] = useState(profile.city);
  const [address, setAddress] = useState(profile.address);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      name: name.trim() || profile.name,
      phone: phone.trim() || profile.phone,
      city: city.trim() || profile.city,
      address: address.trim() || profile.address,
    });
    setEditing(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 pt-8 pb-16 space-y-10">
      <div className="border-b border-[#C9B88A]/20 pb-4">
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#EFE6D2]">
          حسابي
        </h1>
      </div>

      {/* Editorial Member Profile Section */}
      <section className="bg-[#363E2C] rounded-md p-5 sm:p-6 space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs tracking-wider text-[#C9B88A]">عضوية الدار</p>
            <h2 className="font-editorial text-3xl font-bold text-[#EFE6D2]">
              {profile.name}
            </h2>
            <p className="text-xs text-[#B9B197]">
              {profile.city} · {profile.phone}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setEditing((v) => !v)}
            className="min-h-[40px] border-b border-[#C9B88A]/60 text-xs font-bold text-[#C9B88A] hover:text-[#EFE6D2] hover:border-[#EFE6D2] transition-colors cursor-pointer"
          >
            {editing ? 'إلغاء' : 'تعديل البيانات'}
          </button>
        </div>

        {!editing ? (
          <p className="text-sm text-[#EFE6D2]/85">
            العنوان المحفوظ: {profile.address}
          </p>
        ) : (
          <form onSubmit={handleSave} className="space-y-4 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="الاسم"
                className="min-h-[44px] bg-transparent border-b border-[#C9B88A]/25 focus:border-[#C9B88A] focus:outline-none text-sm text-[#EFE6D2]"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="الهاتف"
                className="min-h-[44px] bg-transparent border-b border-[#C9B88A]/25 focus:border-[#C9B88A] focus:outline-none text-sm text-[#EFE6D2] text-right"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="المدينة"
                className="min-h-[44px] bg-transparent border-b border-[#C9B88A]/25 focus:border-[#C9B88A] focus:outline-none text-sm text-[#EFE6D2]"
              />
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="العنوان"
                className="min-h-[44px] bg-transparent border-b border-[#C9B88A]/25 focus:border-[#C9B88A] focus:outline-none text-sm text-[#EFE6D2]"
              />
            </div>
            <button
              type="submit"
              className="min-h-[44px] px-6 rounded-md bg-[#EFE6D2] hover:bg-[#E4D8BE] text-[#2B3223] text-xs font-extrabold cursor-pointer"
            >
              حفظ البيانات
            </button>
          </form>
        )}
      </section>

      <div className="gold-rule" />

      {/* Past Orders */}
      <section className="space-y-6">
        <div className="flex items-baseline justify-between">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#EFE6D2]">
            الطلبات السابقة
          </h2>
          <span className="text-xs text-[#B9B197] tabular-nums">
            {orders.length} طلبات
          </span>
        </div>

        <div className="divide-y divide-[#C9B88A]/15">
          {orders.map((order) => (
            <article key={order.id} className="py-5 first:pt-0 space-y-3.5">
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#EFE6D2]">
                    <span className="tabular-nums">{order.id}</span>
                    <span aria-hidden="true" className="text-[#B9B197]">
                      ·
                    </span>
                    <span className="text-xs text-[#C9B88A]">
                      {order.statusLabel}
                    </span>
                  </div>
                  <p className="text-xs text-[#B9B197] mt-0.5">
                    {order.dateLabel}
                  </p>
                </div>

                <span className="font-editorial text-xl font-bold text-[#C9B88A] tabular-nums whitespace-nowrap">
                  {formatIqd(order.total)}
                </span>
              </div>

              <div className="space-y-1 text-xs text-[#EFE6D2]/85">
                {order.items.map((item, idx) => (
                  <div
                    key={`${order.id}-${item.productId}-${idx}`}
                    className="flex items-center justify-between gap-2"
                  >
                    <span>
                      {item.name} ({item.sizeLabel}) × {item.quantity}
                    </span>
                    <span className="tabular-nums text-[#B9B197]">
                      {formatIqd(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => onReorder(order)}
                  className="min-h-[40px] px-4 py-1.5 rounded-md bg-[#EFE6D2] hover:bg-[#E4D8BE] text-xs font-extrabold text-[#2B3223] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>إعادة الطلب</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
