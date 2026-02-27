
import { CleanlinessStatus, WasteCategory } from './constants';

export interface User {
  id: string;
  name: string;
  mobile: string;
  address: string;
  area: string;
  qrCode: string;
  totalPoints: number;
  role: 'CITIZEN' | 'OFFICER';
}

export interface AreaStatus {
  name: string;
  status: CleanlinessStatus;
  lastUpdated: string;
  wasteAccumulationLevel: number; // 0-100
}

export interface WasteTransaction {
  id: string;
  userId: string;
  officerId: string;
  wasteType: WasteCategory;
  weight: number;
  pointsAwarded: number;
  timestamp: string;
}
