import React, { useEffect, useState } from 'react'
import { getInquiries } from '../lib/supabase'
import type { InquiryData } from '../lib/supabase'
import { RefreshCw, Download, Search, Clock, User, MessageSquare } from 'lucide-react'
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
      alert('비밀번호가 틀렸습니다.')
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
    fetchData()
  }, [])

  const handleDownloadCSV = () => {
    if (inquiries.length === 0) return
    try {
      const csv = Papa.unparse(inquiries)
      const blob = new Blob(["\uFEFF" + csv], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.setAttribute('href', url)
      link.setAttribute('download', `kb_history_${new Date().toISOString().split('T')[0]}.csv`)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (err) {
      console.error(err)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-2xl shadow-sm border border-gray-100 text-center space-y-6">
        <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
          <Clock className="w-8 h-8 text-yellow-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">보안 인증</h2>
          <p className="text-sm text-gray-500 mt-1">처리 내역을 보려면 비밀번호를 입력하세요.</p>
        </div>
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호 입력"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-yellow-400 outline-none text-center text-lg tracking-widest"
            autoFocus
          />
          <button
            type="submit"
            className="w-full py-3 bg-gray-800 text-white rounded-xl font-bold hover:bg-black transition-all"
          >
            인증하기
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="space-y-6 text-left">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-800">문의 처리 내역</h2>
          <p className="text-sm text-gray-500">최근 등록된 내역입니다.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={fetchData} className="p-2 border rounded-lg hover:bg-gray-50 bg-white">
            <RefreshCw className={`w-5 h-5 text-gray-500 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
          <button 
            onClick={handleDownloadCSV} 
            disabled={inquiries.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-black disabled:opacity-50 font-bold"
          >
            <Download className="w-4 h-4" />
            CSV 다운로드
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 font-bold text-gray-500 text-left">시간</th>
                <th className="px-6 py-4 font-bold text-gray-500 text-left">고객명</th>
                <th className="px-6 py-4 font-bold text-gray-500 text-left">요약</th>
                <th className="px-6 py-4 font-bold text-gray-500 text-left">분류/긴급도</th>
                <th className="px-6 py-4 font-bold text-gray-500 text-left">담당부서</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading ? (
                <tr><td colSpan={5} className="p-20 text-center text-gray-400">데이터를 불러오는 중...</td></tr>
              ) : inquiries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-20 text-center text-gray-400">
                    <Search className="mx-auto w-8 h-8 mb-2 opacity-20" />
                    내역이 없습니다.
                  </td>
                </tr>
              ) : (
                inquiries.map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/20 transition-colors">
                    <td className="px-6 py-4 text-gray-400 whitespace-nowrap">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(item.created_at!).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-gray-700 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-yellow-500" />
                        {item.customer_name}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600 min-w-[200px]">
                      <div className="flex items-start gap-1">
                        <MessageSquare className="w-3 h-3 mt-1 text-gray-300 shrink-0" />
                        <span className="line-clamp-2">{item.summary}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col gap-1">
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded border border-blue-100 inline-block w-fit font-bold">
                          {item.category}
                        </span>
                        <span className={`text-xs font-bold ${item.urgency === '높음' ? 'text-red-500' : item.urgency === '보통' ? 'text-yellow-600' : 'text-green-600'}`}>
                          {item.urgency}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 bg-gray-100 rounded text-gray-600 font-medium">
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
