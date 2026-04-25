import React, { useState } from 'react'
import { Send, Save, AlertCircle, CheckCircle2 } from 'lucide-react'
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
      setError('성함과 내용을 입력해주세요.')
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
      console.error(err)
      setError(err.message || '분류 중 오류가 발생했습니다.')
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
      }, 2000)
    } catch (err: any) {
      console.error(err)
      setSaveStatus('error')
      setError('데이터 저장 중 오류가 발생했습니다.')
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4 text-left">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Send className="w-5 h-5 text-yellow-500" />
          신규 문의 등록
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">고객 성함</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="예: 홍길동"
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none transition-all"
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">문의 내용</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="문의 내용을 입력하세요..."
              rows={5}
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none transition-all resize-none"
            />
          </div>

          <button
            onClick={handleClassify}
            disabled={isLoading}
            className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-brown-900 font-bold rounded-lg shadow-md transition-all disabled:opacity-50"
          >
            {isLoading ? 'AI 분석 중...' : '자동 분류하기'}
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
          <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
          <p className="text-gray-400 font-medium">Gemini 3 Flash가 분석 중입니다...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-100 text-red-700 p-4 rounded-xl flex items-start gap-3 text-left">
          <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">오류 발생</p>
            <p className="text-sm opacity-90">{error}</p>
          </div>
        </div>
      )}

      {result && !isLoading && (
        <div className="bg-white rounded-2xl shadow-lg border-2 border-yellow-400 p-6 space-y-6 text-left">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-bold text-gray-800">AI 분석 결과</h3>
            <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded border border-blue-100">
              {result.category}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">긴급도</p>
              <p className={`font-bold ${result.urgency === '높음' ? 'text-red-500' : result.urgency === '보통' ? 'text-yellow-600' : 'text-green-600'}`}>
                {result.urgency}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">담당 부서</p>
              <p className="text-gray-700 font-medium">{result.department}</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 space-y-2 border border-gray-100">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">응대 스크립트</p>
            <p className="text-gray-700 italic leading-relaxed">"{result.script}"</p>
          </div>

          <button
            onClick={handleSave}
            disabled={saveStatus === 'saving' || saveStatus === 'saved'}
            className={`w-full py-3 flex items-center justify-center gap-2 rounded-lg font-bold transition-all
              ${saveStatus === 'saved' ? 'bg-green-500 text-white' : 'bg-gray-800 text-white hover:bg-black'}`}
          >
            {saveStatus === 'saved' ? (
              <><CheckCircle2 className="w-5 h-5" /> 저장 완료</>
            ) : saveStatus === 'saving' ? (
              '저장 중...'
            ) : (
              <><Save className="w-5 h-5" /> 시스템에 저장하기</>
            )}
          </button>
        </div>
      )}
    </div>
  )
}

export default InquiryForm
