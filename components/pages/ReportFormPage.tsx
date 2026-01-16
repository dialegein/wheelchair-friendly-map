import React from 'react';
import { ChevronLeft, Plus } from 'lucide-react';

interface ReportFormPageProps {
  onBack: () => void;
}

export const ReportFormPage: React.FC<ReportFormPageProps> = ({ onBack }) => {
  return (
    <div className="pb-24 bg-[#F3F4F6] min-h-screen">
      <div className="px-6 pt-12 pb-6 flex items-center space-x-4 bg-[#1F2937] text-white">
        <button onClick={onBack} className="p-2 bg-white/10 rounded-xl text-white">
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
};
