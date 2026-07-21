'use client';

import { useState, useEffect } from 'react';
import { Briefcase, Building2, Users, Calendar, ArrowLeft, CheckCircle2, Clock } from 'lucide-react';
import Link from 'next/link';

interface Project {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  status: string;
  company: {
    name: string;
  };
  employees: Array<{
    employee: {
      employeeCode: string;
      firstName: string;
      lastName: string;
      email: string;
    };
  }>;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchProjects() {
    try {
      const res = await fetch('/api/projects');
      const data = await res.json();
      if (data.success) {
        setProjects(data.data);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Link href="/" className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white transition">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <span className="text-xs text-purple-400 font-semibold tracking-wider uppercase">HR Management Module</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-purple-500" />
            Projects Management
          </h1>
          <p className="text-slate-400 mt-1">
            Track active corporate projects, timelines, departments, and assigned team members.
          </p>
        </div>
      </div>

      {/* Projects Grid */}
      {loading ? (
        <div className="text-center py-20 text-slate-500 font-medium">Loading projects...</div>
      ) : projects.length === 0 ? (
        <div className="text-center py-20 bg-slate-900 border border-slate-800 rounded-xl">
          <Briefcase className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-medium">No projects found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj) => (
            <div key={proj.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl relative hover:border-purple-500/50 transition flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <span className={`px-2.5 py-1 text-xs font-semibold rounded-full flex items-center gap-1 ${
                    proj.status === 'COMPLETED' 
                      ? 'bg-emerald-500/10 text-emerald-400' 
                      : 'bg-purple-500/10 text-purple-400'
                  }`}>
                    <CheckCircle2 className="w-3.5 h-3.5" /> {proj.status}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{proj.name}</h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">{proj.description}</p>

                <div className="flex items-center gap-2 text-xs text-indigo-400 mb-4 bg-indigo-500/10 p-2 rounded-lg border border-indigo-500/20">
                  <Building2 className="w-3.5 h-3.5 shrink-0" />
                  <span className="font-medium truncate">{proj.company?.name}</span>
                </div>

                <div className="space-y-2 text-xs text-slate-400 mb-6 bg-slate-950/40 p-3 rounded-lg border border-slate-800/60">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>Start: {new Date(proj.startDate).toLocaleDateString()}</span>
                  </div>
                  {proj.endDate && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span>Deadline: {new Date(proj.endDate).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Assigned Team footer */}
              <div className="pt-4 border-t border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="flex items-center gap-1.5 font-medium text-slate-300">
                    <Users className="w-3.5 h-3.5 text-purple-400" /> Assigned Team:
                  </span>
                  <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800 font-bold text-white">
                    {proj.employees?.length || 0} Members
                  </span>
                </div>
                {proj.employees && proj.employees.length > 0 && (
                  <div className="text-xs text-slate-400 truncate">
                    {proj.employees.map(e => `${e.employee.firstName} ${e.employee.lastName}`).join(', ')}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}