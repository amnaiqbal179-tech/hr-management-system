"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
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
  Eye, 
  Edit, 
  Trash2,
  Filter,
  LogOut
} from "lucide-react";

export default function EmployeesPage() {
  const router = useRouter();
  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [designationFilter, setDesignationFilter] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      // 1. Get token from localStorage
      const token = localStorage.getItem("hr_token");

      // 2. Fetch with Authorization header
      const res = await fetch("/api/employees", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      // 3. Handle Unauthorized / Expired token
      if (res.status === 401) {
        localStorage.removeItem("hr_token");
        localStorage.removeItem("hr_user");
        router.push("/login");
        return;
      }

      const data = await res.json();
      if (res.ok && data.success) {
        setEmployees(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch employees:", error);
    } finally {
      setLoading(false);
    }
  };

  // Logout Functionality
  const handleLogout = () => {
    localStorage.removeItem("hr_token");
    localStorage.removeItem("hr_user");
    router.push("/login");
  };

  const filteredEmployees = employees.filter((emp) => {
    const fullName = `${emp.firstName} ${emp.lastName}`.toLowerCase();
    const matchesSearch = 
      fullName.includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.employeeCode.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDesignation = designationFilter ? emp.designation?.title === designationFilter : true;

    return matchesSearch && matchesDesignation;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans">
      {/* Sidebar - Matching exact target design */}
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
            <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/20 font-semibold cursor-pointer text-white">
              <div className="flex items-center gap-3">
                <Users size={18} /> Employee
              </div>
              <ChevronDown size={16} />
            </div>
            <div className="pl-11 pr-4 py-2 space-y-2 text-xs font-normal">
              <Link href="/employees" className="block py-1.5 text-white font-bold">• Employee</Link>
              <Link href="/designations" className="block py-1.5 text-white/80 hover:text-white">• Designation</Link>
              <Link href="#" className="block py-1.5 text-white/80 hover:text-white">• Documents</Link>
              <Link href="#" className="block py-1.5 text-white/80 hover:text-white">• Assets</Link>
            </div>
          </div>

          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition text-white/90">
            <FileText size={18} /> Salary
          </Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition text-white/90">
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
        
        {/* Header - Matching target design exactly */}
        <header className="bg-white border-b border-slate-100 px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="text-xl font-bold text-slate-800">Hello Thomas 👋</span>
          </div>

          <div className="flex items-center gap-6">
            {/* Search Input in Header */}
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

            {/* Language & Icons */}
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

            {/* Profile Dropdown */}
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
          {/* Breadcrumb */}
          <div className="text-xs text-slate-400 mb-6 font-medium flex items-center gap-2">
            <Link href="/" className="hover:underline">Home</Link> &gt; <span className="text-slate-700">Employee</span>
          </div>

          {/* Filters & Action Bar Card */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 flex-1">
              <input 
                type="text" 
                placeholder="Employee Name" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700 w-52"
              />
              <input 
                type="text" 
                placeholder="Employee ID" 
                className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700 w-52"
              />
              <select 
                value={designationFilter}
                onChange={(e) => setDesignationFilter(e.target.value)}
                className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700 w-52"
              >
                <option value="">Employee Designation</option>
                <option value="Systems manager">Systems manager</option>
                <option value="HR">HR</option>
              </select>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-[#00A8CC]/10 text-[#00A8CC] rounded-xl text-xs font-semibold hover:bg-[#00A8CC]/20 transition">
                <Filter size={14} /> Filters
              </button>
            </div>

            <Link 
              href="/employees/add" 
              className="flex items-center gap-2 bg-[#00A8CC] hover:bg-[#0092b3] text-white px-6 py-2.5 rounded-xl text-xs font-semibold shadow-md transition"
            >
              <Plus size={16} /> Add Employee
            </Link>
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            {loading ? (
              <div className="p-12 text-center text-slate-500 text-sm">Loading employees...</div>
            ) : filteredEmployees.length === 0 ? (
              <div className="p-16 text-center text-slate-400 text-sm flex flex-col items-center gap-2">
                <Users size={40} className="text-slate-300" />
                <p>No employees match your search.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/75 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="p-4 pl-6">Employee ID</th>
                      <th className="p-4">Name</th>
                      <th className="p-4">Email</th>
                      <th className="p-4">Department</th>
                      <th className="p-4">Designation</th>
                      <th className="p-4">Mobile No</th>
                      <th className="p-4">Date Of Joining</th>
                      <th className="p-4 pr-6 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                    {filteredEmployees.map((emp) => (
                      <tr key={emp.id} className="hover:bg-slate-50/50 transition">
                        <td className="p-4 pl-6 font-semibold text-slate-800">{emp.employeeCode}</td>
                        <td className="p-4 font-medium text-slate-900 flex items-center gap-3">
                          <img 
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=faces" 
                            alt="" 
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          {emp.firstName} {emp.lastName}
                        </td>
                        <td className="p-4 text-slate-500">{emp.email}</td>
                        <td className="p-4 text-slate-600">{emp.company?.name || "Technology"}</td>
                        <td className="p-4 text-slate-600">{emp.designation?.title || "Systems manager"}</td>
                        <td className="p-4 text-slate-500">{emp.phone || "0332-963963"}</td>
                        <td className="p-4 text-slate-500">
                          {new Date(emp.joiningDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </td>
                        <td className="p-4 pr-6 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button className="p-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition"><Eye size={14} /></button>
                            <button className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition"><Edit size={14} /></button>
                            <button className="p-1.5 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 transition"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Pagination footer */}
            <div className="p-4 border-t border-slate-100 flex items-center justify-end gap-2 text-xs font-medium">
              <button className="w-8 h-8 rounded-lg bg-[#00A8CC] text-white flex items-center justify-center">1</button>
              <button className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-600 flex items-center justify-center">2</button>
              <button className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-600 flex items-center justify-center">3</button>
              <button className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-600 flex items-center justify-center">4</button>
              <button className="px-3 h-8 rounded-lg hover:bg-slate-100 text-slate-600 flex items-center justify-center">&rarr;</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}