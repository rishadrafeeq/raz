'use client';

import AdminSidebar from '@/components/AdminSidebar';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

function ClientListContent() {
  const router = useRouter();
  
  useEffect(() => {
    document.title = 'Client List - RAZ CAPITALS';
  }, []);

  return (
    <div className="flex h-screen bg-[#9BC5A2] overflow-hidden">
      {/* Sidebar */}
      <AdminSidebar currentPage="client-list" />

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

        {/* Client List Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          {/* Card + Table exactly like screenshot */}
          <div className="bg-[#E5E7EB] rounded-xl p-6 shadow-sm border border-black/10">
            <h2 className="text-[#0A2E1D] text-xl font-semibold mb-6">Clients</h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-black/10">
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">#</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">User Name</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Date</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Email</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Mobile No</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Country</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Status</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Action</th>
                  </tr>
                </thead>
                <tbody className="text-[#0A2E1D]">
                  {[
                    { id: 1, name: 'Ishak123', date: '3/5/2025', email: 'ishak@gmail.com', mobile: '9856476216', country: 'India(+91)' },
                    { id: 2, name: 'Ishak123', date: '3/5/2025', email: 'ishak@gmail.com', mobile: '9856476216', country: 'India(+91)' },
                    { id: 3, name: 'Ishak123', date: '3/5/2025', email: 'ishak@gmail.com', mobile: '9856476216', country: 'India(+91)' },
                    { id: 4, name: 'Ishak123', date: '3/5/2025', email: 'ishak@gmail.com', mobile: '9856476216', country: 'India(+91)' },
                    { id: 5, name: 'Ishak123', date: '3/5/2025', email: 'ishak@gmail.com', mobile: '9856476216', country: 'India(+91)' },
                  ].map((row) => (
                    <tr key={row.id} className="border-b border-black/10 last:border-b-0">
                      <td className="py-4 pr-4">{row.id}</td>
                      <td className="py-4 pr-4">{row.name}</td>
                      <td className="py-4 pr-4">{row.date}</td>
                      <td className="py-4 pr-4 text-[#0A2E1D] underline"><a href="mailto:ishak@gmail.com">{row.email}</a></td>
                      <td className="py-4 pr-4">{row.mobile}</td>
                      <td className="py-4 pr-4">{row.country}</td>
                      <td className="py-4 pr-4">
                        <span className="inline-block bg-[#0A2E1D] text-white text-xs px-3 py-1 rounded font-semibold">Active</span>
                      </td>
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-3">
                          {/* Key / Access button */}
                          <button
                            aria-label="Access"
                            className="h-8 w-8 text-[#0A2E1D] flex items-center justify-center"
                            onClick={() => router.push(`/admin/users/${row.id}/profile`)}
                          >
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <g transform="rotate(-35 12 12)">
                                <circle cx="8.5" cy="12" r="3" />
                                <path d="M11.5 12H21" />
                                <path d="M17 12v3" />
                                <path d="M14.5 12v2" />
                              </g>
                            </svg>
                          </button>
                          {/* Settings button */}
                          <button
                            aria-label="Settings"
                            className="h-8 w-8 rounded-full border border-[#0A2E1D] text-[#0A2E1D] flex items-center justify-center hover:bg-[#0A2E1D] hover:text-white transition-colors"
                            onClick={() => router.push(`/admin/trade-accounts/live-accounts`)}
                          >
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M12 15.5a3.5 3.5 0 110-7 3.5 3.5 0 010 7z" />
                              <path d="M19.4 15a1 1 0 00.2-1.1l-.6-1.1a8.1 8.1 0 000-2.6l.6-1.1a1 1 0 00-.2-1.1l-1.1-1.1a1 1 0 00-1.1-.2l-1.1.6a8.1 8.1 0 00-2.6 0l-1.1-.6a1 1 0 00-1.1.2L8.5 6.4a1 1 0 00-.2 1.1l.6 1.1a8.1 8.1 0 000 2.6l-.6 1.1a1 1 0 00.2 1.1l1.1 1.1a1 1 0 001.1.2l1.1-.6a8.1 8.1 0 002.6 0l1.1.6a1 1 0 001.1-.2l1.1-1.1z" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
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

export default function ClientListPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <ClientListContent />
    </ProtectedRoute>
  );
}
