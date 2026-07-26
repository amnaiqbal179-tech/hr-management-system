'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, Calendar, Clock, FileText, LogOut, CheckCircle2 } from 'lucide-react';

export default function EmployeeDashboard() {
  const router = useRouter();
  const [userName, setUserName] = useState('Employee');

  useEffect(() => {
    const name = localStorage.getItem('user_name');
    if (name) setUserName(name);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Consistent Blue Sidebar for Employee */}
      <aside className="w-64 bg-[#00A8CC] text-white flex flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-white/10 rounded-xl">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-white text-base">Employee Portal</h2>
              <p className="text-xs text-white/80">Self-Service Desk</p>
            </div>
          </div>

          <nav className="space-y-1">
            <a href="/dashboard/employee" className="flex items-center gap-3 px-4 py-3 bg-white/20 text-white font-medium rounded-xl transition">
              <Calendar className="w-5 h-5" /> My Attendance
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-white/90 hover:bg-white/10 font-medium rounded-xl transition">
              <FileText className="w-5 h-5" /> Leave Requests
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

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome, {userName}!</h1>
            <p className="text-sm text-gray-500">Here is your personal attendance and activity overview.</p>
          </div>
          <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-xl text-xs font-semibold border border-green-100">
            <CheckCircle2 className="w-4 h-4" /> Status: Active / On-Duty
          </div>
        </header>

        {/* Employee Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="p-3 bg-blue-50 text-[#00A8CC] rounded-xl w-fit mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-gray-500 text-sm font-medium">Monthly Attendance</h3>
            <p className="text-3xl font-bold text-gray-900 mt-1">22 Days</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="p-3 bg-orange-50 text-orange-600 rounded-xl w-fit mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-gray-500 text-sm font-medium">Remaining Leaves</h3>
            <p className="text-3xl font-bold text-gray-900 mt-1">12 Days</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl w-fit mb-4">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-gray-500 text-sm font-medium">Next Payroll Date</h3>
            <p className="text-xl font-bold text-gray-900 mt-2">Aug 01, 2026</p>
          </div>
        </div>
      </main>
    </div>
  );
}