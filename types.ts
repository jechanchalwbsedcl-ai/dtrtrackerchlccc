
export enum UserRole {
  ADMIN = 'admin',
  FIELD = 'field'
}

export interface User {
  id: string;
  username: string;
  role: UserRole;
  agency?: string;
}

export interface DTRMaster {
  dtrCode: string;
  capacity: number; // 10, 16, 25, 63, 100
  location: string;
  latitude: number;
  longitude: number;
  gramPanchayet: string;
  feeder11kV: string;
  substation: string;
  agency: string;
}

export interface MaintenanceRecord {
  id: string;
  dtrCode: string; // Foreign key to DTRMaster
  userId: string;
  agency: string; // The agency submitting/assigned
  submittedAt: string; // ISO Date
  maintenanceDate: string; // YYYY-MM-DD
  
  // Basic DTR Details (Snapshot/Editable)
  location: string; // Editable location
  capacity: number;
  feeder11kV: string;
  gramPanchayet: string;
  substation: string;
  latitude: number;
  longitude: number;
  loadType: string;

  // Condition Fields
  lightningArrestor: string;
  maleFemaleParts: string;
  neutralEarthing: string;
  kioskCondition: string;
  isolator11kV: string;
  breather: string;
  studBoltCondition: string;
  flexibleCord: string;

  // Load Details
  currentR: number;
  currentY: number;
  currentB: number;
  currentN: number;

  // LT Network
  networkType: string; // 'AB Cable' | 'ACSR' | 'Mixed ACSR & AB cable'
  treeTrimming: string;
  
  // Numeric counts
  spacerReq3Phase: number;
  spacerReq1Phase: number;
  tiltedPole: number;
  midSpanPoleReq: number;
  staySetReq: number;
  earthingReq: number;
  
  remarks: string;
}

export type Stats = {
  totalDTRs: number;
  maintenanceDoneToday: number;
  pendingJobs: number;
  totalAgencies: number;
};