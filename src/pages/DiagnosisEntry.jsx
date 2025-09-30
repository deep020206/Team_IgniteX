import { useState, useEffect, useMemo } from 'react';
import GlassCard from '../components/GlassCard';
import AutoCompleteSearch from '../components/AutoCompleteSearch';
import { FileText, User, Calendar, Save, Plus, X, AlertCircle, CheckCircle, Search, Star } from 'lucide-react';
import { MOCK_NAMASTE_CODES, MOCK_ICD11_CODES, MOCK_PATIENTS } from '../data/mockData';

export default function DiagnosisEntry() {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [primaryDiagnosis, setPrimaryDiagnosis] = useState(null);
  const [secondaryDiagnoses, setSecondaryDiagnoses] = useState([]);
  const [symptoms, setSymptoms] = useState('');
  const [notes, setNotes] = useState('');
  const [severity, setSeverity] = useState('moderate');
  const [saveStatus, setSaveStatus] = useState(null);
  const [showPatientSearch, setShowPatientSearch] = useState(false);

  const allCodes = useMemo(() => [...MOCK_NAMASTE_CODES, ...MOCK_ICD11_CODES], []);

  const searchCodes = useMemo(() => (query) => {
    return allCodes.filter(code =>
      code.display.toLowerCase().includes(query.toLowerCase()) ||
      code.code.toLowerCase().includes(query.toLowerCase())
    );
  }, [allCodes]);

  const searchPatients = useMemo(() => (query) => {
    return MOCK_PATIENTS.filter(patient =>
      patient.name.toLowerCase().includes(query.toLowerCase()) ||
      patient.abhaId.includes(query) ||
      patient.phone.includes(query)
    );
  }, []);

  const handleSaveDiagnosis = () => {
    if (!selectedPatient || !primaryDiagnosis) {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(null), 3000);
      return;
    }

    // Simulate save
    setSaveStatus('saving');
    setTimeout(() => {
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
      // Clear form
      setPrimaryDiagnosis(null);
      setSecondaryDiagnoses([]);
      setSymptoms('');
      setNotes('');
    }, 1500);
  };

  const addSecondaryDiagnosis = (diagnosis) => {
    if (!secondaryDiagnoses.find(d => d.id === diagnosis.id)) {
      setSecondaryDiagnoses([...secondaryDiagnoses, diagnosis]);
    }
  };

  const removeSecondaryDiagnosis = (id) => {
    setSecondaryDiagnoses(secondaryDiagnoses.filter(d => d.id !== id));
  };

  return (
    <div className="pt-20 p-6 min-h-screen">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Diagnosis Entry</h1>
          <p className="text-gray-400">Record patient diagnoses with dual-coding support</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          {/* Patient Selection */}
          <div className="lg:col-span-2">
            <GlassCard title="Patient Selection" icon={User}>
              <div className="space-y-4 min-h-[500px]">
                {!selectedPatient ? (
                  <div>
                    <button
                      onClick={() => setShowPatientSearch(!showPatientSearch)}
                      className="w-full py-3 px-4 bg-primary-blue/20 border border-primary-blue/30 rounded-lg 
                                 text-primary-blue hover:bg-primary-blue/30 transition-colors flex items-center justify-center gap-2"
                    >
                      <Search size={20} />
                      Search Patient
                    </button>
                    
                    {showPatientSearch && (
                      <div className="mt-4">
                        <AutoCompleteSearch
                          placeholder="Search by name, ABHA ID, or phone..."
                          onSearch={searchPatients}
                          onSelect={(patient) => {
                            setSelectedPatient(patient);
                            setShowPatientSearch(false);
                          }}
                          renderItem={(patient) => (
                            <div className="p-3 hover:bg-white/10 rounded-lg cursor-pointer">
                              <div className="font-medium">{patient.name}</div>
                              <div className="text-sm text-gray-400">ABHA: {patient.abhaId}</div>
                              <div className="text-sm text-gray-400">{patient.phone}</div>
                            </div>
                          )}
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4 bg-white/5 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium">{selectedPatient.name}</h3>
                      <button
                        onClick={() => setSelectedPatient(null)}
                        className="text-gray-400 hover:text-white"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <div className="text-sm text-gray-400 space-y-1">
                      <div>Age: {selectedPatient.age} • {selectedPatient.gender}</div>
                      <div>ABHA: {selectedPatient.abhaId}</div>
                      <div>Phone: {selectedPatient.phone}</div>
                    </div>
                  </div>
                )}

                {/* Recent Visits */}
                {selectedPatient && (
                  <div className="mt-6">
                    <h4 className="font-medium mb-3 text-gray-300">Recent Visits</h4>
                    <div className="space-y-2">
                      <div className="p-3 bg-white/5 rounded-lg text-sm">
                        <div className="flex justify-between">
                          <span>Last Visit</span>
                          <span className="text-gray-400">2 days ago</span>
                        </div>
                        <div className="text-gray-400 mt-1">Vata Dosha Imbalance</div>
                      </div>
                      <div className="p-3 bg-white/5 rounded-lg text-sm">
                        <div className="flex justify-between">
                          <span>Previous Visit</span>
                          <span className="text-gray-400">1 week ago</span>
                        </div>
                        <div className="text-gray-400 mt-1">Routine Checkup</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Patient Statistics */}
                {selectedPatient && (
                  <div className="mt-6">
                    <h4 className="font-medium mb-3 text-gray-300">Patient Overview</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-white/5 rounded-lg text-center">
                        <div className="text-lg font-semibold text-primary-blue">12</div>
                        <div className="text-xs text-gray-400">Total Visits</div>
                      </div>
                      <div className="p-3 bg-white/5 rounded-lg text-center">
                        <div className="text-lg font-semibold text-green-400">8</div>
                        <div className="text-xs text-gray-400">Resolved</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </GlassCard>
          </div>

          {/* Diagnosis Form */}
          <div className="lg:col-span-3">
            <GlassCard title="Diagnosis Information" icon={FileText}>
              <div className="space-y-6 min-h-[500px]">
                {/* Primary Diagnosis */}
                <div>
                  <label className="block text-sm font-medium mb-3 text-white">Primary Diagnosis *</label>
                  {!primaryDiagnosis ? (
                    <AutoCompleteSearch
                      placeholder="Search NAMASTE or ICD-11 codes..."
                      onSearch={searchCodes}
                      onSelect={setPrimaryDiagnosis}
                      renderItem={(code) => (
                        <div className="p-3 hover:bg-white/10 rounded-lg cursor-pointer">
                          <div className="font-medium text-white">{code.display}</div>
                          <div className="text-sm text-gray-300">{code.code} • {code.system}</div>
                          <div className="text-xs text-gray-400 mt-1">{code.description}</div>
                        </div>
                      )}
                    />
                  ) : (
                    <div className="p-4 bg-primary-blue/20 border border-primary-blue/50 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-medium text-primary-blue">{primaryDiagnosis.display}</div>
                          <div className="text-sm text-gray-300">{primaryDiagnosis.code} • {primaryDiagnosis.system}</div>
                          <div className="text-sm text-gray-200 mt-1">{primaryDiagnosis.description}</div>
                        </div>
                        <button
                          onClick={() => setPrimaryDiagnosis(null)}
                          className="text-gray-300 hover:text-white"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Secondary Diagnoses */}
                <div>
                  <label className="block text-sm font-medium mb-3 text-white">Secondary Diagnoses</label>
                  <div className="space-y-3">
                    {secondaryDiagnoses.map((diagnosis) => (
                      <div key={diagnosis.id} className="p-3 bg-white/10 border border-white/20 rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="font-medium text-white">{diagnosis.display}</div>
                            <div className="text-sm text-gray-300">{diagnosis.code} • {diagnosis.system}</div>
                          </div>
                          <button
                            onClick={() => removeSecondaryDiagnosis(diagnosis.id)}
                            className="text-gray-300 hover:text-red-400"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                    
                    <AutoCompleteSearch
                      placeholder="Add secondary diagnosis..."
                      onSearch={searchCodes}
                      onSelect={addSecondaryDiagnosis}
                      renderItem={(code) => (
                        <div className="p-3 hover:bg-white/10 rounded-lg cursor-pointer">
                          <div className="font-medium text-white">{code.display}</div>
                          <div className="text-sm text-gray-300">{code.code} • {code.system}</div>
                        </div>
                      )}
                    />
                  </div>
                </div>

                {/* Severity */}
                <div>
                  <label className="block text-sm font-medium mb-3 text-white">Severity</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['mild', 'moderate', 'severe'].map((level) => (
                      <button
                        key={level}
                        onClick={() => setSeverity(level)}
                        className={`py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
                          severity === level
                            ? 'bg-primary-blue text-white border border-primary-blue'
                            : 'bg-white/10 border border-white/30 text-white hover:bg-white/20 hover:border-white/50'
                        }`}
                      >
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Symptoms */}
                <div>
                  <label className="block text-sm font-medium mb-3 text-white">Symptoms</label>
                  <textarea
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="Describe observed symptoms..."
                    className="w-full p-4 bg-white/10 border border-white/30 rounded-lg 
                             placeholder-gray-400 text-white focus:outline-none focus:border-primary-blue/70 
                             focus:bg-white/15 h-24 resize-none"
                  />
                </div>

                {/* Clinical Notes */}
                <div>
                  <label className="block text-sm font-medium mb-3 text-white">Clinical Notes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Additional clinical observations, treatment recommendations..."
                    className="w-full p-4 bg-white/10 border border-white/30 rounded-lg 
                             placeholder-gray-400 text-white focus:outline-none focus:border-primary-blue/70 
                             focus:bg-white/15 h-32 resize-none"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-6">
                  <button
                    onClick={handleSaveDiagnosis}
                    disabled={saveStatus === 'saving'}
                    className="flex-1 bg-primary-blue hover:bg-primary-blue/80 disabled:bg-primary-blue/50 
                             text-white py-3 px-6 rounded-lg font-medium transition-colors 
                             flex items-center justify-center gap-2 border border-primary-blue/50"
                  >
                    {saveStatus === 'saving' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save size={20} />
                        Save Diagnosis
                      </>
                    )}
                  </button>
                  
                  <button className="px-6 py-3 bg-white/10 border border-white/30 rounded-lg 
                                   hover:bg-white/20 transition-colors text-white">
                    Save as Draft
                  </button>
                </div>

                {/* Status Messages */}
                {saveStatus === 'success' && (
                  <div className="flex items-center gap-2 p-4 bg-green-500/30 border border-green-500/50 rounded-lg text-green-300">
                    <CheckCircle size={20} />
                    Diagnosis saved successfully!
                  </div>
                )}

                {saveStatus === 'error' && (
                  <div className="flex items-center gap-2 p-4 bg-red-500/30 border border-red-500/50 rounded-lg text-red-300">
                    <AlertCircle size={20} />
                    Please select a patient and primary diagnosis
                  </div>
                )}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}