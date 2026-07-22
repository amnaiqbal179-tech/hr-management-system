'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, Plus, Mail, Phone, MapPin, Globe, CheckCircle2, ArrowLeft, LogOut } from 'lucide-react';
import Link from 'next/link';

interface Company {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  status: boolean;
  _count?: {
    employees: number;
    projects: number;
    designations: number;
  };
}

export default function CompaniesPage() {
  const router = useRouter();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Fetch Companies with Token & 401 Handling
  async function fetchCompanies() {
    try {
      const token = localStorage.getItem('hr_token');

      const res = await fetch('/api/companies', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      // Handle token expiration / unauthorized
      if (res.status === 401) {
        localStorage.removeItem('hr_token');
        localStorage.removeItem('hr_user');
        router.push('/login');
        return;
      }

      const data = await res.json();
      if (data.success) {
        setCompanies(data.data);
      }
    } catch (error) {
      console.error('Error fetching companies:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCompanies();
  }, []);

  // Logout Handler
  const handleLogout = () => {
    localStorage.removeItem('hr_token');
    localStorage.removeItem('hr_user');
    router.push('/login');
  };

  // Create Company with Token
  const handleCreateCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const token = localStorage.getItem('hr_token');

      const res = await fetch('/api/companies', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name, email, phone, address, website, status: true }),
      });

      if (res.status === 401) {
        localStorage.removeItem('hr_token');
        localStorage.removeItem('hr_user');
        router.push('/login');
        return;
      }

      const data = await res.json();
      if (data.success) {
        setName('');
        setEmail('');
        setPhone('');
        setAddress('');
        setWebsite('');
        setShowModal(false);
        fetchCompanies();
      } else {
        alert('Failed to create company');
      }
    } catch (error) {
      console.error('Error creating company:', error);
    } finally {
      setSubmitting(false);
    }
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
            <span className="text-xs text-indigo-400 font-semibold tracking-wider uppercase">HR Management Module</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <Building2 className="w-8 h-8 text-indigo-500" />
            Companies Management
          </h1>
          <p className="text-slate-400 mt-1">
            View and manage all corporate branches, offices, and connected tenant data.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg text-sm transition shadow-lg shadow-indigo-600/20"
          >
            <Plus className="w-4 h-4" /> Add New Company
          </button>
          
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 font-medium rounded-lg text-sm transition"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>

      {/* Companies Grid */}
      {loading ? (
        <div className="text-center py-20 text-slate-500 font-medium">Loading companies...</div>
      ) : companies.length === 0 ? (
        <div className="text-center py-20 bg-slate-900 border border-slate-800 rounded-xl">
          <Building2 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-medium">No companies found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((comp) => (
            <div key={comp.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl relative hover:border-indigo-500/50 transition flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-semibold rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Active
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{comp.name}</h3>

                <div className="space-y-2 text-sm text-slate-400 mb-6">
                  <div className="flex items-center gap-2 truncate">
                    <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                    <span className="truncate">{comp.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>{comp.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
                    <span className="truncate">{comp.address}</span>
                  </div>
                  {comp.website && (
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-slate-500 shrink-0" />
                      <a href={comp.website} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline truncate">
                        {comp.website}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Stats footer */}
              <div className="pt-4 border-t border-slate-800 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-slate-950 p-2 rounded-lg border border-slate-800/60">
                  <span className="block font-bold text-white text-sm">{comp._count?.employees || 0}</span>
                  <span className="text-slate-500">Employees</span>
                </div>
                <div className="bg-slate-950 p-2 rounded-lg border border-slate-800/60">
                  <span className="block font-bold text-white text-sm">{comp._count?.projects || 0}</span>
                  <span className="text-slate-500">Projects</span>
                </div>
                <div className="bg-slate-950 p-2 rounded-lg border border-slate-800/60">
                  <span className="block font-bold text-white text-sm">{comp._count?.designations || 0}</span>
                  <span className="text-slate-500">Roles</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Company Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex justify-center items-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 w-full max-w-md shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-4">Add New Company</h2>
            <form onSubmit={handleCreateCompany} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Company Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                  placeholder="e.g. Acme Corporation"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                  placeholder="hr@acme.com"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                  placeholder="+1-555-0100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                  placeholder="New York, USA"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Website</label>
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                  placeholder="https://acme.com"
                />
              </div>
              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium rounded-lg text-sm transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg text-sm transition disabled:opacity-50"
                >
                  {submitting ? 'Creating...' : 'Save Company'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}