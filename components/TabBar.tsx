import React from 'react';
import { Home, Map, Compass, User } from 'lucide-react';
import { ViewState } from '../types';

interface TabBarProps {
  activeTab: ViewState;
  onTabChange: (tab: ViewState) => void;
}

export const TabBar: React.FC<TabBarProps> = ({ activeTab, onTabChange }) => {
  const getTabClass = (tabName: ViewState) => {
    const isActive = activeTab === tabName;
    
    // Map view handles Detail cards overlaying map, so we keep map active visually if detailed
    const isSelected = isActive || (tabName === 'MAP' && activeTab === 'PLACE_DETAIL');

    return `flex flex-col items-center justify-center w-full h-full transition-all duration-300 ${
      isSelected ? 'text-[#F59E0B] transform scale-110' : 'text-gray-400 hover:text-gray-600'
    }`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-5px_20px_rgba(0,0,0,0.05)] h-20 flex justify-around items-center z-50 pb-2 px-2 rounded-t-[2rem]">
      <button className={getTabClass('HOME')} onClick={() => onTabChange('HOME')}>
        <Home size={26} strokeWidth={2.5} />
      </button>
      <button className={getTabClass('MAP')} onClick={() => onTabChange('MAP')}>
        <Map size={26} strokeWidth={2.5} />
      </button>
      <button className={getTabClass('EXPLORE')} onClick={() => onTabChange('EXPLORE')}>
        <Compass size={26} strokeWidth={2.5} />
      </button>
      <button className={getTabClass('ME')} onClick={() => onTabChange('ME')}>
        <User size={26} strokeWidth={2.5} />
      </button>
    </div>
  );
};