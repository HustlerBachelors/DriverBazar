import { Language } from '../types';

export const copy: Record<Language, {
  brandName: string;
  tagline: string;
  nav: {
    findDriver: string;
    monthlyDriver: string;
    singleRide: string;
    forDrivers: string;
    pricing: string;
    howItWorks: string;
    login: string;
    account: string;
  };
  hero: {
    cityLine: string;
    headline: string;
    subtext: string;
    locationLabel: string;
    allLocations: string;
    carTypeLabel: string;
    allCars: string;
    expLabel: string;
    allExp: string;
    searchBtn: string;
    findCta: string;
    joinCta: string;
    stats: {
      driversValue: string;
      driversLabel: string;
      ownersValue: string;
      ownersLabel: string;
      ratingValue: string;
      ratingLabel: string;
    };
    imageCaption: string;
  };
  howItWorks: {
    title: string;
    subtitle: string;
    steps: Array<{ num: string; title: string; desc: string }>;
    walkthroughTitle: string;
    walkthroughDesc: string;
    walkthroughPoints: string[];
  };
  directory: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    locationFilter: string;
    carFilter: string;
    expFilter: string;
    salaryFilter: string;
    ratingFilter: string;
    availabilityFilter: string;
    savedOnly: string;
    resetFilters: string;
    showingCount: string;
    perMonth: string;
    yearsExp: string;
    reviews: string;
    viewProfile: string;
    contactLocked: string;
    contactUnlocked: string;
    unlockCta: string;
    noResultsTitle: string;
    noResultsDesc: string;
  };
  profile: {
    verifiedNid: string;
    verifiedLicence: string;
    experienceTitle: string;
    carsDriven: string;
    areasServed: string;
    salaryExpected: string;
    workingHours: string;
    languages: string;
    contactDetails: string;
    lockedNotice: string;
    subscribeBtn: string;
    callDriver: string;
    ratingBreakdown: string;
    ownerReviews: string;
    addReviewTitle: string;
    reviewPlaceholder: string;
    submitReview: string;
    requestTestDrive: string;
    hireMonthly: string;
    bookSingleRide: string;
    testDriveFormTitle: string;
    dateLabel: string;
    timeLabel: string;
    pickupLabel: string;
    phoneLabel: string;
    confirmTestDrive: string;
  };
  monthly: {
    title: string;
    subtitle: string;
    modelTitle: string;
    modelSteps: Array<{ title: string; desc: string }>;
    commissionNote: string;
    formTitle: string;
    ownerName: string;
    ownerPhone: string;
    carType: string;
    location: string;
    salary: string;
    workingHours: string;
    startDate: string;
    notes: string;
    submitBtn: string;
    recentPostsTitle: string;
  };
  singleRide: {
    title: string;
    subtitle: string;
    storyTitle: string;
    storyDesc: string;
    formTitle: string;
    pickup: string;
    destination: string;
    distanceLabel: string;
    date: string;
    time: string;
    carType: string;
    phone: string;
    estimateTitle: string;
    baseFare: string;
    distanceFare: string;
    totalEstimate: string;
    bookBtn: string;
    nearbyTitle: string;
    away: string;
    arrival: string;
    selectDriver: string;
    selectedDriver: string;
  };
  forDrivers: {
    title: string;
    subtitle: string;
    benefits: Array<{ title: string; desc: string }>;
    verificationTitle: string;
    verificationSteps: Array<{ num: string; title: string; desc: string }>;
    formTitle: string;
    fullName: string;
    phone: string;
    nid: string;
    licence: string;
    photoUpload: string;
    nidUpload: string;
    licenceUpload: string;
    experience: string;
    previousEmployers: string;
    carTypes: string;
    expectedSalary: string;
    areas: string;
    availability: string;
    submitBtn: string;
  };
  pricing: {
    title: string;
    subtitle: string;
    planName: string;
    price: string;
    period: string;
    planDesc: string;
    features: string[];
    subscribeCta: string;
    activeBadge: string;
    paymentMethods: string;
    tableTitle: string;
    rows: Array<{ item: string; ownerCost: string; driverCost: string }>;
  };
  trust: {
    title: string;
    subtitle: string;
    pillars: Array<{ title: string; desc: string }>;
  };
  testimonials: {
    title: string;
    subtitle: string;
  };
  faq: {
    title: string;
    subtitle: string;
  };
  footer: {
    about: string;
    address: string;
    phone: string;
    email: string;
    quickLinks: string;
    legal: string;
    privacy: string;
    terms: string;
    connect: string;
    copyright: string;
  };
  modals: {
    authTitle: string;
    authSubtitle: string;
    loginTab: string;
    signupTab: string;
    roleOwner: string;
    roleDriver: string;
    fullName: string;
    phoneNumber: string;
    password: string;
    submitLogin: string;
    submitSignup: string;
    logout: string;
    subTitle: string;
    subSubtitle: string;
    payMethod: string;
    walletOrCard: string;
    confirmPay: string;
    close: string;
  };
}> = {
  bn: {
    brandName: 'DriverBazar',
    tagline: 'গাড়ি আপনার, চালক আমাদের খুঁজে দিন',
    nav: {
      findDriver: 'চালক খুঁজুন',
      monthlyDriver: 'মাসিক ড্রাইভার',
      singleRide: 'সিঙ্গেল রাইড',
      forDrivers: 'ড্রাইভার যোগ দিন',
      pricing: 'প্রাইসিং',
      howItWorks: 'কীভাবে কাজ করে',
      login: 'লগইন / সাইন আপ',
      account: 'অ্যাকাউন্ট',
    },
    hero: {
      cityLine: 'ঢাকা থেকে শুরু · সারা বাংলাদেশে সম্প্রসারণ',
      headline: 'ঢাকায় বিশ্বস্ত চালক খুঁজুন, মিনিটেই',
      subtext:
        'গাড়ি আপনার, চালক আমাদের খুঁজে দিন। মাসিক স্থায়ী চালক কিংবা জরুরি প্রয়োজনে সিঙ্গেল রাইড চালক—সমিতি বা পরিচিতের অপেক্ষা ছাড়াই যাচাইকৃত ড্রাইভার বেছে নিন।',
      locationLabel: 'এলাকা',
      allLocations: 'সকল এলাকা',
      carTypeLabel: 'গাড়ির ধরন',
      allCars: 'সব ধরনের গাড়ি',
      expLabel: 'অভিজ্ঞতা',
      allExp: 'যেকোনো অভিজ্ঞতা',
      searchBtn: 'খুঁজুন',
      findCta: 'চালক খুঁজুন',
      joinCta: 'ড্রাইভার হিসেবে যোগ দিন',
      stats: {
        driversValue: '৫০০+',
        driversLabel: 'যাচাইকৃত ড্রাইভার',
        ownersValue: '১,২০০+',
        ownersLabel: 'সন্তুষ্ট গাড়ির মালিক',
        ratingValue: '৪.৮',
        ratingLabel: 'গড় রেটিং',
      },
      imageCaption: 'গুলশান, বনানী, ধানমন্ডি, উত্তরা ও মিরপুরসহ সমগ্র ঢাকায় যাচাইকৃত ব্যক্তিগত চালক',
    },
    howItWorks: {
      title: 'DriverBazar কীভাবে কাজ করে',
      subtitle: 'চালক খোঁজা থেকে শুরু করে টেস্ট ড্রাইভ ও নিয়োগ—চারটি সহজ ধাপে নিশ্চিত নিরাপত্তা',
      steps: [
        {
          num: '০১.',
          title: 'প্রোফাইল খুঁজুন ও দেখুন',
          desc: 'এলাকা, গাড়ির ধরন এবং অভিজ্ঞতা অনুযায়ী NID ও লাইসেন্স যাচাইকৃত চালকদের প্রোফাইল দেখুন।',
        },
        {
          num: '০২.',
          title: '৯৯ টাকা মাসিক সাবস্ক্রিপশন',
          desc: 'bKash, Nagad বা কার্ডে মাত্র ৯৯ টাকা সাবস্ক্রিপশন নিয়ে চালকের ফোন নম্বর ও পূর্ণ তথ্য আনলক করুন।',
        },
        {
          num: '০৩.',
          title: 'টেস্ট ড্রাইভ বুক করুন',
          desc: 'চালকের সাথে সরাসরি দেখা করুন এবং নিয়োগের আগে আপনার নিজস্ব গাড়ি চালিয়ে টেস্ট ড্রাইভ নিন।',
        },
        {
          num: '০৪.',
          title: 'মাসিক নিয়োগ বা সিঙ্গেল রাইড',
          desc: 'পছন্দ হলে মাসিক চুক্তিতে নিয়োগ দিন অথবা এক ট্রিপের জন্য বুক করুন। নিয়োগের পরও আমরা পাশে থাকি।',
        },
      ],
      walkthroughTitle: 'একটি বাস্তব নিয়োগ যাত্রা: খোঁজ থেকে চুক্তি পর্যন্ত',
      walkthroughDesc:
        'ধানমন্ডি বা গুলশানে আপনার গাড়ির জন্য চালক খুঁজতে আর অজানা নম্বর বা লোকাল সমিতির ওপর ভরসা করতে হবে না। প্রোফাইল দেখে, আপনার গাড়িতে ২০ মিনিটের টেস্ট ড্রাইভ নিয়ে এবং পূর্ববর্তী কর্মস্থল যাচাই করেই চূড়ান্ত সিদ্ধান্ত নিন।',
      walkthroughPoints: [
        'পূর্ববর্তী মালিকদের রিভিউ ও কাজের ইতিহাস যাচাই',
        'নিজের গাড়িতে সরাসরি টেস্ট ড্রাইভ নিয়ে যাচাই করার সুযোগ',
        'চুক্তির পর যেকোনো প্রয়োজনে DriverBazar সাপোর্ট টিমের সহায়তা',
      ],
    },
    directory: {
      title: 'আপনার গাড়ির জন্য যাচাইকৃত চালক খুঁজুন',
      subtitle: 'প্রোফাইল দেখা সম্পূর্ণ ফ্রি। সরাসরি ফোন নম্বর ও সম্পূর্ণ নথি দেখতে ৯৯ টাকা/মাস সাবস্ক্রিপশন সক্রিয় করুন।',
      searchPlaceholder: 'নাম, পূর্ববর্তী কর্মস্থল বা এলাকা লিখুন...',
      locationFilter: 'এলাকা',
      carFilter: 'গাড়ির ধরন',
      expFilter: 'অভিজ্ঞতা',
      salaryFilter: 'সর্বোচ্চ মাসিক বেতন',
      ratingFilter: 'ন্যূনতম রেটিং',
      availabilityFilter: 'প্রাপ্যতা',
      savedOnly: 'পছন্দের চালক',
      resetFilters: 'ফিল্টার রিসেট',
      showingCount: 'জন চালক পাওয়া গেছে',
      perMonth: '/মাস',
      yearsExp: 'বছর অভিজ্ঞতা',
      reviews: 'রিভিউ',
      viewProfile: 'প্রোফাইল দেখুন',
      contactLocked: 'যোগাযোগ নম্বর লক করা',
      contactUnlocked: 'নম্বর আনলক করা',
      unlockCta: '৯৯ টাকায় আনলক করুন',
      noResultsTitle: 'এই ফিল্টারে কোনো চালক পাওয়া যায়নি',
      noResultsDesc: 'অনুগ্রহ করে এলাকা বা বেতনের সীমা পরিবর্তন করে পুনরায় খুঁজুন।',
    },
    profile: {
      verifiedNid: 'NID যাচাইকৃত',
      verifiedLicence: 'BRTA লাইসেন্স যাচাইকৃত',
      experienceTitle: 'কাজের অভিজ্ঞতার ইতিহাস',
      carsDriven: 'যেসব গাড়ি চালিয়েছেন',
      areasServed: 'কর্মক্ষেত্রের এলাকা',
      salaryExpected: 'প্রত্যাশিত মাসিক বেতন',
      workingHours: 'কাজের সময়',
      languages: 'ভাষা',
      contactDetails: 'যোগাযোগ ও নথিপত্র',
      lockedNotice: 'চালকের মোবাইল নম্বর, পূর্ণ NID ও লাইসেন্স নম্বর দেখতে ৯৯ টাকা/মাস সাবস্ক্রিপশন চালু করুন।',
      subscribeBtn: '৯৯ টাকায় সাবস্ক্রাইব করুন',
      callDriver: 'সরাসরি কল করুন',
      ratingBreakdown: 'রেটিং বিশ্লেষণ',
      ownerReviews: 'গাড়ির মালিকদের মতামত',
      addReviewTitle: 'আপনার রিভিউ যোগ করুন',
      reviewPlaceholder: 'চালকের ব্যবহার ও গাড়ি চালানোর অভিজ্ঞতা লিখুন...',
      submitReview: 'রিভিউ জমা দিন',
      requestTestDrive: 'টেস্ট ড্রাইভ বুক করুন',
      hireMonthly: 'মাসিক নিয়োগ দিন',
      bookSingleRide: 'সিঙ্গেল রাইড বুক করুন',
      testDriveFormTitle: 'টেস্ট ড্রাইভের সময় নির্ধারণ করুন',
      dateLabel: 'তারিখ',
      timeLabel: 'সময়',
      pickupLabel: 'পিকআপ ঠিকানা (ঢাকা)',
      phoneLabel: 'আপনার মোবাইল নম্বর',
      confirmTestDrive: 'টেস্ট ড্রাইভ নিশ্চিত করুন',
    },
    monthly: {
      title: 'মাসিক ড্রাইভার নিয়োগ',
      subtitle: 'টিউশন টার্মিনাল মডেলের মতোই সহজ ও স্বচ্ছ প্রক্রিয়া—মালিকের কোনো পুনরাবৃত্ত ফি নেই',
      modelTitle: 'মাসিক নিয়োগ যেভাবে সম্পন্ন হয়',
      modelSteps: [
        {
          title: 'চাহিদা পোস্ট করুন',
          desc: 'আপনার গাড়ির ধরন, এলাকা, বেতন ও ডিউটি সময় জানিয়ে ফর্ম পূরণ করুন।',
        },
        {
          title: 'সেরা চালকদের ম্যাচিং',
          desc: 'আপনার চাহিদার সাথে মিলে যাওয়া যাচাইকৃত চালকেরা আবেদন করবেন এবং আমরা সেরা ম্যাচ পাঠাব।',
        },
        {
          title: 'টেস্ট ড্রাইভ ও চুক্তি',
          desc: 'নিজের গাড়িতে টেস্ট ড্রাইভ নিয়ে দুই পক্ষ সন্তুষ্ট হলে মাসিক চুক্তি স্বাক্ষর করবেন।',
        },
        {
          title: 'এককালীন কমিশন নীতি',
          desc: 'DriverBazar কেবল প্রথম মাসের বেতন থেকে চালকের কাছ থেকে ১০–২০% কমিশন নেয়। পরের মাস থেকে কিছুই নয়।',
        },
      ],
      commissionNote: 'মালিকদের জন্য কেবল ৯৯ টাকা/মাস সাবস্ক্রিপশন; নিয়োগের পর কোনো মাসিক কমিশন কাটা হয় না।',
      formTitle: 'ড্রাইভার চাহিদা পোস্ট করুন (Post a Driver Requirement)',
      ownerName: 'মালিক বা প্রতিষ্ঠানের নাম',
      ownerPhone: 'মোবাইল নম্বর',
      carType: 'গাড়ির ধরন',
      location: 'এলাকা',
      salary: 'মাসিক বেতন (টাকা)',
      workingHours: 'ডিউটির সময়',
      startDate: 'শুরুর তারিখ',
      notes: 'অতিরিক্ত নির্দেশনা (ঐচ্ছিক)',
      submitBtn: 'চাহিদা পোস্ট করুন',
      recentPostsTitle: 'সাম্প্রতিক ড্রাইভার চাহিদাসমূহ',
    },
    singleRide: {
      title: 'সিঙ্গেল রাইড ড্রাইভার (আপনার নিজের গাড়ির জন্য)',
      subtitle: 'দাওয়াত বা অনুষ্ঠানের পর ক্লান্ত, অসুস্থ কিংবা রাতে গাড়ি চালাতে না চাইলে—নিকটস্থ চালক এসে আপনার গাড়ি চালিয়ে পৌঁছে দেবে',
      storyTitle: 'আপনার গাড়ি, নিরাপদ গন্তব্যে আমাদের চালক',
      storyDesc:
        'গুলশান, বনানী বা ধানমন্ডিতে রাতের দাওয়াত শেষে ক্লান্ত বোধ করছেন? কিংবা পারিবারিক কোনো জরুরি ভ্রমণে চালক প্রয়োজন? রাইড বুক করলেই কাছাকাছি থাকা যাচাইকৃত চালক পৌঁছে যাবেন আপনার গাড়ির কাছে।',
      formTitle: 'সিঙ্গেল রাইড ড্রাইভার বুক করুন',
      pickup: 'পিকআপ লোকেশন',
      destination: 'গন্তব্য',
      distanceLabel: 'আনুমানিক দূরত্ব (কি.মি.)',
      date: 'তারিখ',
      time: 'সময়',
      carType: 'আপনার গাড়ির ধরন',
      phone: 'যোগাযোগ নম্বর',
      estimateTitle: 'ভাড়ার হিসাব (টাকায়)',
      baseFare: 'বেস চার্জ (শুরু)',
      distanceFare: 'দূরত্ব চার্জ (৳৩৫/কি.মি.)',
      totalEstimate: 'আনুমানিক মোট ভাড়া',
      bookBtn: 'সিঙ্গেল রাইড নিশ্চিত করুন',
      nearbyTitle: 'আপনার আশেপাশে এখনই প্রস্তুত চালকেরা',
      away: 'কি.মি. দূরে',
      arrival: 'মিনিটে পৌঁছাবে',
      selectDriver: 'নির্বাচন করুন',
      selectedDriver: 'নির্বাচিত',
    },
    forDrivers: {
      title: 'ড্রাইভার হিসেবে যোগ দিন',
      subtitle: 'বিনামূল্যে নিবন্ধন করুন—কোনো দালাল বা মধ্যস্থতাকারী ছাড়াই ভালো পরিবার ও অফিসে কাজ পান',
      benefits: [
        { title: 'বিনামূল্যে নিবন্ধন', desc: 'প্রোফাইল তৈরি ও যাচাইকরণ সম্পূর্ণ ফ্রি, কোনো অগ্রিম ফি নেই।' },
        { title: 'নিশ্চিত মাসিক চাকরি', desc: 'ঢাকার বিশ্বস্ত পরিবার, ডাক্তার, ব্যাংক ও কর্পোরেট অফিসে স্থায়ী চাকরি।' },
        { title: 'সিঙ্গেল রাইডে বাড়তি আয়', desc: 'অবসর সময়ে সিঙ্গেল রাইড চালিয়ে প্রতিদিন নগদ আয় করার সুযোগ।' },
        { title: 'মধ্যস্থতাকারী ছাড়া সরাসরি চুক্তি', desc: 'গাড়ির মালিকের সাথে সরাসরি কথা বলে সম্মানজনক বেতন নির্ধারণ।' },
      ],
      verificationTitle: 'চালক যাচাইকরণের ৪টি ধাপ',
      verificationSteps: [
        { num: '০১', title: 'NID যাচাই', desc: 'জাতীয় পরিচয়পত্রের সত্যতা ও ঠিকানা যাচাই।' },
        { num: '০২', title: 'লাইসেন্স যাচাই', desc: 'BRTA ড্রাইভিং লাইসেন্সের মেয়াদ ও শ্রেণি পরীক্ষা।' },
        { num: '০৩', title: 'টেস্ট ড্রাইভ', desc: 'অভিজ্ঞ মূল্যায়নকারীর সামনে ব্যবহারিক ড্রাইভিং।' },
        { num: '০৪', title: 'প্রোফাইল অনুমোদন', desc: 'যাচাই সম্পন্ন হলেই প্রোফাইল লাইভ হয়ে যাবে।' },
      ],
      formTitle: 'ড্রাইভার নিবন্ধন ফর্ম',
      fullName: 'পূর্ণ নাম',
      phone: 'মোবাইল নম্বর',
      nid: 'জাতীয় পরিচয়পত্র (NID) নম্বর',
      licence: 'ড্রাইভিং লাইসেন্স নম্বর',
      photoUpload: 'আপনার ছবি আপলোড',
      nidUpload: 'NID কার্ডের ছবি আপলোড',
      licenceUpload: 'ড্রাইভিং লাইসেন্সের ছবি আপলোড',
      experience: 'ড্রাইভিং অভিজ্ঞতা (বছর)',
      previousEmployers: 'পূর্ববর্তী কর্মস্থল ও গাড়ির মডেল',
      carTypes: 'যেসব গাড়ি চালাতে পারেন',
      expectedSalary: 'প্রত্যাশিত মাসিক বেতন (টাকা)',
      areas: 'যেসব এলাকায় কাজ করতে পারবেন',
      availability: 'কাজের প্রাপ্যতা',
      submitBtn: 'নিবন্ধন জমা দিন',
    },
    pricing: {
      title: 'সহজ ও স্বচ্ছ প্রাইসিং',
      subtitle: 'কোনো লুকানো চার্জ নেই—প্রোফাইল ব্রাউজ ফ্রি, যোগাযোগ আনলক মাত্র ৯৯ টাকা/মাস',
      planName: 'কার ওনার প্রো সাবস্ক্রিপশন',
      price: '৳৯৯',
      period: '/ মাস',
      planDesc: 'যত খুশি চালকের যোগাযোগ নম্বর দেখুন এবং টেস্ট ড্রাইভ বুক করুন',
      features: [
        'সকল যাচাইকৃত চালকের প্রোফাইল ব্রাউজ ফ্রি',
        'সরাসরি ফোন নম্বর ও WhatsApp আনলক',
        'NID ও BRTA লাইসেন্সের যাচাইকৃত তথ্য দর্শন',
        'সীমাহীন টেস্ট ড্রাইভ অনুরোধ করার সুবিধা',
        'মাসিক নিয়োগের পর কোনো বাড়তি মালিকানা ফি নেই',
      ],
      subscribeCta: '৯৯ টাকায় সাবস্ক্রাইব করুন',
      activeBadge: 'সাবস্ক্রিপশন সক্রিয় রয়েছে',
      paymentMethods: 'পেমেন্ট মাধ্যম: bKash · Nagad · Visa / Mastercard',
      tableTitle: 'সেবা ও ফি তালিকা',
      rows: [
        { item: 'চালকের প্রোফাইল ব্রাউজ ও ফিল্টার', ownerCost: 'ফ্রি (৳০)', driverCost: 'ফ্রি (৳০)' },
        { item: 'চালকের নম্বর আনলক (মাসিক সাবস্ক্রিপশন)', ownerCost: '৳৯৯ / মাস', driverCost: 'প্রযোজ্য নয়' },
        { item: 'মাসিক নিয়োগ চূড়ান্ত হলে কমিশন', ownerCost: '৳০ (কোনো ফি নেই)', driverCost: 'শুধু প্রথম মাসের ১০–২০%' },
        { item: 'সিঙ্গেল রাইড (নিজের গাড়িতে চালক)', ownerCost: '৳৫০০ থেকে শুরু + কি.মি.', driverCost: 'সাপ্তাহিক/তাৎক্ষণিক আয়' },
      ],
    },
    trust: {
      title: 'কেন DriverBazar নিরাপদ ও নির্ভরযোগ্য',
      subtitle: 'প্রতিটি চালক নিয়োগের আগে ৬ স্তরের যাচাই প্রক্রিয়া সম্পন্ন করা হয়',
      pillars: [
        { title: 'NID যাচাই', desc: 'সকল চালকের জাতীয় পরিচয়পত্র ও স্থায়ী ঠিকানা যাচাইকৃত।' },
        { title: 'ড্রাইভিং লাইসেন্স যাচাই', desc: 'বৈধ BRTA লাইসেন্স ও যানবাহনের ধরন মিলিয়ে দেখা হয়।' },
        { title: 'পূর্ববর্তী কর্মস্থল যাচাই', desc: 'আগের মালিক বা অফিসের রেফারেন্স ফোন করে নিশ্চিত করা হয়।' },
        { title: 'নিয়োগের আগে টেস্ট ড্রাইভ', desc: 'আপনার নিজস্ব গাড়িতে চালকের দক্ষতা যাচাই করে তবেই নিয়োগ।' },
        { title: 'রেটিং ও রিভিউ সিস্টেম', desc: 'প্রকৃত গাড়ির মালিকদের লিখিত মতামত ও রেটিং।' },
        { title: 'ঢাকাভিত্তিক কাস্টমার সাপোর্ট', desc: 'নিয়োগের পর যেকোনো সমস্যায় দ্রুত সহায়তা ও রিপ্লেসমেন্ট।' },
      ],
    },
    testimonials: {
      title: 'ঢাকার গাড়ির মালিক ও চালকদের অভিজ্ঞতা',
      subtitle: 'মিরপুর, ধানমন্ডি, গুলশান ও উত্তরার ব্যবহারকারীদের প্রকৃত মতামত',
    },
    faq: {
      title: 'সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)',
      subtitle: 'মাসিক নিয়োগ, ৯৯ টাকা সাবস্ক্রিপশন ও সিঙ্গেল রাইড সম্পর্কে সাধারণ প্রশ্নের উত্তর',
    },
    footer: {
      about: 'DriverBazar বাংলাদেশের গাড়ির মালিকদের জন্য প্রথম নিবেদিত যাচাইকৃত ড্রাইভার-হায়ারিং প্ল্যাটফর্ম। ঢাকা থেকে শুরু হয়ে সারা দেশে নিরাপদ চালক সেবা পৌঁছে দেওয়াই আমাদের লক্ষ্য।',
      address: 'বাড়ি ২৪, রোড ১১, বনানী, ঢাকা ১২১৩, বাংলাদেশ',
      phone: '+880 1711-009988',
      email: 'support@driverbazar.com.bd',
      quickLinks: 'প্রয়োজনীয় লিংক',
      legal: 'নীতিমালা',
      privacy: 'গোপনীয়তা নীতি (Privacy Policy)',
      terms: 'ব্যবহারের শর্তাবলী (Terms)',
      connect: 'যোগাযোগ করুন',
      copyright: '© ২০২৬ DriverBazar বাংলাদেশ। সর্বস্বত্ব সংরক্ষিত।',
    },
    modals: {
      authTitle: 'DriverBazar অ্যাকাউন্ট',
      authSubtitle: 'গাড়ির মালিক অথবা ড্রাইভার হিসেবে প্রবেশ করুন',
      loginTab: 'লগইন',
      signupTab: 'নতুন অ্যাকাউন্ট',
      roleOwner: 'গাড়ির মালিক (Car Owner)',
      roleDriver: 'ড্রাইভার (Driver)',
      fullName: 'আপনার নাম',
      phoneNumber: 'মোবাইল নম্বর (যেমন: 017XXXXXXXX)',
      password: 'পাসওয়ার্ড',
      submitLogin: 'লগইন করুন',
      submitSignup: 'অ্যাকাউন্ট খুলুন',
      logout: 'লগআউট',
      subTitle: '৯৯ টাকা মাসিক সাবস্ক্রিপশন সক্রিয় করুন',
      subSubtitle: 'সকল যাচাইকৃত চালকের ফোন নম্বর ও পূর্ণ নথি আনলক করুন (৩০ দিন মেয়াদ)',
      payMethod: 'পেমেন্ট মাধ্যম বেছে নিন',
      walletOrCard: 'bKash / Nagad নম্বর অথবা কার্ডের শেষ ৪ সংখ্যা',
      confirmPay: '৳৯৯ পেমেন্ট সম্পন্ন করুন',
      close: 'বন্ধ করুন',
    },
  },
  en: {
    brandName: 'DriverBazar',
    tagline: 'Your car, we find your driver.',
    nav: {
      findDriver: 'Find a Driver',
      monthlyDriver: 'Monthly Driver',
      singleRide: 'Single Ride',
      forDrivers: 'For Drivers',
      pricing: 'Pricing',
      howItWorks: 'How It Works',
      login: 'Login / Sign Up',
      account: 'Account',
    },
    hero: {
      cityLine: 'Starting in Dhaka · Expanding Across Bangladesh',
      headline: 'Find Verified Drivers in Dhaka, in Minutes',
      subtext:
        'Your car, we find your driver. Hire a vetted monthly chauffeur or book a nearby single-ride driver for your own vehicle—without relying on a samiti or guesswork.',
      locationLabel: 'Location',
      allLocations: 'All Dhaka Areas',
      carTypeLabel: 'Car Type',
      allCars: 'All Car Types',
      expLabel: 'Experience',
      allExp: 'Any Experience',
      searchBtn: 'Search',
      findCta: 'Find a Driver',
      joinCta: 'Join as a Driver',
      stats: {
        driversValue: '500+',
        driversLabel: 'Verified Drivers',
        ownersValue: '1,200+',
        ownersLabel: 'Happy Car Owners',
        ratingValue: '4.8',
        ratingLabel: 'Average Rating',
      },
      imageCaption: 'Background-checked chauffeurs serving Gulshan, Banani, Dhanmondi, Uttara & Mirpur',
    },
    howItWorks: {
      title: 'See How DriverBazar Works',
      subtitle: 'From verified profile discovery to an in-person test drive in four clear steps',
      steps: [
        {
          num: '01.',
          title: 'Search Verified Profiles',
          desc: 'Browse NID and driving licence verified driver profiles by area, car type, and experience.',
        },
        {
          num: '02.',
          title: 'Pay 99 Taka Subscription',
          desc: 'Activate the 99 taka monthly plan via bKash, Nagad, or card to unlock direct phone numbers and full records.',
        },
        {
          num: '03.',
          title: 'Book a Test Drive',
          desc: 'Meet the driver in person and take a test drive in your own car before making any commitment.',
        },
        {
          num: '04.',
          title: 'Hire Monthly or Single Ride',
          desc: 'Sign a monthly contract or book on-demand rides anytime—with dedicated post-hire support.',
        },
      ],
      walkthroughTitle: 'A Real Hiring Journey: From Search to Test Drive to Hire',
      walkthroughDesc:
        'No more waiting weeks for a word-of-mouth referral or calling unverified numbers. Inspect previous employer history, schedule a 20-minute test drive in your own vehicle, and hire with confidence.',
      walkthroughPoints: [
        'Verified previous employer references across Dhaka',
        'In-car evaluation drive before signing any monthly contract',
        'Ongoing support & replacement assistance after hiring',
      ],
    },
    directory: {
      title: 'Find a Verified Driver for Your Car',
      subtitle: 'Browsing profiles is free. Activate the ৳99/month subscription to unlock phone numbers and full documents.',
      searchPlaceholder: 'Search by name, previous employer, or area...',
      locationFilter: 'Location',
      carFilter: 'Car Type',
      expFilter: 'Experience',
      salaryFilter: 'Max Monthly Salary',
      ratingFilter: 'Minimum Rating',
      availabilityFilter: 'Availability',
      savedOnly: 'Saved Drivers',
      resetFilters: 'Reset Filters',
      showingCount: 'drivers found',
      perMonth: '/month',
      yearsExp: 'yrs exp',
      reviews: 'reviews',
      viewProfile: 'View Profile',
      contactLocked: 'Contact Locked',
      contactUnlocked: 'Contact Unlocked',
      unlockCta: 'Unlock for ৳99',
      noResultsTitle: 'No drivers match your current filters',
      noResultsDesc: 'Try adjusting the area, car type, or salary range to view more verified drivers.',
    },
    profile: {
      verifiedNid: 'NID Verified',
      verifiedLicence: 'BRTA Licence Verified',
      experienceTitle: 'Work Experience Timeline',
      carsDriven: 'Cars Driven',
      areasServed: 'Areas Served',
      salaryExpected: 'Expected Monthly Salary',
      workingHours: 'Working Hours',
      languages: 'Languages',
      contactDetails: 'Contact & Verification Details',
      lockedNotice: 'Direct phone number, NID record, and licence details are locked. Subscribe for 99 taka/month to unlock.',
      subscribeBtn: 'Subscribe for 99 taka',
      callDriver: 'Call Driver Directly',
      ratingBreakdown: 'Rating Breakdown',
      ownerReviews: 'Car Owner Reviews',
      addReviewTitle: 'Write a Review',
      reviewPlaceholder: 'Share your experience with this driver...',
      submitReview: 'Post Review',
      requestTestDrive: 'Request Test Drive',
      hireMonthly: 'Hire Monthly',
      bookSingleRide: 'Book Single Ride',
      testDriveFormTitle: 'Schedule a Test Drive',
      dateLabel: 'Preferred Date',
      timeLabel: 'Preferred Time',
      pickupLabel: 'Pickup Address (Dhaka)',
      phoneLabel: 'Your Phone Number',
      confirmTestDrive: 'Confirm Test Drive',
    },
    monthly: {
      title: 'Monthly Driver Hiring',
      subtitle: 'Transparent Tuition Terminal-style matching—post your requirement and hire after a real test drive',
      modelTitle: 'How Monthly Hiring Works',
      modelSteps: [
        {
          title: 'Post Your Requirement',
          desc: 'Share your car type, Dhaka location, monthly budget, and duty hours.',
        },
        {
          title: 'Receive Curated Matches',
          desc: 'Verified drivers apply and DriverBazar sends you the best-matched candidates.',
        },
        {
          title: 'Take a Test Drive & Sign',
          desc: 'Meet the driver, test-drive your car, and sign a clear monthly contract if both sides agree.',
        },
        {
          title: 'One-Time 10–20% Driver Commission',
          desc: 'DriverBazar takes 10–20% of the driver’s first month salary only, depending on salary. Nothing after that.',
        },
      ],
      commissionNote: 'Car owners only pay the 99 taka monthly subscription—no recurring agency fee.',
      formTitle: 'Post a Driver Requirement',
      ownerName: 'Owner or Company Name',
      ownerPhone: 'Phone Number',
      carType: 'Car Type',
      location: 'Dhaka Area',
      salary: 'Monthly Salary (Taka)',
      workingHours: 'Working Hours',
      startDate: 'Start Date',
      notes: 'Additional Notes (Optional)',
      submitBtn: 'Post Requirement',
      recentPostsTitle: 'Recent Owner Requirements',
    },
    singleRide: {
      title: 'Single Ride Driver (For Your Own Car)',
      subtitle: 'After a dinner party, feeling unwell, or too tired to drive—book a nearby verified driver to drive YOUR car safely home',
      storyTitle: 'Your Car, Safely Driven Home',
      storyDesc:
        'Whether you are returning late from Banani or Gulshan, feeling fatigued, or heading to a family event, a verified driver arrives at your pickup point and drives your own car.',
      formTitle: 'Book a Single Ride Driver',
      pickup: 'Pickup Location',
      destination: 'Destination',
      distanceLabel: 'Estimated Distance (km)',
      date: 'Date',
      time: 'Time',
      carType: 'Your Car Type',
      phone: 'Contact Phone',
      estimateTitle: 'Fare Estimate (in Taka)',
      baseFare: 'Base Fare',
      distanceFare: 'Distance Charge (৳35/km)',
      totalEstimate: 'Total Estimated Fare',
      bookBtn: 'Confirm Single Ride',
      nearbyTitle: 'Nearby Available Drivers Right Now',
      away: 'km away',
      arrival: 'mins arrival',
      selectDriver: 'Select Driver',
      selectedDriver: 'Selected',
    },
    forDrivers: {
      title: 'Join as a Driver',
      subtitle: 'Free registration, steady monthly jobs, extra single-ride income, and zero middleman fees',
      benefits: [
        { title: 'Free Registration', desc: 'Create your verified profile at zero cost—no upfront samiti fees.' },
        { title: 'Monthly Jobs', desc: 'Match with respectful families, doctors, executives, and offices in Dhaka.' },
        { title: 'Single-Ride Income', desc: 'Earn daily cash driving private cars on-demand during free hours.' },
        { title: 'No Middleman', desc: 'Talk directly with car owners and agree on fair monthly terms.' },
      ],
      verificationTitle: '4-Step Driver Verification Process',
      verificationSteps: [
        { num: '01', title: 'NID Check', desc: 'National ID and permanent address verification.' },
        { num: '02', title: 'Licence Check', desc: 'BRTA driving licence validity and vehicle class verification.' },
        { num: '03', title: 'Test Drive', desc: 'In-person driving assessment with our Dhaka team.' },
        { num: '04', title: 'Profile Approval', desc: 'Verified badge activated so car owners can contact you.' },
      ],
      formTitle: 'Driver Registration Form',
      fullName: 'Full Name',
      phone: 'Phone Number',
      nid: 'NID Number',
      licence: 'Driving Licence Number',
      photoUpload: 'Upload Your Photo',
      nidUpload: 'Upload NID Photo',
      licenceUpload: 'Upload Driving Licence Photo',
      experience: 'Years of Experience',
      previousEmployers: 'Previous Employers & Cars Driven',
      carTypes: 'Car Types Driven',
      expectedSalary: 'Expected Monthly Salary (Taka)',
      areas: 'Areas You Can Work In',
      availability: 'Availability',
      submitBtn: 'Submit Driver Application',
    },
    pricing: {
      title: 'Simple, Transparent Pricing',
      subtitle: 'Browse driver summaries free—unlock full contact and verification records for 99 taka/month',
      planName: 'Car Owner Monthly Pass',
      price: '৳99',
      period: '/ month',
      planDesc: 'Full access to driver contacts, verification details, and unlimited test-drive requests',
      features: [
        'Free browsing of all driver profiles',
        'Direct phone & WhatsApp contact unlock',
        'Full NID & BRTA licence verification view',
        'Unlimited test-drive scheduling',
        'Zero ongoing monthly commission for car owners',
      ],
      subscribeCta: 'Subscribe for 99 taka',
      activeBadge: 'Subscription Active',
      paymentMethods: 'Pay via bKash · Nagad · Visa / Mastercard',
      tableTitle: 'Plan & Commission Breakdown',
      rows: [
        { item: 'Browse & filter verified driver profiles', ownerCost: 'Free (৳0)', driverCost: 'Free (৳0)' },
        { item: 'Unlock driver contact & full details', ownerCost: '৳99 / month', driverCost: 'Not required' },
        { item: 'Monthly hiring commission (upon hire)', ownerCost: '৳0 (No fee)', driverCost: '10–20% of 1st month salary only' },
        { item: 'Single-ride driver for your car', ownerCost: 'From ৳500 + per km', driverCost: 'Instant per-ride payout' },
      ],
    },
    trust: {
      title: 'Trust & 6-Layer Verification',
      subtitle: 'Built for safety and peace of mind for families and businesses across Bangladesh',
      pillars: [
        { title: 'NID Verification', desc: 'Every driver’s National ID and address are checked before listing.' },
        { title: 'Driving Licence Check', desc: 'Valid BRTA professional/light driving licence verification.' },
        { title: 'Previous Work Reference', desc: 'Prior employers and offices are contacted to confirm conduct.' },
        { title: 'Test Drive Before Hiring', desc: 'Evaluate driving comfort in your own car before committing.' },
        { title: 'Owner Rating & Reviews', desc: 'Verified feedback and 5-star ratings from Dhaka car owners.' },
        { title: 'Dedicated Customer Support', desc: 'Fast Dhaka support team for post-hire assistance and replacements.' },
      ],
    },
    testimonials: {
      title: 'Trusted by Dhaka Car Owners & Drivers',
      subtitle: 'Stories from families, doctors, business owners, and experienced drivers',
    },
    faq: {
      title: 'Frequently Asked Questions',
      subtitle: 'Clear answers about monthly hiring, the 99 taka subscription, and single-ride bookings',
    },
    footer: {
      about: 'DriverBazar is Bangladesh’s trusted platform connecting car owners with verified monthly and single-ride drivers—starting in Dhaka and expanding nationwide.',
      address: 'House 24, Road 11, Banani, Dhaka 1213, Bangladesh',
      phone: '+880 1711-009988',
      email: 'support@driverbazar.com.bd',
      quickLinks: 'Platform',
      legal: 'Policies',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      connect: 'Connect',
      copyright: '© 2026 DriverBazar Bangladesh. All rights reserved.',
    },
    modals: {
      authTitle: 'DriverBazar Account',
      authSubtitle: 'Sign in or create an account as a Car Owner or Driver',
      loginTab: 'Login',
      signupTab: 'Sign Up',
      roleOwner: 'Car Owner',
      roleDriver: 'Driver',
      fullName: 'Full Name',
      phoneNumber: 'Phone Number (e.g. 017XXXXXXXX)',
      password: 'Password',
      submitLogin: 'Login',
      submitSignup: 'Create Account',
      logout: 'Logout',
      subTitle: 'Activate 99 Taka Monthly Subscription',
      subSubtitle: 'Unlock all verified driver contacts and full documents for 30 days',
      payMethod: 'Choose Payment Method',
      walletOrCard: 'bKash / Nagad Number or Card Last 4 Digits',
      confirmPay: 'Complete ৳99 Payment',
      close: 'Close',
    },
  },
};
