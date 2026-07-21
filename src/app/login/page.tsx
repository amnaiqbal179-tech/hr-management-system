"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/employees");
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden flex flex-col justify-between">
      {/* Background Split Color Layout */}
      <div className="absolute inset-0 grid grid-cols-1 lg:grid-cols-2 z-0 pointer-events-none">
        <div className="bg-white h-full"></div>
        <div className="bg-[#00A8CC] h-full"></div>
      </div>

      {/* Top Header / Navigation Bar */}
      <header className="relative z-10 max-w-7xl w-full mx-auto px-6 py-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex items-center text-[#00A8CC] font-black text-2xl tracking-tighter">
            <svg className="w-8 h-8 mr-1" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 22h20L12 2zm0 3.83L18.17 20H5.83L12 5.83z" />
            </svg>
            anez
          </div>
        </div>

        {/* Links & Language */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-[#00A8CC] transition">About Us</a>
          <span className="text-slate-300">|</span>
          <a href="#" className="hover:text-[#00A8CC] transition">Terms and Conditions</a>
          <span className="text-slate-300">|</span>
          <a href="#" className="hover:text-[#00A8CC] transition">Privacy Policy</a>
          
          <div className="flex items-center gap-1 bg-slate-100 px-3 py-1.5 rounded-lg cursor-pointer text-slate-700 ml-4">
            <span>English</span>
            <ChevronDown size={14} />
          </div>
        </div>
      </header>

      {/* Main Login Card & Illustrations Section */}
      <main className="relative z-10 max-w-6xl w-full mx-auto px-6 flex items-center justify-center my-auto py-12">
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-8 md:p-12 max-w-md w-full relative z-20">
          <h1 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">Login</h1>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="company@example.com"
                required
                className="w-full px-4 py-3.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#00A8CC] focus:outline-none text-slate-800 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="123456789"
                required
                className="w-full px-4 py-3.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#00A8CC] focus:outline-none text-slate-800 text-sm"
              />
            </div>

            <div className="text-left">
              <a href="#" className="text-sm font-medium text-[#00A8CC] hover:underline">
                Forgot Your Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-[#00A8CC] hover:bg-[#0092b3] text-white font-semibold py-4 rounded-xl transition shadow-lg shadow-cyan-500/20 text-sm"
            >
              Login
            </button>
          </form>
        </div>
      </main>

      {/* Bottom Footer Spacing */}
      <div className="relative z-10 py-6"></div>
    </div>
  );
}