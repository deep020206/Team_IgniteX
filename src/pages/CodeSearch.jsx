import { useState, useEffect, useMemo } from 'react';
import { Search, Filter, Copy, Eye } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import AutoCompleteSearch from '../components/AutoCompleteSearch';
import FiltersDrawer from '../components/FiltersDrawer';
import { MOCK_NAMASTE_CODES, MOCK_ICD11_CODES } from '../data/mockData';

export default function CodeSearch() {
  const [searchResults, setSearchResults] = useState([]);
  const [filters, setFilters] = useState({
    systems: ['NAMASTE', 'ICD-11-TM2', 'ICD-11-Bio'],
    categories: ['Ayurveda', 'Siddha', 'Unani'],
    prevalence: []
  });
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [selectedCode, setSelectedCode] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [copiedCode, setCopiedCode] = useState(null);
  const codesPerPage = 12;

  const allCodes = useMemo(() => [...MOCK_NAMASTE_CODES, ...MOCK_ICD11_CODES], []);

  const searchCodes = useMemo(() => (query) => {
    return allCodes.filter(code =>
      code.display.toLowerCase().includes(query.toLowerCase()) ||
      code.code.toLowerCase().includes(query.toLowerCase()) ||
      (code.description && code.description.toLowerCase().includes(query.toLowerCase()))
    );
  }, [allCodes]);

  useEffect(() => {
    // Apply filters to show results
    let filtered = allCodes.filter(code => {
      const systemMatch = filters.systems.some(sys => code.system?.includes(sys));
      const categoryMatch = filters.categories.length === 0 || filters.categories.includes(code.category);
      const prevalenceMatch = filters.prevalence.length === 0 || filters.prevalence.includes(code.prevalence);
      
      return systemMatch && categoryMatch && prevalenceMatch;
    });
    
    setSearchResults(filtered);
  }, [filters]);

  const handleSearch = (query) => {
    if (query.length > 2) {
      const filtered = allCodes.filter(code =>
        code.display.toLowerCase().includes(query.toLowerCase()) ||
        code.code.toLowerCase().includes(query.toLowerCase()) ||
        (code.description && code.description.toLowerCase().includes(query.toLowerCase()))
      );
      setSearchResults(filtered);
    } else {
      setSearchResults(allCodes);
    }
  };

  const toggleFilter = (type, value) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter(item => item !== value)
        : [...prev[type], value]
    }));
  };

  const getBadgeClass = (system) => {
    if (system?.includes('NAMASTE')) return 'badge-namaste';
    if (system?.includes('TM2')) return 'badge-tm2';
    if (system?.includes('Bio')) return 'badge-bio';
    return 'badge-namaste';
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(text);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const paginatedResults = searchResults.slice(
    (currentPage - 1) * codesPerPage,
    currentPage * codesPerPage
  );

  const totalPages = Math.ceil(searchResults.length / codesPerPage);

  return (
    <div className="pt-20 p-6 min-h-screen">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Code Search</h1>
          <p className="text-gray-400">Search NAMASTE, ICD-11 TM2, and Biomedicine codes</p>
        </div>

        {/* Search Bar and Filter Button */}
        <div className="mb-6 flex gap-4">
          <div className="flex-1">
            <AutoCompleteSearch
              placeholder="Search NAMASTE, ICD-11 TM2, or Biomedicine codes..."
              data={allCodes}
              onSearch={handleSearch}
              onSelect={(code) => setSelectedCode(code)}
            />
          </div>
          <button
            onClick={() => setIsFilterDrawerOpen(true)}
            className="px-4 py-2 bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 rounded-lg border border-gray-600 flex items-center gap-2 transition-colors"
          >
            <Filter size={20} />
            <span>Filters</span>
          </button>
        </div>

        {/* Import FiltersDrawer */}
        <FiltersDrawer
          isOpen={isFilterDrawerOpen}
          onClose={() => setIsFilterDrawerOpen(false)}
          filters={filters}
          onToggleFilter={toggleFilter}
        />

        {/* Results Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="text-gray-400">
              {searchResults.length} codes found
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
            {paginatedResults.map((code) => (
                <div key={code.id} className="glass-card p-4 rounded-xl hover:transform hover:scale-105 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <span className="font-mono text-accent-cyan font-bold">{code.code}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${getBadgeClass(code.system)}`}>
                      {code.system}
                    </span>
                  </div>
                  
                  <h3 className="text-white font-semibold mb-2">{code.display}</h3>
                  
                  <p className="text-gray-400 text-sm line-clamp-2 mb-3">
                    {code.description}
                  </p>

                  {code.mappings && (
                    <div className="mb-3">
                      <div className="text-xs text-gray-500 mb-1">Mapped to:</div>
                      <div className="flex flex-wrap gap-1">
                        {code.mappings.slice(0, 2).map((mapping, idx) => (
                          <span key={idx} className={`text-xs px-2 py-1 rounded ${getBadgeClass(mapping.system)}`}>
                            {mapping.code}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {code.relatedSymptoms && (
                    <div className="mb-3">
                      <div className="text-xs text-gray-500 mb-1">Symptoms:</div>
                      <div className="flex flex-wrap gap-1">
                        {code.relatedSymptoms.slice(0, 2).map((symptom, idx) => (
                          <span key={idx} className="text-xs px-2 py-1 bg-gray-700 rounded text-gray-300">
                            {symptom}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {code.prevalence && (
                    <div className="mb-3">
                      <span className={`text-xs px-2 py-1 rounded ${
                        code.prevalence === 'High' ? 'bg-red-500/20 text-red-400' :
                        code.prevalence === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-green-500/20 text-green-400'
                      }`}>
                        {code.prevalence} Prevalence
                      </span>
                    </div>
                  )}

                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => setSelectedCode(code)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-cyan/20 border-2 border-accent-cyan text-accent-cyan hover:bg-accent-cyan/30 transition-all duration-300 text-sm font-medium"
                    >
                      <Eye size={16} />
                      View Details
                    </button>
                    <button
                      onClick={() => copyToClipboard(code.code)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all duration-300 text-sm font-medium ${
                        copiedCode === code.code
                          ? 'bg-green-500/20 border-green-500 text-green-300'
                          : 'bg-gray-500/20 border-gray-500 text-gray-300 hover:bg-gray-500/30 hover:text-white'
                      }`}
                    >
                      <Copy size={16} />
                      {copiedCode === code.code ? 'Copied!' : 'Copy Code'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="btn-secondary px-4 py-2 rounded-lg disabled:opacity-50"
              >
                Previous
              </button>
              <span className="text-gray-400">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="btn-secondary px-4 py-2 rounded-lg disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}