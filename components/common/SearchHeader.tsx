import React from 'react';
import { Search, Filter, MapPin } from 'lucide-react';
import { LocationSelector } from './LocationSelector';

interface SearchHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: () => void;
  isSearching?: boolean;
  showFilter?: boolean;
  onFilterClick?: () => void;
  showLocationSelector?: boolean;
}

export const SearchHeader: React.FC<SearchHeaderProps> = ({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  isSearching = false,
  showFilter = false,
  onFilterClick,
  showLocationSelector = false
}) => {
  return (
    <div className="relative">
      {/* Location and Filter Row */}
      {(showLocationSelector || showFilter) && (
        <div className="flex justify-between items-center mb-3">
          {showLocationSelector && <LocationSelector />}
          {showFilter && (
            <button
              onClick={onFilterClick}
              className="bg-white p-3 rounded-full shadow-lg text-[#1F2937] hover:scale-105 transition-transform"
            >
              <Filter size={20} />
            </button>
          )}
        </div>
      )}

      {/* Search Input */}
      <div className="relative">
        <input
          type="text"
          placeholder="搜索无障碍地点..."
          className="w-full h-12 pl-12 pr-4 rounded-full bg-white text-gray-800 shadow-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSearchSubmit()}
        />
        <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
        {isSearching && (
          <div className="absolute right-4 top-3.5 animate-spin rounded-full h-5 w-5 border-b-2 border-[#F59E0B]"></div>
        )}
      </div>
    </div>
  );
};
