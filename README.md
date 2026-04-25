# KB금융 고객 문의 자동 분류 시스템 (KB Inquiry AI)

Gemini 3 Flash AI를 활용하여 고객 문의를 실시간으로 분류하고 Supabase에 저장하는 자동화 시스템입니다.

## 🚀 주요 기능
- **AI 자동 분류**: 고객의 문의 내용을 분석하여 카테고리, 긴급도, 담당 부서를 자동 지정합니다.
- **응대 가이드 제공**: 문의 내용에 적합한 고객 응대 스크립트를 즉시 생성합니다.
- **문의 내역 관리**: 분석된 모든 내역을 Supabase DB에 저장하고 관리합니다.
- **데이터 추출**: 전체 문의 내역을 CSV 파일로 다운로드할 수 있습니다.

## 🛠 기술 스택
- **Frontend**: React, TypeScript, Vite
- **Styling**: Tailwind CSS v4
- **AI**: Gemini 3 Flash (@google/genai)
- **Backend/DB**: Supabase (@supabase/supabase-js)

## 💻 로컬 실행 방법

1. **의존성 설치**
   ```bash
   npm install
   ```

2. **환경 변수 설정**
   루트 디렉토리에 `.env` 파일을 생성하고 아래 내용을 입력하세요 (제공된 값 사용 가능).
   ```env
   VITE_GEMINI_API_KEY=AIzaSyDhL29qVtcgZDxX5HA8XyN3bd9oPIvspeo
   VITE_SUPABASE_URL=https://yydegpfdgcosephxcpbm.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_NDr6WKCKIualpV7E4m60MQ_d2zMMjwZ
   ```

3. **Supabase 테이블 생성**
   Supabase SQL Editor에서 `supabase_setup.sql` 파일의 내용을 복사하여 실행하세요.

4. **개발 서버 실행**
   ```bash
   npm run dev
   ```

## ☁️ Vercel 배포 방법

1. 이 프로젝트를 GitHub 저장소에 Push 합니다.
2. Vercel에서 **New Project**를 생성하고 해당 저장소를 Import 합니다.
3. **Environment Variables** 설정 섹션에 위 3개의 환경 변수를 동일하게 입력합니다.
4. **Deploy** 버튼을 클릭합니다.

## ⚠️ 주의 사항
- `gemini-3-flash` 모델을 사용하여 최신 AI 기능을 활용합니다.
- TypeScript의 `verbatimModuleSyntax` 설정이 적용되어 있으므로 타입 임포트 시 `import type`을 사용해야 합니다.
