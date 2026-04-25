import React, { useEffect, useState } from 'react'
import { getInquiries } from '../lib/supabase'
import type { InquiryData } from '../lib/supabase'
import { RefreshCw, Download, Search, Clock, User, MessageSquare, Lock } from 'lucide-react'
import Papa from 'papaparse'

const InquiryHistory: React.FC = () => {
  const [inquiries, setInquiries] = useState<InquiryData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [password, setPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === '2113') {
      setIsAuthenticated(true)
    } else {
      alert('비밀번호가 일치하지 않습니다.')
      setPassword('')
    }
  }

  const fetchData = async () => {
    setIsLoading(true)
    try {
      const data = await getInquiries()
      setInquiries(data)
    } catch (err: any) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (isAuthenticated) {
      fetchData()
    }
  }, [isAuthenticated])

  const handleDownloadCSV = () => {
    if (inquiries.length === 0) return
    try {
      const csv = Papa.unparse(inquiries)
      const blob = new Blob(["\uFEFF" + csv], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.setAttribute('href', url)
      link.setAttribute('download', `KB_HISTORY_${new Date().toISOString().split('T')[0]}.csv`)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (err) {
      console.error(err)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto mt-20 p-10 bg-white rounded-3xl border border-[#E2E8F0] shadow-xl text-center space-y-8 animate-in zoom-in duration-300">
        <div className="w-20 h-20 bg-[#F1F5F9] rounded-2xl flex items-center justify-center mx-auto shadow-inner">
          <Lock className="w-10 h-10 text-[#1A202C]" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-[#1A202C]">Internal Access Only</h2>
          <p className="text-sm text-gray-400 font-medium leading-relaxed">이 페이지는 보안 구역입니다.<br/>관리자 비밀번호를 입력해 주세요.</p>
        </div>
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Passcode"
            className="w-full px-5 py-4 rounded-xl border border-[#E2E8F0] focus:ring-2 focus:ring-yellow-400/20 focus:border-[#FFCC00] outline-none text-center text-xl tracking-[0.5em] font-black"
            autoFocus
          />
          <button
            type="submit"
            className="w-full py-4 bg-[#1A202C] text-white rounded-xl font-bold hover:bg-black transition-all shadow-lg shadow-black/10"
          >
            Authenticate
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="space-y-8 text-left animate-in fade-in duration-500">
      <div className="flex justify-between items-end border-b border-gray-100 pb-8">
        <div>
          <h2 className="text-2xl font-black text-[#1A202C] tracking-tight">System Records</h2>
          <p className="text-sm text-gray-400 font-medium mt-1">실시간 고객 문의 처리 데이터 로그입니다.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={fetchData} className="p-3 border border-[#E2E8F0] bg-white rounded-xl hover:bg-gray-50 transition-all shadow-sm">
            <RefreshCw className={`w-5 h-5 text-gray-500 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
          <button 
            onClick={handleDownloadCSV} 
            disabled={inquiries.length === 0}
            className="flex items-center gap-2 px-6 py-3 bg-[#1A202C] text-white rounded-xl hover:bg-black disabled:opacity-30 transition-all font-bold shadow-lg shadow-black/10"
          >
            <Download className="w-4 h-4" />
            CSV Export
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                <th className="px-8 py-5 font-black text-[#1A202C] text-[10px] uppercase tracking-widest text-left">Timestamp</th>
                <th className="px-8 py-5 font-black text-[#1A202C] text-[10px] uppercase tracking-widest text-left">Customer</th>
                <th className="px-8 py-5 font-black text-[#1A202C] text-[10px] uppercase tracking-widest text-left">Summary</th>
                <th className="px-8 py-5 font-black text-[#1A202C] text-[10px] uppercase tracking-widest text-left">Classification</th>
                <th className="px-8 py-5 font-black text-[#1A202C] text-[10px] uppercase tracking-widest text-left">Unit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading ? (
                <tr><td colSpan={5} className="p-24 text-center text-gray-400 font-medium italic">Fetching secure data...</td></tr>
              ) : inquiries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-32 text-center">
                    <Search className="mx-auto w-12 h-12 mb-4 text-gray-100" />
                    <p className="text-gray-400 font-bold">기록된 데이터가 없습니다.</p>
                  </td>
                </tr>
              ) : (
                inquiries.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F8FAFC] transition-colors group">
                    <td className="px-8 py-6 text-gray-400 font-medium text-[12px] whitespace-nowrap">
                      {new Date(item.created_at!).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-8 py-6 font-bold text-[#1A202C] whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#F1F5F9] rounded-full flex items-center justify-center text-[10px] text-gray-500 font-black">
                          {item.customer_name[0]}
                        </div>
                        {item.customer_name}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-[#4A5568] min-w-[300px] leading-relaxed font-medium">
                      {item.summary}
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap">
                      <div className="flex flex-col gap-1.5">
                        <span className="px-2.5 py-0.5 bg-[#1A202C] text-white text-[9px] font-black uppercase tracking-widest rounded w-fit">
                          {item.category}
                        </span>
                        <span className={`text-[10px] font-black uppercase tracking-tighter
                          ${item.urgency === '높음' ? 'text-red-500' : 'text-gray-300'}`}>
                          Priority: {item.urgency}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap">
                      <span className="px-3 py-1.5 bg-[#F1F5F9] border border-[#E2E8F0] rounded-lg text-[#1A202C] text-[11px] font-bold">
                        {item.department}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default InquiryHistory
