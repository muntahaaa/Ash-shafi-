export interface ClinicService {
  slug: string;
  title: string;
  bnTitle: string;
  shortDesc: string;
  bnShortDesc: string;
  metaTitle: string;
  metaDescription: string;
  overview: string;
  bnOverview: string;
  highlights: readonly string[];
  preparationHeading?: string;
  preparationNote: string;
  relatedHref: string;
  relatedLabel: string;
}

export const CLINIC_SERVICES: readonly ClinicService[] = [
  {
    slug: 'doctor-consultation',
    title: 'Specialist Doctor Consultation',
    bnTitle: 'বিশেষজ্ঞ ডাক্তার কনসালটেশন',
    shortDesc: 'Consult experienced Medicine, Gynecology, Pediatrics, Cardiology, Orthopedics, ENT, and Neurology specialists.',
    bnShortDesc: 'মেডিসিন, গাইনি, শিশু, হৃদরোগ, অর্থোপেডিক্স ও নাক-কান-গলাসহ বিভিন্ন বিভাগের বিশেষজ্ঞ চিকিৎসকের পরামর্শ।',
    metaTitle: 'Specialist Doctor Consultation in Pallabi, Mirpur | Ash-Shafi Medical Center',
    metaDescription:
      'Book specialist doctor consultations in Medicine, Gynecology, Pediatrics, Cardiology, Orthopedics, ENT and Dermatology at Ash-Shafi Medical Center, Pallabi, Mirpur.',
    overview:
      'Ash-Shafi Medical Center provides scheduled outpatient consultations across 15+ medical and surgical specialties for patients in Pallabi, Mirpur 11, Mirpur 11.5, and Mirpur 12.',
    bnOverview:
      'পল্লবী ও মিরপুরের রোগীদের জন্য অভিজ্ঞ ও বিশেষজ্ঞ চিকিৎসকদের নিয়মিত চেম্বার, সিরিয়াল বুকিং এবং ফলো-আপ পরামর্শ সেবা প্রদান করা হয়।',
    highlights: [
      'মেডিসিন, ডায়াবেটিস, লিভার ও কিডনি রোগ বিশেষজ্ঞ',
      'প্রসূতি, স্ত্রীরোগ ও শিশু চিকিৎসা সেবা',
      'হৃদরোগ, অর্থোপেডিক্স, নাক-কান-গলা, বক্ষব্যাধি ও নিউরোমেডিসিন',
      'জেনারেল, ল্যাপারোস্কপিক ও কলোরেক্টাল সার্জন',
      'সকাল ও সন্ধ্যায় নিয়মিত চেম্বারের সময়সূচি',
    ],
    preparationHeading: 'প্রস্তুতি ও সেবার প্রাপ্যতা',
    preparationNote: 'সঠিক মূল্যায়নের জন্য আগের প্রেসক্রিপশন, সাম্প্রতিক ডায়াগনস্টিক রিপোর্ট এবং বর্তমানে যেসব ওষুধ খাচ্ছেন তা সাথে নিয়ে আসুন।',
    relatedHref: '/doctors',
    relatedLabel: 'View All Specialist Doctors & Schedules',
  },
  {
    slug: 'pathology-lab',
    title: 'Pathology & Blood Tests',
    bnTitle: 'প্যাথলজি ও রক্ত পরীক্ষা',
    shortDesc: 'Automated hematology, biochemistry, hormone, and clinical pathology lab tests with transparent rates.',
    bnShortDesc: 'অটোমেটেড অ্যানালাইজারের মাধ্যমে রক্ত, হরমোন, বায়োকেমিস্ট্রি ও প্যাথলজি টেস্ট এবং স্বচ্ছ মূল্য তালিকা।',
    metaTitle: 'Pathology & Blood Test Lab in Pallabi, Mirpur | Ash-Shafi Medical Center',
    metaDescription:
      'Explore blood tests, hormone profiles, HbA1c, lipid profile, CBC and pathology rate charts at Ash-Shafi Medical Center in Pallabi, Mirpur, Dhaka.',
    overview:
      'Our diagnostic laboratory performs routine and specialized pathology investigations using EU/CE and US/FDA certified analyzers with internal quality control and pathologist review.',
    bnOverview:
      'আমাদের প্যাথলজি ল্যাবরেটরিতে অভিজ্ঞ মেডিকেল টেকনোলজিস্ট ও ক্লিনিক্যাল প্যাথলজিস্টের তত্ত্বাবধানে নিয়মিত ও বিশেষায়িত সব রক্ত ও প্রস্রাব পরীক্ষা সম্পন্ন করা হয়।',
    highlights: [
      'CBC, ESR, Blood Grouping & Routine Hematology',
      'Diabetes & Lipid Profiles (FBS, OGTT, HbA1c, Lipid Profile)',
      'Thyroid & Hormone Assays (TSH, FT3, FT4, Prolactin, Vitamin D)',
      'Liver, Kidney & Viral Screening (SGPT, Creatinine, HBsAg, Dengue)',
      'Transparent pathological test fee list online',
    ],
    preparationNote: 'Fasting tests such as FBS and Lipid Profile typically require 8–12 hours of overnight fasting. Confirm before sample collection.',
    relatedHref: '/tests',
    relatedLabel: 'Browse Lab Test Rate Chart',
  },
  {
    slug: 'ultrasonography',
    title: 'Ultrasonography (USG) & Anomaly Scan',
    bnTitle: 'আল্ট্রাসনোগ্রাফি (USG) ও অ্যানোমালি স্ক্যান',
    shortDesc: 'Pregnancy, whole abdomen, lower abdomen, pelvic, breast, thyroid, and vascular Doppler ultrasound scans.',
    bnShortDesc: 'অভিজ্ঞ সনোলজিস্ট দ্বারা প্রেগন্যান্সি, হোল অ্যাবডোমেন, টিভিএস, অ্যানোমালি স্ক্যান ও কালার ডপলার আল্ট্রাসাউন্ড।',
    metaTitle: 'Ultrasonography (USG) & Anomaly Scan in Mirpur | Ash-Shafi Medical Center',
    metaDescription:
      'Ultrasonography, pregnancy profile, fetal anomaly scan, TVS and vascular color Doppler services by experienced sonologists at Ash-Shafi Medical Center, Pallabi.',
    overview:
      'Dedicated morning and evening ultrasonography sessions led by trained female sonologists covering abdominal, obstetric, gynecologic, and color Doppler imaging.',
    bnOverview:
      'সকাল ও সন্ধ্যায় অভিজ্ঞ মহিলা সনোলজিস্টদের তত্ত্বাবধানে প্রেগন্যান্সি প্রোফাইল, অ্যানোমালি স্ক্যান, হোল অ্যাবডোমেন, লোয়ার অ্যাবডোমেন ও ভাসকুলার কালার ডপলার সেবা দেওয়া হয়।',
    highlights: [
      'Whole Abdomen (W/A) & Lower Abdomen (L/A) USG',
      'Pregnancy Profile (P/P), TVS & Fetal Anomaly Scan',
      'Vascular Color Doppler Imaging',
      'Breast, Thyroid & MSK Ultrasound',
      'Morning (9 AM – 1 PM) & Evening (6 PM – 9 PM) availability',
    ],
    preparationNote: 'Whole abdomen scans usually require fasting, while lower abdomen/pelvic scans require a full bladder. Call reception for exact prep instructions.',
    relatedHref: '/doctors',
    relatedLabel: 'View Sonologist Schedules',
  },
  {
    slug: 'digital-xray-ecg',
    title: 'Digital X-Ray & ECG',
    bnTitle: 'ডিজিটাল এক্স-রে ও ইসিজি',
    shortDesc: 'Fast, high-clarity digital X-ray imaging and cardiac ECG screening open daily 8 AM to 10 PM.',
    bnShortDesc: 'প্রতিদিন সকাল ৮টা থেকে রাত ১০টা পর্যন্ত দ্রুত ডিজিটাল এক্স-রে ও ইসিজি (ECG) ডায়াগনস্টিক সেবা।',
    metaTitle: 'Digital X-Ray & ECG in Pallabi, Mirpur | Ash-Shafi Medical Center',
    metaDescription:
      'Get fast Digital X-Ray (Chest P/A, Spine, Extremities) and 12-lead ECG testing daily from 8 AM to 10 PM at Ash-Shafi Medical Center, Mirpur, Dhaka.',
    overview:
      'Prompt radiological and cardiac screening services supporting emergency assessments, specialist consultations, and pre-employment or routine checkups.',
    bnOverview:
      'বিশেষজ্ঞ চিকিৎসকের পরামর্শ অনুযায়ী বুকের এক্স-রে, হাড় ও জয়েন্টের ডিজিটাল এক্স-রে এবং দ্রুত হৃদযন্ত্রের ইসিজি পরীক্ষা প্রতিদিন সম্পন্ন করা হয়।',
    highlights: [
      'Digital X-Ray Chest P/A View & Orthopedic Views',
      'Resting 12-Lead ECG Screening',
      'Included in the Whole Body Checkup Package',
      'Same-day report delivery for timely consultation',
      'Open 7 days a week from 8:00 AM to 10:00 PM',
    ],
    preparationNote: 'Please inform the technician if you are pregnant or suspect pregnancy prior to any X-ray procedure.',
    relatedHref: '/#branches',
    relatedLabel: 'See Branch Locations & Hours',
  },
  {
    slug: 'health-checkup-packages',
    title: 'Diagnostic & Health Checkup Packages',
    bnTitle: 'স্বাস্থ্য পরীক্ষা প্যাকেজসমূহ',
    shortDesc: 'Discounted Whole Body, Thyroid, Diabetes, Pregnancy, Pre-Menstrual, and Reproductive screening bundles.',
    bnShortDesc: 'সাশ্রয়ী মূল্যে ফুল বডি, ডায়াবেটিস, থাইরয়েড, গর্ভবতী মা ও প্রজনন স্বাস্থ্য স্ক্রিনিং প্যাকেজ।',
    metaTitle: 'Health Checkup & Diagnostic Packages in Mirpur | Ash-Shafi Medical Center',
    metaDescription:
      'Compare discounted Whole Body, Thyroid, Diabetes, Pregnancy and Women’s Health Checkup Packages with itemized tests and prices at Ash-Shafi Medical Center.',
    overview:
      'Bundled preventive health checkup packages combining pathology, imaging, and cardiac tests at 20%–25% discounted package rates.',
    bnOverview:
      'নিয়মিত স্বাস্থ্য সচেতনতার জন্য আমাদের ৬টি বিশেষায়িত ডায়াগনস্টিক প্যাকেজে একসাথে একাধিক পরীক্ষা সাশ্রয়ী প্যাকেজ মূল্যে পাওয়া যায়।',
    highlights: [
      'Whole Body Checkup Package — 7,480 BDT (13 tests)',
      'Pregnancy Health Checkup Package — 5,200 BDT (10 tests)',
      'STI & Reproductive Health Package — 4,430 BDT (8 tests)',
      'Thyroid Screening Package — 3,870 BDT (6 tests)',
      'Pre-Menstrual Screening Package — 3,510 BDT (6 tests)',
      'Diabetes Screening Package — 2,280 BDT (4 tests)',
    ],
    preparationNote: 'Call or message on WhatsApp to confirm same-day fasting schedule and branch availability before arriving.',
    relatedHref: '/#diagnostic-packages',
    relatedLabel: 'Compare All Diagnostic Packages',
  },
] as const;

export function getClinicService(slug: string) {
  return CLINIC_SERVICES.find((service) => service.slug === slug);
}
