import React, { useState } from 'react';
import { 
  Search, MapPin, Filter, Navigation, Star, Flag, 
  ChevronLeft, Share2, Plus, Phone, Award, CheckCircle,
  MoreHorizontal, Bell, Landmark, Trees, Coffee, ShoppingBag, 
  Hotel, TrainFront, Utensils, ArrowRight
} from 'lucide-react';
import { TabBar } from './components/TabBar';
import { ViewState, Place, AccessibilityLevel } from './types';
import { MOCK_PLACES, MOCK_EVENTS, CATEGORIES } from './constants';
import { getSmartRecommendations } from './services/geminiService';

// --- Icon Mapping ---
const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'culture': <Landmark size={28} strokeWidth={2} />,
  'outdoors': <Trees size={28} strokeWidth={2} />,
  'food': <Coffee size={28} strokeWidth={2} />,
  'shopping': <ShoppingBag size={28} strokeWidth={2} />,
  'hotel': <Hotel size={28} strokeWidth={2} />,
  'transport': <TrainFront size={28} strokeWidth={2} />,
};

// --- Styled Components & Helpers ---

const RatingStars = ({ rating }: { rating: number }) => (
  <div className="flex items-center space-x-0.5 bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full">
    <Star size={10} className="fill-[#F59E0B] text-[#F59E0B]" />
    <span className="text-xs font-bold text-white ml-1">{rating}</span>
  </div>
);

// --- Header Components ---

