import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BedDouble, 
  ClipboardList, 
  Bell, 
  Search, 
  Menu,
  Stethoscope,
  Sparkles,
  ArrowLeft,
  Settings
} from 'lucide-react';
import { INITIAL_PATIENTS, INITIAL_STAFF, INITIAL_BEDS } from './constants';
import { Patient, Staff, Bed, PatientStatus } from './types';
import { PatientCard } from './components/PatientCard';
import { VitalChart } from './components/VitalChart';
import { GeminiAssistant } from './components/GeminiAssistant';
import { generateClinicalInsight } from './services/geminiService';

enum View {
  DASHBOARD,
  PATIENT_DETAIL
}

function App() {
  // State
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [staff, setStaff] = useState<Staff[]>(INITIAL_STAFF);
  const [beds, setBeds] = useState<Bed[]>(INITIAL_BEDS);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [generatingInsight, setGeneratingInsight] = useState(false);

  // Computed
  const selectedPatient = patients.find(p => p.id === selectedPatientId);
  const criticalCount = patients.filter(p => p.status === PatientStatus.Critical).length;
  const occupiedBeds = beds.filter(b => b.isOccupied).length;
  const totalBeds = beds.length;
  const staffOnDuty = staff.filter(s => s.status === 'On Duty').length;

  // Effects
  useEffect(() => {
    // Simulate real-time updates for vitals
    const interval = setInterval(() => {
      setPatients(prevPatients => prevPatients.map(patient => {
        // Only update active patients occasionally to keep UI stable but alive
        if (Math.random() > 0.7) return patient;
        
        const lastVital = patient.vitalsHistory[patient.vitalsHistory.length - 1];
        const newVital = {
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          heartRate: Math.max(40, Math.min(180, lastVital.heartRate + (Math.random() * 6 - 3))),
          bloodPressureSys: Math.max(80, Math.min(200, lastVital.bloodPressureSys + (Math.random() * 6 - 3))),
          bloodPressureDia: Math.max(40, Math.min(120, lastVital.bloodPressureDia + (Math.random() * 4 - 2))),
          spO2: Math.max(80, Math.min(100, lastVital.spO2 + (Math.random() * 2 - 1))),
          respRate: Math.max(8, Math.min(40, lastVital.respRate + (Math.random() * 2 - 1)))
        };
        
        // Keep history length constant
        const newHistory = [...patient.vitalsHistory.slice(1), newVital];
        
        return {
          ...patient,
          vitalsHistory: newHistory
        };
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Handlers
  const handlePatientClick = (id: string) => {
    setSelectedPatientId(id);
    setCurrentView(View.PATIENT_DETAIL);
    setAiInsight(null); // Reset insight when changing patient
  };

  const handleBackToDashboard = () => {
    setSelectedPatientId(null);
    setCurrentView(View.DASHBOARD);
  };

  const handleGenerateInsight = async () => {
    if (!selectedPatient) return;
    setGeneratingInsight(true);
    const insight = await generateClinicalInsight(selectedPatient);
    setAiInsight(insight);
    setGeneratingInsight(false);
  };

  return (
    <div className="flex h-screen bg-slate-100 font-sans">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 bg-slate-900 text-slate-300 flex flex-col transition-all duration-300 flex-shrink-0 z-20">
        <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-800">
          <ActivityIcon className="text-blue-500 w-8 h-8" />
          <span className="hidden lg:block ml-3 font-bold text-white tracking-wide">NeuroPulse</span>
        </div>

        <nav className="flex-1 py-6 space-y-2 px-3">
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={currentView === View.DASHBOARD} 
            onClick={handleBackToDashboard}
          />
          <NavItem 
            icon={<Users size={20} />} 
            label="Patients" 
            active={currentView === View.PATIENT_DETAIL} 
          />
          <NavItem icon={<BedDouble size={20} />} label="Bed Management" />
          <NavItem icon={<Stethoscope size={20} />} label="Staff Roster" />
          <NavItem icon={<ClipboardList size={20} />} label="Reports" />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={() => setIsAiAssistantOpen(true)}
            className="w-full flex items-center justify-center lg:justify-start gap-3 bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-lg transition-colors"
          >
            <Sparkles size={20} />
            <span className="hidden lg:inline font-medium">AI Assistant</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-4 text-slate-500">
             {currentView === View.PATIENT_DETAIL && (
               <button onClick={handleBackToDashboard} className="hover:bg-slate-100 p-2 rounded-full transition-colors">
                 <ArrowLeft size={20} />
               </button>
             )}
             <h1 className="text-xl font-semibold text-slate-800">
               {currentView === View.DASHBOARD ? 'ICU Overview' : selectedPatient?.name || 'Patient Details'}
             </h1>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="relative hidden md:block">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
               <input 
                 type="text" 
                 placeholder="Search patients..." 
                 className="pl-10 pr-4 py-2 bg-slate-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
               />
             </div>
             <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full">
               <Bell size={20} />
               {criticalCount > 0 && (
                 <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
               )}
             </button>
             <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
               JD
             </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
          
          {currentView === View.DASHBOARD ? (
             <div className="space-y-6">
               {/* Stats Row */}
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                 <StatCard 
                    title="Critical Patients" 
                    value={criticalCount} 
                    total={patients.length} 
                    icon={<ActivityIcon className="text-red-500" />} 
                    trend="+2 from yesterday"
                    trendUp={true}
                 />
                 <StatCard 
                    title="Bed Occupancy" 
                    value={occupiedBeds} 
                    total={totalBeds} 
                    icon={<BedDouble className="text-blue-500" />} 
                    unit={`/ ${totalBeds}`}
                 />
                 <StatCard 
                    title="Staff On Duty" 
                    value={staffOnDuty} 
                    icon={<Stethoscope className="text-emerald-500" />} 
                    unit="Active"
                 />
                 <StatCard 
                    title="Pending Admissions" 
                    value={2} 
                    icon={<ClipboardList className="text-amber-500" />} 
                 />
               </div>

               {/* Patient Grid */}
               <div>
                 <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-800">Active Monitoring</h2>
                    <div className="flex gap-2 text-sm">
                      <span className="flex items-center gap-1 text-slate-500"><span className="w-2 h-2 rounded-full bg-red-500"></span> Critical</span>
                      <span className="flex items-center gap-1 text-slate-500"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Stable</span>
                    </div>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {patients.map(p => (
                      <PatientCard key={p.id} patient={p} onClick={handlePatientClick} />
                    ))}
                 </div>
               </div>
             </div>
          ) : (
             // Patient Detail View
             selectedPatient && (
               <div className="max-w-7xl mx-auto space-y-6">
                 {/* Top Info Bar */}
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-bold text-slate-800">{selectedPatient.name}</h2>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                          selectedPatient.status === PatientStatus.Critical ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          {selectedPatient.status}
                        </span>
                      </div>
                      <div className="flex gap-4 mt-2 text-sm text-slate-500">
                        <span>ID: {selectedPatient.id}</span>
                        <span>Age: {selectedPatient.age}</span>
                        <span>Gender: {selectedPatient.gender}</span>
                        <span>Bed: {selectedPatient.bedNumber}</span>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button 
                        onClick={handleGenerateInsight}
                        disabled={generatingInsight}
                        className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg hover:bg-indigo-100 transition-colors border border-indigo-200"
                      >
                         {generatingInsight ? <div className="animate-spin w-4 h-4 border-2 border-indigo-700 border-t-transparent rounded-full"></div> : <Sparkles size={18} />}
                         AI Clinical Analysis
                      </button>
                      <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                         <Settings size={18} /> Actions
                      </button>
                    </div>
                 </div>

                 {/* AI Insight Section (Conditional) */}
                 {aiInsight && (
                   <div className="bg-gradient-to-r from-indigo-50 to-white p-6 rounded-xl border border-indigo-100 shadow-sm animate-in fade-in slide-in-from-top-4">
                      <div className="flex items-start gap-4">
                        <div className="bg-white p-2 rounded-lg shadow-sm text-indigo-600">
                          <Sparkles size={24} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-indigo-900 mb-2">Gemini Clinical Insight</h3>
                          <div className="prose prose-sm max-w-none text-slate-700 whitespace-pre-line">
                            {aiInsight}
                          </div>
                          <div className="mt-4 text-xs text-slate-400">
                            Generated based on latest vitals and notes. Please verify with clinical assessment.
                          </div>
                        </div>
                        <button onClick={() => setAiInsight(null)} className="text-slate-400 hover:text-slate-600">
                          <ArrowLeft size={18} className="rotate-45" /> {/* Close icon visual hack */}
                        </button>
                      </div>
                   </div>
                 )}

                 {/* Vitals Charts */}
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <VitalChart data={selectedPatient.vitalsHistory} type="HR" />
                    <VitalChart data={selectedPatient.vitalsHistory} type="BP" />
                 </div>
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <VitalChart data={selectedPatient.vitalsHistory} type="SpO2" />
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                       <h3 className="font-bold text-slate-700 mb-4">Clinical Notes</h3>
                       <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100 text-sm text-slate-800 h-48 overflow-y-auto">
                          <p className="font-semibold mb-2">{new Date().toLocaleDateString()} - Current Status</p>
                          <p>{selectedPatient.notes}</p>
                          <div className="my-4 border-t border-yellow-200"></div>
                          <p className="font-semibold mb-2">Diagnosis</p>
                          <p>{selectedPatient.diagnosis}</p>
                          <div className="my-4 border-t border-yellow-200"></div>
                          <p className="font-semibold mb-2">Allergies</p>
                          <div className="flex gap-2">
                            {selectedPatient.allergies.length > 0 ? (
                                selectedPatient.allergies.map(a => (
                                  <span key={a} className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-bold">{a}</span>
                                ))
                            ) : "None"}
                          </div>
                       </div>
                    </div>
                 </div>
               </div>
             )
          )}
        </div>
      </main>

      {/* AI Assistant Drawer */}
      <GeminiAssistant 
        isOpen={isAiAssistantOpen} 
        onClose={() => setIsAiAssistantOpen(false)} 
        context={selectedPatient ? `Focus: Patient ${selectedPatient.name}, ${selectedPatient.age}y/o, ${selectedPatient.diagnosis}.` : undefined}
      />
    </div>
  );
}

// Subcomponents for App (to keep file count low while maintaining structure)

const NavItem = ({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-center lg:justify-start gap-4 px-3 lg:px-4 py-3 rounded-lg transition-colors ${
      active ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    {icon}
    <span className="hidden lg:inline text-sm font-medium">{label}</span>
  </button>
);

const StatCard = ({ title, value, total, icon, unit, trend, trendUp }: any) => (
  <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
    <div className="flex justify-between items-start mb-2">
      <div className="p-2 bg-slate-50 rounded-lg">{icon}</div>
      {trend && (
        <span className={`text-xs font-medium ${trendUp ? 'text-red-500' : 'text-emerald-500'}`}>
          {trend}
        </span>
      )}
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <div className="mt-1 flex items-baseline gap-1">
      <span className="text-2xl font-bold text-slate-800">{value}</span>
      {unit && <span className="text-slate-400 text-sm">{unit}</span>}
    </div>
    {total && (
      <div className="w-full bg-slate-100 h-1.5 mt-3 rounded-full overflow-hidden">
        <div 
          className={`h-full rounded-full ${title.includes('Critical') ? 'bg-red-500' : 'bg-blue-500'}`} 
          style={{ width: `${(value / total) * 100}%` }}
        ></div>
      </div>
    )}
  </div>
);

// Custom Icons
const ActivityIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
);

export default App;
