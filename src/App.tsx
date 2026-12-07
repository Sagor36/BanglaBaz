import React, { useEffect, useState } from 'react';
import { BookOpen, Check, ShoppingBag } from 'lucide-react';
import { BookLogo } from './components/BookLogo';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutSection } from './components/CheckoutSection';
import { Header } from './components/Header';
import {
  COURSE_FEATURES,
  COURSE_INFO,
  OrderRecord,
  SUBJECT_MODULES,
} from './data/courseData';

const STORAGE_ORDER_KEY = 'banglabaz_ebi7_last_order';

export default function App() {
  const [cartCount, setCartCount] = useState<number>(0);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [showPaymentSection, setShowPaymentSection] = useState<boolean>(false);
  const [justAdded, setJustAdded] = useState<boolean>(false);
  const [heroImgError, setHeroImgError] = useState<boolean>(false);
  const [booksImgError, setBooksImgError] = useState<boolean>(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDER_KEY);
      return saved ? (JSON.parse(saved) as OrderRecord) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (confirmedOrder) {
      try {
        localStorage.setItem(STORAGE_ORDER_KEY, JSON.stringify(confirmedOrder));
      } catch {
        // Ignore storage write errors
      }
    }
  }, [confirmedOrder]);

  const handleAddToCart = () => {
    setCartCount(1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 3000);
  };

  const handleOrderNow = () => {
    setCartCount(1);
    setShowPaymentSection(true);
    setTimeout(() => {
      const checkoutEl = document.getElementById('checkout-area');
      if (checkoutEl) {
        checkoutEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handleSubmitOrder = (
    orderInput: Omit<OrderRecord, 'orderId' | 'createdAt'>
  ) => {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newOrder: OrderRecord = {
      ...orderInput,
      orderId: `#BB-${randomSuffix}`,
      createdAt: new Date().toISOString(),
    };
    setConfirmedOrder(newOrder);
    setCartCount(0);
  };

  const handleResetOrder = () => {
    setConfirmedOrder(null);
    try {
      localStorage.removeItem(STORAGE_ORDER_KEY);
    } catch {
      // Ignore storage removal errors
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F4F8F1] text-slate-900">
      <Header cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        {/* Hero Split Section */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-slate-600">
                  <span>{COURSE_INFO.batchLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{COURSE_INFO.durationLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{COURSE_INFO.totalClassesLabel}</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12] text-balance">
                  {COURSE_INFO.title}
                </h1>

                <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl">
                  HSC 2027 ও 2028 ব্যাচের জন্য বাংলা, ইংরেজি ও আইসিটির পূর্ণাঙ্গ প্রস্তুতি। মাত্র ৪ মাসে ফুল সিলেবাস কমপ্লিট হবে এই কোর্সে।
                </p>

                <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 leading-relaxed">
                  <span className="font-semibold text-[#14532D]">বোনাস অফার: </span>
                  {COURSE_INFO.freeBooksOffer}
                </div>
              </div>

              <div className="space-y-5 pt-2">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tabular-nums">
                    ৳২,৭৯৯
                  </span>
                  <span className="text-lg text-slate-400 line-through tabular-nums">
                    ৳৩,৫০০
                  </span>
                  <span className="text-sm font-semibold text-emerald-700 tabular-nums">
                    ৳৭০১ টাকা ছাড়
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleOrderNow}
                    className="inline-flex items-center justify-center rounded-lg bg-[#14532D] px-6 py-3.5 text-sm sm:text-base font-bold text-white hover:bg-[#0F3D25] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Order Now — ৳২,৭৯৯
                  </button>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-sm sm:text-base font-semibold text-slate-900 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                        <span>কার্টে যোগ হয়েছে</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                </div>

                {cartCount > 0 && (
                  <p className="text-xs text-slate-600">
                    কোর্সটি আপনার কার্টে যোগ করা হয়েছে।{' '}
                    <button
                      type="button"
                      onClick={() => setIsCartOpen(true)}
                      className="font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#0F3D25] cursor-pointer"
                    >
                      কার্ট ওপেন করে Place Order করুন
                    </button>
                  </p>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#123524]">
                {!heroImgError ? (
                  <img
                    src={COURSE_INFO.heroImage}
                    alt="EBI by TMS 8.0 — HSC 27 ও 28 বাংলা, ইংরেজি ও আইসিটি কোর্স"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[340px] flex-col items-center justify-center p-8 text-center text-white">
                    <BookOpen className="h-10 w-10 text-yellow-300 mb-3" aria-hidden="true" />
                    <p className="font-display text-2xl font-bold">{COURSE_INFO.title}</p>
                    <p className="text-sm text-purple-200 mt-1">{COURSE_INFO.batchLabel}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-Column Summary Strip below hero split */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-slate-200 pt-8">
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3.5">
              <p className="text-xs text-slate-500">বাংলা ১ম ও ২য় পত্র</p>
              <p className="font-display text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                ৫০টি ক্লাস
              </p>
              <p className="text-xs font-medium text-[#14532D] mt-0.5">তানভীর স্যার</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3.5">
              <p className="text-xs text-slate-500">ইংরেজি ১ম ও ২য় পত্র</p>
              <p className="font-display text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                ৭০টি ক্লাস
              </p>
              <p className="text-xs font-medium text-[#14532D] mt-0.5">মানিক স্যার ও মারুফ স্যার</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3.5">
              <p className="text-xs text-slate-500">আইসিটি পূর্ণাঙ্গ</p>
              <p className="font-display text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                ৫০টি ক্লাস
              </p>
              <p className="text-xs font-medium text-[#14532D] mt-0.5">সাদিক স্যার</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3.5">
              <p className="text-xs text-slate-500">সাপ্তাহিক মূল্যায়ন</p>
              <p className="font-display text-lg font-bold text-slate-900 mt-0.5">
                সাপ্তাহিক পরীক্ষা
              </p>
              <p className="text-xs font-medium text-emerald-700 mt-0.5">
                সাথে ৩টি বই ফ্রি
              </p>
            </div>
          </div>
        </section>

        {/* Curriculum & Free Books Section */}
        <section
          id="curriculum"
          className="border-t border-slate-200 bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                    কোর্সে থাকছে ও শিক্ষকমণ্ডলী
                  </p>
                  <h2 className="font-display mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                    বিষয়ভিত্তিক পূর্ণাঙ্গ ক্লাস ও অভিজ্ঞ মেন্টর প্যানেল
                  </h2>
                </div>

                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {SUBJECT_MODULES.map((mod) => (
                    <div
                      key={mod.id}
                      className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 max-w-md">
                        <div className="flex items-center gap-2.5 text-xs font-medium text-slate-500">
                          <span className="font-mono text-[#14532D]">{mod.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{mod.papers}</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900">
                          {mod.subject}
                        </h3>
                        <p className="text-sm text-slate-600">{mod.highlight}</p>
                      </div>

                      <div className="sm:text-right shrink-0">
                        <p className="font-display text-base font-bold text-slate-900 tabular-nums">
                          {mod.classCount}
                        </p>
                        <p className="text-sm font-medium text-[#14532D] mt-0.5">
                          {mod.instructor}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                id="free-books"
                className="lg:col-span-5 rounded-2xl border border-slate-200 bg-[#F4F8F1] p-6 space-y-5"
              >
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                    ২ দিনের সীমিত অফার
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    ৩টি প্রিন্টেড বই একদম ফ্রি
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {COURSE_INFO.freeBooksOffer}
                  </p>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  {!booksImgError ? (
                    <img
                      src={COURSE_INFO.booksImage}
                      alt="বাংলা এ প্লাস, English A+ এবং ICT Magic ফ্রি বই প্যাকেজ"
                      referrerPolicy="no-referrer"
                      onError={() => setBooksImgError(true)}
                      className="w-full h-auto object-cover"
                    />
                  ) : (
                    <div className="flex h-64 flex-col items-center justify-center p-6 text-center bg-slate-100">
                      <BookOpen className="h-8 w-8 text-[#14532D] mb-2" aria-hidden="true" />
                      <p className="font-semibold text-slate-900">
                        বাংলা, ইংরেজি ও আইসিটি ৩টি বই একদম ফ্রি
                      </p>
                    </div>
                  )}
                </div>

                <ul className="space-y-2 text-sm text-slate-700 pt-1">
                  {COURSE_INFO.freeBookTitles.map((book) => (
                    <li key={book} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                      <span>{book}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Course Features / Specialties */}
        <section id="features" className="border-t border-slate-200 bg-[#F4F8F1] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                  কোর্সের বিশেষত্ব
                </p>
                <h2 className="font-display mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                  গোছানো প্রস্তুতির জন্য যা যা থাকছে
                </h2>
              </div>
              <button
                type="button"
                onClick={handleOrderNow}
                className="self-start sm:self-auto inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                এখনই ভর্তি হোন — ৳২,৭৯৯
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {COURSE_FEATURES.map((feature) => (
                <article
                  key={feature.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 space-y-2.5"
                >
                  <p className="font-mono text-xs font-semibold text-[#14532D]">
                    {feature.index}.
                  </p>
                  <h3 className="text-base font-bold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {feature.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* On-Page Checkout & Transaction ID Box */}
        <CheckoutSection
          showPaymentSection={showPaymentSection}
          onStartPlaceOrder={handleOrderNow}
          onAddToCart={handleAddToCart}
          confirmedOrder={confirmedOrder}
          onSubmitOrder={handleSubmitOrder}
          onResetOrder={handleResetOrder}
        />
      </main>

      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <BookLogo />
            <p className="text-xs text-slate-500">
              EBI by TMS 8.0 · HSC 2027 ও 2028 পূর্ণাঙ্গ প্রস্তুতি
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-600">
            <span>bKash / Nagad Personal: <strong className="font-mono text-slate-900 tabular-nums">01400224630</strong></span>
            <span>© {new Date().getFullYear()} BanglaBaz</span>
          </div>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartCount={cartCount}
        onAddToCart={handleAddToCart}
        onClearCart={() => setCartCount(0)}
        confirmedOrder={confirmedOrder}
        onSubmitOrder={handleSubmitOrder}
        onResetOrder={handleResetOrder}
      />
    </div>
  );
}
