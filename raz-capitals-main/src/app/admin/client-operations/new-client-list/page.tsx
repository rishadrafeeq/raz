'use client';

import AdminSidebar from '@/components/AdminSidebar';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

function NewClientListContent() {
  const router = useRouter();
  
  useEffect(() => {
    document.title = 'New Client List - RAZ CAPITALS';
  }, []);

  return (
    <div className="flex h-screen bg-[#9BC5A2] overflow-hidden">
      {/* Sidebar */}
      <AdminSidebar currentPage="new-client-list" />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-[#0A2E1D] p-4 flex justify-between items-center">
          <div 
            className="w-12 h-12 bg-[#2D4A32] rounded-lg flex items-center justify-center cursor-pointer hover:bg-[#3A5A3F] transition-all duration-300 hover:scale-110 hover:shadow-lg transform"
            onClick={() => router.push('/admin/dashboard')}
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-[#0A2E1D] font-bold text-sm">A</span>
            </div>
            <span className="text-white font-medium">Admin</span>
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* New Client List Content styled like Clients list */}
        <div className="flex-1 p-8 overflow-y-auto">
          <div className="bg-[#E5E7EB] rounded-xl p-6 shadow-sm border border-black/10">
            <h2 className="text-[#0A2E1D] text-xl font-semibold mb-6">New Clients</h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-black/10">
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Client ID</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Name</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Email</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Registration Date</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">KYC Status</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-[#0A2E1D]">
                  <tr className="border-b border-black/10 last:border-b-0">
                    <td className="py-4 pr-4">#1001</td>
                    <td className="py-4 pr-4">Abdul Khadar Ishak</td>
                    <td className="py-4 pr-4 text-[#0A2E1D] underline">ishak@gmail.com</td>
                    <td className="py-4 pr-4">5/6/2025</td>
                    <td className="py-4 pr-4">
                      <span className="inline-block bg-yellow-500/10 text-yellow-600 text-xs px-3 py-1 rounded font-semibold">Pending</span>
                    </td>
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <button 
                          className="px-3 py-1 text-xs bg-[#0A2E1D] text-white rounded hover:opacity-90"
                          onClick={() => router.push('/admin/users/1/profile')}
                        >
                          View
                        </button>
                        <button className="px-3 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700">
                          Approve
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-black/10 last:border-b-0">
                    <td className="py-4 pr-4">#1002</td>
                    <td className="py-4 pr-4">Sarah Johnson</td>
                    <td className="py-4 pr-4 text-[#0A2E1D] underline">sarah@gmail.com</td>
                    <td className="py-4 pr-4">4/6/2025</td>
                    <td className="py-4 pr-4">
                      <span className="inline-block bg-yellow-500/10 text-yellow-600 text-xs px-3 py-1 rounded font-semibold">Pending</span>
                    </td>
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <button className="px-3 py-1 text-xs bg-[#0A2E1D] text-white rounded hover:opacity-90">View</button>
                        <button className="px-3 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700">Approve</button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-4">#1003</td>
                    <td className="py-4 pr-4">Michael Chen</td>
                    <td className="py-4 pr-4 text-[#0A2E1D] underline">michael@gmail.com</td>
                    <td className="py-4 pr-4">3/6/2025</td>
                    <td className="py-4 pr-4">
                      <span className="inline-block bg-[#16a34a]/10 text-[#16a34a] text-xs px-3 py-1 rounded font-semibold">Approved</span>
                    </td>
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <button className="px-3 py-1 text-xs bg-[#0A2E1D] text-white rounded hover:opacity-90">View</button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Scroll to top button (bottom-right) */}
          <button
            aria-label="Scroll to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-[#0A2E1D] text-white flex items-center justify-center shadow-md"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function NewClientListPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <NewClientListContent />
    </ProtectedRoute>
  );
}
