'lib/client'
'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import Header from '@/components/Header';
import { Plus, Eye, Edit, Trash2, Search } from 'lucide-react';

export default function EmployeesPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [searchName, setSearchName] = useState('');
  const [searchId, setSearchId] = useState('');
  const [searchDesignation, setSearchDesignation] = useState('');

  // Page load hone par database se employees fetch karna
  useEffect(() => {
    setIsMounted(true);
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await fetch('/api/employees');
      const result = await res.json();
      if (result.success) {
        setEmployees(result.data);
      } else {
        // Fallback sample data agar API route abhi banna baki ho
        setEmployees([
          { id: 'MZ-002', name: 'Hina Ali', email: 'hinaali@gmail.com', department: 'Amna company', designation: 'UI/UX Designer', mobile: '3766549223', doj: 'Jul 4, 2024' },
          { id: 'MZ-010', name: 'Areeba Murtaza', email: 'areeba@gmail.com', department: 'Nexus Innovations', designation: 'UI/UX Designer', mobile: '98765345', doj: 'Jul 1, 2026' },
          { id: 'MZ-014', name: 'Urwa Bilal', email: 'urwabilal99@gmail.com', department: 'TechCorp Global', designation: 'Finance Officer', mobile: '03126284056', doj: 'Jul 1, 2026' },
          { id: 'MZ-004', name: 'Sanam Iqbal', email: 'amnaiqbal179@gmail.com', department: 'TechCorp Global', designation: 'Finance Officer', mobile: '03126284056', doj: 'Jul 1, 2026' },
        ]);
      }
    } catch (err) {
      console.error('Error fetching employees:', err);
    }
  };

  if (!isMounted) return null;

  // Delete employee handler
  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this employee?')) {
      try {
        // API call to delete from database
        // await fetch(`/api/employees?id=${id}`, { method: 'DELETE' });
        setEmployees(employees.filter((emp: any) => emp.id !== id));
      } catch (error) {
        console.error('Error deleting employee:', error);
      }
    }
  };

  // Filtered employees based on search inputs
  const filteredEmployees = employees.filter((emp: any) => {
    const matchesName = emp.name.toLowerCase().includes(searchName.toLowerCase());
    const matchesId = emp.id.toLowerCase().includes(searchId.toLowerCase());
    const matchesDesig = searchDesignation ? emp.designation === searchDesignation : true;
    return matchesName && matchesId && matchesDesig;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header />

        <main className="p-8 overflow-y-auto">
          {/* Breadcrumb & Title */}
          <div className="mb-6">
            <p className="text-sm text-gray-500 mb-1">Home &gt; <span className="text-[#00A8CC] font-medium">Employee</span></p>
          </div>

          {/* Search Filters & Add Button Bar */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm mb-6 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-3 items-center flex-1">
              <input
                type="text"
                placeholder="Employee Name"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#00A8CC] w-full md:w-56"
              />
              <input
                type="text"
                placeholder="Employee ID"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#00A8CC] w-full md:w-48"
              />
              <select
                value={searchDesignation}
                onChange={(e) => setSearchDesignation(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#00A8CC] bg-white text-gray-600 w-full md:w-52 cursor-pointer"
              >
                <option value="">Employee Designation</option>
                <option value="UI/UX Designer">UI/UX Designer</option>
                <option value="Finance Officer">Finance Officer</option>
              </select>
            </div>

            <button
              onClick={() => alert('Open Add Employee Modal / Page')}
              className="px-4 py-2.5 bg-[#00A8CC] hover:bg-[#0092b3] text-white text-sm font-medium rounded-xl shadow-sm transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" /> Add Employee
            </button>
          </div>

          {/* Employees Table */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-xs font-semibold text-gray-400 uppercase tracking-wider bg-gray-50/50">
                    <th className="py-4 px-6">Employee ID</th>
                    <th className="py-4 px-6">Name</th>
                    <th className="py-4 px-6">Email</th>
                    <th className="py-4 px-6">Department</th>
                    <th className="py-4 px-6">Designation</th>
                    <th className="py-4 px-6">Mobile No</th>
                    <th className="py-4 px-6">Date of Joining</th>
                    <th className="py-4 px-6 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm text-gray-600">
                  {filteredEmployees.length > 0 ? (
                    filteredEmployees.map((emp: any) => (
                      <tr key={emp.id} className="hover:bg-gray-50/50 transition">
                        <td className="py-4 px-6 font-medium text-gray-900">{emp.id}</td>
                        <td className="py-4 px-6 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 text-[#00A8CC] font-bold flex items-center justify-center text-xs">
                            {emp.name.charAt(0)}
                          </div>
                          <span className="font-semibold text-gray-900">{emp.name}</span>
                        </td>
                        <td className="py-4 px-6 text-gray-500">{emp.email}</td>
                        <td className="py-4 px-6">{emp.department}</td>
                        <td className="py-4 px-6">{emp.designation}</td>
                        <td className="py-4 px-6">{emp.mobile}</td>
                        <td className="py-4 px-6">{emp.doj}</td>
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
                              onClick={() => handleDelete(emp.id)}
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
                      <td colSpan={8} className="py-8 text-center text-gray-400">
                        No employees found matching your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}