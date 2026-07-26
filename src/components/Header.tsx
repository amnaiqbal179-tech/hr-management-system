'use client';

import { useState, useEffect } from 'react';
import { Search, Bell, Mail, Globe } from 'lucide-react';

export default function Header() {
  const [userName, setUserName] = useState('Admin User');
  const [userRole, setUserRole] = useState('ADMIN');

  useEffect(() => {
    const name = localStorage.getItem('user_name');
    const role = localStorage.getItem('user_role');
    if (name) setUserName(name);
    if (role) setUserRole(role);
  }, []);

  return (
    <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      {/* Greeting with Real User Name */}
      <div>
        <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          Hello, {userName} 👋
        </h1>
        <p className="text-xs text-gray-400 capitalize">Role: {userRole.toLowerCase()} control center</p>
      </div>

      {/* Search & Profile Icons */}
      <div className="flex items-center gap-5">
        <div className="relative hidden md:block">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search here..."
            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#00A8CC] w-64 transition"
          />
        </div>

        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-xl transition cursor-pointer">
          <Globe className="w-5 h-5" />
        </button>
        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-xl transition cursor-pointer">
          <Mail className="w-5 h-5" />
        </button>
        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-xl transition cursor-pointer">
          <Bell className="w-5 h-5" />
        </button>

        {/* User Profile Badge */}
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <div className="w-10 h-10 rounded-full bg-[#00A8CC] text-white flex items-center font-bold justify-center shadow-sm">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-sm font-bold text-gray-900 leading-tight">{userName}</p>
            <span className="text-xs text-green-600 font-medium">● Online</span>
          </div>
        </div>
      </div>
    </header>
  );
}