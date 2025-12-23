
import React from 'react';
import { HIGHLIGHTS, SPEAKERS, COLORS } from '../constants';

const ValueSection: React.FC = () => {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      {/* 4 Core Values */}
      <div className="text-center mb-16">
        <h2 className="font-art text-3xl md:text-4xl font-bold mb-4 relative inline-block">
          核心亮点
          <div className="absolute -bottom-2 left-0 w-full h-1 bg-[#D4AF37] opacity-30" />
        </h2>
        <p className="text-gray-500 mt-4">为您开启数字文化新航向</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
        {HIGHLIGHTS.map((item, idx) => (
          <div 
            key={idx} 
            className="p-8 bg-[#F5F5F5] rounded-xl border border-transparent hover:border-[#D4AF37] transition-all duration-300 shadow-sm hover:shadow-xl group"
          >
            <div className="text-[#D4AF37] mb-4 group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <h3 className="font-bold text-xl mb-3 text-[#D4AF37]">{item.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Trust Endorsement */}
      <div className="bg-[#1E1E1E] rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37] opacity-10 rounded-full -translate-y-1/2 translate-x-1/2" />
        
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2">
            <h3 className="font-art text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-1 bg-[#D4AF37]" />
              受邀大咖
            </h3>
            <div className="flex flex-col gap-6">
              {SPEAKERS.map((speaker, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-white/5 p-4 rounded-xl hover:bg-white/10 transition-colors">
                  <img src={speaker.avatar} alt={speaker.name} className="w-16 h-16 rounded-full border-2 border-[#D4AF37]" />
                  <div>
                    <h4 className="font-bold text-lg text-[#D4AF37]">{speaker.name}</h4>
                    <p className="text-gray-400 text-sm">{speaker.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <h3 className="font-art text-2xl md:text-3xl font-bold mb-8 text-right lg:text-left flex items-center justify-end lg:justify-start gap-3">
              往期精彩
              <span className="w-8 h-1 bg-[#D4AF37]" />
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/seed/event1/400/300" className="rounded-lg shadow-lg opacity-90 hover:opacity-100 transition-opacity" alt="Past event 1" />
              <img src="https://picsum.photos/seed/event2/400/300" className="rounded-lg shadow-lg opacity-90 hover:opacity-100 transition-opacity" alt="Past event 2" />
              <img src="https://picsum.photos/seed/event3/400/300" className="rounded-lg shadow-lg col-span-2 h-48 object-cover opacity-90 hover:opacity-100 transition-opacity" alt="Past event 3" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueSection;
