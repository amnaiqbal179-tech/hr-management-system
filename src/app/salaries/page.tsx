'use client';

import { useState, useEffect } from 'react';
import { DollarSign, CheckCircle2, Clock, ArrowLeft, Building2 } from 'lucide-react';
import Link from 'next/link';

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
  const [salaries, setSalaries] = useState<SalaryRecord[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchSalaries() {
    try {
      const res = await fetch('/api/salaries');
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

  const getMonthName = (monthNum: number) => {
    const date = new Date();
    date.setMonth(monthNum - 1);
    return date.toLocaleString('default', { month: 'long' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Link href="/" className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white transition">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <span className="text-xs text-emerald-400 font-semibold tracking-wider uppercase">HR Management Module</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <DollarSign className="w-8 h-8 text-emerald-500" />
            Payroll & Salaries
          </h1>
          <p className="text-slate-400 mt-1">
            Track monthly compensation, allowances, deductions, and automated net payroll records.
          </p>
        </div>
      </div>

      {/* Salaries Grid */}
      {loading ? (
        <div className="text-center py-20 text-slate-500 font-medium">Loading payroll records...</div>
      ) : salaries.length === 0 ? (
        <div className="text-center py-20 bg-slate-900 border border-slate-800 rounded-xl">
          <DollarSign className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-medium">No salary records found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {salaries.map((sal) => (
            <div key={sal.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl relative hover:border-emerald-500/50 transition flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {sal.employee?.firstName} {sal.employee?.lastName}
                    </h3>
                    <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                      {sal.employee?.employeeCode}
                    </span>
                  </div>
                  <span className={`px-2.5 py-1 text-xs font-semibold rounded-full flex items-center gap-1 ${
                    sal.paymentStatus === 'PAID' 
                      ? 'bg-emerald-500/10 text-emerald-400' 
                      : 'bg-amber-500/10 text-amber-400'
                  }`}>
                    {sal.paymentStatus === 'PAID' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                    {sal.paymentStatus}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-indigo-400 mb-4 bg-indigo-500/10 p-2 rounded-lg border border-indigo-500/20">
                  <Building2 className="w-3.5 h-3.5 shrink-0" />
                  <span className="font-medium truncate">{sal.company?.name}</span> • Period: {getMonthName(sal.month)} {sal.year}
                </div>

                <div className="space-y-2 text-sm text-slate-400 mb-6 bg-slate-950/40 p-3 rounded-lg border border-slate-800/60">
                  <div className="flex justify-between">
                    <span>Basic Salary:</span>
                    <span className="text-slate-200">${sal.basicSalary.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Allowances:</span>
                    <span className="text-emerald-400">+${sal.allowances.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Bonus:</span>
                    <span className="text-emerald-400">+${sal.bonus.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Deductions:</span>
                    <span className="text-rose-400">-${sal.deductions.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Net Salary Footer */}
              <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Net Salary:</span>
                <span className="text-xl font-extrabold text-emerald-400">${sal.netSalary.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}