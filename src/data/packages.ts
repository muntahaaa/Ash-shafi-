export interface DiagnosticPackage {
  id: string;
  name: string;
  bnName: string;
  taglineBn: string;
  src: string;
  alt: string;
  regularPrice?: string;
  discountBadge: string;
  packagePrice: string;
  tests: readonly string[];
}

export const DIAGNOSTIC_PACKAGES: readonly DiagnosticPackage[] = [
  {
    id: 'whole-body-checkup',
    name: 'Whole Body Checkup Package',
    bnName: 'ফুল বডি চেকআপ প্যাকেজ',
    taglineBn: 'সম্পূর্ণ স্বাস্থ্য, সম্পূর্ণ যত্ন',
    src: '/lab_packages/whole-body-checkup.webp',
    alt: 'Whole Body Checkup Package poster showing 13 included diagnostic tests at 7,480 BDT after 20% discount',
    regularPrice: '9,350 BDT',
    discountBadge: '20% Discount',
    packagePrice: '7,480 BDT',
    tests: [
      'CBC',
      'FBS + After Glucose Intake',
      'SGPT',
      'S. TSH',
      'FT4',
      'Blood Grouping',
      'S. Creatinine',
      'Lipid Profile (Fasting)',
      'HBs Ag',
      'Urine R/M/E',
      'ECG',
      'USG of Whole Abdomen',
      'X-ray Chest P/A View',
    ],
  },
  {
    id: 'thyroid-screening',
    name: 'Thyroid Screening Package',
    bnName: 'থাইরয়েড স্ক্রিনিং প্যাকেজ',
    taglineBn: 'থাইরয়েড হরমোন ও সাধারণ স্বাস্থ্য পরীক্ষা',
    src: '/lab_packages/thyroid-screening.webp',
    alt: 'Thyroid Screening Package poster showing 6 tests including S. TSH, FT3, FT4 and T3 at 3,870 BDT after 25% discount',
    regularPrice: '5,000 BDT',
    discountBadge: '25% Discount',
    packagePrice: '3,870 BDT',
    tests: ['CBC', 'RBS', 'S. TSH', 'FT3', 'FT4', 'T3'],
  },
  {
    id: 'sti-reproductive-health',
    name: 'STI & Reproductive Health Screening Package',
    bnName: 'যৌন ও প্রজননতন্ত্র সংক্রমণ স্ক্রিনিং প্যাকেজ',
    taglineBn: 'গোপনীয়তা ও যত্নের সাথে প্রজনন স্বাস্থ্য পরীক্ষা',
    src: '/lab_packages/sti-reproductive-screening.webp',
    alt: 'STI and Reproductive Health Screening Package poster showing 8 tests at 4,430 BDT after 25% discount',
    regularPrice: '5,800 BDT',
    discountBadge: '25% Discount',
    packagePrice: '4,430 BDT',
    tests: ['CBC', 'RBS', 'HBs Ag', 'VDRL', 'Urine R/M/E', 'Anti HCV', 'HIV', "Pap's Smear"],
  },
  {
    id: 'pregnancy-package',
    name: 'Pregnancy Health Checkup Package',
    bnName: 'গর্ভবতী মা-এর প্যাকেজ',
    taglineBn: 'সুস্থ মা, সুস্থ আগামীর জন্য',
    src: '/lab_packages/pregnancy-package.webp',
    alt: 'Pregnancy Package poster showing 10 maternal health tests including USG of P/P at 5,200 BDT after 25% discount',
    discountBadge: '25% Discount',
    packagePrice: '5,200 BDT',
    tests: [
      'CBC',
      'RBS',
      'S. TSH',
      'FT4',
      'Blood Grouping',
      'S. Creatinine',
      'HBs Ag',
      'VDRL',
      'Urine R/M/E',
      'USG of P/P',
    ],
  },
  {
    id: 'pre-menstrual-screening',
    name: 'Pre-Menstrual Health Screening Package',
    bnName: 'মাসিক কালীন স্বাস্থ্য সমস্যা স্ক্রিনিং প্যাকেজ',
    taglineBn: 'সুস্থ থাকুন, স্বস্তিতে থাকুন',
    src: '/lab_packages/pre-menstrual-screening.webp',
    alt: 'Pre-Menstrual Health Screening Package poster showing 6 tests including USG of L/A at 3,510 BDT after 25% discount',
    regularPrice: '4,500 BDT',
    discountBadge: '25% Discount',
    packagePrice: '3,510 BDT',
    tests: ['CBC', 'RBS', 'S. TSH', 'FT4', 'Urine R/M/E', 'USG of L/A'],
  },
  {
    id: 'diabetes-screening',
    name: 'Diabetes Screening Package',
    bnName: 'ডায়াবেটিস স্ক্রিনিং প্যাকেজ',
    taglineBn: 'ডায়াবেটিস ও কিডনি স্বাস্থ্য যাচাই',
    src: '/lab_packages/diabetes-screening.webp',
    alt: 'Diabetes Screening Package poster showing CBC, OGTT, HbA1c and S. Creatinine at 2,280 BDT after discount',
    regularPrice: '2,700 BDT',
    discountBadge: 'Package Offer',
    packagePrice: '2,280 BDT',
    tests: ['CBC', 'OGTT', 'HbA1c', 'S. Creatinine'],
  },
] as const;
