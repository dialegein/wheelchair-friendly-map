import React, { useState } from 'react';
import { TabBar } from './components/TabBar';
import { HomePage } from './components/pages/HomePage';
import { MapPage } from './components/pages/MapPage';
import { PlaceDetailPage } from './components/pages/PlaceDetailPage';
import { ExplorePage } from './components/pages/ExplorePage';
import { MePage } from './components/pages/MePage';
import { FilterListPage } from './components/pages/FilterListPage';
import { ReportFormPage } from './components/pages/ReportFormPage';
import { ViewState, Place, AccessibilityLevel } from './types';
import { MOCK_PLACES } from './constants';
import { getSmartRecommendations } from './services/geminiService';

export default function App() {
  const [view, setView] = useState<ViewState>('HOME');
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPlaces, setFilteredPlaces] = useState<Place[]>(MOCK_PLACES);
  const [isSearching, setIsSearching] = useState(false);

  // Map dragging state
  const [mapOffset, setMapOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Map zoom state
  const [scale, setScale] = useState(1);
  const [lastPinchDistance, setLastPinchDistance] = useState(0);

  // Filter state
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [filters, setFilters] = useState({
    distance: 'all',
    accessibilityLevel: 'all'
  });

  // --- Handlers ---

  // Map dragging handlers
  const handleMapMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - mapOffset.x, y: e.clientY - mapOffset.y });
  };

  const handleMapMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setMapOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMapMouseUp = () => {
    setIsDragging(false);
  };

  const handleMapTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const distance = Math.hypot(
        touch2.clientX - touch1.clientX,
        touch2.clientY - touch1.clientY
      );
      setLastPinchDistance(distance);
      setIsDragging(false);
    } else if (e.touches.length === 1) {
      const touch = e.touches[0];
      setIsDragging(true);
      setDragStart({ x: touch.clientX - mapOffset.x, y: touch.clientY - mapOffset.y });
    }
  };

  const handleMapTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const distance = Math.hypot(
        touch2.clientX - touch1.clientX,
        touch2.clientY - touch1.clientY
      );

      if (lastPinchDistance > 0) {
        const delta = distance - lastPinchDistance;
        const newScale = Math.max(0.5, Math.min(3, scale + delta * 0.01));
        setScale(newScale);
      }
      setLastPinchDistance(distance);
      setIsDragging(false);
    } else if (e.touches.length === 1 && isDragging) {
      const touch = e.touches[0];
      setMapOffset({
        x: touch.clientX - dragStart.x,
        y: touch.clientY - dragStart.y
      });
    }
  };

  const handleMapTouchEnd = () => {
    setIsDragging(false);
    setLastPinchDistance(0);
  };

  const handleMapWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = -e.deltaY * 0.001;
    const newScale = Math.max(0.5, Math.min(3, scale + delta));
    setScale(newScale);
  };

  // Apply filters to places
  const applyFilters = () => {
    let results = [...MOCK_PLACES];

    if (filters.accessibilityLevel !== 'all') {
      const levelMap: Record<string, AccessibilityLevel> = {
        'excellent': AccessibilityLevel.EXCELLENT,
        'good': AccessibilityLevel.GOOD,
        'moderate': AccessibilityLevel.MODERATE
      };
      results = results.filter(p => p.accessibilityLevel === levelMap[filters.accessibilityLevel]);
    }

    if (filters.distance !== 'all') {
      const distanceKm = parseInt(filters.distance);
      results = results.filter((_, idx) => idx < Math.ceil(MOCK_PLACES.length * (distanceKm / 10)));
    }

    setFilteredPlaces(results);
    setShowFilterPanel(false);
  };

  const handleSmartSearch = async () => {
    if (!searchQuery.trim()) {
      setFilteredPlaces(MOCK_PLACES);
      return;
    }

    setIsSearching(true);
    const placeIds = await getSmartRecommendations(searchQuery);

    if (placeIds.length > 0) {
      const results = MOCK_PLACES.filter(p => placeIds.includes(p.id));
      setFilteredPlaces(results);
    } else {
      setFilteredPlaces([]);
    }
    setIsSearching(false);
  };

  const navigateToPlace = (place: Place) => {
    setSelectedPlace(place);
    setView('PLACE_DETAIL');
  };

  const openCategory = (catId: string) => {
    const CATEGORY_MAP: Record<string, string> = {
      'culture': '文化',
      'outdoors': '户外',
      'food': '餐饮',
      'shopping': '购物',
      'hotel': '酒店',
      'transport': '交通'
    };

    const chineseCat = CATEGORY_MAP[catId] || catId;
    const results = MOCK_PLACES.filter(p => p.category.includes(chineseCat));
    setFilteredPlaces(results);
    setView('FILTER_LIST');
  };

  const handleFilterReset = () => {
    setFilters({ distance: 'all', accessibilityLevel: 'all' });
    setFilteredPlaces(MOCK_PLACES);
    setShowFilterPanel(false);
  };

  // --- View Renderers ---

  const renderView = () => {
    switch (view) {
      case 'HOME':
        return (
          <HomePage
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSearchSubmit={handleSmartSearch}
            isSearching={isSearching}
            places={MOCK_PLACES}
            onPlaceClick={navigateToPlace}
            onCategoryClick={openCategory}
            showFilterPanel={showFilterPanel}
            onFilterClick={() => setShowFilterPanel(!showFilterPanel)}
            filters={filters}
            onFilterChange={setFilters}
            onFilterApply={applyFilters}
            onFilterReset={handleFilterReset}
          />
        );

      case 'MAP':
        return (
          <MapPage
            filteredPlaces={filteredPlaces}
            selectedPlace={selectedPlace}
            onPlaceSelect={setSelectedPlace}
            onPlaceDeselect={() => setSelectedPlace(null)}
            onPlaceDetail={navigateToPlace}
            onReportClick={() => setView('REPORT_FORM')}
            mapOffset={mapOffset}
            scale={scale}
            isDragging={isDragging}
            onMapMouseDown={handleMapMouseDown}
            onMapMouseMove={handleMapMouseMove}
            onMapMouseUp={handleMapMouseUp}
            onMapTouchStart={handleMapTouchStart}
            onMapTouchMove={handleMapTouchMove}
            onMapTouchEnd={handleMapTouchEnd}
            onMapWheel={handleMapWheel}
            onZoomIn={() => setScale(Math.min(3, scale + 0.2))}
            onZoomOut={() => setScale(Math.max(0.5, scale - 0.2))}
            onResetView={() => {
              setScale(1);
              setMapOffset({ x: 0, y: 0 });
            }}
            showFilterPanel={showFilterPanel}
            onFilterClick={() => setShowFilterPanel(!showFilterPanel)}
            filters={filters}
            onFilterChange={setFilters}
            onFilterApply={applyFilters}
            onFilterReset={handleFilterReset}
          />
        );

      case 'EXPLORE':
        return <ExplorePage />;

      case 'ME':
        return <MePage />;

      case 'PLACE_DETAIL':
        return selectedPlace ? (
          <PlaceDetailPage
            place={selectedPlace}
            onBack={() => setView('HOME')}
          />
        ) : null;

      case 'FILTER_LIST':
        return (
          <FilterListPage
            places={filteredPlaces}
            onPlaceClick={navigateToPlace}
            onBack={() => setView('HOME')}
          />
        );

      case 'REPORT_FORM':
        return <ReportFormPage onBack={() => setView('MAP')} />;

      default:
        return null;
    }
  };

  return (
    <div className="font-sans antialiased text-gray-900 max-w-md mx-auto bg-[#F3F4F6] min-h-screen relative shadow-2xl overflow-hidden">
      {renderView()}

      {(view === 'HOME' || view === 'MAP' || view === 'EXPLORE' || view === 'ME') && (
        <TabBar activeTab={view} onTabChange={setView} />
      )}
    </div>
  );
}
