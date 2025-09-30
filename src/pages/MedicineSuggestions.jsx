import { useState, useEffect, useMemo } from 'react';
import GlassCard from '../components/GlassCard';
import AutoCompleteSearch from '../components/AutoCompleteSearch';
import { Pill, Search, Star, AlertTriangle, CheckCircle, Leaf, TestTube, Clock, Users } from 'lucide-react';
import { MOCK_NAMASTE_CODES, MOCK_MEDICINES } from '../data/mockData';

export default function MedicineSuggestions() {
  const [selectedDiagnosis, setSelectedDiagnosis] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [filters, setFilters] = useState({
    system: 'all', // all, ayurveda, siddha, unani
    type: 'all', // all, herbal, mineral, compound
    availability: 'all' // all, available, prescription
  });
  const [loading, setLoading] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState(null);

  const searchDiagnosis = useMemo(() => (query) => {
    return MOCK_NAMASTE_CODES.filter(code =>
      code.display.toLowerCase().includes(query.toLowerCase()) ||
      code.code.toLowerCase().includes(query.toLowerCase())
    );
  }, []);

  const getSuggestions = (diagnosis) => {
    setLoading(true);
    
    setTimeout(() => {
      // Filter medicines based on diagnosis and current filters
      let filtered = MOCK_MEDICINES.filter(medicine => {
        // Check if medicine is indicated for this diagnosis
        const isIndicated = medicine.indications.some(indication => 
          indication.toLowerCase().includes(diagnosis.display.toLowerCase()) ||
          diagnosis.relatedSymptoms?.some(symptom => 
            indication.toLowerCase().includes(symptom.toLowerCase())
          )
        );

        // Apply filters
        const systemMatch = filters.system === 'all' || medicine.system.toLowerCase().includes(filters.system);
        const typeMatch = filters.type === 'all' || medicine.type.toLowerCase().includes(filters.type);
        const availabilityMatch = filters.availability === 'all' || medicine.availability.toLowerCase().includes(filters.availability);

        return isIndicated && systemMatch && typeMatch && availabilityMatch;
      });

      // Sort by effectiveness score
      filtered.sort((a, b) => b.effectivenessScore - a.effectivenessScore);
      
      setSuggestions(filtered);
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    if (selectedDiagnosis) {
      getSuggestions(selectedDiagnosis);
    }
  }, [selectedDiagnosis, filters]);

  const handleDiagnosisSelect = (diagnosis) => {
    setSelectedDiagnosis(diagnosis);
    setSelectedMedicine(null);
  };

  const getEffectivenessColor = (score) => {
    if (score >= 85) return 'text-green-400';
    if (score >= 70) return 'text-yellow-400';
    return 'text-orange-400';
  };

  const getEffectivenessIcon = (score) => {
    if (score >= 85) return CheckCircle;
    if (score >= 70) return Star;
    return AlertTriangle;
  };

  const getSafetyColor = (level) => {
    switch (level) {
      case 'high': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="pt-20 p-6 min-h-screen">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Medicine Suggestions</h1>
          <p className="text-gray-400">AI-powered traditional medicine recommendations based on diagnosis</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Search and Filters */}
          <div className="xl:col-span-1">
            <GlassCard title="Diagnosis Selection" icon={Search}>
              <div className="space-y-4">
                <AutoCompleteSearch
                  placeholder="Search diagnosis codes..."
                  onSearch={searchDiagnosis}
                  onSelect={handleDiagnosisSelect}
                  renderItem={(code) => (
                    <div className="p-3 hover:bg-white/10 rounded-lg cursor-pointer">
                      <div className="font-medium">{code.display}</div>
                      <div className="text-sm text-gray-400">{code.code} • {code.category}</div>
                    </div>
                  )}
                />

                {selectedDiagnosis && (
                  <div className="p-3 bg-primary-blue/10 border border-primary-blue/30 rounded-lg">
                    <h4 className="font-medium text-primary-blue">{selectedDiagnosis.display}</h4>
                    <p className="text-sm text-gray-400">{selectedDiagnosis.code}</p>
                    {selectedDiagnosis.relatedSymptoms && (
                      <div className="mt-2">
                        <p className="text-xs text-gray-400 mb-1">Symptoms:</p>
                        <div className="flex flex-wrap gap-1">
                          {selectedDiagnosis.relatedSymptoms.slice(0, 3).map((symptom, index) => (
                            <span key={index} className="px-2 py-1 bg-white/10 rounded text-xs">
                              {symptom}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </GlassCard>

            {/* Filters */}
            <div className="mt-6">
              <GlassCard title="Filters" icon={TestTube}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Medical System</label>
                    <select
                      value={filters.system}
                      onChange={(e) => setFilters(prev => ({ ...prev, system: e.target.value }))}
                      className="w-full p-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary-blue/50"
                    >
                      <option value="all">All Systems</option>
                      <option value="ayurveda">Ayurveda</option>
                      <option value="siddha">Siddha</option>
                      <option value="unani">Unani</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Medicine Type</label>
                    <select
                      value={filters.type}
                      onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full p-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary-blue/50"
                    >
                      <option value="all">All Types</option>
                      <option value="herbal">Herbal</option>
                      <option value="mineral">Mineral</option>
                      <option value="compound">Compound</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Availability</label>
                    <select
                      value={filters.availability}
                      onChange={(e) => setFilters(prev => ({ ...prev, availability: e.target.value }))}
                      className="w-full p-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary-blue/50"
                    >
                      <option value="all">All</option>
                      <option value="available">Available</option>
                      <option value="prescription">Prescription Only</option>
                    </select>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Medicine Suggestions */}
          <div className="xl:col-span-2">
            <GlassCard title="Recommended Medicines" icon={Pill}>
              {!selectedDiagnosis ? (
                <div className="text-center py-12">
                  <Search size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-400">Select a diagnosis to get medicine suggestions</p>
                </div>
              ) : loading ? (
                <div className="text-center py-12">
                  <div className="w-8 h-8 border-2 border-primary-blue/30 border-t-primary-blue rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-gray-400">Analyzing traditional medicine formulations...</p>
                </div>
              ) : suggestions.length === 0 ? (
                <div className="text-center py-12">
                  <Pill size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-400">No medicines found for current criteria</p>
                  <button 
                    onClick={() => setFilters({ system: 'all', type: 'all', availability: 'all' })}
                    className="mt-4 px-4 py-2 bg-primary-blue/20 border border-primary-blue/30 rounded-lg text-primary-blue hover:bg-primary-blue/30 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {suggestions.map((medicine) => {
                    const EffectivenessIcon = getEffectivenessIcon(medicine.effectivenessScore);
                    return (
                      <div
                        key={medicine.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          selectedMedicine?.id === medicine.id
                            ? 'bg-primary-blue/10 border-primary-blue/50'
                            : 'bg-white/5 border-white/10 hover:bg-white/10'
                        }`}
                        onClick={() => setSelectedMedicine(medicine)}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-medium flex items-center gap-2">
                              <Leaf size={16} className="text-green-400" />
                              {medicine.name}
                            </h3>
                            <p className="text-sm text-gray-400">{medicine.category} • {medicine.system}</p>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <div className={`flex items-center gap-1 ${getEffectivenessColor(medicine.effectivenessScore)}`}>
                              <EffectivenessIcon size={16} />
                              <span className="text-sm font-medium">{medicine.effectivenessScore}%</span>
                            </div>
                            <span className={`px-2 py-1 rounded text-xs ${getSafetyColor(medicine.safetyProfile)}`}>
                              {medicine.safetyProfile} safety
                            </span>
                          </div>
                        </div>

                        <p className="text-sm text-gray-300 mb-3">{medicine.description}</p>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-400">Dosage:</span>
                            <span className="ml-2">{medicine.dosage}</span>
                          </div>
                          <div>
                            <span className="text-gray-400">Duration:</span>
                            <span className="ml-2">{medicine.duration}</span>
                          </div>
                        </div>

                        <div className="mt-3">
                          <p className="text-xs text-gray-400 mb-1">Primary Indications:</p>
                          <div className="flex flex-wrap gap-1">
                            {medicine.indications.slice(0, 3).map((indication, index) => (
                              <span key={index} className="px-2 py-1 bg-white/10 rounded text-xs">
                                {indication}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </GlassCard>
          </div>

          {/* Medicine Details */}
          <div className="xl:col-span-1">
            {selectedMedicine ? (
              <GlassCard title="Medicine Details" icon={Pill}>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-primary-blue">{selectedMedicine.name}</h3>
                    <p className="text-sm text-gray-400">{selectedMedicine.category}</p>
                  </div>

                  <div className="p-3 bg-white/5 rounded-lg">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-gray-400">System:</span>
                        <div className="font-medium">{selectedMedicine.system}</div>
                      </div>
                      <div>
                        <span className="text-gray-400">Type:</span>
                        <div className="font-medium">{selectedMedicine.type}</div>
                      </div>
                      <div>
                        <span className="text-gray-400">Safety:</span>
                        <div className={`font-medium ${getSafetyColor(selectedMedicine.safetyProfile)}`}>
                          {selectedMedicine.safetyProfile}
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-400">Availability:</span>
                        <div className="font-medium">{selectedMedicine.availability}</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <Clock size={16} />
                      Administration
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-gray-400">Dosage:</span>
                        <div>{selectedMedicine.dosage}</div>
                      </div>
                      <div>
                        <span className="text-gray-400">Duration:</span>
                        <div>{selectedMedicine.duration}</div>
                      </div>
                      <div>
                        <span className="text-gray-400">Route:</span>
                        <div>{selectedMedicine.route}</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">All Indications</h4>
                    <div className="space-y-1">
                      {selectedMedicine.indications.map((indication, index) => (
                        <div key={index} className="text-sm p-2 bg-white/5 rounded">
                          {indication}
                        </div>
                      ))}
                    </div>
                  </div>

                  {selectedMedicine.contraindications && (
                    <div>
                      <h4 className="font-medium mb-2 text-red-400 flex items-center gap-2">
                        <AlertTriangle size={16} />
                        Contraindications
                      </h4>
                      <div className="space-y-1">
                        {selectedMedicine.contraindications.map((contra, index) => (
                          <div key={index} className="text-sm p-2 bg-red-500/10 border border-red-500/30 rounded text-red-300">
                            {contra}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-white/10">
                    <div className="flex items-center gap-2 mb-2">
                      <Users size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-400">Evidence Level</span>
                    </div>
                    <div className="text-sm">
                      <div className="flex justify-between">
                        <span>Clinical Studies:</span>
                        <span className="text-primary-blue">{selectedMedicine.clinicalStudies || 'Limited'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Traditional Use:</span>
                        <span className="text-green-400">Extensive</span>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            ) : (
              <GlassCard title="Medicine Details" icon={Pill}>
                <div className="text-center py-8 text-gray-400">
                  <Pill size={32} className="mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Select a medicine to view details</p>
                </div>
              </GlassCard>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}