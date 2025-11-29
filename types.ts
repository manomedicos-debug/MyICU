export enum PatientStatus {
  Stable = 'Stable',
  Critical = 'Critical',
  Recovering = 'Recovering',
  Discharged = 'Discharged'
}

export interface VitalRecord {
  timestamp: string;
  heartRate: number; // bpm
  bloodPressureSys: number; // mmHg
  bloodPressureDia: number; // mmHg
  spO2: number; // %
  respRate: number; // bpm
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F' | 'Other';
  admissionDate: string;
  diagnosis: string;
  bedNumber: string;
  status: PatientStatus;
  allergies: string[];
  notes: string;
  vitalsHistory: VitalRecord[];
}

export interface Staff {
  id: string;
  name: string;
  role: 'Doctor' | 'Nurse' | 'Technician';
  status: 'On Duty' | 'On Break' | 'Off Duty';
  assignedUnit: string;
}

export interface Bed {
  id: string;
  number: string;
  isOccupied: boolean;
  type: 'General' | 'Ventilator' | 'Isolation';
  patientId?: string;
}

export interface AIInsight {
  patientId: string;
  analysis: string;
  timestamp: number;
}