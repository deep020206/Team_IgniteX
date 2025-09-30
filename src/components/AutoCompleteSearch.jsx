import { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';

export default function AutoCompleteSearch({ 
  placeholder, 
  onSelect, 
  data = [], 
  loading = false,
  onSearch 
}) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);

  useEffect(() => {
    if (query.length > 2) {
      if (onSearch) {
        // Use onSearch function if provided
        const searchResults = onSearch(query) || [];
        setResults(searchResults.slice(0, 6));
        setIsOpen(true);
        setSelectedIndex(-1);
      } else if (data && data.length > 0) {
        // Use data prop if onSearch is not provided
        const filtered = data.filter(item =>
          item.display.toLowerCase().includes(query.toLowerCase()) ||
          item.code.toLowerCase().includes(query.toLowerCase()) ||
          (item.description && item.description.toLowerCase().includes(query.toLowerCase()))
        ).slice(0, 6);
        setResults(filtered);
        setIsOpen(true);
        setSelectedIndex(-1);
      }
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]); // Remove data dependency to prevent infinite loop

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault();
      handleSelect(results[selectedIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setSelectedIndex(-1);
    }
  };

  const handleSelect = (item) => {
    onSelect(item);
    setQuery('');
    setIsOpen(false);
    setSelectedIndex(-1);
    inputRef.current?.blur();
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  const getBadgeClass = (system) => {
    if (system?.includes('NAMASTE')) return 'badge-namaste';
    if (system?.includes('TM2')) return 'badge-tm2';
    if (system?.includes('Bio')) return 'badge-bio';
    return 'badge-namaste';
  };

  return (
    <div className="relative w-full">
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="glass-input w-full pl-12 pr-12 py-4 rounded-xl text-white placeholder-gray-400"
        />
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors z-10"
          >
            <X size={20} />
          </button>
        )}
        {loading && (
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-5">
            <div className="w-5 h-5 border-2 border-accent-cyan border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full glass-card rounded-xl overflow-hidden z-50 max-h-80 overflow-y-auto">
          {results.map((item, index) => (
            <div
              key={item.id}
              onClick={() => handleSelect(item)}
              className={`p-4 cursor-pointer transition-colors border-b border-white/5 last:border-0 ${
                index === selectedIndex ? 'bg-accent-cyan/20' : 'hover:bg-white/5'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-accent-cyan font-mono text-sm">{item.code}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${getBadgeClass(item.system)}`}>
                  {item.system}
                </span>
              </div>
              <div className="text-white font-medium">{item.display}</div>
              {item.description && (
                <div className="text-gray-400 text-sm line-clamp-1">{item.description}</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}