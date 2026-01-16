import React from 'react';
import { ChevronLeft, MoreHorizontal } from 'lucide-react';

interface MegaHeaderProps {
  children?: React.ReactNode;
  title?: string;
  subtitle?: string;
  height?: string;
  showBack?: boolean;
  onBack?: () => void;
}

export const MegaHeader: React.FC<MegaHeaderProps> = ({
  children,
  title,
  subtitle,
  height = 'h-72',
  showBack = false,
  onBack
}) => {
  return (
    <div className={`relative ${height} bg-[#1F2937] rounded-b-[3rem] shadow-xl overflow-hidden mb-6`}>
      {/* Decorative Blobs */}
      <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-[#EF4444] rounded-full opacity-90 z-0"></div>
      <div className="absolute top-[100px] left-[-30px] w-32 h-32 bg-[#F59E0B] rounded-full opacity-90 z-0"></div>

      <div className="relative z-10 p-6 pt-12 h-full flex flex-col">
        <div className="flex justify-between items-start mb-4">
          {showBack ? (
            <button onClick={onBack} className="p-2 bg-white/10 rounded-xl text-white">
              <ChevronLeft size={24} />
            </button>
          ) : (
            <button className="p-2 text-white">
              <MoreHorizontal size={24} />
            </button>
          )}
          {!showBack && (
            <div className="w-10 h-10 rounded-full bg-white/20 overflow-hidden border-2 border-white/50">
              <img src="https://picsum.photos/200/200?random=user" alt="User" className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        {children ? children : (
          <div className="mt-2 text-white">
            {subtitle && <p className="text-gray-300 text-sm font-medium mb-1">{subtitle}</p>}
            {title && <h1 className="text-3xl font-bold leading-tight">{title}</h1>}
          </div>
        )}
      </div>
    </div>
  );
};
