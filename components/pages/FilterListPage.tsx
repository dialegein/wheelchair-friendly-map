import React from 'react';
import { ChevronLeft, Search } from 'lucide-react';
import { Place } from '../../types';

interface FilterListPageProps {
  places: Place[];
  onPlaceClick: (place: Place) => void;
  onBack: () => void;
}

const RatingStars = ({ rating }: { rating: number }) => (
  <div className="flex items-center space-x-0.5 bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full">
    <span className="text-xs font-bold">⭐</span>
    <span className="text-xs font-bold text-[#1F2937] ml-1">{rating}</span>
  </div>
);

export const FilterListPage: React.FC<FilterListPageProps> = ({
  places,
  onPlaceClick,
  onBack
}) => {
  return (
    <div className="pb-24 bg-[#F3F4F6] min-h-screen">
      <div className="bg-[#1F2937] p-4 pt-12 sticky top-0 z-20 flex items-center space-x-4 shadow-lg">
        <button onClick={onBack} className="p-2 bg-white/10 rounded-xl text-white">
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-bold text-xl text-white">搜索结果</h1>
      </div>
      <div className="p-6 space-y-5">
        {places.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={30} className="text-gray-400" />
            </div>
            <p className="text-gray-500 font-medium">未找到相关地点。</p>
          </div>
        ) : (
          places.map(place => (
            <div
              key={place.id}
              onClick={() => onPlaceClick(place)}
              className="bg-white rounded-3xl overflow-hidden shadow-sm flex flex-col cursor-pointer"
            >
              <div className="h-40 w-full relative">
                <img src={place.image} className="w-full h-full object-cover" alt={place.name} />
                <div className="absolute top-3 right-3 bg-[#1F2937] px-3 py-1 rounded-full text-xs font-bold text-[#F59E0B] shadow-lg">
                  {place.accessibilityLevel}
                </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-lg text-[#1F2937]">{place.name}</h3>
                    <p className="text-xs text-gray-400 font-medium">{place.address}</p>
                  </div>
                  <RatingStars rating={place.rating} />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {place.facilities.map(f => (
                    <span key={f} className="text-[10px] bg-gray-100 text-gray-600 px-3 py-1 rounded-lg font-bold">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
