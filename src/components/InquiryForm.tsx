import React, { useState } from 'react'
import { Send, Save, AlertCircle, CheckCircle2, ChevronRight } from 'lucide-react'
import { classifyInquiry } from '../lib/gemini'
import { saveInquiry } from '../lib/supabase'

const InquiryForm: React.FC = () => {
  const [name, setName] = useState('')
  const [content, setContent] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')

  const handleClassify = async () => {
    if (!name.trim() || !content.trim()) {
      setError('필수 정보를 모두 입력해 주세요.')
      return
    }

    setIsLoading(true)
    setError(null)
    setResult(null)
    setSaveStatus('idle')

    try {
      const classification = await classifyInquiry(name, content)
      setResult(classification)
    } catch (err: any) {
      setError(err.message || '분석 중 오류가 발생했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    if (!result) return
    setSaveStatus('saving')
    try {
      await saveInquiry({
        customer_name: name,
        inquiry: content,
        ...result
      })
      setSaveStatus('saved')
      setTimeout(() => {
        setName('')
        setContent('')
        setResult(null)
        setSaveStatus('idle')
      }, 2500)
    } catch (err: any) {
      setSaveStatus('error')
      setError('데이터 저장 중 오류가 발생했습니다.')
    }
  }

  return (
    <div className="space-y-10 max-w-3xl mx-auto">
      {/* Input Section */}
      <section className="bg-white rounded-3xl p-8 border border-[#E2E8F0] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] space-y-8 text-left">
        <div className="flex items-center gap-3 border-b border-gray-50 pb-6">
          <div className="w-2 h-6 bg-[#FFCC00] rounded-full"></div>
          <h2 className="text-xl font-bold text-[#1A202C]">신규 문의 분석</h2>
        </div>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
            <label className="text-sm font-bold text-gray-500 pt-3 md:text-right">고객 성함</label>
            <div className="md:col-span-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="성함을 입력하세요"
                className="w-full px-5 py-3 rounded-xl border border-[#E2E8F0] focus:ring-2 focus:ring-yellow-400/20 focus:border-[#FFCC00] outline-none transition-all placeholder:text-gray-300"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
            <label className="text-sm font-bold text-gray-500 pt-3 md:text-right">문의 내용</label>
            <div className="md:col-span-3">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="분석할 문의 내용을 상세히 입력하세요"
                rows={6}
                className="w-full px-5 py-3 rounded-xl border border-[#E2E8F0] focus:ring-2 focus:ring-yellow-400/20 focus:border-[#FFCC00] outline-none transition-all resize-none placeholder:text-gray-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-start-2 md:col-span-3">
              <button
                onClick={handleClassify}
                disabled={isLoading}
                className="w-full py-4 bg-[#1A202C] hover:bg-[#2D3748] text-white font-bold rounded-xl shadow-lg shadow-black/10 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>AI 엔진으로 자동 분류 실행 <ChevronRight className="w-4 h-4" /></>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {error && (
        <div className="bg-red-50 border border-red-100 text-red-800 p-5 rounded-2xl flex items-center gap-4 text-left">
          <AlertCircle className="w-6 h-6 text-red-500 shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Result Section */}
      {result && !isLoading && (
        <section className="bg-white rounded-3xl p-8 border-2 border-[#1A202C] shadow-2xl space-y-8 text-left animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="flex justify-between items-center border-b border-gray-100 pb-6">
            <h3 className="text-lg font-bold text-[#1A202C]">AI 분석 리포트</h3>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-[#1A202C] text-white text-[10px] font-black uppercase tracking-widest rounded-md">
                {result.category}
              </span>
              <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-md border
                ${result.urgency === '높음' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-gray-50 text-gray-500 border-gray-100'}`}>
                {result.urgency}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">한 줄 요약</p>
              <p className="text-[#2D3748] font-bold leading-relaxed">{result.summary}</p>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">담당 부서</p>
              <p className="text-[#2D3748] font-bold">{result.department}</p>
            </div>
          </div>

          <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#E2E8F0]">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">권장 응대 가이드</p>
            <p className="text-[#4A5568] italic font-medium leading-relaxed">"{result.script}"</p>
          </div>

          <button
            onClick={handleSave}
            disabled={saveStatus === 'saving' || saveStatus === 'saved'}
            className={`w-full py-4 flex items-center justify-center gap-2 rounded-xl font-bold transition-all
              ${saveStatus === 'saved' ? 'bg-[#10B981] text-white' : 'bg-[#FFCC00] text-[#1A202C] hover:bg-[#F0C000]'}`}
          >
            {saveStatus === 'saved' ? (
              <><CheckCircle2 className="w-5 h-5" /> 데이터 저장 완료</>
            ) : saveStatus === 'saving' ? (
              <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
            ) : (
              <><Save className="w-5 h-5" /> 데이터베이스에 기록하기</>
            )}
          </button>
        </section>
      )}
    </div>
  )
}

export default InquiryForm
