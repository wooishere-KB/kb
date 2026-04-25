import { GoogleGenerativeAI } from '@google/generative-ai'

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || 'AIzaSyDhL29qVtcgZDxX5HA8XyN3bd9oPIvspeo'
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export interface ClassificationResult {
  category: string
  urgency: '높음' | '보통' | '낮음'
  summary: string
  department: string
  script: string
}

export const classifyInquiry = async (customerName: string, inquiry: string): Promise<ClassificationResult> => {
  if (!genAI) {
    throw new Error('환경변수 VITE_GEMINI_API_KEY가 설정되지 않았습니다')
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-3-flash-preview' })

  const prompt = `
KB금융그룹 고객 문의 자동 분류 시스템입니다. 
아래 고객의 문의 내용을 분석하여 정해진 규칙에 따라 JSON 형식으로 응답해 주세요.

[고객 이름]: ${customerName}
[문의 내용]: ${inquiry}

[분류 규칙]
1. 카테고리: 보험금청구 / 계약변경 / 해지 / 상품문의 / 대출 / 카드 / 기타
2. 긴급도:
   - 높음: 사고, 분실, 도난, 긴급 의료, 해외 사고 등 즉시 처리 필요
   - 보통: 일반 문의, 상품 가입, 변경 요청
   - 낮음: 단순 확인, 정보 요청
3. 담당부서:
   - 보험금 관련 -> 보상심사팀
   - 대출 관련 -> 여신심사팀
   - 카드 분실/도난 -> 카드관리팀
   - 적금/예금 -> 수신팀
   - 그 외 일반 -> 고객지원팀
4. 요약: 문의 내용을 한 줄로 간략히 요약
5. 응대 스크립트: 고객에게 답변할 수 있는 부드러운 응대 문구 (3문장 이내)

응답은 아래 JSON 형식으로만. 마크다운 코드블록이나 설명 텍스트 없이 순수 JSON만 출력.
{
  "category": "카테고리",
  "urgency": "높음|보통|낮음",
  "summary": "한 줄 요약",
  "department": "담당부서",
  "script": "응대 스크립트"
}
`

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    let text = response.text()

    // 마크다운 코드 블록 제거 전처리
    text = text.replace(/```json/g, '').replace(/```/g, '').trim()

    try {
      return JSON.parse(text) as ClassificationResult
    } catch (parseError) {
      console.error('JSON Parsing Error:', parseError)
      throw new Error(`JSON 파싱 실패: ${text.substring(0, 200)}...`)
    }
  } catch (error: any) {
    console.error('Gemini API Error:', error)
    throw error
  }
}
