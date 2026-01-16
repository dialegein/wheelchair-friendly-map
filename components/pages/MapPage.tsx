import React from 'react';
import { MapPin, Filter, Plus, Navigation } from 'lucide-react';
import { LocationSelector } from '../common/LocationSelector';
import { FilterPanel } from '../common/FilterPanel';
import { Place } from '../../types';

interface MapPageProps {
  filteredPlaces: Place[];
  selectedPlace: Place | null;
  onPlaceSelect: (place: Place) => void;
  onPlaceDeselect: () => void;
  onPlaceDetail: (place: Place) => void;
  onReportClick: () => void;

  // Map interaction
  mapOffset: { x: number; y: number };
  scale: number;
  isDragging: boolean;
  onMapMouseDown: (e: React.MouseEvent) => void;
  onMapMouseMove: (e: React.MouseEvent) => void;
  onMapMouseUp: () => void;
  onMapTouchStart: (e: React.TouchEvent) => void;
  onMapTouchMove: (e: React.TouchEvent) => void;
  onMapTouchEnd: () => void;
  onMapWheel: (e: React.WheelEvent) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;

  // Filter
  showFilterPanel: boolean;
  onFilterClick: () => void;
  filters: { distance: string; accessibilityLevel: string };
  onFilterChange: (filters: { distance: string; accessibilityLevel: string }) => void;
  onFilterApply: () => void;
  onFilterReset: () => void;
}

export const MapPage: React.FC<MapPageProps> = ({
  filteredPlaces,
  selectedPlace,
  onPlaceSelect,
  onPlaceDeselect,
  onPlaceDetail,
  onReportClick,
  mapOffset,
  scale,
  isDragging,
  onMapMouseDown,
  onMapMouseMove,
  onMapMouseUp,
  onMapTouchStart,
  onMapTouchMove,
  onMapTouchEnd,
  onMapWheel,
  onZoomIn,
  onZoomOut,
  onResetView,
  showFilterPanel,
  onFilterClick,
  filters,
  onFilterChange,
  onFilterApply,
  onFilterReset
}) => {
  return (
    <div className="relative h-screen bg-gray-100 overflow-hidden">
      {/* Map Background - Draggable */}
      <div
        className={`absolute inset-0 bg-gray-200 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onMouseDown={onMapMouseDown}
        onMouseMove={onMapMouseMove}
        onMouseUp={onMapMouseUp}
        onMouseLeave={onMapMouseUp}
        onTouchStart={onMapTouchStart}
        onTouchMove={onMapTouchMove}
        onTouchEnd={onMapTouchEnd}
        onWheel={onMapWheel}
        style={{ touchAction: 'none' }}
      >
        {/* Infinite grid pattern */}
        <div
          className="absolute w-[200%] h-[200%] opacity-20"
          style={{
            backgroundImage: 'radial-gradient(#1F2937 1px, transparent 1px)',
            backgroundSize: `${20 * scale}px ${20 * scale}px`,
            transform: `translate(${mapOffset.x % (20 * scale)}px, ${mapOffset.y % (20 * scale)}px)`,
            left: '-50%',
            top: '-50%'
          }}
        ></div>

        {/* Map Pins with offset and scale */}
        <div
          style={{
            transform: `translate(${mapOffset.x}px, ${mapOffset.y}px) scale(${scale})`,
            transformOrigin: 'center center',
            transition: isDragging ? 'none' : 'transform 0.3s ease-out'
          }}
          className="absolute inset-0"
        >
          {filteredPlaces.map(place => (
            <button
              key={place.id}
              onClick={() => onPlaceSelect(place)}
              className="absolute transform -translate-x-1/2 -translate-y-full focus:outline-none group z-20"
              style={{
                left: `${place.coordinates.x}%`,
                top: `${place.coordinates.y}%`,
                transform: `translate(-50%, -100%) scale(${1 / scale})`,
                transition: isDragging ? 'none' : 'transform 0.3s ease-out'
              }}
            >
              <div className={`relative flex items-center justify-center w-12 h-12 rounded-full border-4 border-white shadow-xl transition-all duration-300 hover:scale-110 ${
                selectedPlace?.id === place.id ? 'bg-[#F59E0B] scale-125' : 'bg-[#10B981]'
              }`}>
                <MapPin size={24} className="text-white" />
              </div>
              {/* Tooltip */}
              <div className="absolute top-14 left-1/2 -translate-x-1/2 bg-[#1F2937] px-3 py-1.5 rounded-lg shadow-lg text-[10px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {place.name}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Header Over Map */}
      <div className="absolute top-0 left-0 right-0 p-6 pt-12 z-10 flex justify-between items-start pointer-events-none">
        <LocationSelector className="pointer-events-auto" />
        <div className="flex gap-2 pointer-events-auto">
          {/* Zoom indicator */}
          <div className="bg-white px-3 py-2 rounded-full shadow-lg text-[#1F2937] font-bold text-xs flex items-center gap-1">
            {Math.round(scale * 100)}%
          </div>
          <button
            onClick={onFilterClick}
            className="bg-white p-3 rounded-full shadow-lg text-[#1F2937] hover:scale-105 transition-transform"
          >
            <Filter size={20} />
          </button>
        </div>
      </div>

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

      {/* Zoom Controls */}
      <div className="absolute left-6 bottom-40 z-10 flex flex-col gap-2 pointer-events-auto">
        <button
          onClick={onZoomIn}
          className="bg-white p-3 rounded-full shadow-lg text-[#1F2937] font-bold text-xl hover:scale-105 transition-transform"
        >
          +
        </button>
        <button
          onClick={onZoomOut}
          className="bg-white p-3 rounded-full shadow-lg text-[#1F2937] font-bold text-xl hover:scale-105 transition-transform"
        >
          −
        </button>
        <button
          onClick={onResetView}
          className="bg-white p-3 rounded-full shadow-lg text-[#1F2937] hover:scale-105 transition-transform"
        >
          <Navigation size={20} />
        </button>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={onReportClick}
        className="absolute bottom-28 right-6 bg-[#F59E0B] text-[#1F2937] px-5 py-4 rounded-full shadow-xl font-bold flex items-center gap-2 z-10 hover:scale-105 transition-transform"
      >
        <Plus size={24} />
        <span>上报</span>
      </button>

      {/* Selected Place Card Overlay */}
      {selectedPlace && (
        <div className="absolute bottom-24 left-6 right-6 bg-white rounded-[2rem] shadow-2xl p-5 z-20 animate-slide-up border-l-4 border-[#F59E0B]">
          <div className="flex justify-between items-start mb-2">
            <div onClick={() => onPlaceDetail(selectedPlace)} className="flex-1 cursor-pointer">
              <h3 className="font-bold text-xl text-[#1F2937]">{selectedPlace.name}</h3>
              <p className="text-sm text-gray-400 mb-2">{selectedPlace.address}</p>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-1 bg-[#10B981]/10 text-[#10B981] text-[10px] font-bold rounded uppercase">{selectedPlace.accessibilityLevel}</span>
              </div>
            </div>
            <button onClick={onPlaceDeselect} className="text-gray-300 hover:text-gray-500 p-2">✕</button>
          </div>
          <div className="flex space-x-3 mt-3">
            <button onClick={() => onPlaceDetail(selectedPlace)} className="flex-1 bg-[#1F2937] text-white py-3 rounded-xl font-bold text-sm shadow-md">
              详情
            </button>
            <button className="flex-1 bg-white border-2 border-[#1F2937] text-[#1F2937] py-3 rounded-xl font-bold text-sm flex items-center justify-center space-x-2">
              <Navigation size={16} />
              <span>导航</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
