
import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-12 px-6 border-t border-gray-100">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        <div className="flex flex-col md:flex-row gap-8 items-center justify-center mb-10">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
               <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=customer-service" alt="CS QR" className="w-20 h-20" />
            </div>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <MessageSquare size={12} /> 扫码联系客服咨询
            </p>
          </div>

          <a href="tel:400-888-999" className="flex flex-col items-center group">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-2 group-hover:scale-110 transition-transform">
              <Phone size={24} />
            </div>
            <p className="text-lg font-bold text-[#1E1E1E]">400-888-9999</p>
            <p className="text-xs text-gray-400">点击直接拨打咨询电话</p>
          </a>
        </div>

        <div className="space-y-2">
          <div className="flex gap-4 justify-center text-xs text-[#888888]">
            <button className="hover:text-[#D4AF37]">活动须知</button>
            <span>|</span>
            <button className="hover:text-[#D4AF37]">隐私协议</button>
            <span>|</span>
            <button className="hover:text-[#D4AF37]">联系我们</button>
          </div>
          <p className="text-[#888888] text-[10px] md:text-xs">
            © {new Date().getFullYear()} 数商大学 数字文化行业交流平台 保留所有权利
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
