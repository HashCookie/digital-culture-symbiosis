
import React, { useState, useEffect } from 'react';
import { Registration } from '../types';
import { Download, LogOut, BarChart3, Users, MousePointer2 } from 'lucide-react';

interface AdminDashboardProps {
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [data, setData] = useState<Registration[]>([]);
  const [stats, setStats] = useState({ views: 0, registrations: 0 });

  useEffect(() => {
    const registrations = JSON.parse(localStorage.getItem('event_registrations') || '[]');
    const siteStats = JSON.parse(localStorage.getItem('site_stats') || '{"views":0, "registrations":0}');
    setData(registrations);
    setStats(siteStats);
  }, []);

  const exportToCSV = () => {
    const headers = ['ID', '姓名', '手机号', '提交时间'];
    const rows = data.map(r => [r.id, r.name, r.phone, r.timestamp]);
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers, ...rows].map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `registrations_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const clearData = () => {
      if(window.confirm('确定要清除所有数据吗？此操作不可逆。')) {
          localStorage.removeItem('event_registrations');
          setData([]);
      }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#D4AF37] text-xl">数商大学管理后台</span>
          <span className="bg-gray-100 text-gray-500 px-2 py-0.5 rounded text-[10px]">V1.0.2</span>
        </div>
        <button onClick={onLogout} className="text-gray-500 hover:text-red-500 flex items-center gap-1 text-sm font-medium">
          <LogOut size={18} /> 退出登录
        </button>
      </nav>

      <main className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 text-sm">总访问量 (PV)</p>
                <h3 className="text-2xl font-bold mt-1">{stats.views}</h3>
              </div>
              <MousePointer2 className="text-blue-500" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 text-sm">报名成功人数</p>
                <h3 className="text-2xl font-bold mt-1">{data.length}</h3>
              </div>
              <Users className="text-green-500" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-yellow-500">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 text-sm">表单转化率</p>
                <h3 className="text-2xl font-bold mt-1">
                  {stats.views > 0 ? ((data.length / stats.views) * 100).toFixed(1) : '0.0'}%
                </h3>
              </div>
              <BarChart3 className="text-yellow-500" />
            </div>
          </div>
        </div>

        {/* Action Header */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">报名数据明细</h2>
          <div className="flex gap-3">
             <button 
              onClick={clearData}
              className="px-4 py-2 border border-red-200 text-red-500 rounded-lg hover:bg-red-50 text-sm"
            >
              清空数据
            </button>
            <button 
              onClick={exportToCSV}
              className="bg-[#1E1E1E] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-black text-sm"
            >
              <Download size={18} /> 导出Excel (CSV)
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b text-xs uppercase text-gray-400">
                <tr>
                  <th className="px-6 py-4 font-semibold">姓名</th>
                  <th className="px-6 py-4 font-semibold">手机号码</th>
                  <th className="px-6 py-4 font-semibold">提交时间</th>
                  <th className="px-6 py-4 font-semibold">来源</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {data.length > 0 ? (
                  data.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-800">{item.name}</td>
                      <td className="px-6 py-4 text-gray-600">{item.phone}</td>
                      <td className="px-6 py-4 text-gray-400 text-sm">{item.timestamp}</td>
                      <td className="px-6 py-4">
                        <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-[10px]">抖音信息流</span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-gray-400 italic">
                      暂无报名数据
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
