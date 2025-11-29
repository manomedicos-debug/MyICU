import React from 'react';
import { Patient, PatientStatus } from '../types';
import { Activity, Heart, AlertCircle, User } from 'lucide-react';

interface PatientCardProps {
  patient: Patient;
  onClick: (id: string) => void;
}

export const PatientCard: React.FC<PatientCardProps> = ({ patient, onClick }) => {
  const lastVitals = patient.vitalsHistory[patient.vitalsHistory.length - 1];
  
  const statusColor = {
    [PatientStatus.Stable]: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    [PatientStatus.Critical]: 'bg-red-100 text-red-800 border-red-200',
    [PatientStatus.Recovering]: 'bg-blue-100 text-blue-800 border-blue-200',
    [PatientStatus.Discharged]: 'bg-slate-100 text-slate-800 border-slate-200',
  };

  return (
    <div 
      onClick={() => onClick(patient.id)}
      className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden group"
    >
      <div className={`absolute top-0 right-0 px-3 py-1 rounded-bl-lg text-xs font-bold border-l border-b ${statusColor[patient.status]}`}>
        {patient.status}
      </div>

      <div className="flex items-start gap-3 mb-4">
        <div className="bg-blue-50 p-2 rounded-full text-blue-600">
           <User size={24} />
        </div>
        <div>
          <h3 className="font-bold text-slate-800">{patient.name}</h3>
          <p className="text-xs text-slate-500">Bed: {patient.bedNumber} | Age: {patient.age}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-3">
        <div className="text-center p-2 bg-slate-50 rounded-lg">
          <div className="text-xs text-slate-500 flex items-center justify-center gap-1">
            <Heart size={10} /> HR
          </div>
          <div className={`font-mono font-bold ${lastVitals.heartRate > 100 || lastVitals.heartRate < 50 ? 'text-red-600' : 'text-slate-700'}`}>
            {lastVitals.heartRate}
          </div>
        </div>
        <div className="text-center p-2 bg-slate-50 rounded-lg">
          <div className="text-xs text-slate-500">BP</div>
          <div className="font-mono font-bold text-slate-700">
            {lastVitals.bloodPressureSys}/{lastVitals.bloodPressureDia}
          </div>
        </div>
        <div className="text-center p-2 bg-slate-50 rounded-lg">
          <div className="text-xs text-slate-500 flex items-center justify-center gap-1">
            <Activity size={10} /> SpO2
          </div>
          <div className={`font-mono font-bold ${lastVitals.spO2 < 95 ? 'text-amber-600' : 'text-slate-700'}`}>
            {lastVitals.spO2}%
          </div>
        </div>
      </div>
      
      <div className="text-xs text-slate-400 truncate">
        Diagnosis: {patient.diagnosis}
      </div>

      {patient.status === PatientStatus.Critical && (
        <div className="mt-3 flex items-center gap-2 text-red-600 text-xs font-medium animate-pulse">
          <AlertCircle size={14} />
          <span>Immediate Attention Required</span>
        </div>
      )}
    </div>
  );
};
