"use client";
import Link from "next/link";
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  FolderKanban, 
  Clock, 
  MessageSquare, 
  Shield, 
  Search, 
  Globe, 
  Mail, 
  Bell, 
  ChevronDown, 
  Plus, 
  Filter, 
  Eye, 
  Edit, 
  Trash2, 
  ChevronRight
} from "lucide-react";
import { useEmployee } from "@/context/EmployeeContext";

export default function EmployeeListPage() {
  const { employees } = useEmployee();

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#00A8CC] text-white hidden md:flex flex-col flex-shrink-0">
        <div className="p-6 flex items-center gap-2">
          <div className="flex items-center text-white font-black text-2xl tracking-tighter">
            <svg className="w-8 h-8 mr-1" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 22h20L12 2zm0 3.83L18.17 20H5.83L12 5.83z" />
            </svg>
            anez
          </div>
        </div>

        <nav className="mt-2 space-y-1 px-4 text-sm font-medium flex-1">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition">
            <LayoutDashboard size={18} /> Dashboard
          </Link>
          
          <div>
            <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/20 font-semibold cursor-pointer">
              <div className="flex items-center gap-3">
                <Users size={18} /> Employee
              </div>
              <ChevronDown size={16} />
            </div>
            <div className="pl-11 pr-4 py-2 space-y-2 text-xs font-normal">
              <Link href="/employees" className="block py-1.5 text-white font-medium">• Employee</Link>
              {/* Designation Link Added Here */}
              <Link href="/designations" className="block py-1.5 text-white/80 hover:text-white">• Designation</Link>
              <Link href="#" className="block py-1.5 text-white/80 hover:text-white">• Documents</Link>
              <Link href="#" className="block py-1.5 text-white/80 hover:text-white">• Assets</Link>
            </div>
          </div>

          <div className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/10 transition cursor-pointer">
            <div className="flex items-center gap-3"><FileText size={18} /> Salary</div>
            <ChevronRight size={16} />
          </div>

          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition"><FolderKanban size={18} /> Projects</Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition"><Clock size={18} /> Time Sheet</Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition"><MessageSquare size={18} /> Messages</Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition"><Users size={18} /> Users</Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition"><Shield size={18} /> Role</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-100 px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-slate-900">Hello Thomas 👋</h1>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative">
              <Search className="absolute left-3.5 top-3 text-slate-400" size={16} />
              <input type="text" placeholder="Search Here..." className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm outline-none w-72" />
            </div>

            <div className="flex items-center gap-5 text-slate-600">
              <div className="flex items-center gap-1.5 cursor-pointer text-sm font-medium"><Globe size={18} /><span>English</span><ChevronDown size={14} /></div>
              <Mail size={18} />
              <Bell size={18} />
            </div>

            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces" alt="Profile" className="w-10 h-10 rounded-full object-cover" />
              <div className="text-left">
                <div className="text-sm font-bold text-slate-800 flex items-center gap-1">Jhon Smith <ChevronDown size={14} /></div>
                <div className="text-xs text-emerald-600 font-medium">online</div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 flex-1">
          <div className="text-xs text-slate-400 mb-6 font-medium">
            <span>Home</span> &gt; <span className="text-slate-700">Employee</span>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
              <div className="flex flex-wrap gap-3">
                <input type="text" placeholder="Employee Name" className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none w-56 text-slate-700" />
                <input type="text" placeholder="Employee ID" className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none w-56 text-slate-700" />
                <div className="relative">
                  <select className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none w-56 text-slate-500 appearance-none cursor-pointer"><option>Employee Designation</option></select>
                  <ChevronDown size={16} className="absolute right-4 top-3.5 text-slate-400 pointer-events-none" />
                </div>
                <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition shadow-sm">
                  <Filter size={16} /> Filters
                </button>
              </div>

              <Link href="/employees/add" className="bg-[#00A8CC] hover:bg-[#0092b3] text-white px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 shadow-sm transition">
                <Plus size={16} /> Add Employee
              </Link>
            </div>

            <div className="overflow-x-auto min-h-[300px]">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-semibold text-xs uppercase">
                    <th className="py-4 px-4">Employee ID</th>
                    <th className="py-4 px-4">Name</th>
                    <th className="py-4 px-4">Email</th>
                    <th className="py-4 px-4">Department</th>
                    <th className="py-4 px-4">Designation</th>
                    <th className="py-4 px-4">Mobile No</th>
                    <th className="py-4 px-4">Date Of Joining</th>
                    <th className="py-4 px-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-slate-700">
                  {employees.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="text-center py-16 text-slate-400">
                        No employees found. Click on <span className="text-[#00A8CC] font-medium">Add Employee</span> to add new records.
                      </td>
                    </tr>
                  ) : (
                    employees.map((emp, index) => (
                      <tr key={index} className="hover:bg-slate-50/80 transition">
                        <td className="py-4 px-4 font-medium text-slate-900">{emp.id}</td>
                        <td className="py-4 px-4 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-cyan-100 text-cyan-700 flex items-center font-bold text-xs justify-center">
                            {emp.name[0]}
                          </div>
                          {emp.name}
                        </td>
                        <td className="py-4 px-4 text-slate-500">{emp.email}</td>
                        <td className="py-4 px-4">{emp.department}</td>
                        <td className="py-4 px-4">{emp.designation}</td>
                        <td className="py-4 px-4">{emp.phone}</td>
                        <td className="py-4 px-4">{emp.joining}</td>
                        <td className="py-4 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <button className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition"><Eye size={16} /></button>
                            <button className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition"><Edit size={16} /></button>
                            <button className="p-1.5 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 transition"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end items-center gap-2 mt-6 pt-4 border-t border-slate-100">
              <button className="w-8 h-8 rounded-lg bg-[#00A8CC] text-white text-xs font-bold flex items-center justify-center shadow-sm">1</button>
              <button className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-medium flex items-center justify-center transition">2</button>
              <button className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs flex items-center justify-center transition"><ChevronRight size={14} /></button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}