const MegaHeader = ({ 
  children, 
  title, 
  subtitle,
  height = "h-72",
  showBack = false,
  onBack
}: { 
  children?: React.ReactNode, 
  title?: string, 
  subtitle?: string,
  height?: string,
  showBack?: boolean,
  onBack?: () => void
}) => (
  <div className={`relative ${height} bg-[#1F2937] rounded-b-[3rem] shadow-xl overflow-hidden mb-6`}>
    {/* Decorative Blobs matching reference */}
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

export default function App() {
  const [view, setView] = useState<ViewState>('HOME');
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPlaces, setFilteredPlaces] = useState<Place[]>(MOCK_PLACES);
  const [isSearching, setIsSearching] = useState(false);

  // --- Handlers ---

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
    // Basic filter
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

  // --- View Renderers ---

  const renderHome = () => (
    <div className="pb-24 bg-[#F3F4F6] min-h-screen relative">
      <MegaHeader 
        height="h-64"
        title="Alex, 欢迎回来" 
        subtitle="是时候探索城市了"
      >
        <div className="mt-auto">
          <div className="relative">
             <input
              type="text"
              placeholder="搜索无障碍地点..."
              className="w-full h-12 pl-12 pr-4 rounded-full bg-white text-gray-800 shadow-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSmartSearch()}
            />
            <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
            {isSearching && (
              <div className="absolute right-4 top-3.5 animate-spin rounded-full h-5 w-5 border-b-2 border-[#F59E0B]"></div>
            )}
          </div>
        </div>
      </MegaHeader>

      {/* Categories Grid - Styled like "My Tasks" blocks */}
      <div className="px-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg text-[#1F2937]">分类浏览</h3>
          <span className="text-xs text-gray-400">滑动查看</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {CATEGORIES.slice(0, 4).map((cat, idx) => {
             // Solid block colors from reference
             const cardColors = ['bg-[#10B981]', 'bg-[#F59E0B]', 'bg-[#3B82F6]', 'bg-[#EF4444]'];
             const color = cardColors[idx % 4];
             return (
              <button 
                key={cat.id} 
                onClick={() => openCategory(cat.id)}
                className={`${color} rounded-3xl p-5 text-white shadow-lg flex flex-col items-start justify-between h-32 relative overflow-hidden group`}
              >
                {/* Background decorative ring */}
                <div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full border-4 border-white/20 group-hover:scale-110 transition-transform"></div>
                
                <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
                  {CATEGORY_ICONS[cat.id]}
                </div>
                <div>
                  <div className="font-bold text-xl">{cat.name}</div>
                  <div className="text-white/80 text-xs">查看更多 <ArrowRight size={10} className="inline"/></div>
                </div>
              </button>
             );
          })}
        </div>
      </div>

      {/* Recommended List - Styled like "Today's Task" list */}
      <div className="px-6">
        <h3 className="font-bold text-lg text-[#1F2937] mb-4">为您推荐</h3>
        <div className="space-y-4">
          {MOCK_PLACES.slice(0, 3).map((place, idx) => {
            // Colors for the timeline/cards
            const themeColors = ['bg-[#10B981]', 'bg-[#F59E0B]', 'bg-[#3B82F6]'];
            const themeColor = themeColors[idx % 3];
            
            return (
            <div 
              key={place.id} 
              onClick={() => navigateToPlace(place)}
              className={`bg-white rounded-3xl overflow-hidden shadow-sm flex relative pl-3`}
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
          )})}
        </div>
      </div>
    </div>
  );

  const renderMap = () => (
    <div className="relative h-screen bg-gray-100 overflow-hidden">
      {/* Map Background */}
      <div className="absolute inset-0 bg-gray-200">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'radial-gradient(#1F2937 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}></div>
      </div>

      {/* Header Over Map */}
      <div className="absolute top-0 left-0 right-0 p-6 pt-12 z-10 flex justify-between items-start pointer-events-none">
        <div className="bg-[#1F2937] shadow-xl rounded-full px-5 py-3 flex items-center space-x-3 pointer-events-auto cursor-pointer">
          <div className="bg-[#F59E0B] p-1.5 rounded-full">
             <MapPin size={16} className="text-white" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase">当前位置</p>
            <p className="text-sm font-bold text-white">北京市, 朝阳区</p>
          </div>
        </div>
        <button className="bg-white p-3 rounded-full shadow-lg text-[#1F2937] pointer-events-auto">
          <Filter size={20} />
        </button>
      </div>

      {/* Map Pins */}
      {filteredPlaces.map(place => (
        <button
          key={place.id}
          onClick={() => setSelectedPlace(place)}
          className="absolute transform -translate-x-1/2 -translate-y-full transition-all duration-300 hover:scale-110 focus:outline-none group z-20"
          style={{ left: `${place.coordinates.x}%`, top: `${place.coordinates.y}%` }}
        >
          <div className={`relative flex items-center justify-center w-12 h-12 rounded-full border-4 border-white shadow-xl ${
            selectedPlace?.id === place.id ? 'bg-[#F59E0B] scale-125' : 'bg-[#10B981]'
          }`}>
            <img src={`https://www.svgrepo.com/show/447/wheelchair.svg`} className="w-6 h-6 invert filter brightness-0" alt="pin" />
          </div>
          {/* Tooltip */}
           <div className="absolute top-14 left-1/2 -translate-x-1/2 bg-[#1F2937] px-3 py-1.5 rounded-lg shadow-lg text-[10px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            {place.name}
          </div>
        </button>
      ))}

      {/* Floating Action Button */}
      <button 
        onClick={() => setView('REPORT_FORM')}
        className="absolute bottom-28 right-6 bg-[#F59E0B] text-[#1F2937] px-5 py-4 rounded-full shadow-xl font-bold flex items-center gap-2 z-10 hover:scale-105 transition-transform"
      >
        <Plus size={24} />
        <span>上报</span>
      </button>

      {/* Selected Place Card Overlay */}
      {selectedPlace && view !== 'PLACE_DETAIL' && (
        <div className="absolute bottom-24 left-6 right-6 bg-white rounded-[2rem] shadow-2xl p-5 z-20 animate-slide-up border-l-4 border-[#F59E0B]">
          <div className="flex justify-between items-start mb-2">
            <div onClick={() => navigateToPlace(selectedPlace)} className="flex-1">
              <h3 className="font-bold text-xl text-[#1F2937]">{selectedPlace.name}</h3>
              <p className="text-sm text-gray-400 mb-2">{selectedPlace.address}</p>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-1 bg-[#10B981]/10 text-[#10B981] text-[10px] font-bold rounded uppercase">{selectedPlace.accessibilityLevel}</span>
              </div>
            </div>
            <button onClick={() => setSelectedPlace(null)} className="text-gray-300 hover:text-gray-500 p-2">✕</button>
          </div>
          <div className="flex space-x-3 mt-3">
            <button onClick={() => navigateToPlace(selectedPlace)} className="flex-1 bg-[#1F2937] text-white py-3 rounded-xl font-bold text-sm shadow-md">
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

  const renderPlaceDetail = () => {
    if (!selectedPlace) return null;
    return (
      <div className="bg-[#F3F4F6] min-h-screen pb-6">
        {/* Header Image with Curve */}
        <div className="relative h-80 w-full bg-[#1F2937] rounded-b-[3rem] overflow-hidden shadow-xl">
          <img src={selectedPlace.image} alt={selectedPlace.name} className="w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F2937] to-transparent"></div>

          {/* Nav Bar */}
          <div className="absolute top-12 left-6 right-6 flex justify-between z-10">
            <button onClick={() => setView('HOME')} className="bg-black/30 backdrop-blur-md p-2 rounded-xl text-white border border-white/20">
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
                <span className="px-3 py-1 bg-[#F59E0B] text-black text-xs font-bold rounded-full">{selectedPlace.category}</span>
                <RatingStars rating={selectedPlace.rating} />
             </div>
             <h1 className="text-3xl font-bold mb-1">{selectedPlace.name}</h1>
             <p className="text-gray-300 text-sm flex items-center">
                <MapPin size={14} className="mr-1" /> {selectedPlace.address}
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
              {selectedPlace.facilities.map(f => (
                <div key={f} className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-xl border border-gray-100">
                   <CheckCircle size={16} className="text-[#10B981]" />
                   <span className="text-xs font-bold text-gray-600">{f}</span>
                </div>
              ))}
            </div>
          </div>

          <h3 className="font-bold text-lg text-[#1F2937] mb-3">关于地点</h3>
          <p className="text-gray-500 text-sm leading-7 mb-8 bg-white p-5 rounded-3xl shadow-sm">
            {selectedPlace.description}
          </p>

          <button className="w-full bg-[#F59E0B] text-[#1F2937] py-4 rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center space-x-3 hover:opacity-90 transition">
             <Navigation size={22} />
             <span>开始导航</span>
          </button>
        </div>
      </div>
    );
  };

  const renderExplore = () => (
    <div className="pb-24 bg-[#F3F4F6] min-h-screen relative">
       <MegaHeader title="发现" subtitle="附近的活动与新闻" height="h-48" />

      <div className="px-6 space-y-6 -mt-10 relative z-10">
        {/* Recruiting Card */}
        {MOCK_EVENTS.filter(e => e.type === 'Recruiting').map(event => (
           <div key={event.id} className="bg-white rounded-[2rem] p-1 shadow-lg border border-gray-100">
             <div className="bg-[#EF4444] text-white p-6 rounded-[1.8rem] mb-1 relative overflow-hidden">
                <div className="absolute top-[-20px] right-[-20px] w-24 h-24 bg-white/10 rounded-full"></div>
                <div className="relative z-10">
                  <div className="inline-block px-2 py-1 bg-white/20 rounded-lg text-[10px] font-bold mb-2">急招</div>
                  <h3 className="font-bold text-2xl mb-1">{event.title}</h3>
                  <p className="text-white/80 text-sm">{event.date} • {event.location}</p>
                </div>
             </div>
             <button className="w-full py-3 text-[#1F2937] font-bold text-sm">查看详情</button>
           </div>
        ))}

        {/* Project Card */}
         <div className="bg-[#1F2937] rounded-[2rem] p-6 text-white relative overflow-hidden shadow-xl">
           <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#10B981] rounded-full opacity-20 blur-2xl"></div>
           
           <h3 className="font-bold text-xl mb-2 relative z-10">城市计划</h3>
           <p className="text-gray-400 text-sm mb-6 relative z-10 leading-relaxed">
             帮助我们绘制市中心区域的所有路缘坡道。
           </p>
           <button className="bg-[#10B981] text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md relative z-10">
             加入任务
           </button>
        </div>
      </div>
    </div>
  );

  const renderMe = () => (
    <div className="pb-24 bg-[#F3F4F6] min-h-screen">
       <div className="bg-[#1F2937] rounded-b-[3rem] pt-12 pb-16 px-6 relative overflow-hidden mb-6">
          <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-[#F59E0B] rounded-full opacity-90 z-0"></div>
          <div className="flex flex-col items-center relative z-10">
            <div className="w-24 h-24 rounded-full border-4 border-[#1F2937] bg-white p-1 mb-3">
               <img src="https://picsum.photos/200/200?random=user" alt="User" className="w-full h-full rounded-full object-cover" />
            </div>
            <h1 className="text-2xl font-bold text-white">Alex Chen</h1>
            <p className="text-gray-400 text-sm">无障碍探索者</p>
            <button className="mt-4 px-6 py-2 bg-[#F59E0B] text-[#1F2937] font-bold rounded-full text-sm">
               编辑资料
            </button>
          </div>
       </div>

      <div className="px-6">
        <h3 className="font-bold text-lg text-[#1F2937] mb-4">我的统计</h3>
        <div className="flex gap-4 mb-6">
             <div className="flex-1 bg-[#10B981] rounded-2xl p-4 text-white relative overflow-hidden h-32 flex flex-col justify-center">
                <div className="absolute -right-4 -bottom-4 w-16 h-16 bg-white/20 rounded-full"></div>
                <div className="text-3xl font-bold">12</div>
                <div className="text-xs opacity-80">已发布评论</div>
             </div>
             <div className="flex-1 bg-[#F59E0B] rounded-2xl p-4 text-[#1F2937] relative overflow-hidden h-32 flex flex-col justify-center">
                <div className="absolute -right-4 -bottom-4 w-16 h-16 bg-white/20 rounded-full"></div>
                <div className="text-3xl font-bold">5</div>
                <div className="text-xs opacity-80">上报地点</div>
             </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-3">
          {[
            { icon: <Star size={20} />, label: "我的收藏", color: "text-[#F59E0B]" },
            { icon: <MapPin size={20} />, label: "签到记录", color: "text-[#10B981]" },
            { icon: <Flag size={20} />, label: "我的上报", color: "text-[#EF4444]" },
          ].map((item, i) => (
            <button key={i} className="w-full bg-white p-4 rounded-2xl shadow-sm flex items-center space-x-4 border-l-4 border-transparent hover:border-[#1F2937] transition-all">
               <div className={`p-2 rounded-lg bg-gray-50 ${item.color}`}>
                 {item.icon}
               </div>
               <span className="font-bold text-[#1F2937] flex-1 text-left">{item.label}</span>
               <ChevronLeft size={16} className="text-gray-400 rotate-180" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderFilterList = () => (
    <div className="pb-24 bg-[#F3F4F6] min-h-screen">
      <div className="bg-[#1F2937] p-4 pt-12 sticky top-0 z-20 flex items-center space-x-4 shadow-lg">
        <button onClick={() => setView('HOME')} className="p-2 bg-white/10 rounded-xl text-white">
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-bold text-xl text-white">搜索结果</h1>
      </div>
      <div className="p-6 space-y-5">
        {filteredPlaces.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
               <Search size={30} className="text-gray-400" />
            </div>
            <p className="text-gray-500 font-medium">未找到相关地点。</p>
          </div>
        ) : (
          filteredPlaces.map(place => (
            <div 
              key={place.id} 
              onClick={() => navigateToPlace(place)}
              className="bg-white rounded-3xl overflow-hidden shadow-sm flex flex-col"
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

  const renderReportForm = () => (
    <div className="pb-24 bg-[#F3F4F6] min-h-screen">
       <div className="px-6 pt-12 pb-6 flex items-center space-x-4 bg-[#1F2937] text-white">
        <button onClick={() => setView('MAP')} className="p-2 bg-white/10 rounded-xl text-white">
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-bold text-xl">新上报</h1>
      </div>
      <div className="px-6 space-y-6 mt-6">
        <div className="bg-white p-6 rounded-[2rem] shadow-sm">
          <label className="block text-sm font-bold text-[#1F2937] mb-3 ml-1">地点名称</label>
          <input type="text" className="w-full border-2 border-gray-100 bg-white rounded-xl p-4 text-gray-700 placeholder-gray-300 focus:outline-none focus:border-[#F59E0B]" placeholder="例如：市中心公园 B 入口" />
        </div>
        
        <div className="bg-white p-6 rounded-[2rem] shadow-sm">
          <label className="block text-sm font-bold text-[#1F2937] mb-3 ml-1">照片证据</label>
          <div className="border-2 border-dashed border-gray-200 rounded-2xl h-32 flex flex-col items-center justify-center text-gray-400 bg-gray-50/50 hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-[#F59E0B] rounded-full shadow-sm flex items-center justify-center mb-2 text-[#1F2937]">
               <Plus size={20} />
            </div>
            <span className="text-xs font-bold">点击上传</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[2rem] shadow-sm">
          <label className="block text-sm font-bold text-[#1F2937] mb-3 ml-1">现有设施</label>
          <div className="grid grid-cols-2 gap-3">
            {['坡道', '直梯', '无障碍卫生间', '宽门', '停车位'].map(opt => (
              <label key={opt} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-orange-50 transition-colors group border border-transparent hover:border-[#F59E0B]">
                <div className="w-5 h-5 rounded border border-gray-300 bg-white flex items-center justify-center group-hover:border-[#F59E0B]">
                    <input type="checkbox" className="opacity-0 w-full h-full cursor-pointer" />
                </div>
                <span className="text-xs font-bold text-gray-600">{opt}</span>
              </label>
            ))}
          </div>
        </div>

        <button className="w-full bg-[#F59E0B] text-[#1F2937] font-bold py-4 rounded-2xl shadow-lg mt-4 text-lg">
          提交上报
        </button>
      </div>
    </div>
  );

  // --- Main Switch ---

  return (
    <div className="font-sans antialiased text-gray-900 max-w-md mx-auto bg-[#F3F4F6] min-h-screen relative shadow-2xl overflow-hidden">
      {view === 'HOME' && renderHome()}
      {view === 'MAP' && renderMap()}
      {view === 'EXPLORE' && renderExplore()}
      {view === 'ME' && renderMe()}
      {view === 'PLACE_DETAIL' && renderPlaceDetail()}
      {view === 'FILTER_LIST' && renderFilterList()}
      {view === 'REPORT_FORM' && renderReportForm()}
      
      {(view === 'HOME' || view === 'MAP' || view === 'EXPLORE' || view === 'ME') && (
        <TabBar activeTab={view} onTabChange={setView} />
      )}
    </div>
  );
}