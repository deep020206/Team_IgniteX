import { useState, useEffect } from 'react';
import GlassCard from '../components/GlassCard';
import { Package, Upload, Download, Eye, CheckCircle, AlertTriangle, X, FileText, Calendar, Users, Database, Zap, RefreshCw } from 'lucide-react';
import { MOCK_FHIR_BUNDLES } from '../data/mockData';

export default function FHIRBundles() {
  const [bundles, setBundles] = useState([]);
  const [selectedBundle, setSelectedBundle] = useState(null);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [validationResults, setValidationResults] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  useEffect(() => {
    setBundles(MOCK_FHIR_BUNDLES);
  }, []);

  const handleFileUpload = (file) => {
    setUploadStatus('uploading');
    
    // Simulate file upload and validation
    setTimeout(() => {
      const newBundle = {
        id: `BUNDLE_${Date.now()}`,
        uploadDate: new Date().toISOString(),
        fileName: file.name,
        fileSize: `${(file.size / 1024).toFixed(1)} KB`,
        patientCount: Math.floor(Math.random() * 10) + 1,
        status: Math.random() > 0.3 ? "Valid" : "Invalid",
        resourceType: "Bundle",
        type: "transaction",
        validationScore: Math.floor(Math.random() * 20) + 80,
        entry: []
      };

      setBundles(prev => [newBundle, ...prev]);
      setUploadStatus('success');
      setShowUploadModal(false);
      
      setTimeout(() => setUploadStatus(null), 3000);
    }, 2000);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    const jsonFile = files.find(file => file.type === 'application/json' || file.name.endsWith('.json'));
    
    if (jsonFile) {
      handleFileUpload(jsonFile);
    }
  };

  const validateBundle = (bundle) => {
    setValidationResults('validating');
    
    setTimeout(() => {
      const results = {
        isValid: bundle.status === 'Valid',
        score: bundle.validationScore || Math.floor(Math.random() * 20) + 80,
        issues: bundle.status === 'Valid' ? [] : [
          { severity: 'error', message: 'Missing required Patient.identifier' },
          { severity: 'warning', message: 'Recommended Observation.category not provided' }
        ],
        summary: {
          totalResources: bundle.patientCount * 3,
          validResources: bundle.status === 'Valid' ? bundle.patientCount * 3 : bundle.patientCount * 2,
          errors: bundle.status === 'Valid' ? 0 : 2,
          warnings: bundle.status === 'Valid' ? 0 : 1
        }
      };
      
      setValidationResults(results);
    }, 1500);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Valid': return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'Invalid': return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'Processing': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Valid': return CheckCircle;
      case 'Invalid': return AlertTriangle;
      case 'Processing': return RefreshCw;
      default: return Package;
    }
  };

  return (
    <div className="pt-20 p-6 min-h-screen">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">FHIR Bundle Management</h1>
            <p className="text-gray-400">Upload, validate, and manage FHIR bundle resources</p>
          </div>
          
          <button
            onClick={() => setShowUploadModal(true)}
            className="bg-primary-blue hover:bg-primary-blue/80 text-white px-6 py-3 rounded-lg 
                     font-medium transition-colors flex items-center gap-2"
          >
            <Upload size={20} />
            Upload Bundle
          </button>
        </div>

        {/* Upload Status */}
        {uploadStatus && (
          <div className={`mb-6 p-4 rounded-lg border ${
            uploadStatus === 'success' ? 'bg-green-500/20 border-green-500/30 text-green-400' :
            uploadStatus === 'uploading' ? 'bg-blue-500/20 border-blue-500/30 text-blue-400' :
            'bg-red-500/20 border-red-500/30 text-red-400'
          }`}>
            <div className="flex items-center gap-3">
              {uploadStatus === 'uploading' && (
                <div className="w-5 h-5 border-2 border-blue-400/30 border-t-blue-400 rounded-full animate-spin" />
              )}
              {uploadStatus === 'success' && <CheckCircle size={20} />}
              <span>
                {uploadStatus === 'uploading' ? 'Uploading and validating bundle...' :
                 uploadStatus === 'success' ? 'Bundle uploaded and validated successfully!' :
                 'Upload failed. Please try again.'}
              </span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Bundle List */}
          <div className="xl:col-span-2">
            <GlassCard title="FHIR Bundles" icon={Package}>
              {bundles.length === 0 ? (
                <div className="text-center py-12">
                  <Package size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-400 mb-4">No FHIR bundles uploaded yet</p>
                  <button
                    onClick={() => setShowUploadModal(true)}
                    className="bg-primary-blue/20 border border-primary-blue/30 text-primary-blue px-6 py-3 rounded-lg hover:bg-primary-blue/30 transition-colors"
                  >
                    Upload Your First Bundle
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {bundles.map((bundle) => {
                    const StatusIcon = getStatusIcon(bundle.status);
                    return (
                      <div
                        key={bundle.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          selectedBundle?.id === bundle.id
                            ? 'bg-primary-blue/10 border-primary-blue/50'
                            : 'bg-white/5 border-white/10 hover:bg-white/10'
                        }`}
                        onClick={() => setSelectedBundle(bundle)}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary-blue/20 rounded-lg flex items-center justify-center">
                              <Package size={20} className="text-primary-blue" />
                            </div>
                            <div>
                              <h3 className="font-medium">{bundle.fileName || bundle.id}</h3>
                              <p className="text-sm text-gray-400">
                                {new Date(bundle.uploadDate).toLocaleDateString()} • {bundle.fileSize || 'Unknown size'}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(bundle.status)}`}>
                              <StatusIcon size={12} className="inline mr-1" />
                              {bundle.status}
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-gray-400">Patients:</span>
                            <span className="ml-2 font-medium">{bundle.patientCount}</span>
                          </div>
                          <div>
                            <span className="text-gray-400">Type:</span>
                            <span className="ml-2 font-medium">{bundle.type}</span>
                          </div>
                          <div>
                            <span className="text-gray-400">Resources:</span>
                            <span className="ml-2 font-medium">{bundle.entry?.length || bundle.patientCount * 3}</span>
                          </div>
                        </div>

                        {bundle.validationScore && (
                          <div className="mt-3">
                            <div className="flex justify-between text-xs text-gray-400 mb-1">
                              <span>Validation Score</span>
                              <span>{bundle.validationScore}%</span>
                            </div>
                            <div className="w-full bg-white/10 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${
                                  bundle.validationScore >= 90 ? 'bg-green-500' :
                                  bundle.validationScore >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${bundle.validationScore}%` }}
                              ></div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </GlassCard>
          </div>

          {/* Bundle Details */}
          <div className="space-y-6">
            {selectedBundle ? (
              <>
                <GlassCard title="Bundle Details" icon={FileText}>
                  <div className="space-y-4">
                    <div className="p-3 bg-white/5 rounded-lg">
                      <h4 className="font-medium mb-2">{selectedBundle.fileName || selectedBundle.id}</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Bundle ID:</span>
                          <span className="font-mono text-xs">{selectedBundle.id}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Upload Date:</span>
                          <span>{new Date(selectedBundle.uploadDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Status:</span>
                          <span className={getStatusColor(selectedBundle.status).split(' ')[0]}>
                            {selectedBundle.status}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Resource Type:</span>
                          <span>{selectedBundle.resourceType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Bundle Type:</span>
                          <span>{selectedBundle.type}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <button
                        onClick={() => validateBundle(selectedBundle)}
                        className="w-full bg-primary-blue/20 border border-primary-blue/30 text-primary-blue py-2 px-4 rounded-lg hover:bg-primary-blue/30 transition-colors flex items-center justify-center gap-2"
                      >
                        <Zap size={16} />
                        Validate Bundle
                      </button>
                      
                      <button className="w-full bg-white/5 border border-white/10 py-2 px-4 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                        <Download size={16} />
                        Download JSON
                      </button>
                      
                      <button className="w-full bg-white/5 border border-white/10 py-2 px-4 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                        <Eye size={16} />
                        View Raw
                      </button>
                    </div>
                  </div>
                </GlassCard>

                {/* Validation Results */}
                {validationResults && (
                  <GlassCard title="Validation Results" icon={CheckCircle}>
                    {validationResults === 'validating' ? (
                      <div className="text-center py-8">
                        <div className="w-8 h-8 border-2 border-primary-blue/30 border-t-primary-blue rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-400">Validating bundle...</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className={`p-3 rounded-lg border ${
                          validationResults.isValid 
                            ? 'bg-green-500/20 border-green-500/30' 
                            : 'bg-red-500/20 border-red-500/30'
                        }`}>
                          <div className="flex items-center gap-2 mb-2">
                            {validationResults.isValid ? (
                              <CheckCircle size={16} className="text-green-400" />
                            ) : (
                              <AlertTriangle size={16} className="text-red-400" />
                            )}
                            <span className={validationResults.isValid ? 'text-green-400' : 'text-red-400'}>
                              {validationResults.isValid ? 'Valid FHIR Bundle' : 'Invalid FHIR Bundle'}
                            </span>
                          </div>
                          <div className="text-sm">
                            Validation Score: {validationResults.score}%
                          </div>
                        </div>

                        <div className="space-y-2">
                          <h5 className="font-medium">Summary</h5>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-400">Total Resources:</span>
                              <span>{validationResults.summary.totalResources}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Valid Resources:</span>
                              <span className="text-green-400">{validationResults.summary.validResources}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Errors:</span>
                              <span className="text-red-400">{validationResults.summary.errors}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Warnings:</span>
                              <span className="text-yellow-400">{validationResults.summary.warnings}</span>
                            </div>
                          </div>
                        </div>

                        {validationResults.issues.length > 0 && (
                          <div className="space-y-2">
                            <h5 className="font-medium">Issues Found</h5>
                            <div className="space-y-2">
                              {validationResults.issues.map((issue, index) => (
                                <div key={index} className={`p-2 rounded text-sm ${
                                  issue.severity === 'error' 
                                    ? 'bg-red-500/20 text-red-300' 
                                    : 'bg-yellow-500/20 text-yellow-300'
                                }`}>
                                  <span className="font-medium">{issue.severity.toUpperCase()}:</span> {issue.message}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </GlassCard>
                )}
              </>
            ) : (
              <GlassCard title="Bundle Details" icon={FileText}>
                <div className="text-center py-8 text-gray-400">
                  <FileText size={32} className="mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Select a bundle to view details</p>
                </div>
              </GlassCard>
            )}
          </div>
        </div>

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-900 border border-white/10 rounded-lg p-6 w-full max-w-md">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium">Upload FHIR Bundle</h3>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  isDragging 
                    ? 'border-primary-blue bg-primary-blue/10' 
                    : 'border-white/20 hover:border-white/40'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <Upload size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-400 mb-4">
                  Drag and drop your FHIR bundle JSON file here, or click to select
                </p>
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(file);
                  }}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="bg-primary-blue/20 border border-primary-blue/30 text-primary-blue px-4 py-2 rounded-lg cursor-pointer hover:bg-primary-blue/30 transition-colors inline-block"
                >
                  Select File
                </label>
              </div>
              
              <div className="mt-4 text-sm text-gray-400">
                <p>Supported formats: JSON</p>
                <p>Maximum file size: 10MB</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}