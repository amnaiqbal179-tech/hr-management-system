"use client";
import Link from "next/link";
import { useState } from "react";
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
  ChevronRight,
  X
} from "lucide-react";
import { DesignationProvider, useDesignation } from "@/context/DesignationContext";

function DesignationsContent() {
  const { designations, addDesignation } = useDesignation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [branch, setBranch] = useState("Canada");
  const [department, setDepartment] = useState("Technology");
  const [designationName, setDesignationName] = useState("");

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!designationName) return;

    addDesignation({
      branch,
      department,
      designationName,
    });

    setDesignationName("");
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex relative">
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
              <Link href="/employees" className="block py-1.5 text-white/80 hover:text-white">• Employee</Link>
              <Link href="/designations" className="block py-1.5 text-white font-medium">• Designation</Link>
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
            <span>Home</span> &gt; <span className="text-slate-700">Designation</span>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
              <div className="flex flex-wrap gap-3">
                <input type="text" placeholder="Designation" className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none w-64 text-slate-700" />
                <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition shadow-sm">
                  <Filter size={16} /> Filters
                </button>
              </div>

              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-[#00A8CC] hover:bg-[#0092b3] text-white px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 shadow-sm transition"
              >
                <Plus size={16} /> Add Designation
              </button>
            </div>

            <div className="overflow-x-auto min-h-[300px]">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-semibold text-xs uppercase">
                    <th className="py-4 px-4">S.No</th>
                    <th className="py-4 px-4">Branch Name</th>
                    <th className="py-4 px-4">Department</th>
                    <th className="py-4 px-4">Designation Name</th>
                    <th className="py-4 px-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-slate-700">
                  {designations.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-16 text-slate-400">
                        No designations added yet. Click on <span className="text-[#00A8CC] font-medium">Add Designation</span>.
                      </td>
                    </tr>
                  ) : (
                    designations.map((item) => (
                      <tr key={item.sNo} className="hover:bg-slate-50/80 transition">
                        <td className="py-4 px-4 font-medium text-slate-900">{item.sNo}</td>
                        <td className="py-4 px-4">{item.branch}</td>
                        <td className="py-4 px-4">{item.department}</td>
                        <td className="py-4 px-4 font-semibold text-slate-800">{item.designationName}</td>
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

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-100 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center px-6 py-5 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">Add Designation</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-6 space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Branch Name</label>
                <div className="relative">
                  <select 
                    value={branch} 
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700 appearance-none cursor-pointer"
                  >
                    <option value="Canada">Canada</option>
                    <option value="Dubai">Dubai</option>
                    <option value="KSA">KSA</option>
                    <option value="Pakistan">Pakistan</option>
                    <option value="USA">USA</option>
                    <option value="UAE">UAE</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-4 top-3.5 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Department</label>
                <div className="relative">
                  <select 
                    value={department} 
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700 appearance-none cursor-pointer"
                  >
                    <option value="Technology">Technology</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                    <option value="Marketing">Marketing</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-4 top-3.5 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Designation Name</label>
                <input 
                  type="text" 
                  placeholder="Enter designation name" 
                  value={designationName}
                  onChange={(e) => setDesignationName(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700 focus:border-[#00A8CC] transition"
                  required 
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 border border-slate-300 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-6 py-2.5 bg-[#00A8CC] hover:bg-[#0092b3] text-white rounded-xl text-sm font-medium shadow-md transition"
                >
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DesignationsPage() {
  return (
    <DesignationProvider>
      <DesignationsContent />
    </DesignationProvider>
  );
}