
import React, { useState } from 'react';
import { COLORS } from '../constants';
import { Loader2 } from 'lucide-react';

interface RegistrationFormProps {
  onSuccess: () => void;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [errors, setErrors] = useState({ name: '', phone: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validatePhone = (phone: string) => {
    return /^1[3-9]\d{9}$/.test(phone);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear errors on change
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let hasError = false;
    const newErrors = { name: '', phone: '' };

    if (!formData.name.trim()) {
      newErrors.name = '请输入您的真实姓名';
      hasError = true;
    }
    
    if (!validatePhone(formData.phone)) {
      newErrors.phone = '请输入正确的11位手机号码';
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      const registrations = JSON.parse(localStorage.getItem('event_registrations') || '[]');
      const newReg = {
        id: Date.now().toString(),
        name: formData.name,
        phone: formData.phone,
        timestamp: new Date().toLocaleString()
      };
      localStorage.setItem('event_registrations', JSON.stringify([...registrations, newReg]));
      
      // Update stats
      const stats = JSON.parse(localStorage.getItem('site_stats') || '{}');
      localStorage.setItem('site_stats', JSON.stringify({ ...stats, registrations: (stats.registrations || 0) + 1 }));

      setIsSubmitting(false);
      onSuccess();
      setFormData({ name: '', phone: '' });
    }, 1200);
  };

  return (
    <section className="py-20 px-6 bg-[#F5F5F5]">
      <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-[#D4AF37]/20">
        <div className="text-center mb-10">
          <h2 className="font-art text-2xl md:text-3xl font-bold text-[#1E1E1E] mb-2">立即报名 · 参会预约</h2>
          <p className="text-gray-400 text-sm">由于名额稀缺，请务必填写准确真实信息</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-[#1E1E1E] flex justify-between">
              姓名 <span className="text-red-500 font-normal">* 必填</span>
            </label>
            <input 
              type="text"
              name="name"
              autoComplete="name"
              placeholder="请输入您的真实姓名"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-gray-50 border-2 rounded-xl focus:outline-none transition-colors ${errors.name ? 'border-red-400' : 'border-transparent focus:border-[#D4AF37]'}`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">✕ {errors.name}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-[#1E1E1E] flex justify-between">
              手机号码 <span className="text-red-500 font-normal">* 必填</span>
            </label>
            <input 
              type="tel"
              name="phone"
              placeholder="请输入11位手机号码"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-gray-50 border-2 rounded-xl focus:outline-none transition-colors ${errors.phone ? 'border-red-400' : 'border-transparent focus:border-[#D4AF37]'}`}
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">✕ {errors.phone}</p>}
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full h-14 gilded-bg text-[#1E1E1E] font-bold rounded-xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 text-lg disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" size={24} />
                提交中...
              </>
            ) : (
              '立即报名 · 锁定名额'
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-400 text-[10px] md:text-xs">
            提交即视为同意<button className="text-[#D4AF37] underline mx-1">活动须知</button>，我们将严格保护您的个人信息
          </p>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
