// KB Financial Group Customer Inquiry System - Professional Redesign
import { useState } from 'react'
import InquiryForm from './components/InquiryForm'
import InquiryHistory from './components/InquiryHistory'
import { LayoutGrid, ClipboardList, ShieldCheck } from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('form')

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1A202C] font-sans selection:bg-yellow-100">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1A202C] rounded-xl flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-6 h-6 text-[#FFCC00]" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#1A202C]">
                KB Financial Group
              </h1>
              <p className="text-[11px] font-medium text-gray-400 uppercase tracking-widest">Customer Support System</p>
            </div>
          </div>

          <nav className="flex bg-[#F1F5F9] p-1 rounded-xl border border-[#E2E8F0]">
            <button
              onClick={() => setActiveTab('form')}
              className={`px-6 py-2 text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${
                activeTab === 'form' 
                  ? 'bg-white text-[#1A202C] shadow-sm' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              문의 분류
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-6 py-2 text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${
                activeTab === 'history' 
                  ? 'bg-white text-[#1A202C] shadow-sm' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              처리 내역
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="transition-all duration-300">
          {activeTab === 'form' ? <InquiryForm /> : <InquiryHistory />}
        </div>
      </main>

      <footer className="max-w-4xl mx-auto px-6 py-12 border-t border-[#E2E8F0] mt-12 text-center">
        <p className="text-xs font-medium text-gray-400 tracking-wide">
          © 2026 KB Financial Group. All Rights Reserved. Confidential.
        </p>
      </footer>
    </div>
  )
}

export default App
