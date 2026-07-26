'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import Header from '@/components/Header';
import { Briefcase, Plus, Calendar, Users, Building, X } from 'lucide-react';

export default function ProjectsPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState([]);

  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    company: 'Nexus Innovations',
    status: 'IN_PROGRESS',
    startDate: '',
    deadline: '',
    teamMembers: '1 Members',
  });

  // Page load hote hi database se projects fetch karna
  useEffect(() => {
    setIsMounted(true);
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      const result = await res.json();
      if (result.success) {
        setProjects(result.data);
      }
    } catch (err) {
      console.error('Error fetching projects:', err);
    }
  };

  if (!isMounted) return null;

  // Add Project Handler (Database Sync)
  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title) return;

    setLoading(true);

    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProject),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setProjects([data.data, ...projects]);
        setNewProject({
          title: '',
          description: '',
          company: 'Nexus Innovations',
          status: 'IN_PROGRESS',
          startDate: '',
          deadline: '',
          teamMembers: '1 Members',
        });
        setIsModalOpen(false);
      } else {
        alert('Failed to save project!');
      }
    } catch (error) {
      console.error('Error saving project:', error);
      alert('Database connection error!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header />

        <main className="p-8 overflow-y-auto">
          {/* Header & Add Button */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-1">Projects Management</h1>
              <p className="text-sm text-gray-500">Track active corporate projects, timelines, departments, and assigned team members.</p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2.5 bg-[#00A8CC] hover:bg-[#0092b3] text-white text-sm font-medium rounded-xl shadow-sm transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" /> Add Project
            </button>
          </div>

          {/* Projects Grid Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((proj: any) => (
              <div key={proj.id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-blue-50 text-[#00A8CC] rounded-xl">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${
                      proj.status === 'COMPLETED' ? 'bg-green-50 text-green-600 border-green-200' :
                      proj.status === 'IN_PROGRESS' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                      'bg-amber-50 text-amber-600 border-amber-200'
                    }`}>
                      {proj.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{proj.title}</h3>
                  <p className="text-sm text-gray-500 mb-4">{proj.description}</p>

                  <div className="space-y-2 mb-6 text-sm">
                    <div className="flex items-center gap-2 text-[#00A8CC] font-medium bg-blue-50/50 p-2 rounded-xl">
                      <Building className="w-4 h-4" /> {proj.company}
                    </div>
                    {proj.startDate && (
                      <div className="flex items-center gap-2 text-gray-500 text-xs px-2">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" /> Start: {proj.startDate}
                      </div>
                    )}
                    {proj.deadline && (
                      <div className="flex items-center gap-2 text-gray-500 text-xs px-2">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" /> Deadline: {proj.deadline}
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-gray-400" /> Assigned Team:
                  </span>
                  <span className="font-semibold text-gray-900">{proj.teamMembers}</span>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Add Project Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl overflow-hidden p-6">
            <div className="flex justify-between items-center mb-6 pb-3 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Add New Project</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddProject} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cloud Migration"
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#00A8CC]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input
                  type="text"
                  placeholder="Brief summary of the project"
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#00A8CC]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                  <select
                    value={newProject.company}
                    onChange={(e) => setNewProject({ ...newProject, company: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#00A8CC] bg-white cursor-pointer"
                  >
                    <option value="Nexus Innovations">Nexus Innovations</option>
                    <option value="TechCorp Global">TechCorp Global</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={newProject.status}
                    onChange={(e) => setNewProject({ ...newProject, status: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#00A8CC] bg-white cursor-pointer"
                  >
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="PLANNED">PLANNED</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <input
                    type="text"
                    placeholder="e.g. 4/1/2026"
                    value={newProject.startDate}
                    onChange={(e) => setNewProject({ ...newProject, startDate: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#00A8CC]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
                  <input
                    type="text"
                    placeholder="e.g. 7/1/2026"
                    value={newProject.deadline}
                    onChange={(e) => setNewProject({ ...newProject, deadline: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#00A8CC]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2.5 bg-[#00A8CC] hover:bg-[#0092b3] text-white text-sm font-medium rounded-xl shadow-sm transition cursor-pointer disabled:opacity-50"
                >
                  {loading ? 'Saving...' : 'Save Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}