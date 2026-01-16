import React from 'react';
import { Star, MapPin, Flag, ChevronLeft } from 'lucide-react';

interface MePageProps {}

export const MePage: React.FC<MePageProps> = () => {
  return (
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
};
