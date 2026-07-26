'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Lock, Mail } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('ADMIN'); // Default role
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Basic Validation
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);

    try {
      // Simulated delay for professional UX loading state
      await new Promise((resolve) => setTimeout(resolve, 800));

      const token = 'sample_secure_token_123_' + Date.now();
      const userName = email.split('@')[0].toUpperCase();

      // Saving tokens and session data in localStorage & Cookies for middleware support
      localStorage.setItem('hr_token', token);
      localStorage.setItem('user_role', role);
      localStorage.setItem('user_name', userName);

      // Setting document cookie for server-side / middleware checks
      document.cookie = `hr_access_token=${token}; path=/; max-age=86400; SameSite=Strict`;
      document.cookie = `user_role=${role}; path=/; max-age=86400; SameSite=Strict`;

      // Redirect based on selected role
      if (role === 'ADMIN') {
        router.push('/dashboard/admin');
      } else if (role === 'HR') {
        router.push('/dashboard/hr');
      } else {
        router.push('/dashboard/employee');
      }
    } catch (err) {
      setError('An unexpected error occurred during login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
        
        {/* Header Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-[#00A8CC]/10 text-[#00A8CC] rounded-2xl mb-3">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome Back</h1>
          <p className="text-sm text-gray-500 mt-1">Sign in to your Multi-Company HR Portal</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100 text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Role Selector */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
              Select Login Role
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['ADMIN', 'HR', 'EMPLOYEE'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`py-2.5 text-xs font-bold rounded-xl border transition cursor-pointer ${
                    role === r
                      ? 'bg-[#00A8CC] text-white border-[#00A8CC] shadow-sm'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <Mail className="w-5 h-5" />
              </span>
              <input
                type="email"
                required
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm focus:outline-none focus:border-[#00A8CC] focus:bg-white transition"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <Lock className="w-5 h-5" />
              </span>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm focus:outline-none focus:border-[#00A8CC] focus:bg-white transition"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#00A8CC] hover:bg-[#0092b3] text-white font-semibold rounded-xl shadow-md transition cursor-pointer mt-2 disabled:opacity-50"
          >
            {loading ? 'Authenticating Session...' : `Sign In as ${role}`}
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          Secured Multi-Tenant Role Based Access Control System
        </p>
      </div>
    </div>
  );
}