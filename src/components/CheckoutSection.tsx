import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { COURSE_INFO, OrderRecord, PAYMENT_METHODS } from '../data/courseData';
import { OrderConfirmationCard, PaymentFormBox } from './PaymentFormBox';

interface CheckoutSectionProps {
  showPaymentSection: boolean;
  onStartPlaceOrder: () => void;
  onAddToCart: () => void;
  confirmedOrder: OrderRecord | null;
  onSubmitOrder: (order: Omit<OrderRecord, 'orderId' | 'createdAt'>) => void;
  onResetOrder: () => void;
}

export const CheckoutSection: React.FC<CheckoutSectionProps> = ({
  showPaymentSection,
  onStartPlaceOrder,
  onAddToCart,
  confirmedOrder,
  onSubmitOrder,
  onResetOrder,
}) => {
  if (!showPaymentSection && !confirmedOrder) {
    return (
      <section
        id="checkout-area"
        className="border-t border-slate-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-[#F4F8F1] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                ভর্তি ও অর্ডার
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                {COURSE_INFO.title} কোর্সে এনরোল করুন
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                মাত্র ৪ মাসে ফুল সিলেবাস কমপ্লিট ও ২ দিনের মধ্যে ভর্তি হলে ৩টি বই একদম ফ্রি। অর্ডার করতে নিচের Place Order বাটনে চাপ দিন।
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
              <div className="sm:text-right sm:pr-2">
                <span className="block text-xs text-slate-500">কোর্স ফি (৳৭০১ ছাড়)</span>
                <div className="flex items-baseline gap-2 sm:justify-end">
                  <span className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                    ৳২,৭৯৯
                  </span>
                  <span className="text-sm text-slate-400 line-through tabular-nums">
                    ৳৩,৫০০
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onStartPlaceOrder}
                  className="inline-flex items-center justify-center rounded-lg bg-[#14532D] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#0F3D25] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Place Order — ৳২,৭৯৯
                </button>
                <button
                  type="button"
                  onClick={onAddToCart}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="checkout-area"
      className="border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
            অর্ডার ও পেমেন্ট
          </p>
          <h2 className="font-display mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            ভর্তি কনফার্ম করতে bKash বা Nagad এ পেমেন্ট করুন
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            নিচের পার্সোনাল নম্বরে ২,৭৯৯ টাকা সেন্ড মানি করে প্রাপ্ত Transaction ID বক্সে দিয়ে Place Order বাটনে চাপ দিন।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6 rounded-2xl border border-slate-200 bg-[#F4F8F1] p-6">
            <div className="flex items-center gap-4 pb-5 border-b border-slate-200">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#123524]">
                <img
                  src={COURSE_INFO.heroImage}
                  alt={COURSE_INFO.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {COURSE_INFO.title}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  {COURSE_INFO.batchLabel} · ৪ মাসের পূর্ণাঙ্গ কোর্স
                </p>
              </div>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between text-slate-600">
                <dt>রেগুলার কোর্স ফি</dt>
                <dd className="tabular-nums line-through">৳৩,৫০০</dd>
              </div>
              <div className="flex items-center justify-between text-emerald-700 font-medium">
                <dt>বিশেষ ছাড়</dt>
                <dd className="tabular-nums">- ৳৭০১</dd>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <dt>বাংলা, ইংরেজি ও আইসিটি বই</dt>
                <dd className="font-semibold text-emerald-700">একদম ফ্রি</dd>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
                <dt>সর্বমোট পেমেন্ট</dt>
                <dd className="tabular-nums text-lg text-[#14532D]">৳২,৭৯৯</dd>
              </div>
            </dl>

            <div className="border-t border-slate-200 pt-5 space-y-3">
              <p className="text-xs font-semibold text-slate-700">
                অফিসিয়াল পেমেন্ট নম্বরসমূহ
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm">
                  <span className="font-semibold text-[#E2136E]">
                    {PAYMENT_METHODS.bkash.label}
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {PAYMENT_METHODS.bkash.number}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm">
                  <span className="font-semibold text-[#EC1C24]">
                    {PAYMENT_METHODS.nagad.label}
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {PAYMENT_METHODS.nagad.number}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            {confirmedOrder ? (
              <OrderConfirmationCard
                order={confirmedOrder}
                onNewOrder={onResetOrder}
              />
            ) : (
              <PaymentFormBox onSubmitOrder={onSubmitOrder} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
