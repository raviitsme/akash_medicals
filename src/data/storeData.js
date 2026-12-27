// Centralized editable data for Akash Medicals.
// Bracketed values are demo placeholders from the Solverix pitch brief.

export const STORE_INFO = {
  name: 'Akash Medicals',
  tagline: 'Medical store in Betiahata, Shastri Chowk Road, Gorakhpur',
  area: 'Betiahata, Shastri Chowk Road, Gorakhpur',
  city: 'Gorakhpur',
  state: 'Uttar Pradesh',
  phoneDisplay: '+91 79056 40340',
  phoneHref: 'tel:+917905640340',
  whatsappHref:
    'https://wa.me/917905640340?text=Hello%20Akash%20Medicals%2C%20I%20would%20like%20to%20confirm%20medicine%20availability.',
  rating: '5.0',
  ratingCount: 35,
  ratingSource: 'Justdial',
  hoursNote: 'Confirm opening hours with owner before go-live',
  hours: [
    { day: 'Monday – Saturday', time: '[9:00 AM – 10:00 PM]' },
    { day: 'Sunday', time: '[10:00 AM – 8:00 PM]' },
  ],
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=83.356%2C26.742%2C83.394%2C26.768&layer=mapnik&marker=26.755%2C83.375',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Akash+Medicals+Betiahata+Shastri+Chowk+Road+Gorakhpur',
  demoBannerText:
    'Demo prepared by Solverix. Bracketed details and stock are samples, not real records.',
};

export const LICENCE_DETAILS = [
  {
    id: 'firm',
    label: 'Firm name (as on licence)',
    value: '[Exact name from licence]',
    note: 'Matches official drug licence certificate',
    badge: 'Primary',
  },
  {
    id: 'form20',
    label: 'Drug licence, Form 20',
    value: '[Licence number and validity]',
    note: 'Retail sale of drugs other than Schedule C & C(1)',
    badge: 'Form 20',
  },
  {
    id: 'form21',
    label: 'Drug licence, Form 21',
    value: '[Licence number and validity]',
    note: 'Retail sale of drugs specified in Schedule C & C(1)',
    badge: 'Form 21',
  },
  {
    id: 'holder',
    label: 'Licence holder',
    value: '[Name]',
    note: 'Registered proprietor / authorized holder',
    badge: 'Holder',
  },
  {
    id: 'premises',
    label: 'Licensed premises',
    value: '[Full address from licence]',
    note: 'Betiahata, Shastri Chowk Road, Gorakhpur, UP',
    badge: 'Premises',
    wide: true,
  },
];

// Supports multiple pharmacists as required by the technical brief
export const PHARMACISTS = [
  {
    id: 'ph-1',
    name: '[Pharmacist name]',
    role: 'Chief Registered Pharmacist',
    regNumber: '[Number from certificate]',
    qualification: 'UP State Pharmacy Council',
    consentNote: 'Photo placeholder — publish only with signed consent',
    active: true,
  },
  {
    id: 'ph-2',
    name: '[Additional pharmacist — optional]',
    role: 'Registered Pharmacist',
    regNumber: '[Number from certificate]',
    qualification: 'Supports multiple pharmacists',
    consentNote: 'Slot ready when store employs more than one pharmacist',
    active: false,
  },
];

export const STOCK_META = {
  lastUpdated: '[date]',
  cadence: 'Updated every week',
  disclaimer:
    'Sample list. Please call to confirm availability; prescription medicines need a valid prescription.',
};

// Exact sample items from the PDF + helpful extras to showcase live search/filter
export const MEDICINE_STOCK = [
  { id: 1, name: 'Paracetamol 500 mg', form: 'Tablet', status: 'In stock', category: 'Fever & Pain' },
  { id: 2, name: 'ORS', form: 'Sachet', status: 'In stock', category: 'Hydration' },
  { id: 3, name: 'Cetirizine 10 mg', form: 'Tablet', status: 'In stock', category: 'Allergy' },
  { id: 4, name: 'Amoxicillin 500 mg', form: 'Capsule', status: 'Low', category: 'Antibiotic' },
  { id: 5, name: 'Metformin 500 mg', form: 'Tablet', status: 'In stock', category: 'Diabetes' },
  { id: 6, name: 'Amlodipine 5 mg', form: 'Tablet', status: 'Out of stock', category: 'Blood Pressure' },
  { id: 7, name: 'Pantoprazole 40 mg', form: 'Tablet', status: 'In stock', category: 'Gastric Care' },
  { id: 8, name: 'Azithromycin 500 mg', form: 'Tablet', status: 'Low', category: 'Antibiotic' },
  { id: 9, name: 'Vitamin D3 60000 IU', form: 'Sachet', status: 'In stock', category: 'Supplement' },
];
