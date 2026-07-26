'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import Header from '@/components/Header';
import { Plus, Eye, Edit, Trash2, Filter, X } from 'lucide-react';

export default function DesignationsPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [designations, setDesignations] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Form inputs state
  const [newDesignation, setNewDesignation] = useState({
    branchName: 'TechCorp Global',
    department: 'Technology',
    designationName: '',
  });

  // Page load hone par database se designations fetch karna
  useEffect(() => {
    setIsMounted(true);
    fetchDesignations();
  }, []);

  const fetchDesignations = async () => {
    try {
      const res = await fetch('/api/designations');
      const result = await res.json();
      if (result.success) {
        setDesignations(result.data);
      } else {
        // Fallback sample data agar API banna baki ho
        setDesignations([
          { id: 1, sNo: 1, branchName: 'TechCorp Global', department: 'Technology', designationName: 'ABS' },
          { id: 2, sNo: 2, branchName: 'TechCorp Global', department: 'Technology', designationName: 'ACDET' },
          { id: 3, sNo: 3, branchName: 'TechCorp Global', department: 'Technology', designationName: 'ABC' },
          { id: 4, sNo: 4, branchName: 'Nexus Innovations', department: 'Technology', designationName: 'Finance Officer' },
          { id: 5, sNo: 5, branchName: 'Nexus Innovations', department: 'Technology', designationName: 'UI/UX Designer' },
        ]);
      }
    } catch (err) {
      console.error('Error fetching designations:', err);
    }
  };

  if (!isMounted) return null;

  // Add Designation Handler
  const handleAddDesignation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDesignation.designationName) return;

    setLoading(true);

    try {
      const response = await fetch('/api/designations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newDesignation),
      });

      const data = await response.json();

      const designationObject = {
        id: Date.now(),
        sNo: designations.length + 1,
        ...newDesignation,
      };

      setDesignations([...designations, designationObject]);
      setNewDesignation({
        branchName: 'TechCorp Global',
        department: 'Technology',
        designationName: '',
      });
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error saving designation:', error);
      alert('Database connection error!');
    } finally {
      setLoading(false);
    }
  };

  // Delete Designation Handler
  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this designation?')) {
      setDesignations(designations.filter((item: any) => item.id !== id));
    }
  };

  // Filtered designations based on search input
  const filteredDesignations = designations.filter((item: any) =>
    item.designationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.branchName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header />

        <main className="p-8 overflow-y-auto">
          {/* Breadcrumb */}
          <div className="mb-6">
            <p className="text-sm text-gray-500 mb-1">Home &gt; <span className="text-[#00A8CC] font-medium">Designation</span></p>
          </div>

          {/* Search Filter & Add Button Bar */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm mb-6 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-3 flex-1">
              <input
                type="text"
                placeholder="Search Designation..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#00A8CC] w-full md:w-64"
              />
              <button className="px-4 py-2 border border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl text-sm font-medium flex items-center gap-2 transition cursor-pointer">
                <Filter className="w-4 h-4 text-[#00A8CC]" /> Filters
              </button>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2.5 bg-[#00A8CC] hover:bg-[#0092b3] text-white text-sm font-medium rounded-xl shadow-sm transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" /> Add Designation
            </button>
          </div>

          {/* Designations Table */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-xs font-semibold text-gray-400 uppercase tracking-wider bg-gray-50/50">
                    <th className="py-4 px-6">S.NO</th>
                    <th className="py-4 px-6">Branch Name</th>
                    <th className="py-4 px-6">Department</th>
                    <th className="py-4 px-6">Designation Name</th>
                    <th className="py-4 px-6 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm text-gray-600">
                  {filteredDesignations.length > 0 ? (
                    filteredDesignations.map((item: any, index: number) => (
                      <tr key={item.id} className="hover:bg-gray-50/50 transition">
                        <td className="py-4 px-6 font-medium text-gray-900">{index + 1}</td>
                        <td className="py-4 px-6 font-semibold text-gray-900">{item.branchName}</td>
                        <td className="py-4 px-6 text-gray-500">{item.department}</td>
                        <td className="py-4 px-6 font-bold text-gray-900">{item.designationName}</td>
                        <td className="py-4 px-6">
                          <div className="flex items-center justify-center gap-2">
                            <button title="View" className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition cursor-pointer">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button title="Edit" className="p-1.5 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition cursor-pointer">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              title="Delete" 
                              onClick={() => handleDelete(item.id)}
                              className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-gray-400">
                        No designations found matching your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Add Designation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl overflow-hidden p-6">
            <div className="flex justify-between items-center mb-6 pb-3 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Add New Designation</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddDesignation} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Branch Name</label>
                <select
                  value={newDesignation.branchName}
                  onChange={(e) => setNewDesignation({ ...newDesignation, branchName: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#00A8CC] bg-white cursor-pointer"
                >
                  <option value="TechCorp Global">TechCorp Global</option>
                  <option value="Nexus Innovations">Nexus Innovations</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                <input
                  type="text"
                  value={newDesignation.department}
                  onChange={(e) => setNewDesignation({ ...newDesignation, department: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#00A8CC]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Designation Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Senior Developer"
                  value={newDesignation.designationName}
                  onChange={(e) => setNewDesignation({ ...newDesignation, designationName: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#00A8CC]"
                />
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
                  {loading ? 'Saving...' : 'Save Designation'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}