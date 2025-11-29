import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { VitalRecord } from '../types';

interface VitalChartProps {
  data: VitalRecord[];
  type: 'HR' | 'BP' | 'SpO2';
}

export const VitalChart: React.FC<VitalChartProps> = ({ data, type }) => {
  return (
    <div className="h-64 w-full bg-white p-4 rounded-lg shadow-sm border border-slate-100">
      <h3 className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wide">
        {type === 'HR' && 'Heart Rate Trends (bpm)'}
        {type === 'BP' && 'Blood Pressure (mmHg)'}
        {type === 'SpO2' && 'SpO2 Saturation (%)'}
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis 
            dataKey="timestamp" 
            tick={{fontSize: 10, fill: '#64748b'}} 
            interval={4}
          />
          <YAxis 
            domain={type === 'SpO2' ? [80, 100] : ['auto', 'auto']} 
            tick={{fontSize: 10, fill: '#64748b'}} 
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '4px', fontSize: '12px' }}
          />
          <Legend wrapperStyle={{fontSize: '12px'}}/>
          
          {type === 'HR' && (
            <Line type="monotone" dataKey="heartRate" stroke="#ef4444" strokeWidth={2} dot={false} name="Heart Rate" />
          )}
          
          {type === 'BP' && (
            <>
              <Line type="monotone" dataKey="bloodPressureSys" stroke="#3b82f6" strokeWidth={2} dot={false} name="Systolic" />
              <Line type="monotone" dataKey="bloodPressureDia" stroke="#60a5fa" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Diastolic" />
            </>
          )}

          {type === 'SpO2' && (
             <Line type="monotone" dataKey="spO2" stroke="#10b981" strokeWidth={2} dot={false} name="SpO2" />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
