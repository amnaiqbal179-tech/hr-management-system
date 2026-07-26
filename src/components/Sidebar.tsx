'use client';

import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  Briefcase, 
  FileText, 
  FolderKanban, 
  Clock, 
  MessageSquare, 
  LogOut 
} from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const menuItems = [
    { name: 'Dashboard', href: '/dashboard/admin', icon: LayoutDashboard },
    { name: 'Employee', href: '/employees', icon: Users },
    { name: 'Companies', href: '/companies', icon: Building2 },
    { name: 'Designation', href: '/designations', icon: Briefcase },
    { name: 'Projects', href: '/projects', icon: FolderKanban },
    { name: 'Time Sheet', href: '/timesheet', icon: Clock },
    { name: 'Messages', href: '/messages', icon: MessageSquare },
  ];

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  return (
    <aside className="w-64 bg-[#00A8CC] text-white flex flex-col justify-between p-6 shrink-0 min-h-screen">
      <div>
        {/* Brand Logo / Name */}
        <div className="flex items-center gap-3 mb-10">
          <div className="p-2 bg-white rounded-xl text-[#00A8CC] font-bold text-xl tracking-wider">
            A
          </div>
          <span className="text-2xl font-bold tracking-wide text-white">anez</span>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition ${
                  isActive 
                    ? 'bg-white/20 text-white shadow-sm' 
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

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-3.5 px-4 py-3 text-white/90 hover:bg-red-600/40 font-medium rounded-xl transition w-full cursor-pointer mt-auto"
      >
        <LogOut className="w-5 h-5" />
        Logout
      </button>
    </aside>
  );
}