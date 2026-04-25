// KB Financial Group Customer Inquiry System - Production Build
import { useState } from 'react'
import InquiryForm from './components/InquiryForm'
import InquiryHistory from './components/InquiryHistory'
import { LayoutGrid, ClipboardList, ShieldCheck } from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('form')

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-gray-900 font-sans">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-brown-900" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-brown-900">
              KB<span className="text-gray-400 font-medium ml-1">금융 고객 문의 분류</span>
            </h1>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('form')}
              className={`pb-3 text-sm font-bold transition-all border-b-2 flex items-center gap-2 ${
                activeTab === 'form' ? 'border-yellow-400 text-brown-900' : 'border-transparent text-gray-400'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              문의 분류
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`pb-3 text-sm font-bold transition-all border-b-2 flex items-center gap-2 ${
                activeTab === 'history' ? 'border-yellow-400 text-brown-900' : 'border-transparent text-gray-400'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              처리 내역
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {activeTab === 'form' ? <InquiryForm /> : <InquiryHistory />}
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-12 border-t border-gray-100 mt-12 text-center text-xs text-gray-400">
        <p>© 2026 KB Financial Group Customer Support System</p>
      </footer>
    </div>
  )
}

export default App
