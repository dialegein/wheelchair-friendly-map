import React from 'react';
import { MegaHeader } from '../common/MegaHeader';
import { Event } from '../../types';
import { MOCK_EVENTS } from '../../constants';

interface ExplorePageProps {}

export const ExplorePage: React.FC<ExplorePageProps> = () => {
  return (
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
};
