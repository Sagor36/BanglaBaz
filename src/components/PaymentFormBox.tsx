import React, { useState } from 'react';
import { Check, Copy, CheckCircle2, AlertCircle } from 'lucide-react';
import { COURSE_INFO, OrderRecord, PAYMENT_METHODS } from '../data/courseData';

interface PaymentFormBoxProps {
  onSubmitOrder: (order: Omit<OrderRecord, 'orderId' | 'createdAt'>) => void;
  compact?: boolean;
}

export const PaymentFormBox: React.FC<PaymentFormBoxProps> = ({
  onSubmitOrder,
  compact = false,
}) => {
  const [method, setMethod] = useState<'bkash' | 'nagad'>('bkash');
  const [studentName, setStudentName] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [studentAddress, setStudentAddress] = useState('');
  const [batch, setBatch] = useState<'HSC 2027' | 'HSC 2028'>('HSC 2027');
  const [transactionId, setTransactionId] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activePayment = PAYMENT_METHODS[method];

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(activePayment.number);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = studentName.trim();
    const cleanedPhone = studentPhone.replace(/[\s-]/g, '');
    const trimmedTrx = transactionId.trim().toUpperCase();

    if (trimmedName.length < 2) {
      setError('অনুগ্রহ করে শিক্ষার্থীর সম্পূর্ণ নাম লিখুন।');
      return;
    }

    if (!/^(?:\+?88)?01[3-9]\d{8}$/.test(cleanedPhone)) {
      setError('অনুগ্রহ করে একটি সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 01XXXXXXXXX)।');
      return;
    }

    if (studentAddress.trim().length < 5) {
      setError('অনুগ্রহ করে আপনার সম্পূর্ণ ঠিকানা লিখুন।');
      return;
    }

    if (trimmedTrx.length < 5) {
      setError('অনুগ্রহ করে পেমেন্ট সম্পন্ন করে সঠিক Transaction ID লিখুন।');
      return;
    }

    onSubmitOrder({
      courseTitle: COURSE_INFO.title,
      studentName: trimmedName,
      studentPhone: cleanedPhone,
      studentAddress: studentAddress.trim(),
      batch,
      paymentMethod: method,
      transactionId: trimmedTrx,
      amount: COURSE_INFO.offerPrice,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <span className="block text-sm font-semibold text-slate-900 mb-2">
          পেমেন্ট মাধ্যম নির্বাচন করুন
        </span>
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={() => setMethod('bkash')}
            className={`px-3 py-2.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              method === 'bkash'
                ? 'bg-[#E2136E] text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            bKash Personal
          </button>
          <button
            type="button"
            onClick={() => setMethod('nagad')}
            className={`px-3 py-2.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              method === 'nagad'
                ? 'bg-[#EC1C24] text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            Nagad Personal
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {activePayment.label} ({activePayment.accountType})
            </p>
            <p className="font-mono text-xl font-semibold tracking-tight text-slate-900 tabular-nums mt-0.5">
              {activePayment.number}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyNumber}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>কপি হয়েছে</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>নম্বর কপি করুন</span>
              </>
            )}
          </button>
        </div>

        <ol className="space-y-1 text-xs text-slate-600 leading-relaxed list-decimal list-inside pt-1 border-t border-slate-200">
          {activePayment.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>

      <div className={compact ? 'space-y-3' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label
            htmlFor={compact ? 'drawer-name' : 'checkout-name'}
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            শিক্ষার্থীর নাম
          </label>
          <input
            id={compact ? 'drawer-name' : 'checkout-name'}
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="যেমন: তানিম আহমেদ"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
            required
          />
        </div>

        <div>
          <label
            htmlFor={compact ? 'drawer-phone' : 'checkout-phone'}
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            মোবাইল নম্বর
          </label>
          <input
            id={compact ? 'drawer-phone' : 'checkout-phone'}
            type="tel"
            value={studentPhone}
            onChange={(e) => setStudentPhone(e.target.value)}
            placeholder="01XXXXXXXXX"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
            required
          />
        </div>
        <div className={compact ? '' : 'sm:col-span-2'}>
          <label
            htmlFor={compact ? 'drawer-address' : 'checkout-address'}
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            সম্পূর্ণ ঠিকানা
          </label>
          <textarea
            id={compact ? 'drawer-address' : 'checkout-address'}
            value={studentAddress}
            onChange={(e) => setStudentAddress(e.target.value)}
            placeholder="বাসা/রোড, এলাকা, উপজেলা, জেলা"
            rows={2}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
            required
          />
        </div>
      </div>

      <div>
        <span className="block text-sm font-medium text-slate-800 mb-1.5">HSC ব্যাচ</span>
        <div className="grid grid-cols-2 gap-2">
          {(['HSC 2027', 'HSC 2028'] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBatch(b)}
              className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                batch === b
                  ? 'border-[#14532D] bg-[#14532D]/5 text-[#14532D]'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor={compact ? 'drawer-trx' : 'checkout-trx'}
          className="block text-sm font-semibold text-slate-900 mb-1.5"
        >
          {activePayment.name} Transaction ID (TxnID)
        </label>
        <input
          id={compact ? 'drawer-trx' : 'checkout-trx'}
          type="text"
          value={transactionId}
          onChange={(e) => setTransactionId(e.target.value)}
          placeholder="যেমন: BGH7X92K1M"
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono uppercase tracking-wide text-slate-900 placeholder:normal-case placeholder:font-sans placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
          required
        />
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        className="w-full rounded-lg bg-[#14532D] px-5 py-3 text-sm font-bold text-white hover:bg-[#0F3D25] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
      >
        Place Order — ৳২,৭৯৯
      </button>
    </form>
  );
};

interface OrderConfirmationCardProps {
  order: OrderRecord;
  onNewOrder?: () => void;
}

export const OrderConfirmationCard: React.FC<OrderConfirmationCardProps> = ({
  order,
  onNewOrder,
}) => {
  return (
    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 space-y-4">
      <div className="flex items-start gap-3">
        <CheckCircle2 className="h-6 w-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            অর্ডার সফলভাবে গ্রহণ করা হয়েছে
          </h3>
          <p className="text-sm text-slate-700 mt-1">
            ধন্যবাদ {order.studentName}। আপনার পেমেন্ট তথ্য যাচাই করে শীঘ্রই ক্লাস গ্রুপ ও ফ্রি ৩টি বই ডেলিভারির আপডেট জানানো হবে।
          </p>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 rounded-lg border border-emerald-200 bg-white p-4 text-sm">
        <div>
          <dt className="text-xs text-slate-500">অর্ডার নম্বর</dt>
          <dd className="font-mono font-semibold text-slate-900 tabular-nums">{order.orderId}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">কোর্স ও ব্যাচ</dt>
          <dd className="font-semibold text-slate-900">
            {order.courseTitle} · {order.batch}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">পেমেন্ট মাধ্যম</dt>
          <dd className="font-semibold text-slate-900">
            {order.paymentMethod === 'bkash' ? 'bKash Personal' : 'Nagad Personal'}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Transaction ID</dt>
          <dd className="font-mono font-semibold text-slate-900 tabular-nums">
            {order.transactionId}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">মোবাইল নম্বর</dt>
          <dd className="font-mono text-slate-900 tabular-nums">{order.studentPhone}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-xs text-slate-500">ঠিকানা</dt>
          <dd className="font-medium text-slate-900">{order.studentAddress}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">পরিশোধিত ফি</dt>
          <dd className="font-semibold text-slate-900 tabular-nums">
            ৳{order.amount.toLocaleString('en-US')}
          </dd>
        </div>
      </dl>

      {onNewOrder && (
        <button
          type="button"
          onClick={onNewOrder}
          className="text-xs font-semibold text-[#14532D] hover:underline cursor-pointer"
        >
          আরেকটি অর্ডার করুন
        </button>
      )}
    </div>
  );
};
