import { useState, useEffect, useMemo } from 'react';
import GlassCard from '../components/GlassCard';
import AutoCompleteSearch from '../components/AutoCompleteSearch';
import { ArrowLeftRight, ArrowRight, Copy, Eye, Star, Zap, RefreshCw, CheckCircle, AlertTriangle } from 'lucide-react';
import { MOCK_NAMASTE_CODES, MOCK_ICD11_CODES } from '../data/mockData';

export default function Translation() {
  const [sourceCode, setSourceCode] = useState(null);
  const [targetMappings, setTargetMappings] = useState([]);
  const [translationDirection, setTranslationDirection] = useState('namaste-to-icd');
  const [isTranslating, setIsTranslating] = useState(false);
  const [copiedCode, setCopiedCode] = useState(null);
  const [translationHistory, setTranslationHistory] = useState([]);

  const allCodes = useMemo(() => [...MOCK_NAMASTE_CODES, ...MOCK_ICD11_CODES], []);

  const getSourceCodes = () => {
    if (translationDirection === 'namaste-to-icd') {
      return MOCK_NAMASTE_CODES;
    } else {
      return MOCK_ICD11_CODES;
    }
  };

  const searchSourceCodes = useMemo(() => (query) => {
    const sourceCodes = getSourceCodes();
    return sourceCodes.filter(code =>
      code.display.toLowerCase().includes(query.toLowerCase()) ||
      code.code.toLowerCase().includes(query.toLowerCase()) ||
      (code.description && code.description.toLowerCase().includes(query.toLowerCase()))
    );
  }, [translationDirection]);

  const handleTranslate = (code) => {
    setSourceCode(code);
    setIsTranslating(true);

    // Simulate translation delay
    setTimeout(() => {
      let mappings = [];
      
      if (translationDirection === 'namaste-to-icd') {
        // NAMASTE to ICD-11 translation
        if (code.mappings) {
          mappings = code.mappings.map(mapping => {
            const targetCode = MOCK_ICD11_CODES.find(icd => icd.code === mapping.code);
            return {
              ...mapping,
              sourceCode: code,
              targetCode: targetCode || mapping
            };
          });
        }
      } else {
        // ICD-11 to NAMASTE translation
        if (code.reverseMappings) {
          mappings = code.reverseMappings.map(namasteeCodeId => {
            const namasteCode = MOCK_NAMASTE_CODES.find(nc => nc.code === namasteeCodeId);
            return {
              code: namasteCode?.code,
              display: namasteCode?.display,
              system: namasteCode?.system,
              confidence: 85 + Math.floor(Math.random() * 15), // Random confidence
              sourceCode: code,
              targetCode: namasteCode
            };
          }).filter(Boolean);
        }
      }

      setTargetMappings(mappings);
      setIsTranslating(false);

      // Add to history
      setTranslationHistory(prev => [{
        id: Date.now(),
        source: code,
        targets: mappings,
        direction: translationDirection,
        timestamp: new Date()
      }, ...prev.slice(0, 4)]);
    }, 1500);
  };

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-green-400';
    if (confidence >= 75) return 'text-yellow-400';
    return 'text-orange-400';
  };

  const getConfidenceIcon = (confidence) => {
    if (confidence >= 90) return CheckCircle;
    if (confidence >= 75) return AlertTriangle;
    return AlertTriangle;
  };

  const switchDirection = () => {
    setTranslationDirection(prev => 
      prev === 'namaste-to-icd' ? 'icd-to-namaste' : 'namaste-to-icd'
    );
    setSourceCode(null);
    setTargetMappings([]);
  };

  return (
    <div className="pt-20 p-6 min-h-screen">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Code Translation</h1>
          <p className="text-gray-400">Translate between NAMASTE and ICD-11 code systems</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Translation Panel */}
          <div className="xl:col-span-3">
            <GlassCard title="Translation Engine" icon={ArrowLeftRight}>
              <div className="space-y-6">
                {/* Direction Selector */}
                <div className="flex items-center justify-center">
                  <div className="flex items-center gap-4 p-2 bg-white/5 rounded-lg">
                    <span className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      translationDirection === 'namaste-to-icd' 
                        ? 'bg-primary-blue text-white' 
                        : 'text-gray-400'
                    }`}>
                      NAMASTE
                    </span>
                    
                    <button
                      onClick={switchDirection}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                      <ArrowLeftRight size={20} className="text-gray-400" />
                    </button>
                    
                    <span className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      translationDirection === 'icd-to-namaste' 
                        ? 'bg-primary-blue text-white' 
                        : 'text-gray-400'
                    }`}>
                      ICD-11
                    </span>
                  </div>
                </div>

                {/* Source Code Selection */}
                <div>
                  <label className="block text-sm font-medium mb-3">
                    Select {translationDirection === 'namaste-to-icd' ? 'NAMASTE' : 'ICD-11'} Code
                  </label>
                  
                  {!sourceCode ? (
                    <AutoCompleteSearch
                      placeholder={`Search ${translationDirection === 'namaste-to-icd' ? 'NAMASTE' : 'ICD-11'} codes...`}
                      onSearch={searchSourceCodes}
                      onSelect={handleTranslate}
                      renderItem={(code) => (
                        <div className="p-3 hover:bg-white/10 rounded-lg cursor-pointer">
                          <div className="font-medium">{code.display}</div>
                          <div className="text-sm text-gray-400">{code.code} • {code.system}</div>
                          <div className="text-xs text-gray-500 mt-1">{code.description}</div>
                        </div>
                      )}
                    />
                  ) : (
                    <div className="p-4 bg-primary-blue/10 border border-primary-blue/30 rounded-lg">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-medium text-primary-blue">{sourceCode.display}</h3>
                          <p className="text-sm text-gray-400">{sourceCode.code} • {sourceCode.system}</p>
                          <p className="text-sm text-gray-300 mt-1">{sourceCode.description}</p>
                        </div>
                        <button
                          onClick={() => {
                            setSourceCode(null);
                            setTargetMappings([]);
                          }}
                          className="text-gray-400 hover:text-white"
                        >
                          ×
                        </button>
                      </div>
                      
                      {sourceCode.relatedSymptoms && (
                        <div className="mt-3">
                          <p className="text-xs text-gray-400 mb-2">Related Symptoms:</p>
                          <div className="flex flex-wrap gap-2">
                            {sourceCode.relatedSymptoms.map((symptom, index) => (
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

                {/* Translation Results */}
                {isTranslating && (
                  <div className="text-center py-8">
                    <div className="w-8 h-8 border-2 border-primary-blue/30 border-t-primary-blue rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-400">Translating code mapping...</p>
                  </div>
                )}

                {targetMappings.length > 0 && !isTranslating && (
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <ArrowRight size={20} className="text-primary-blue" />
                      <h3 className="font-medium">
                        {translationDirection === 'namaste-to-icd' ? 'ICD-11' : 'NAMASTE'} Mappings
                      </h3>
                    </div>
                    
                    <div className="space-y-3">
                      {targetMappings.map((mapping, index) => {
                        const ConfidenceIcon = getConfidenceIcon(mapping.confidence);
                        return (
                          <div key={index} className="p-4 bg-white/5 border border-white/10 rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                              <div className="flex-1">
                                <h4 className="font-medium">{mapping.display}</h4>
                                <p className="text-sm text-gray-400">{mapping.code} • {mapping.system}</p>
                                {mapping.targetCode?.description && (
                                  <p className="text-sm text-gray-300 mt-1">{mapping.targetCode.description}</p>
                                )}
                              </div>
                              
                              <div className="flex items-center gap-2 ml-4">
                                <div className={`flex items-center gap-1 ${getConfidenceColor(mapping.confidence)}`}>
                                  <ConfidenceIcon size={16} />
                                  <span className="text-sm font-medium">{mapping.confidence}%</span>
                                </div>
                                
                                <button
                                  onClick={() => copyToClipboard(mapping.code)}
                                  className="p-2 hover:bg-white/10 rounded transition-colors"
                                >
                                  {copiedCode === mapping.code ? (
                                    <CheckCircle size={16} className="text-green-400" />
                                  ) : (
                                    <Copy size={16} className="text-gray-400" />
                                  )}
                                </button>
                              </div>
                            </div>
                            
                            <div className="flex items-center justify-between text-xs text-gray-400">
                              <span>Mapping Confidence: {mapping.confidence >= 90 ? 'High' : mapping.confidence >= 75 ? 'Medium' : 'Low'}</span>
                              <span>System: {mapping.system}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </GlassCard>
          </div>

          {/* Translation History */}
          <div className="xl:col-span-1">
            <GlassCard title="Translation History" icon={RefreshCw}>
              <div className="space-y-3">
                {translationHistory.length === 0 ? (
                  <div className="text-center py-8 text-gray-400">
                    <RefreshCw size={32} className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No translations yet</p>
                  </div>
                ) : (
                  translationHistory.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 bg-white/5 border border-white/10 rounded-lg cursor-pointer 
                               hover:bg-white/10 transition-colors"
                      onClick={() => {
                        setSourceCode(item.source);
                        setTargetMappings(item.targets);
                        setTranslationDirection(item.direction);
                      }}
                    >
                      <div className="text-sm font-medium truncate">{item.source.display}</div>
                      <div className="text-xs text-gray-400 mt-1">
                        {item.direction === 'namaste-to-icd' ? 'NAMASTE → ICD-11' : 'ICD-11 → NAMASTE'}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {item.targets.length} mapping{item.targets.length !== 1 ? 's' : ''}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </GlassCard>

            {/* Quick Actions */}
            <div className="mt-6">
              <GlassCard title="Quick Actions" icon={Zap}>
                <div className="space-y-3">
                  <button className="w-full p-3 bg-primary-blue/20 border border-primary-blue/30 rounded-lg 
                                   text-primary-blue hover:bg-primary-blue/30 transition-colors text-sm">
                    Batch Translation
                  </button>
                  <button className="w-full p-3 bg-white/5 border border-white/10 rounded-lg 
                                   hover:bg-white/10 transition-colors text-sm">
                    Export Mappings
                  </button>
                  <button className="w-full p-3 bg-white/5 border border-white/10 rounded-lg 
                                   hover:bg-white/10 transition-colors text-sm">
                    Validation Report
                  </button>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}