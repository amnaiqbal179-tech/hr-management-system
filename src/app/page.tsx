'use client';

import { useState, useEffect } from 'react';
import { 
  Building2, 
  Users, 
  Briefcase, 
  DollarSign, 
  ArrowUpRight, 
  TrendingUp, 
  ShieldCheck, 
  Layers 
} from 'lucide-react';
import Link from 'next/link';

interface DashboardStats {
  companiesCount: number;
  employeesCount: number;
  projectsCount: number;
  totalSalaries: number;
}

export default function DashboardHome() {
  const [stats, setStats] = useState<DashboardStats>({
    companiesCount: 0,
    employeesCount: 0,
    projectsCount: 0,
    totalSalaries: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const [compRes, empRes, projRes, salRes] = await Promise.all([
          fetch('/api/companies'),
          fetch('/api/employees'),
          fetch('/api/projects'),
          fetch('/api/salaries'),
        ]);

        const compData = await compRes.json();
        const empData = await empRes.json();
        const projData = await projRes.json();
        const salData = await salRes.json();

        const salariesList = salData.success ? salData.data : [];
        const sumSalaries = salariesList.reduce((acc: number, curr: any) => acc + (Number(curr.netSalary) || 0), 0);

        setStats({
          companiesCount: compData.success ? compData.data.length : 0,
          employeesCount: empData.success ? empData.data.length : 0,
          projectsCount: projData.success ? projData.data.length : 0,
          totalSalaries: sumSalaries,
        });
      } catch (error) {
        console.error('Error loading dashboard summary:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-500" />
            HR Management System Dashboard
          </h1>
          <p className="text-slate-400 mt-1">
            Enterprise resource planning, multi-company payroll, and workforce analytics.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/api/companies"
            target="_blank"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg text-sm transition shadow-lg shadow-indigo-600/20"
          >
            API Endpoints Check
          </Link>
        </div>
      </div>

      {/* Analytics Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {/* Total Companies */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl relative overflow-hidden group hover:border-indigo-500/50 transition">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Active Companies</p>
              <h3 className="text-3xl font-extrabold text-white mt-2">
                {loading ? '...' : stats.companiesCount}
              </h3>
            </div>
            <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl group-hover:scale-110 transition">
              <Building2 className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-emerald-400 gap-1 font-medium">
            <TrendingUp className="w-3.5 h-3.5" /> Multi-tenant organization setup
          </div>
        </div>

        {/* Total Employees */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl relative overflow-hidden group hover:border-blue-500/50 transition">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Total Workforce</p>
              <h3 className="text-3xl font-extrabold text-white mt-2">
                {loading ? '...' : stats.employeesCount}
              </h3>
            </div>
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl group-hover:scale-110 transition">
              <Users className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-blue-400 gap-1 font-medium">
            <ArrowUpRight className="w-3.5 h-3.5" /> Hierarchy & Subordinates active
          </div>
        </div>

        {/* Total Projects */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl relative overflow-hidden group hover:border-purple-500/50 transition">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Active Projects</p>
              <h3 className="text-3xl font-extrabold text-white mt-2">
                {loading ? '...' : stats.projectsCount}
              </h3>
            </div>
            <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl group-hover:scale-110 transition">
              <Briefcase className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-purple-400 gap-1 font-medium">
            <Layers className="w-3.5 h-3.5" /> Department assignment tracking
          </div>
        </div>

        {/* Total Payroll */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl relative overflow-hidden group hover:border-emerald-500/50 transition">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Total Monthly Payroll</p>
              <h3 className="text-3xl font-extrabold text-white mt-2">
                ${loading ? '...' : stats.totalSalaries.toLocaleString()}
              </h3>
            </div>
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl group-hover:scale-110 transition">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-emerald-400 gap-1 font-medium">
            <TrendingUp className="w-3.5 h-3.5" /> Backend auto-calculated net
          </div>
        </div>
      </div>

      {/* Quick Navigation / Management Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link href="/companies" className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 backdrop-blur hover:border-indigo-500/50 transition group block">
          <h3 className="text-lg font-semibold text-white mb-2 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-indigo-400" /> Companies
            </span>
            <span className="text-xs text-indigo-400 group-hover:translate-x-1 transition">View →</span>
          </h3>
          <p className="text-slate-400 text-sm mb-4">
            Manage corporate profiles and branch settings.
          </p>
          <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2.5 py-1 rounded font-medium">
            Active Module
          </span>
        </Link>

        <Link href="/employees" className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 backdrop-blur hover:border-blue-500/50 transition group block">
          <h3 className="text-lg font-semibold text-white mb-2 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" /> Employees
            </span>
            <span className="text-xs text-blue-400 group-hover:translate-x-1 transition">View →</span>
          </h3>
          <p className="text-slate-400 text-sm mb-4">
            Track staff details and reporting managers.
          </p>
          <span className="text-xs bg-blue-500/20 text-blue-300 px-2.5 py-1 rounded font-medium">
            Active Module
          </span>
        </Link>

        <Link href="/projects" className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 backdrop-blur hover:border-purple-500/50 transition group block">
          <h3 className="text-lg font-semibold text-white mb-2 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-purple-400" /> Projects
            </span>
            <span className="text-xs text-purple-400 group-hover:translate-x-1 transition">View →</span>
          </h3>
          <p className="text-slate-400 text-sm mb-4">
            Active projects and team allocations.
          </p>
          <span className="text-xs bg-purple-500/20 text-purple-300 px-2.5 py-1 rounded font-medium">
            Active Module
          </span>
        </Link>

        <Link href="/salaries" className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 backdrop-blur hover:border-emerald-500/50 transition group block">
          <h3 className="text-lg font-semibold text-white mb-2 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-400" /> Salaries
            </span>
            <span className="text-xs text-emerald-400 group-hover:translate-x-1 transition">View →</span>
          </h3>
          <p className="text-slate-400 text-sm mb-4">
            Payroll calculations, allowances, and bonuses.
          </p>
          <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded font-medium">
            Active Module
          </span>
        </Link>
      </div>
    </div>
  );
}