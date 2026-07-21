import Link from "next/link";
import { LayoutDashboard, Users, Briefcase, DollarSign, FolderKanban } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#00a8cc] min-h-screen text-white flex flex-col p-4">
      <div className="text-2xl font-bold mb-8 tracking-wider flex items-center gap-2">
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 22h20L12 2zm0 3.83L18.17 20H5.83L12 5.83z" />
        </svg>
        anez
      </div>
      <nav className="flex flex-col gap-2">
        <Link href="/dashboard" className="flex items-center gap-3 p-3 rounded hover:bg-cyan-600 transition">
          <LayoutDashboard size={20} /> Dashboard
        </Link>
        <Link href="/employees" className="flex items-center gap-3 p-3 rounded hover:bg-cyan-600 transition">
          <Users size={20} /> Employee
        </Link>
        <Link href="/designations" className="flex items-center gap-3 p-3 rounded bg-cyan-700 font-medium transition">
          <Briefcase size={20} /> Designation
        </Link>
        <Link href="/salaries" className="flex items-center gap-3 p-3 rounded hover:bg-cyan-600 transition">
          <DollarSign size={20} /> Salary
        </Link>
        <Link href="/projects" className="flex items-center gap-3 p-3 rounded hover:bg-cyan-600 transition">
          <FolderKanban size={20} /> Projects
        </Link>
      </nav>
    </aside>
  );
}