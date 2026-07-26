'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Users, Building2, Briefcase, ShieldCheck, LogOut, PlusCircle, BarChart3, Settings } from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();
  const [adminName, setAdminName] = useState('Admin');

  useEffect(() => {
    const name = localStorage.getItem('user_name');
    if (name) setAdminName(name);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Admin Exclusive Sidebar */}
      <aside className="w-64 bg-[#00A8CC] text-white flex flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-white/10 rounded-xl">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-white text-lg">Admin Panel</h2>
              <p className="text-xs text-white/80">Super Administrator</p>
            </div>
          </div>

          <nav className="space-y-1">
            <a href="/dashboard/admin" className="flex items-center gap-3 px-4 py-3 bg-white/20 text-white font-medium rounded-xl transition">
              <BarChart3 className="w-5 h-5" /> Admin Overview
            </a>
            <a href="/companies" className="flex items-center gap-3 px-4 py-3 text-white/90 hover:bg-white/10 font-medium rounded-xl transition">
              <Building2 className="w-5 h-5" /> Manage Companies
            </a>
            <a href="/designations" className="flex items-center gap-3 px-4 py-3 text-white/90 hover:bg-white/10 font-medium rounded-xl transition">
              <Briefcase className="w-5 h-5" /> System Roles
            </a>
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-white/90 hover:bg-red-600/50 font-medium rounded-xl transition w-full cursor-pointer"
        >
          <LogOut className="w-5 h-5" /> Logout
        </button>
      </aside>

      {/* Admin Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome, {adminName} (Admin)</h1>
            <p className="text-sm text-gray-500">You have full super-admin privileges across all companies and systems.</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => router.push('/companies')}
              className="px-4 py-2.5 bg-[#00A8CC] hover:bg-[#0092b3] text-white text-sm font-medium rounded-xl shadow-sm transition flex items-center gap-2 cursor-pointer"
            >
              <Building2 className="w-4 h-4" /> Add Company
            </button>
          </div>
        </header>

        {/* Admin Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl w-fit mb-4">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="text-gray-500 text-sm font-medium">Registered Companies</h3>
            <p className="text-3xl font-bold text-gray-900 mt-1">4</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="p-3 bg-blue-50 text-[#00A8CC] rounded-xl w-fit mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-gray-500 text-sm font-medium">Total System Users</h3>
            <p className="text-3xl font-bold text-gray-900 mt-1">148</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="p-3 bg-orange-50 text-orange-600 rounded-xl w-fit mb-4">
              <Settings className="w-6 h-6" />
            </div>
            <h3 className="text-gray-500 text-sm font-medium">System Status</h3>
            <p className="text-2xl font-bold text-green-600 mt-2">Active & Secure</p>
          </div>
        </div>
      </main>
    </div>
  );
}