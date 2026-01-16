import React from 'react';
import { MapPin } from 'lucide-react';

interface LocationSelectorProps {
  location?: string;
  subLocation?: string;
  onClick?: () => void;
  className?: string;
}

export const LocationSelector: React.FC<LocationSelectorProps> = ({
  location = '北京市',
  subLocation = '朝阳区',
  onClick,
  className = ''
}) => {
  return (
    <div
      className={`bg-[#1F2937] shadow-xl rounded-full px-5 py-3 flex items-center space-x-3 cursor-pointer ${className}`}
      onClick={onClick}
    >
      <div className="bg-[#F59E0B] p-1.5 rounded-full">
        <MapPin size={16} className="text-white" />
      </div>
      <div>
        <p className="text-[10px] text-gray-400 font-bold uppercase">当前位置</p>
        <p className="text-sm font-bold text-white">{location}, {subLocation}</p>
      </div>
    </div>
  );
};
