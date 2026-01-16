import React from 'react';
import { MapPin, Star, ChevronLeft, Navigation, CheckCircle } from 'lucide-react';
import { Place } from '../../types';

interface PlaceDetailPageProps {
  place: Place;
  onBack: () => void;
}

const RatingStars = ({ rating }: { rating: number }) => (
  <div className="flex items-center space-x-0.5 bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full">
    <Star size={10} className="fill-[#F59E0B] text-[#F59E0B]" />
    <span className="text-xs font-bold text-white ml-1">{rating}</span>
  </div>
);

export const PlaceDetailPage: React.FC<PlaceDetailPageProps> = ({ place, onBack }) => {
  return (
    <div className="bg-[#F3F4F6] min-h-screen pb-6">
      {/* Header Image with Curve */}
      <div className="relative h-80 w-full bg-[#1F2937] rounded-b-[3rem] overflow-hidden shadow-xl">
        <img src={place.image} alt={place.name} className="w-full h-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1F2937] to-transparent"></div>

        {/* Nav Bar */}
        <div className="absolute top-12 left-6 right-6 flex justify-between z-10">
          <button onClick={onBack} className="bg-black/30 backdrop-blur-md p-2 rounded-xl text-white border border-white/20">
            <ChevronLeft size={24} />
          </button>
          <div className="flex space-x-3">
            <button className="bg-black/30 backdrop-blur-md p-2 rounded-xl text-white border border-white/20">
              <Star size={24} className="text-[#F59E0B]" />
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-6 right-6 text-white">
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-3 py-1 bg-[#F59E0B] text-black text-xs font-bold rounded-full">{place.category}</span>
            <RatingStars rating={place.rating} />
          </div>
          <h1 className="text-3xl font-bold mb-1">{place.name}</h1>
          <p className="text-gray-300 text-sm flex items-center">
            <MapPin size={14} className="mr-1" /> {place.address}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 mt-6 pb-20">
        {/* Accessibility Card */}
        <div className="bg-white rounded-3xl p-6 mb-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-[#10B981]"></div>
          <h3 className="font-bold text-lg text-[#1F2937] mb-4">无障碍设施</h3>
          <div className="flex flex-wrap gap-2">
            {place.facilities.map(f => (
              <div key={f} className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-xl border border-gray-100">
                <CheckCircle size={16} className="text-[#10B981]" />
                <span className="text-xs font-bold text-gray-600">{f}</span>
              </div>
            ))}
          </div>
        </div>

        <h3 className="font-bold text-lg text-[#1F2937] mb-3">关于地点</h3>
        <p className="text-gray-500 text-sm leading-7 mb-8 bg-white p-5 rounded-3xl shadow-sm">
          {place.description}
        </p>

        <button className="w-full bg-[#F59E0B] text-[#1F2937] py-4 rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center space-x-3 hover:opacity-90 transition">
          <Navigation size={22} />
          <span>开始导航</span>
        </button>
      </div>
    </div>
  );
};
