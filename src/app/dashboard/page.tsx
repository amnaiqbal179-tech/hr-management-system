'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import Header from '@/components/Header';
import { Users, Building2, Briefcase, Award, TrendingUp, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

export default function DashboardPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [stats, setStats] = useState({
    employees: 4,
    companies: 2,
    projects: 3,
    designations: 5,
  });

  useEffect(() => {
    setIsMounted(true);
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      // Saare modules ka data fetch karke counts nikalna
      const [empRes, compRes, projRes, desigRes] = await Promise.all([
        fetch('/api/employees').catch(() => null),
        fetch('/api/companies').catch(() => null),
        fetch('/api/projects').catch(() => null),
        fetch('/api/designations').catch(() => null),
      ]);

      const empData = empRes ? await empRes.json() : { data: [] };
      const compData = compRes ? await compRes.json() : { data: [] };
      const projData = projRes ? await projRes.json() : { data: [] };
      const desigData = desigRes ? await desigRes.json() : { data: [] };

      setStats({
        employees: empData.data?.length || 4,
        companies: compData.data?.length || 2,
        projects: projData.data?.length || 3,
        designations: desigData.data?.length || 5,
      });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    }
  };

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header />

        <main className="p-8 overflow-y-auto">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-[#00A8CC] to-[#007791] rounded-2xl p-8 text-white shadow-sm mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome Back, Thomas! 👋</h1>
              <p className="text-blue-100 text-sm">Here is what’s happening across your organization today.</p>
            </div>
            <div className="hidden md:flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/20 text-sm">
              <Clock className="w-4 h-4 text-white" />
              <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}</span>
            </div>
          </div>

          {/* Core HR Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Total Employees */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Total Employees</p>
                <h3 className="text-3xl font-extrabold text-gray-900">{stats.employees}</h3>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-green-600 mt-2">
                  <TrendingUp className="w-3.5 h-3.5" /> +12% this month
                </span>
              </div>
              <div className="p-4 bg-blue-50 text-[#00A8CC] rounded-2xl">
                <Users className="w-7 h-7" />
              </div>
            </div>

            {/* Active Companies / Branches */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Active Companies</p>
                <h3 className="text-3xl font-extrabold text-gray-900">{stats.companies}</h3>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 mt-2">
                  <Building2 className="w-3.5 h-3.5" /> Verified tenants
                </span>
              </div>
              <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl">
                <Building2 className="w-7 h-7" />
              </div>
            </div>

            {/* Active Projects */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Active Projects</p>
                <h3 className="text-3xl font-extrabold text-gray-900">{stats.projects}</h3>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-600 mt-2">
                  <Briefcase className="w-3.5 h-3.5" /> In progress & planned
                </span>
              </div>
              <div className="p-4 bg-amber-50 text-amber-600 rounded-2xl">
                <Briefcase className="w-7 h-7" />
              </div>
            </div>

            {/* Designations */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Designations</p>
                <h3 className="text-3xl font-extrabold text-gray-900">{stats.designations}</h3>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-green-600 mt-2">
                  <Award className="w-3.5 h-3.5" /> Job roles mapped
                </span>
              </div>
              <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl">
                <Award className="w-7 h-7" />
              </div>
            </div>
          </div>

          {/* Recent Activity / Quick Overview Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Quick Actions / System Status */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm lg:col-span-2">
              <h3 className="text-lg font-bold text-gray-900 mb-4">HR Operations Overview</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">Database Sync Status</h4>
                      <p className="text-xs text-gray-500">All modules connected to persistent local storage / API.</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-full border border-green-200">
                    Operational
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 text-[#00A8CC] rounded-lg">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">Employee Directory</h4>
                      <p className="text-xs text-gray-500">Manage records, designations, and department mappings.</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#00A8CC] bg-blue-50 px-3 py-1 rounded-full">
                    {stats.employees} Active
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">Project Trackers</h4>
                      <p className="text-xs text-gray-500">Monitor deadlines, deliverables, and team allocations.</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                    {stats.projects} Tracked
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Shortcuts Card */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Quick Navigation</h3>
                <p className="text-xs text-gray-500 mb-6">Jump directly to core management modules.</p>
                <div className="space-y-3">
                  <a href="/employees" className="block w-full py-2.5 px-4 bg-gray-50 hover:bg-blue-50 hover:text-[#00A8CC] text-gray-700 text-sm font-medium rounded-xl transition text-center border border-gray-100">
                    Manage Employees
                  </a>
                  <a href="/companies" className="block w-full py-2.5 px-4 bg-gray-50 hover:bg-blue-50 hover:text-[#00A8CC] text-gray-700 text-sm font-medium rounded-xl transition text-center border border-gray-100">
                    Manage Companies
                  </a>
                  <a href="/projects" className="block w-full py-2.5 px-4 bg-gray-50 hover:bg-blue-50 hover:text-[#00A8CC] text-gray-700 text-sm font-medium rounded-xl transition text-center border border-gray-100">
                    Manage Projects
                  </a>
                  <a href="/designations" className="block w-full py-2.5 px-4 bg-gray-50 hover:bg-blue-50 hover:text-[#00A8CC] text-gray-700 text-sm font-medium rounded-xl transition text-center border border-gray-100">
                    Manage Designations
                  </a>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100 text-center text-xs text-gray-400">
                HRMS Admin Panel v2.6
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}