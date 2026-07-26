'use client';

import { useState, useEffect } from 'react';
import { 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  Building2, 
  LayoutDashboard, 
  Users, 
  FileText, 
  FolderKanban, 
  MessageSquare, 
  Shield, 
  Search, 
  Globe, 
  Mail, 
  Bell, 
  ChevronDown, 
  Plus, 
  LogOut,
  Building
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface SalaryRecord {
  id: string;
  month: number;
  year: number;
  basicSalary: number;
  allowances: number;
  bonus: number;
  deductions: number;
  netSalary: number;
  paymentStatus: string;
  employee: {
    employeeCode: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  company: {
    name: string;
  };
}

export default function SalariesPage() {
  const router = useRouter();
  const [salaries, setSalaries] = useState<SalaryRecord[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchSalaries() {
    try {
      const token = localStorage.getItem("hr_token");
      const res = await fetch('/api/salaries', {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (res.status === 401) {
        localStorage.removeItem("hr_token");
        localStorage.removeItem("hr_user");
        router.push("/login");
        return;
      }

      const data = await res.json();
      if (data.success) {
        setSalaries(data.data);
      }
    } catch (error) {
      console.error('Error fetching salaries:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchSalaries();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("hr_token");
    localStorage.removeItem("hr_user");
    router.push("/login");
  };

  const getMonthName = (monthNum: number) => {
    const date = new Date();
    date.setMonth(monthNum - 1);
    return date.toLocaleString('default', { month: 'long' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans">
      {/* Sidebar - Matching exact cyan theme */}
      <aside className="w-64 bg-[#00A8CC] text-white hidden md:flex flex-col flex-shrink-0">
        <div className="p-6 flex items-center gap-2">
          <div className="flex items-center text-white font-black text-3xl tracking-tighter">
            <svg className="w-8 h-8 mr-1" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 22h20L12 2zm0 3.83L18.17 20H5.83L12 5.83z" />
            </svg>
            anez
          </div>
        </div>

        <nav className="mt-2 space-y-1 px-4 text-sm font-medium flex-1">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition text-white/90">
            <LayoutDashboard size={18} /> Dashboard
          </Link>
          
          <div>
            <div className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/10 cursor-pointer text-white/90">
              <div className="flex items-center gap-3">
                <Users size={18} /> Employee
              </div>
              <ChevronDown size={16} />
            </div>
            <div className="pl-11 pr-4 py-2 space-y-2 text-xs font-normal">
              <Link href="/employees" className="block py-1.5 text-white/80 hover:text-white">• Employee</Link>
              <Link href="/designations" className="block py-1.5 text-white/80 hover:text-white">• Designation</Link>
              <Link href="#" className="block py-1.5 text-white/80 hover:text-white">• Documents</Link>
              <Link href="#" className="block py-1.5 text-white/80 hover:text-white">• Assets</Link>
            </div>
          </div>

          {/* Companies Link Added */}
          <Link href="/companies" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition text-white/90">
            <Building size={18} /> Companies
          </Link>

          <Link href="/salaries" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/20 font-semibold transition text-white">
            <FileText size={18} /> Salary
          </Link>
          <Link href="/projects" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition text-white/90">
            <FolderKanban size={18} /> Projects
          </Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition text-white/90">
            <Clock size={18} /> Time Sheet
          </Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition text-white/90">
            <MessageSquare size={18} /> Messages
          </Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition text-white/90">
            <Users size={18} /> Users
          </Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition text-white/90">
            <Shield size={18} /> Role
          </Link>
        </nav>

        {/* Sidebar Logout Button */}
        <div className="p-4 border-t border-white/10">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-white transition text-sm font-semibold"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-100 px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="text-xl font-bold text-slate-800">Hello Thomas 👋</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative w-72">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Search size={16} />
              </span>
              <input 
                type="text" 
                placeholder="Search Here ..." 
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs outline-none text-slate-700 focus:border-[#00A8CC]"
              />
            </div>

            <div className="flex items-center gap-4 text-slate-600">
              <button className="flex items-center gap-1 text-xs font-medium hover:text-slate-900">
                <Globe size={16} /> English <ChevronDown size={14} />
              </button>
              <button className="hover:text-slate-900"><Mail size={18} /></button>
              <button className="hover:text-slate-900 relative">
                <Bell size={18} />
                <span className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full"></span>
              </button>
            </div>

            <div className="flex items-center gap-2 border-l pl-4 border-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces" 
                alt="Jhon Smith" 
                className="w-9 h-9 rounded-full object-cover"
              />
              <div className="text-left">
                <div className="text-xs font-bold text-slate-800 flex items-center gap-1">
                  Jhon Smith <ChevronDown size={12} />
                </div>
                <div className="text-[10px] text-emerald-500 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> online
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <div className="p-8 flex-1">
          <div className="text-xs text-slate-400 mb-6 font-medium flex items-center gap-2">
            <Link href="/" className="hover:underline">Home</Link> &gt; <span className="text-slate-700">Salary</span>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-[#00A8CC]" />
                Payroll & Salaries
              </h1>
              <p className="text-slate-400 text-xs mt-1">
                Track monthly compensation, allowances, deductions, and automated net payroll records.
              </p>
            </div>
            <button className="flex items-center gap-2 bg-[#00A8CC] hover:bg-[#0092b3] text-white px-5 py-2.5 rounded-xl text-xs font-semibold shadow-md transition">
              <Plus size={16} /> Add Salary Record
            </button>
          </div>

          {loading ? (
            <div className="text-center py-20 text-slate-500 text-sm">Loading payroll records...</div>
          ) : salaries.length === 0 ? (
            <div className="text-center py-20 bg-white border border-slate-100 rounded-2xl shadow-sm">
              <DollarSign className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 text-sm font-medium">No salary records found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {salaries.map((sal) => (
                <div key={sal.id} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm relative hover:border-[#00A8CC]/50 transition flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-base font-bold text-slate-800">
                          {sal.employee?.firstName} {sal.employee?.lastName}
                        </h3>
                        <span className="text-[11px] font-mono text-slate-500 bg-slate-50 px-2 py-0.5 rounded-lg border border-slate-200">
                          {sal.employee?.employeeCode}
                        </span>
                      </div>
                      <span className={`px-2.5 py-1 text-[11px] font-semibold rounded-full flex items-center gap-1 ${
                        sal.paymentStatus === 'PAID' 
                          ? 'bg-emerald-50 text-emerald-600' 
                          : 'bg-amber-50 text-amber-600'
                      }`}>
                        {sal.paymentStatus === 'PAID' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                        {sal.paymentStatus}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-indigo-600 mb-4 bg-indigo-50/70 p-2.5 rounded-xl border border-indigo-100">
                      <Building2 className="w-3.5 h-3.5 shrink-0" />
                      <span className="font-semibold truncate">{sal.company?.name}</span> • <span className="text-slate-600">Period: {getMonthName(sal.month)} {sal.year}</span>
                    </div>

                    <div className="space-y-2 text-xs text-slate-600 mb-6 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Basic Salary:</span>
                        <span className="font-semibold text-slate-800">${sal.basicSalary.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Allowances:</span>
                        <span className="font-semibold text-emerald-600">+${sal.allowances.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Bonus:</span>
                        <span className="font-semibold text-emerald-600">+${sal.bonus.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Deductions:</span>
                        <span className="font-semibold text-rose-600">-${sal.deductions.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-xs uppercase tracking-wider text-slate-500 font-bold">Net Salary:</span>
                    <span className="text-lg font-extrabold text-[#00A8CC]">${sal.netSalary.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}