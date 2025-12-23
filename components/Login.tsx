
import React, { useState } from 'react';

interface LoginProps {
  onLogin: (success: boolean) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin888') { // Default mock password
      onLogin(true);
    } else {
      setError('密码错误，请联系管理员');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-8">管理后台登录</h2>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">管理密码</label>
            <input 
              type="password" 
              placeholder="请输入管理员密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button className="w-full py-2 bg-[#D4AF37] text-white font-bold rounded-lg hover:opacity-90 transition-opacity">
            立即登录
          </button>
          <div className="text-center">
             <button onClick={() => window.location.hash = '/'} className="text-xs text-gray-400 hover:underline">返回首页</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
