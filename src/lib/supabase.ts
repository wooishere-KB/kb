import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://yydegpfdgcosephxcpbm.supabase.co'
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_NDr6WKCKIualpV7E4m60MQ_d2zMMjwZ'

if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase 환경 변수가 설정되지 않았습니다. .env 파일을 확인해주세요.')
}

// URL이 유효할 때만 클라이언트 생성
export const supabase = (supabaseUrl && supabaseKey) 
  ? createClient(supabaseUrl, supabaseKey) 
  : null as any;

export interface InquiryData {
  id?: number
  created_at?: string
  customer_name: string
  inquiry: string
  category: string
  urgency: string
  summary: string
  department: string
  script: string
}

export const saveInquiry = async (data: Omit<InquiryData, 'id' | 'created_at'>) => {
  if (!supabase) {
    throw new Error('Supabase 클라이언트가 초기화되지 않았습니다. 환경 변수를 확인해주세요.')
  }
  const { data: result, error } = await supabase
    .from('inquiries')
    .insert([data])
    .select()
  
  if (error) throw error
  return result
}

export const getInquiries = async () => {
  if (!supabase) {
    throw new Error('Supabase 클라이언트가 초기화되지 않았습니다.')
  }
  const { data, error } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data as InquiryData[]
}
