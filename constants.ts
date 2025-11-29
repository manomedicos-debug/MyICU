import { Patient, PatientStatus, Staff, Bed } from './types';

export const INITIAL_STAFF: Staff[] = [
  { id: 's1', name: 'Dr. Sarah Chen', role: 'Doctor', status: 'On Duty', assignedUnit: 'ICU-A' },
  { id: 's2', name: 'Nurse James Miller', role: 'Nurse', status: 'On Duty', assignedUnit: 'ICU-A' },
  { id: 's3', name: 'Dr. Alistair Ray', role: 'Doctor', status: 'Off Duty', assignedUnit: 'ICU-B' },
  { id: 's4', name: 'Nurse Emily Blunt', role: 'Nurse', status: 'On Break', assignedUnit: 'ICU-A' },
];

export const MOCK_VITALS_HISTORY = (length: number) => {
  const history = [];
  const now = new Date();
  for (let i = length; i > 0; i--) {
    const time = new Date(now.getTime() - i * 3600000); // Past hours
    history.push({
      timestamp: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      heartRate: 70 + Math.floor(Math.random() * 40),
      bloodPressureSys: 110 + Math.floor(Math.random() * 30),
      bloodPressureDia: 70 + Math.floor(Math.random() * 20),
      spO2: 92 + Math.floor(Math.random() * 8),
      respRate: 12 + Math.floor(Math.random() * 10),
    });
  }
  return history;
};

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: 'p1',
    name: 'Robert Fox',
    age: 64,
    gender: 'M',
    admissionDate: '2023-10-24',
    diagnosis: 'Acute Myocardial Infarction',
    bedNumber: 'A-101',
    status: PatientStatus.Critical,
    allergies: ['Penicillin'],
    notes: 'Patient showing signs of arrhythmia. Monitor closely. Scheduled for angio tomorrow.',
    vitalsHistory: MOCK_VITALS_HISTORY(24),
  },
  {
    id: 'p2',
    name: 'Eleanor Pena',
    age: 42,
    gender: 'F',
    admissionDate: '2023-10-25',
    diagnosis: 'Post-op Craniotomy',
    bedNumber: 'A-102',
    status: PatientStatus.Stable,
    allergies: [],
    notes: 'Recovering well. GCS 14/15. Pain management needed.',
    vitalsHistory: MOCK_VITALS_HISTORY(24).map(v => ({...v, heartRate: 75 + Math.random() * 10, spO2: 98})),
  },
  {
    id: 'p3',
    name: 'Jerome Bell',
    age: 78,
    gender: 'M',
    admissionDate: '2023-10-26',
    diagnosis: 'Sepsis (Pneumonia origin)',
    bedNumber: 'A-104',
    status: PatientStatus.Critical,
    allergies: ['Sulfa'],
    notes: 'On high flow oxygen. BP fluctuating. Antibiotics commenced.',
    vitalsHistory: MOCK_VITALS_HISTORY(24).map(v => ({...v, heartRate: 100 + Math.random() * 20, spO2: 88 + Math.random() * 5})),
  },
  {
    id: 'p4',
    name: 'Cody Fisher',
    age: 29,
    gender: 'M',
    admissionDate: '2023-10-27',
    diagnosis: 'Multiple Trauma (MVA)',
    bedNumber: 'A-105',
    status: PatientStatus.Recovering,
    allergies: ['Latex'],
    notes: 'Fracture stabilized. Neuro vitals stable.',
    vitalsHistory: MOCK_VITALS_HISTORY(24).map(v => ({...v, heartRate: 65 + Math.random() * 10, bloodPressureSys: 120})),
  }
];

export const INITIAL_BEDS: Bed[] = [
  { id: 'b1', number: 'A-101', isOccupied: true, type: 'Ventilator', patientId: 'p1' },
  { id: 'b2', number: 'A-102', isOccupied: true, type: 'General', patientId: 'p2' },
  { id: 'b3', number: 'A-103', isOccupied: false, type: 'Isolation' },
  { id: 'b4', number: 'A-104', isOccupied: true, type: 'Ventilator', patientId: 'p3' },
  { id: 'b5', number: 'A-105', isOccupied: true, type: 'General', patientId: 'p4' },
  { id: 'b6', number: 'A-106', isOccupied: false, type: 'General' },
];
