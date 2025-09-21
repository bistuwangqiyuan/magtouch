import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// 数据库类型定义
export interface MagneticData {
  id: string
  probe_id: number
  x_value: number
  y_value: number
  z_value: number
  scalar_value: number
  timestamp: string
  is_dangerous: boolean
  created_at: string
}

export interface Feedback {
  id: string
  name: string
  email: string
  subject: string
  message: string
  status: 'pending' | 'processing' | 'resolved'
  created_at: string
}

export interface ProbeConfig {
  id: string
  probe_id: number
  name: string
  location: string | null
  is_active: boolean
  calibration_factor: number
  created_at: string
  updated_at: string
}

export interface DangerThreshold {
  id: string
  threshold_percentage: number
  is_enabled: boolean
  created_at: string
  updated_at: string
}

// API响应类型
export interface ApiResponse<T> {
  data: T | null
  error: string | null
  success: boolean
}

// 磁力数据查询参数
export interface MagneticDataQuery {
  probe_id?: number
  start_date?: string
  end_date?: string
  is_dangerous?: boolean
  limit?: number
  offset?: number
  order_by?: 'timestamp' | 'scalar_value' | 'created_at'
  order_direction?: 'asc' | 'desc'
}

// 统计数据
export interface MagneticStats {
  total_records: number
  average_scalar: number
  max_scalar: number
  min_scalar: number
  dangerous_count: number
  probe_stats: {
    probe_id: number
    count: number
    average_scalar: number
    max_scalar: number
    min_scalar: number
  }[]
}
