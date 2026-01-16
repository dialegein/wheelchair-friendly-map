import React from 'react';
import { AccessibilityLevel } from '../../types';

interface FilterPanelProps {
  filters: {
    distance: string;
    accessibilityLevel: string;
  };
  onFilterChange: (filters: { distance: string; accessibilityLevel: string }) => void;
  onApply: () => void;
  onReset: () => void;
  onClose: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onFilterChange,
  onApply,
  onReset,
  onClose
}) => {
  return (
    <div className="absolute top-24 right-6 bg-white rounded-2xl shadow-2xl p-5 z-30 w-72 animate-slide-up">
      <h3 className="font-bold text-lg text-[#1F2937] mb-4">筛选条件</h3>

      {/* Distance Filter */}
      <div className="mb-5">
        <label className="block text-sm font-bold text-gray-600 mb-2">距离范围</label>
        <div className="grid grid-cols-4 gap-2">
          {['all', '1km', '3km', '5km'].map(dist => (
            <button
              key={dist}
              onClick={() => onFilterChange({ ...filters, distance: dist })}
              className={`py-2 rounded-lg text-xs font-bold transition-all ${
                filters.distance === dist
                  ? 'bg-[#F59E0B] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {dist === 'all' ? '全部' : dist}
            </button>
          ))}
        </div>
      </div>

      {/* Accessibility Level Filter */}
      <div className="mb-5">
        <label className="block text-sm font-bold text-gray-600 mb-2">无障碍等级</label>
        <div className="space-y-2">
          {[
            { value: 'all', label: '全部' },
            { value: 'excellent', label: '设施完善' },
            { value: 'good', label: '良好' },
            { value: 'moderate', label: '适中' }
          ].map(level => (
            <button
              key={level.value}
              onClick={() => onFilterChange({ ...filters, accessibilityLevel: level.value })}
              className={`w-full py-2.5 rounded-lg text-sm font-bold transition-all text-left px-4 ${
                filters.accessibilityLevel === level.value
                  ? 'bg-[#10B981] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {level.label}
            </button>
          ))}
        </div>
      </div>

      {/* Apply Button */}
      <div className="flex gap-2">
        <button
          onClick={onReset}
          className="flex-1 py-3 rounded-xl font-bold text-sm bg-gray-100 text-gray-600"
        >
          重置
        </button>
        <button
          onClick={onApply}
          className="flex-1 py-3 rounded-xl font-bold text-sm bg-[#1F2937] text-white"
        >
          应用
        </button>
      </div>
    </div>
  );
};
