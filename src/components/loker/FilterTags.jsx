import React from 'react';
import { Check } from 'lucide-react';

const FilterTags = ({ filters, activeFilter, onFilterChange }) => {
  return (
    <div className="relative">
      {/* Horizontal scrolling filter container */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide scroll-smooth">
        {filters.map((filter) => {
          const isActive = activeFilter === filter.id;
          
          return (
            <button
              key={filter.id}
              onClick={() => onFilterChange(filter.id)}
              className={`
                flex items-center gap-2 px-4 py-2.5 rounded-xl 
                font-medium text-sm whitespace-nowrap
                transition-all duration-200 flex-shrink-0
                ${isActive
                  ? 'bg-primary text-white shadow-primary scale-105'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-primary hover:bg-primary/5'
                }
              `}
              aria-pressed={isActive}
              aria-label={`Filter: ${filter.label}`}
            >
              {isActive && (
                <Check className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{filter.label}</span>
              <span className={`
                px-2 py-0.5 rounded-full text-xs font-semibold
                ${isActive 
                  ? 'bg-white/20 text-white' 
                  : 'bg-gray-100 text-gray-600'
                }
              `}>
                {filter.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Gradient fade effects on edges */}
      <div className="absolute top-0 left-0 h-full w-8 bg-gradient-to-r 
                    from-gray-50 to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 h-full w-8 bg-gradient-to-l 
                    from-gray-50 to-transparent pointer-events-none" />
    </div>
  );
};

export default FilterTags;