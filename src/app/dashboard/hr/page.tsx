'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Users, Briefcase, CalendarCheck, FileText, LogOut, PlusCircle, BarChart3, UserCheck } from 'lucide-react';

export default function HrDashboard() {
  const router = useRouter();
  const [hrName, setHrName] = useState('HR Manager');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const name = localStorage.getItem('user_name');
    if (name) setHrName(name);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  // Prevent hydration mismatch by returning null until mounted on client
  if (!isMounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* HR Exclusive Sidebar */}
      <aside className="w-64 bg-[#00A8CC] text-white flex flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-white/10 rounded-xl">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-white text-lg">HR Portal</h2>
              <p className="text-xs text-white/80">Recruitment & Staff</p>
            </div>
          </div>

          <nav className="space-y-1">
            <a href="/dashboard/hr" className="flex items-center gap-3 px-4 py-3 bg-white/20 text-white font-medium rounded-xl transition">
              <BarChart3 className="w-5 h-5" /> HR Dashboard
            </a>
            <a href="/employees" className="flex items-center gap-3 px-4 py-3 text-white/90 hover:bg-white/10 font-medium rounded-xl transition">
              <Users className="w-5 h-5" /> Staff Directory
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

      {/* HR Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome, {hrName} (HR Manager)</h1>
            <p className="text-sm text-gray-500">Manage employee records, daily attendance, and leave approvals.</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => router.push('/employees/add')}
              className="px-4 py-2.5 bg-[#00A8CC] hover:bg-[#0092b3] text-white text-sm font-medium rounded-xl shadow-sm transition flex items-center gap-2 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" /> Add Employee
            </button>
          </div>
        </header>

        {/* HR Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="p-3 bg-blue-50 text-[#00A8CC] rounded-xl w-fit mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-gray-500 text-sm font-medium">Total Staff</h3>
            <p className="text-3xl font-bold text-gray-900 mt-1">135</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="p-3 bg-orange-50 text-orange-600 rounded-xl w-fit mb-4">
              <CalendarCheck className="w-6 h-6" />
            </div>
            <h3 className="text-gray-500 text-sm font-medium">Pending Leaves</h3>
            <p className="text-3xl font-bold text-gray-900 mt-1">5</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl w-fit mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-gray-500 text-sm font-medium">New Applicants</h3>
            <p className="text-3xl font-bold text-gray-900 mt-1">12</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="p-3 bg-green-50 text-green-600 rounded-xl w-fit mb-4">
              <UserCheck className="w-6 h-6" />
            </div>
            <h3 className="text-gray-500 text-sm font-medium">Attendance</h3>
            <p className="text-3xl font-bold text-gray-900 mt-1">98%</p>
          </div>
        </div>
      </main>
    </div>
  );
}