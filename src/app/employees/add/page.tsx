"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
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
  Plus
} from "lucide-react";

export default function AddEmployeePage() {
  const router = useRouter();

  // Form states matching target design
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [mobile, setMobile] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");

  const [employeeCode, setEmployeeCode] = useState("MZ-010");
  const [companies, setCompanies] = useState<any[]>([]);
  const [designations, setDesignations] = useState<any[]>([]);
  const [companyId, setCompanyId] = useState("");
  const [designationId, setDesignationId] = useState("");
  const [joiningDate, setJoiningDate] = useState("2026-07-01");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const compRes = await fetch("/api/companies");
        const compData = await compRes.json();
        if (compData.success && compData.data.length > 0) {
          setCompanies(compData.data);
          setCompanyId(compData.data[0].id);
        }

        const desRes = await fetch("/api/designations");
        const desData = await desRes.json();
        if (desData.success && desData.data.length > 0) {
          setDesignations(desData.data);
          setDesignationId(desData.data[0].id);
        }
      } catch (err) {
        console.error("Failed to load options", err);
      }
    }
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const employeePayload = {
      employeeCode,
      firstName,
      lastName,
      email,
      phone: mobile || phone,
      address: addressLine1 || "Main Office",
      joiningDate: new Date(joiningDate).toISOString(),
      status: "ACTIVE",
      companyId: companyId || null,
      designationId: designationId || null,
      managerId: null,
    };

    try {
      const res = await fetch("/api/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(employeePayload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push("/employees");
      } else {
        setError(data.error || "Failed to create employee.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
              <Link href="/employees" className="block py-1.5 text-white/80 hover:text-white">• Employee</Link>
              <Link href="/designations" className="block py-1.5 text-white font-bold">• Designation</Link>
              <Link href="#" className="block py-1.5 text-white/80 hover:text-white">• Documents</Link>
              <Link href="#" className="block py-1.5 text-white/80 hover:text-white">• Assets</Link>
            </div>
          </div>

          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition text-white/90"><FileText size={18} /> Salary</Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition text-white/90"><FolderKanban size={18} /> Projects</Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition text-white/90"><Clock size={18} /> Time Sheet</Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition text-white/90"><MessageSquare size={18} /> Messages</Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition text-white/90"><Users size={18} /> Users</Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition text-white/90"><Shield size={18} /> Role</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* Header - Matching target design */}
        <header className="bg-white border-b border-slate-100 px-8 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-slate-800">Hello Thomas 👋</div>

          <div className="flex items-center gap-6">
            <div className="relative w-72">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400"><Search size={16} /></span>
              <input type="text" placeholder="Search Here ..." className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs outline-none text-slate-700" />
            </div>

            <div className="flex items-center gap-4 text-slate-600">
              <button className="flex items-center gap-1 text-xs font-medium"><Globe size={16} /> English <ChevronDown size={14} /></button>
              <button><Mail size={18} /></button>
              <button className="relative"><Bell size={18} /><span className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full"></span></button>
            </div>

            <div className="flex items-center gap-2 border-l pl-4 border-slate-200">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces" alt="" className="w-9 h-9 rounded-full object-cover" />
              <div className="text-left">
                <div className="text-xs font-bold text-slate-800 flex items-center gap-1">Jhon Smith <ChevronDown size={12} /></div>
                <div className="text-[10px] text-emerald-500 font-medium flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> online</div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <div className="p-8 flex-1">
          <div className="text-xs text-slate-400 mb-6 font-medium flex items-center gap-2">
            <Link href="/employees" className="hover:underline">Home</Link> &gt; <span className="text-slate-700">Add Employee</span>
          </div>

          {error && <div className="mb-4 p-4 bg-rose-50 border border-rose-200 text-rose-600 rounded-xl text-xs font-medium">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              
              {/* Left Column: Personal Detail */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b pb-3">Personal Detail</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" required />
                  <input type="text" placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="date" placeholder="Date of Birth" value={dob} onChange={(e) => setDob(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" />
                  <input type="text" placeholder="mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" />
                  <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="country" value={country} onChange={(e) => setCountry(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" />
                  <input type="text" placeholder="state" value={state} onChange={(e) => setState(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="city" value={city} onChange={(e) => setCity(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" />
                  <input type="text" placeholder="Zip Code" value={zipCode} onChange={(e) => setZipCode(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="linkedin" value={linkedin} onChange={(e) => setLinkedin(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" />
                  <div className="flex items-center gap-2 p-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-500">
                    <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg font-medium text-slate-700">Choose Files</span>
                    <span>Profile image</span>
                  </div>
                </div>
                <input type="text" placeholder="Address line 1" value={addressLine1} onChange={(e) => setAddressLine1(e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" />
                <input type="text" placeholder="Address line 2" value={addressLine2} onChange={(e) => setAddressLine2(e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" />
              </div>

              {/* Right Column: Company & Bank Details */}
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b pb-3">Company Detail</h3>
                  
                  <input type="text" placeholder="Employee ID" value={employeeCode} onChange={(e) => setEmployeeCode(e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" required />

                  <div className="grid grid-cols-2 gap-4">
                    <select className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700">
                      <option>Select Branch</option>
                    </select>
                    <select 
                      value={companyId} 
                      onChange={(e) => setCompanyId(e.target.value)}
                      className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700"
                    >
                      {companies.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <select 
                      value={designationId} 
                      onChange={(e) => setDesignationId(e.target.value)}
                      className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700"
                    >
                      {designations.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}
                    </select>
                    <input type="date" value={joiningDate} onChange={(e) => setJoiningDate(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" required />
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b pb-3">Bank Detail</h3>
                  <input type="text" placeholder="Bank Name" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" />
                  <input type="text" placeholder="Account No" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" />
                  <input type="text" placeholder="Swift Code" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none text-slate-700" />
                </div>

                <div className="flex justify-end gap-4 pt-2">
                  <Link href="/employees" className="px-6 py-3 border border-slate-300 rounded-xl text-xs font-semibold text-slate-600 bg-white">Cancel</Link>
                  <button type="submit" disabled={loading} className="px-8 py-3 bg-[#00A8CC] hover:bg-[#0092b3] text-white rounded-xl text-xs font-semibold shadow-md transition disabled:opacity-50">
                    {loading ? "Saving..." : "Save Employee"}
                  </button>
                </div>
              </div>

            </div>
          </form>
        </div>
      </main>
    </div>
  );
}