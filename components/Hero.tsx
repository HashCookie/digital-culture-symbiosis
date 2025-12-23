
import React from 'react';
import { COLORS } from '../constants';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center bg-[#1E1E1E] overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#1E1E1E] via-[#2A3B4C] to-[#1E1E1E]" />
        <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 80 Q 25 20, 50 80 T 100 80" fill="none" stroke={COLORS.gilded} strokeWidth="0.1" strokeDasharray="1,2" />
          <circle cx="20" cy="30" r="0.5" fill={COLORS.gilded} className="animate-pulse" />
          <circle cx="80" cy="70" r="0.3" fill={COLORS.gilded} />
        </svg>
      </div>

      {/* Header Info */}
      <div className="absolute top-0 w-full px-6 py-8 flex justify-between items-start z-20">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 border-2 border-[#D4AF37] rounded-full flex items-center justify-center text-[#D4AF37] font-bold text-lg">
            S
          </div>
          <div className="hidden md:block text-white font-bold tracking-widest text-xl">数商大学</div>
        </div>
        <div className="bg-red-600 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-lg animate-bounce">
          免费参会
        </div>
      </div>

      {/* Main Title Area */}
      <div className="relative z-10 text-center px-4 max-w-4xl animate-fade-in-up">
        <h2 className="font-art text-white text-lg md:text-2xl mb-2 tracking-[0.2em] opacity-80">数商大学 · 杭州</h2>
        <h1 className="font-art text-3xl md:text-6xl text-white font-bold leading-tight mb-6">
          <span style={{ 
            textShadow: `0 0 1px ${COLORS.gilded}, 0 0 2px ${COLORS.gilded}`,
            WebkitTextStroke: `1px ${COLORS.gilded}`
          }} className="block mb-2">数艺共生·智启新局</span>
          <span className="text-2xl md:text-4xl block opacity-90">数字文化行业交流会</span>
        </h1>
        
        <p className="text-[#888888] text-sm md:text-lg mb-4 tracking-widest">
          趋势解读 · 资源对接 · 跨界融合
        </p>
        
        <div className="inline-block border-b-2 border-red-500 pb-1 mb-12">
          <span className="text-white font-bold md:text-xl">地点：杭州市</span>
        </div>

        <div className="flex flex-col items-center">
          <button 
            onClick={onCtaClick}
            className="group relative px-12 py-4 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#1E1E1E] font-bold rounded-lg text-lg shadow-xl hover:scale-105 transition-transform duration-300 border-2 border-black"
          >
            立即报名
            <div className="absolute -inset-1 bg-[#D4AF37] opacity-20 blur-md group-hover:opacity-40 transition-opacity" />
          </button>
          <span className="mt-3 text-gray-400 text-xs tracking-wider">点击锁定稀缺参会名额</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 animate-bounce opacity-40">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
