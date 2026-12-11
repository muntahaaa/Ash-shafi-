export const SITE_URL = 'https://www.ashshafimedical.com';

export interface BranchInfo {
  id: string;
  key: 'main' | 'second';
  name: string;
  label: string;
  shortTitle: string;
  shortAddress: string;
  fullAddress: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    postalCode: string;
    addressCountry: string;
  };
  phones: readonly string[];
  map: string;
  hoursEn: string;
  hoursBn: string;
  image: string;
  imageAlt: string;
}

export const clinic = {
  name: 'Ash-Shafi Medical Center',
  alternateName: 'আশ-শাফি মেডিকেল সেন্টার',
  taglineBn: 'বিশ্বস্ত চিকিৎসা, হৃদয় থেকে সেবা',
  url: SITE_URL,
  logo: `${SITE_URL}/Logo[2].png`,
  email: 'ash.shafi.medicalcenter2025@gmail.com',
  primaryPhone: '+8801346694684',
  primaryPhoneDisplay: '+880 1346-694684',
  whatsappNumber: '+8801992568186',
  whatsappUrl: 'https://wa.me/8801992568186',
  facebookUrl: 'https://www.facebook.com/share/1CyYXKVfvm/',
  facebookHandle: 'facebook.com/ashshafimedicalcenterbd',
  hoursEn: 'Daily 8:00 AM – 10:00 PM',
  hoursBn: 'সকাল ৮:০০ – রাত ১০:০০ (প্রতিদিন খোলা)',
  serviceAreas: ['Pallabi', 'Mirpur 11', 'Mirpur 11.5', 'Mirpur 12', 'Dhaka'],
  mainBranch: {
    id: `${SITE_URL}/#main-clinic`,
    key: 'main',
    name: 'Ash-Shafi Medical Center – Main Branch',
    label: 'Main Branch',
    shortTitle: 'Main Branch — Pallabi 11.5',
    shortAddress: '2/5, 11.5 Pallabi, Mirpur, Dhaka-1216',
    fullAddress: '2/5, 11.5 Bus Stand, Pallabi, Mirpur, Dhaka-1216',
    address: {
      streetAddress: '2/5, 11.5 Pallabi, Mirpur',
      addressLocality: 'Dhaka',
      postalCode: '1216',
      addressCountry: 'BD',
    },
    phones: ['+8801346694684', '+8801992568186'],
    map: 'https://maps.app.goo.gl/HDDKx5RYQjp3m3Xx7',
    hoursEn: 'Daily 8:00 AM – 10:00 PM',
    hoursBn: 'প্রতিদিন সকাল ৮:০০ – রাত ১০:০০',
    image: '/entrance.webp',
    imageAlt: 'Entrance of Ash-Shafi Medical Center Main Branch at 2/5, 11.5 Pallabi, Mirpur, Dhaka',
  },
  secondBranch: {
    id: `${SITE_URL}/#mirpur-12-clinic`,
    key: 'second',
    name: 'Ash-Shafi Medical Center – Mirpur 12 Branch',
    label: 'Second Branch',
    shortTitle: 'Second Branch — Pallabi (Section 12)',
    shortAddress: 'House-56, Road-10, Block-D, Section-12, Pallabi, Dhaka',
    fullAddress: 'House-56, Road-10, Block-D, Section-12, Pallabi, Mirpur, Dhaka-1216',
    address: {
      streetAddress: 'House-56, Road-10, Block-D, Section-12, Pallabi',
      addressLocality: 'Dhaka',
      postalCode: '1216',
      addressCountry: 'BD',
    },
    phones: ['+8801302718107'],
    map: 'https://maps.app.goo.gl/wb19VtFE74UzaWSp8',
    hoursEn: 'Daily 8:00 AM – 10:00 PM',
    hoursBn: 'প্রতিদিন সকাল ৮:০০ – রাত ১০:০০',
    image: '/entrance-2.webp',
    imageAlt: 'Entrance of Ash-Shafi Medical Center Second Branch at House-56, Road-10, Block-D, Section-12, Pallabi, Dhaka',
  },
} as const;

export const BRANCHES: readonly BranchInfo[] = [clinic.mainBranch, clinic.secondBranch];

export function formatPhoneDisplay(phone: string): string {
  const digits = phone.replace(/\s+/g, '');
  if (digits.startsWith('+880') && digits.length === 14) {
    return `+880 ${digits.slice(4, 8)}-${digits.slice(8)}`;
  }
  return phone;
}

export function getClinicJsonLd() {
  const makeBranch = (branch: BranchInfo) => ({
    '@type': 'MedicalClinic',
    '@id': branch.id,
    name: branch.name,
    url: clinic.url,
    image: clinic.logo,
    logo: clinic.logo,
    email: clinic.email,
    telephone: [...branch.phones],
    openingHours: 'Mo-Su 08:00-22:00',
    address: { '@type': 'PostalAddress', ...branch.address },
    hasMap: branch.map,
    areaServed: clinic.serviceAreas.map((name) => ({ '@type': 'Place', name })),
    medicalSpecialty: 'MultiSpecialty',
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
  });

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalOrganization',
        '@id': `${SITE_URL}/#organization`,
        name: clinic.name,
        alternateName: clinic.alternateName,
        url: clinic.url,
        logo: clinic.logo,
        email: clinic.email,
        department: [{ '@id': clinic.mainBranch.id }, { '@id': clinic.secondBranch.id }],
      },
      makeBranch(clinic.mainBranch),
      makeBranch(clinic.secondBranch),
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: clinic.url,
        name: clinic.name,
        alternateName: clinic.alternateName,
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  };
}
