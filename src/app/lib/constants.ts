
export const WASTE_REWARD_POINTS = {
  ORGANIC: 5,
  PLASTIC: 10,
  PAPER: 8,
  GLASS: 12,
  E_WASTE: 20,
  MEDICAL: 25,
} as const;

export type WasteCategory = keyof typeof WASTE_REWARD_POINTS;

export const WASTE_TYPES = [
  { id: 'ORGANIC', label: 'Organic Waste', points: 5, icon: 'leaf' },
  { id: 'PLASTIC', label: 'Plastic Waste', points: 10, icon: 'recycle' },
  { id: 'PAPER', label: 'Paper Waste', points: 8, icon: 'file-text' },
  { id: 'GLASS', label: 'Glass Waste', points: 12, icon: 'wine' },
  { id: 'E_WASTE', label: 'E-Waste', points: 20, icon: 'cpu' },
  { id: 'MEDICAL', label: 'Medical Waste', points: 25, icon: 'syringe' },
] as const;

export const REWARD_ITEMS = [
  {
    id: '1',
    title: 'Water Bill Discount',
    description: 'Get ₹100 off on your next Madurai Corporation water bill.',
    points: 500,
    category: 'UTILITY',
    icon: 'droplets'
  },
  {
    id: '2',
    title: 'Bus Pass Voucher',
    description: '10 free rides on TNSTC local buses within Madurai city.',
    points: 800,
    category: 'TRANSPORT',
    icon: 'bus'
  },
  {
    id: '3',
    title: 'Eco-Compost Kit',
    description: 'Home composting starter kit with bin and microbes.',
    points: 1200,
    category: 'ECO-PRODUCT',
    icon: 'sprout'
  },
  {
    id: '4',
    title: 'Solar Lamp',
    description: 'Portable solar-powered LED lamp for outdoor use.',
    points: 2500,
    category: 'ENERGY',
    icon: 'sun'
  },
];

export const CLEAN_CITY_GOALS = [
  { label: 'Trees Planted', value: 1240, target: 5000 },
  { label: 'Waste Diverted (tons)', value: 85, target: 200 },
  { label: 'CO2 Saved (kg)', value: 4500, target: 10000 },
];

export type CleanlinessStatus = 'Red' | 'Yellow' | 'Green';

export const MADURAI_AREAS = [
  'Meenakshi Amman Temple Area',
  'Anna Nagar',
  'K.K. Nagar',
  'Sellur',
  'Tallakulam',
  'Teppakulam',
  'Simmakkal',
  'Arasaradi',
];
