"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
  ChevronRight
} from "lucide-react";
import { useEmployee } from "@/context/EmployeeContext";

export default function AddEmployeePage() {
  const router = useRouter();
  const { addEmployee } = useEmployee();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [employeeId, setEmployeeId] = useState("#MZ-008");
  const [department, setDepartment] = useState("Technology");
  const [designation, setDesignation] = useState("Systems manager");
  const [joiningDate, setJoiningDate] = useState("1 March, 2023");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullName = `${firstName} ${lastName}`.trim() || "New Employee";
    
    addEmployee({
      id: employeeId || "#MZ-999",
      name: fullName,
      email: email || "employee@example.com",
      department: department || "Technology",
      designation: designation || "Staff",
      phone: phone || "0332-0000000",
      joining: joiningDate || "1 July, 2026",
    });

    router.push("/employees");
  };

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
              <Link href="/employees" className="block py-1.5 text-white/80 hover:text-white">• Employee</Link>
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
          <div className="text-xs text-slate-400 mb-6 font-medium flex items-center gap-2">
            <Link href="/employees" className="hover:underline">Home</Link> &gt; <span className="text-slate-700">Add Employee</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
                  <h3 className="text-sm font-bold text-slate-800 border-b pb-3">Personal Detail</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" required />
                    <input type="text" placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Date of Birth" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                    <input type="text" placeholder="mobile" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <select className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-500"><option>country</option></select>
                    <input type="text" placeholder="state" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="city" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                    <input type="text" placeholder="Zip Code" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 items-center">
                    <input type="text" placeholder="linkedin" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                    <div className="flex items-center gap-2 border border-slate-200 bg-slate-50 rounded-xl px-3 py-2.5">
                      <button type="button" className="bg-slate-200 text-slate-700 text-xs px-2.5 py-1 rounded-lg font-medium">Choose Files</button>
                      <span className="text-xs text-slate-400 truncate">Profile image</span>
                    </div>
                  </div>
                  <input type="text" placeholder="Address line 1" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                  <input type="text" placeholder="Address line 2" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
                  <h3 className="text-sm font-bold text-slate-800 border-b pb-3">Document Detail</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Passport No" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                    <input type="text" placeholder="Passport Expiry" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Work permit No" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                    <input type="text" placeholder="Work permit Expiry" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Driving license No" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                    <input type="text" placeholder="Driving License Expiry" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Contract No" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                    <input type="text" placeholder="Contract Expiry" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="National id" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                    <input type="text" placeholder="National id Expiry" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
                  <h3 className="text-sm font-bold text-slate-800 border-b pb-3">Company Detail</h3>
                  <input type="text" placeholder="Employee ID" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                  <div className="grid grid-cols-2 gap-4">
                    <select className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-500"><option>Select Branch</option></select>
                    <select className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-500" value={department} onChange={(e) => setDepartment(e.target.value)}><option>Technology</option><option>HR</option><option>Finance</option></select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <select className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-500" value={designation} onChange={(e) => setDesignation(e.target.value)}><option>Systems manager</option><option>Developer</option></select>
                    <input type="text" placeholder="Date Of Joining" value={joiningDate} onChange={(e) => setJoiningDate(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
                  <h3 className="text-sm font-bold text-slate-800 border-b pb-3">Bank Detail</h3>
                  <input type="text" placeholder="Bank Name" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                  <input type="text" placeholder="Account No" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                  <input type="text" placeholder="Swift Code" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none text-slate-700" />
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-5">
                  <h3 className="text-sm font-bold text-slate-800 border-b pb-3">Document Detail</h3>
                  {["Passport", "Work Permit", "Driving License", "National ID"].map((doc, idx) => (
                    <div key={idx} className="flex items-center justify-between py-1">
                      <span className="text-sm font-medium text-slate-700">{doc}</span>
                      <div className="flex items-center gap-2 border border-slate-200 bg-slate-50 rounded-xl px-3 py-2 w-72">
                        <button type="button" className="bg-slate-200 text-slate-700 text-xs px-2.5 py-1 rounded-lg font-medium">Choose Files</button>
                        <span className="text-xs text-slate-400 truncate">Profile image</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end gap-4 pt-4">
                  <Link href="/employees" className="px-6 py-3 border border-slate-300 rounded-xl text-sm font-medium text-slate-600 bg-white">Cancel</Link>
                  <button type="submit" className="px-8 py-3 bg-[#00A8CC] hover:bg-[#0092b3] text-white rounded-xl text-sm font-medium shadow-md transition">Save Employee</button>
                </div>
              </div>

            </div>
          </form>
        </div>
      </main>
    </div>
  );
}