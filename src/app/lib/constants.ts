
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
