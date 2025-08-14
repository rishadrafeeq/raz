'use client';

import AdminSidebar from '@/components/AdminSidebar';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

function LiveAccountsContent() {
  const router = useRouter();
  const [isFundsOpen, setIsFundsOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<null | {
    id: number;
    name: string;
    date: string;
    email: string;
    login: string;
    type: string;
    lev: string;
    funds: { balance: number; equity: number; credit: number; freeMargin: number };
  }>(null);

  const openFunds = (account: any) => {
    setSelectedAccount(account);
    setIsFundsOpen(true);
  };

  const closeFunds = () => {
    setIsFundsOpen(false);
    setSelectedAccount(null);
  };
  
  useEffect(() => {
    document.title = 'Live Accounts - RAZ CAPITALS';
  }, []);

  return (
    <div className="flex h-screen bg-[#9BC5A2] overflow-hidden">
      {/* Sidebar */}
      <AdminSidebar currentPage="live-accounts" />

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

        {/* Live Accounts Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          <div className="bg-[#E5E7EB] rounded-xl p-6 shadow-sm border border-black/10">
            <h2 className="text-[#0A2E1D] text-2xl font-semibold mb-6">Live Account</h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-black/10">
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">#</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">User Name</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Created Date</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Account Email</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Login</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Account Type</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Leverage</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Balance</th>
                    <th className="py-3 pr-4 text-[#0A2E1D] font-bold">Action</th>
                  </tr>
                </thead>
                <tbody className="text-[#0A2E1D]">
                  {[
                    { id: 1, name: 'krjggb665', date: '3/5/2025', email: 'jhbeuc@gmail.com', login: '9856476216', type: 'Diamond', lev: '500', funds: { balance: 5957.23, equity: 5957.23, credit: 0, freeMargin: 5957.23 } },
                    { id: 2, name: 'jhfbrhe651', date: '3/5/2025', email: 'bdbcuh@gmail.com', login: '9856476216', type: 'Diamond', lev: '500', funds: { balance: 5957.23, equity: 5957.23, credit: 0, freeMargin: 5957.23 } },
                    { id: 3, name: 'jhfcb166', date: '3/5/2025', email: 'jwdsdchb@gmail.com', login: '9856476216', type: 'Diamond', lev: '500', funds: { balance: 5957.23, equity: 5957.23, credit: 0, freeMargin: 5957.23 } },
                    { id: 4, name: 'hfvckjf553', date: '3/5/2025', email: 'kjjdwnci@gmail.com', login: '9856476216', type: 'Diamond', lev: '500', funds: { balance: 5957.23, equity: 5957.23, credit: 0, freeMargin: 5957.23 } },
                    { id: 5, name: 'wjbcc984', date: '3/5/2025', email: 'jhwdbe@gmail.com', login: '9856476216', type: 'Diamond', lev: '500', funds: { balance: 5957.23, equity: 5957.23, credit: 0, freeMargin: 5957.23 } },
                  ].map((row) => (
                    <tr key={row.id} className="border-b border-black/10 last:border-b-0">
                      <td className="py-4 pr-4">{row.id}</td>
                      <td className="py-4 pr-4">{row.name}</td>
                      <td className="py-4 pr-4">{row.date}</td>
                      <td className="py-4 pr-4 text-[#0A2E1D] underline"><a href={`mailto:${row.email}`}>{row.email}</a></td>
                      <td className="py-4 pr-4">{row.login}</td>
                      <td className="py-4 pr-4">{row.type}</td>
                      <td className="py-4 pr-4">{row.lev}</td>
                      <td className="py-4 pr-4">
                        <button className="px-3 py-1 text-xs bg-[#0A2E1D] text-white rounded hover:opacity-90 font-semibold" onClick={() => openFunds(row)}>View</button>
                      </td>
                      <td className="py-4 pr-4">
                        <button
                          aria-label="Settings"
                          className="h-8 w-8 rounded-full border border-[#0A2E1D] text-[#0A2E1D] flex items-center justify-center hover:bg-[#0A2E1D] hover:text-white transition-colors"
                          onClick={() => router.push(`/admin/trade-accounts/trade-account-details?id=${row.id}`)}
                        >
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z" />
                            <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {isFundsOpen && selectedAccount && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
              <div className="bg-[#0A2E1D] text-white rounded-lg shadow-xl w-[720px] max-w-[92%]">
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                  <h3 className="text-lg font-semibold">Trade Account Funds</h3>
                  <button onClick={closeFunds} className="bg-white text-[#0A2E1D] text-sm px-3 py-1 rounded">Close</button>
                </div>
                <div className="px-6 py-6">
                  <div className="grid grid-cols-2 gap-y-6">
                    <div className="text-base font-semibold">Balance</div>
                    <div className="text-right">{selectedAccount.funds.balance.toFixed(2)}</div>
                    <div className="text-base font-semibold">Equity</div>
                    <div className="text-right">{selectedAccount.funds.equity.toFixed(2)}</div>
                    <div className="text-base font-semibold">Credit</div>
                    <div className="text-right">{selectedAccount.funds.credit.toFixed(2)}</div>
                    <div className="text-base font-semibold">Free Margin</div>
                    <div className="text-right">{selectedAccount.funds.freeMargin.toFixed(2)}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Scroll to top button */}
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

export default function LiveAccountsPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <LiveAccountsContent />
    </ProtectedRoute>
  );
}
