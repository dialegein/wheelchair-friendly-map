import React from 'react';
import { MapPin, ArrowRight, Landmark, Trees, Coffee, ShoppingBag, Hotel, TrainFront } from 'lucide-react';
import { MegaHeader } from '../common/MegaHeader';
import { SearchHeader } from '../common/SearchHeader';
import { FilterPanel } from '../common/FilterPanel';
import { Place } from '../../types';
import { CATEGORIES } from '../../constants';

interface HomePageProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: () => void;
  isSearching: boolean;
  places: Place[];
  onPlaceClick: (place: Place) => void;
  onCategoryClick: (categoryId: string) => void;
  showFilterPanel: boolean;
  onFilterClick: () => void;
  filters: { distance: string; accessibilityLevel: string };
  onFilterChange: (filters: { distance: string; accessibilityLevel: string }) => void;
  onFilterApply: () => void;
  onFilterReset: () => void;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'culture': <Landmark size={28} strokeWidth={2} />,
  'outdoors': <Trees size={28} strokeWidth={2} />,
  'food': <Coffee size={28} strokeWidth={2} />,
  'shopping': <ShoppingBag size={28} strokeWidth={2} />,
  'hotel': <Hotel size={28} strokeWidth={2} />,
  'transport': <TrainFront size={28} strokeWidth={2} />,
};

export const HomePage: React.FC<HomePageProps> = ({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  isSearching,
  places,
  onPlaceClick,
  onCategoryClick,
  showFilterPanel,
  onFilterClick,
  filters,
  onFilterChange,
  onFilterApply,
  onFilterReset
}) => {
  const themeColors = ['bg-[#10B981]', 'bg-[#F59E0B]', 'bg-[#3B82F6]'];
  const cardColors = ['bg-[#10B981]', 'bg-[#F59E0B]', 'bg-[#3B82F6]', 'bg-[#EF4444]'];

  return (
    <div className="pb-24 bg-[#F3F4F6] min-h-screen relative">
      <MegaHeader height="h-64" title="Alex, 欢迎回来" subtitle="是时候探索城市了">
        <div className="mt-auto">
          <SearchHeader
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            onSearchSubmit={onSearchSubmit}
            isSearching={isSearching}
            showFilter={true}
            onFilterClick={onFilterClick}
            showLocationSelector={true}
          />
        </div>
      </MegaHeader>

      {/* Filter Panel */}
      {showFilterPanel && (
        <FilterPanel
          filters={filters}
          onFilterChange={onFilterChange}
          onApply={onFilterApply}
          onReset={onFilterReset}
          onClose={() => {}}
        />
      )}

      {/* Categories Grid */}
      <div className="px-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg text-[#1F2937]">分类浏览</h3>
          <span className="text-xs text-gray-400">滑动查看</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {CATEGORIES.slice(0, 4).map((cat, idx) => {
            const color = cardColors[idx % 4];
            return (
              <button
                key={cat.id}
                onClick={() => onCategoryClick(cat.id)}
                className={`${color} rounded-3xl p-5 text-white shadow-lg flex flex-col items-start justify-between h-32 relative overflow-hidden group`}
              >
                {/* Background decorative ring */}
                <div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full border-4 border-white/20 group-hover:scale-110 transition-transform"></div>

                <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
                  {CATEGORY_ICONS[cat.id]}
                </div>
                <div>
                  <div className="font-bold text-xl">{cat.name}</div>
                  <div className="text-white/80 text-xs">查看更多 <ArrowRight size={10} className="inline" /></div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recommended List */}
      <div className="px-6">
        <h3 className="font-bold text-lg text-[#1F2937] mb-4">为您推荐</h3>
        <div className="space-y-4">
          {places.slice(0, 3).map((place, idx) => {
            const themeColor = themeColors[idx % 3];

            return (
              <div
                key={place.id}
                onClick={() => onPlaceClick(place)}
                className={`bg-white rounded-3xl overflow-hidden shadow-sm flex relative pl-3 cursor-pointer`}
              >
                {/* Left Color Bar */}
                <div className={`absolute left-0 top-0 bottom-0 w-3 ${themeColor}`}></div>

                <div className="p-4 flex-1 flex flex-col justify-center">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-[#1F2937] text-lg">{place.name}</h4>
                    <span className="text-xs text-gray-400">{place.category}</span>
                  </div>
                  <p className="text-xs text-gray-400 flex items-center mt-1">
                    <MapPin size={12} className="mr-1" />
                    {place.address}
                  </p>
                  <div className="flex mt-3 gap-2">
                    {place.facilities.slice(0, 2).map(f => (
                      <span key={f} className="px-2 py-1 bg-gray-100 text-gray-500 text-[10px] rounded-lg font-bold">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="w-24 bg-gray-100">
                  <img src={place.image} className="w-full h-full object-cover" alt="" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
