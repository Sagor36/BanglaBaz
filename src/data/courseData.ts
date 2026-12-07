export interface SubjectModule {
  id: string;
  index: string;
  subject: string;
  papers: string;
  classCount: string;
  instructor: string;
  highlight: string;
}

export interface CourseFeature {
  id: string;
  index: string;
  title: string;
  detail: string;
}

export interface PaymentMethodInfo {
  id: 'bkash' | 'nagad';
  name: string;
  label: string;
  accountType: string;
  number: string;
  brandHex: string;
  steps: string[];
}

export interface OrderRecord {
  orderId: string;
  courseTitle: string;
  studentName: string;
  studentPhone: string;
  studentAddress: string;
  batch: 'HSC 2027' | 'HSC 2028';
  paymentMethod: 'bkash' | 'nagad';
  transactionId: string;
  amount: number;
  createdAt: string;
}

export const COURSE_INFO = {
  brandName: 'BanglaBaz',
  title: 'EBI by TMS 8.0',
  batchLabel: 'HSC 2027 ও 2028 ব্যাচ',
  durationLabel: 'মাত্র ৪ মাসে ফুল সিলেবাস কমপ্লিট',
  totalClassesLabel: '১৭০টি ক্লাস ও সাপ্তাহিক পরীক্ষা',
  regularPrice: 3500,
  discountAmount: 701,
  offerPrice: 2799,
  heroImage: '/assets/aistudio/ebi_tms_8_banner.webp',
  booksImage: '/assets/aistudio/image_fb2ff759.png',
  freeBooksOffer:
    '২ দিনের মধ্যে ভর্তি কনফার্ম করলে আমাদের প্রতিষ্ঠানের পক্ষ থেকে বাংলা, ইংরেজি এবং আইসিটি বই একদম ফ্রি পেয়ে যাবে।',
  freeBookTitles: ['বাংলা এ প্লাস (১ম ও ২য় পত্র)', 'English A+ (1st & 2nd Part)', 'ICT Magic'],
};

export const SUBJECT_MODULES: SubjectModule[] = [
  {
    id: 'bangla',
    index: '০১',
    subject: 'বাংলা ১ম ও ২য় পত্র',
    papers: 'গদ্য, পদ্য, সহপাঠ ও ব্যাকরণ',
    classCount: '৫০টি ক্লাস',
    instructor: 'তানভীর স্যার',
    highlight: 'বোর্ড স্ট্যান্ডার্ড সৃজনশীল ও নির্মিতি অংশের পূর্ণাঙ্গ সমাধান',
  },
  {
    id: 'english',
    index: '০২',
    subject: 'ইংরেজি ১ম ও ২য় পত্র',
    papers: 'Grammar, Passage & Writing',
    classCount: '৭০টি ক্লাস',
    instructor: 'মানিক স্যার ও মারুফ স্যার',
    highlight: 'বেসিক থেকে অ্যাডভান্সড গ্রামার ও ফ্রি-হ্যান্ড রাইটিং দক্ষতা',
  },
  {
    id: 'ict',
    index: '০৩',
    subject: 'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)',
    papers: 'সংখ্যা পদ্ধতি, লজিক গেট, HTML ও C প্রোগ্রামিং',
    classCount: '৫০টি ক্লাস',
    instructor: 'সাদিক স্যার',
    highlight: 'প্র্যাকটিক্যাল কোডিং ডেমোসহ অধ্যায়ভিত্তিক বোর্ড প্রশ্ন অনুশীলন',
  },
  {
    id: 'weekly-exam',
    index: '০৪',
    subject: 'সাপ্তাহিক মূল্যায়ন ও পরীক্ষা',
    papers: 'MCQ ও লিখিত মডেল টেস্ট',
    classCount: 'প্রতি সপ্তাহে',
    instructor: 'সমন্বিত টিম',
    highlight: 'প্রতি সপ্তাহের ক্লাসের ওপর নিয়মিত সাপ্তাহিক পরীক্ষা ও রেজাল্ট',
  },
];

export const COURSE_FEATURES: CourseFeature[] = [
  {
    id: 'archive',
    index: '01',
    title: 'EBI by TMS 7.0 আর্কাইভ ক্লাস',
    detail: 'কোর্সে এনরোল করার সাথে সাথেই EBI by TMS 7.0 কোর্সের সকল আর্কাইভ ক্লাস পাবে।',
  },
  {
    id: 'pdf',
    index: '02',
    title: 'লেকচার শিট পিডিএফ আকারে',
    detail: 'সকল ক্লাসের লেকচার শিট PDF আকারে দেওয়া হবে।',
  },
  {
    id: 'basic-to-advanced',
    index: '03',
    title: 'Basic to Advanced Preparation',
    detail: 'একদম মূল ভিত্তি থেকে শুরু করে বোর্ড পরীক্ষা ও এডমিশনের অ্যাডভান্সড টপিক পর্যন্ত কভার করা হবে।',
  },
  {
    id: 'record',
    index: '04',
    title: 'রেকর্ড ক্লাস সুবিধা',
    detail: 'সকল ক্লাস HSC 2028 পরীক্ষা পর্যন্ত ওয়েবসাইটে সিরিয়ালি রেকর্ড থাকবে।',
  },
  {
    id: 'doubt',
    index: '05',
    title: 'Doubt Solving Session',
    detail: '২৪/৭ ঘণ্টা ডিসকাশন গ্রুপে সরাসরি শিক্ষকদের মাধ্যমে ডাউট সলভ করার সুযোগ থাকবে।',
  },
  {
    id: 'board',
    index: '06',
    title: 'বোর্ড প্রশ্ন সমাধান',
    detail: 'সকল বোর্ড প্রশ্ন সমাধান, টেস্ট পরীক্ষার প্রস্তুতি এবং সর্বশেষ ফাইনাল সাজেশন।',
  },
];

export const PAYMENT_METHODS: Record<'bkash' | 'nagad', PaymentMethodInfo> = {
  bkash: {
    id: 'bkash',
    name: 'bKash',
    label: 'bKash Personal',
    accountType: 'Personal (Send Money)',
    number: '01400224630',
    brandHex: '#E2136E',
    steps: [
      'আপনার bKash অ্যাপ থেকে "Send Money" অপশনে যান।',
      'নম্বর হিসেবে 01400224630 লিখুন এবং পরিমাণ দিন ২,৭৯৯ টাকা।',
      'পিন দিয়ে পেমেন্ট সম্পন্ন করে প্রাপ্ত Transaction ID নিচের বক্সে লিখুন।',
    ],
  },
  nagad: {
    id: 'nagad',
    name: 'Nagad',
    label: 'Nagad Personal',
    accountType: 'Personal (Send Money)',
    number: '01400224630',
    brandHex: '#EC1C24',
    steps: [
      'আপনার Nagad অ্যাপ থেকে "Send Money" অপশনে যান।',
      'নম্বর হিসেবে 01400224630 লিখুন এবং পরিমাণ দিন ২,৭৯৯ টাকা।',
      'পিন দিয়ে সেন্ড মানি সম্পন্ন করে Transaction ID (TxnID) কপি করে নিচের বক্সে দিন।',
    ],
  },
};
