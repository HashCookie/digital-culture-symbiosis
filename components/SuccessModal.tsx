
import React from 'react';
import { CheckCircle, X } from 'lucide-react';

interface SuccessModalProps {
  onClose: () => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white w-full max-w-sm rounded-3xl p-8 relative shadow-2xl animate-in zoom-in slide-in-from-bottom-4">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors"
        >
          <X size={24} />
        </button>

        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-500 mx-auto mb-4">
            <CheckCircle size={40} />
          </div>
          
          <h3 className="text-2xl font-bold text-[#1E1E1E] mb-2">报名成功！</h3>
          <p className="text-gray-500 text-sm mb-6">请扫码加入活动专属群<br/>具体时间及详情将在群内实时同步</p>
          
          <div className="bg-[#F5F5F5] p-4 rounded-2xl inline-block mb-6 border border-gray-100">
            {/* Placeholder for WeChat QR Code */}
            <img 
              src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://u.wechat.com/dummy-group-invite" 
              alt="WeChat Group QR" 
              className="w-40 h-40 mx-auto"
            />
            <p className="mt-3 text-[#D4AF37] font-bold text-xs">扫码进群，解锁更多活动福利</p>
          </div>

          <button 
            onClick={onClose}
            className="w-full py-4 bg-[#1E1E1E] text-white rounded-xl font-bold hover:bg-black transition-colors active:scale-95"
          >
            已扫码，关闭
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;
