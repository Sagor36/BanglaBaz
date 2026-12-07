import React, { useEffect, useState } from 'react';
import { ArrowLeft, ShoppingBag, Trash2, X } from 'lucide-react';
import { COURSE_INFO, OrderRecord } from '../data/courseData';
import { OrderConfirmationCard, PaymentFormBox } from './PaymentFormBox';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartCount: number;
  onAddToCart: () => void;
  onClearCart: () => void;
  confirmedOrder: OrderRecord | null;
  onSubmitOrder: (order: Omit<OrderRecord, 'orderId' | 'createdAt'>) => void;
  onResetOrder: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartCount,
  onAddToCart,
  onClearCart,
  confirmedOrder,
  onSubmitOrder,
  onResetOrder,
}) => {
  const [step, setStep] = useState<'cart' | 'payment'>('cart');

  useEffect(() => {
    if (!isOpen) {
      setStep('cart');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Course Cart and Payment"
    >
      <div
        className="fixed inset-0 bg-slate-900/50 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl border-l border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            {step === 'payment' && !confirmedOrder && cartCount > 0 ? (
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="inline-flex items-center justify-center rounded-md p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                aria-label="Back to cart"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            ) : (
              <ShoppingBag className="h-5 w-5 text-[#14532D]" aria-hidden="true" />
            )}
            <h2 className="font-display text-base font-bold text-slate-900">
              {confirmedOrder
                ? 'অর্ডার কনফার্মেশন'
                : step === 'payment' && cartCount > 0
                  ? 'bKash / Nagad পেমেন্ট'
                  : 'আপনার কার্ট'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {confirmedOrder ? (
            <OrderConfirmationCard
              order={confirmedOrder}
              onNewOrder={() => {
                onResetOrder();
                setStep('cart');
              }}
            />
          ) : cartCount === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-semibold text-slate-900">
                  আপনার কার্টে কোনো কোর্স নেই
                </p>
                <p className="text-sm text-slate-500 max-w-xs">
                  EBI by TMS 8.0 কোর্সটি কার্টে যোগ করে bKash বা Nagad এর মাধ্যমে এনরোল করতে পারেন।
                </p>
              </div>
              <button
                type="button"
                onClick={onAddToCart}
                className="rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F3D25] transition-colors whitespace-nowrap cursor-pointer"
              >
                কোর্স কার্টে যোগ করুন — ৳২,৭৯৯
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-6">
              <div className="flex gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#123524]">
                  <img
                    src={COURSE_INFO.heroImage}
                    alt={COURSE_INFO.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-sm font-bold text-slate-900">
                        {COURSE_INFO.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {COURSE_INFO.batchLabel} · ৪ মাস
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                      aria-label="Remove course from cart"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-base font-bold text-slate-900 tabular-nums">
                      ৳২,৭৯৯
                    </span>
                    <span className="text-xs text-slate-400 line-through tabular-nums">
                      ৳৩,৫০০
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between text-slate-600">
                  <span>কোর্সের রেগুলার ফি</span>
                  <span className="tabular-nums">৳৩,৫০০</span>
                </div>
                <div className="flex items-center justify-between text-emerald-700">
                  <span>স্পেশাল ডিসকাউন্ট</span>
                  <span className="tabular-nums">- ৳৭০১</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>বাংলা, ইংরেজি ও আইসিটি ৩টি বই</span>
                  <span className="font-medium text-emerald-700">একদম ফ্রি</span>
                </div>
                <div className="border-t border-slate-200 pt-2.5 flex items-center justify-between font-bold text-slate-900 text-base">
                  <span>সর্বমোট পরিশোধযোগ্য</span>
                  <span className="tabular-nums">৳২,৭৯৯</span>
                </div>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                পরবর্তী ধাপে bKash Personal বা Nagad Personal নম্বরে সেন্ড মানি করে Transaction ID দিয়ে অর্ডার কনফার্ম করতে পারবেন।
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
                <span className="font-medium text-slate-700">{COURSE_INFO.title}</span>
                <span className="font-bold text-slate-900 tabular-nums">৳২,৭৯৯</span>
              </div>
              <PaymentFormBox compact onSubmitOrder={onSubmitOrder} />
            </div>
          )}
        </div>

        {!confirmedOrder && cartCount > 0 && step === 'cart' && (
          <div className="border-t border-slate-200 bg-white p-5">
            <button
              type="button"
              onClick={() => setStep('payment')}
              className="w-full rounded-lg bg-[#14532D] px-5 py-3 text-sm font-bold text-white hover:bg-[#0F3D25] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
            >
              Place Order — ৳২,৭৯৯
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
