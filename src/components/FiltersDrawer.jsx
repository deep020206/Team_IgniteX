import { X } from 'lucide-react';

export default function FiltersDrawer({ isOpen, onClose, filters, onToggleFilter }) {
  if (!isOpen) return null;

  const filterSections = [
    {
      title: 'Code System',
      type: 'systems',
      options: ['NAMASTE', 'ICD-11-TM2', 'ICD-11-Bio']
    },
    {
      title: 'Category',
      type: 'categories',
      options: ['Ayurveda', 'Siddha', 'Unani']
    },
    {
      title: 'Prevalence',
      type: 'prevalence',
      options: ['High', 'Medium', 'Low']
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
      <div className="fixed right-0 top-0 h-full w-80 bg-gray-900/95 border-l border-gray-700 shadow-2xl transform transition-transform duration-300">
        <div className="p-4 border-b border-gray-700 flex justify-between items-center">
          <h3 className="text-xl font-semibold text-white">Filters</h3>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-400" />
          </button>
        </div>

        <div className="p-4 space-y-6">
          {filterSections.map(section => (
            <div key={section.type} className="space-y-3">
              <h4 className="text-sm font-medium text-gray-400 uppercase tracking-wider">
                {section.title}
              </h4>
              <div className="space-y-2">
                {section.options.map(option => (
                  <label 
                    key={option} 
                    className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={filters[section.type].includes(option)}
                      onChange={() => onToggleFilter(section.type, option)}
                      className="w-4 h-4 rounded border-gray-600 text-cyan-500 focus:ring-cyan-500 focus:ring-offset-gray-900 bg-gray-700"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}