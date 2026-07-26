'use client';

import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  Building2, 
  Briefcase, 
  Users, 
  FolderKanban, 
  Clock, 
  MessageSquare, 
  ShieldCheck, 
  LogOut 
} from 'lucide-react';

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const adminMenu = [
    { name: 'Admin Overview', href: '/dashboard/admin', icon: LayoutDashboard },
    { name: 'Manage Companies', href: '/companies', icon: Building2 },
    { name: 'System Roles', href: '/designations', icon: Briefcase },
    { name: 'Staff Directory', href: '/employees', icon: Users },
    { name: 'Projects', href: '/projects', icon: FolderKanban },
    { name: 'Time Sheet', href: '/timesheet', icon: Clock },
    { name: 'Messages', href: '/messages', icon: MessageSquare },
  ];

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  return (
    <aside className="w-64 bg-[#00A8CC] text-white flex flex-col justify-between p-6 shrink-0 min-h-screen shadow-lg">
      <div>
        {/* Brand / Panel Title */}
        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/10">
          <div className="p-2.5 bg-white/10 rounded-xl text-white">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-white text-base">Admin Panel</h2>
            <p className="text-xs text-white/80">Super Administrator</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5">
          {adminMenu.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition cursor-pointer ${
                  isActive
                    ? 'bg-white/25 text-white shadow-sm font-semibold'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-4 py-3 text-white/90 hover:bg-red-600/50 font-medium rounded-xl transition w-full cursor-pointer mt-auto"
      >
        <LogOut className="w-5 h-5" />
        Logout
      </button>
    </aside>
  );
}