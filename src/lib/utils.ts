import { clsx, type ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

// 格式化数字
export function formatNumber(num: number, decimals: number = 2): string {
  return num.toFixed(decimals)
}

// 格式化日期
export function formatDate(date: string | Date): string {
  const d = new Date(date)
  return d.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

// 格式化相对时间
export function formatRelativeTime(date: string | Date): string {
  const now = new Date()
  const d = new Date(date)
  const diff = now.getTime() - d.getTime()
  
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  
  if (days > 0) return `${days}天前`
  if (hours > 0) return `${hours}小时前`
  if (minutes > 0) return `${minutes}分钟前`
  return '刚刚'
}

// 计算合成标量
export function calculateScalarValue(x: number, y: number, z: number): number {
  return Math.sqrt(x * x + y * y + z * z)
}

// 检测危险点
export function isDangerousPoint(scalarValue: number, averageValue: number, thresholdPercentage: number = 20): boolean {
  const threshold = averageValue * (1 + thresholdPercentage / 100)
  return scalarValue > threshold
}

// 生成颜色渐变
export function generateColorGradient(value: number, min: number, max: number): string {
  const normalized = (value - min) / (max - min)
  
  if (normalized <= 0.25) {
    // 蓝色到绿色
    const ratio = normalized / 0.25
    const r = Math.floor(0 * ratio)
    const g = Math.floor(255 * ratio)
    const b = Math.floor(255 * (1 - ratio))
    return `rgb(${r}, ${g}, ${b})`
  } else if (normalized <= 0.5) {
    // 绿色到黄色
    const ratio = (normalized - 0.25) / 0.25
    const r = Math.floor(255 * ratio)
    const g = 255
    const b = Math.floor(255 * (1 - ratio))
    return `rgb(${r}, ${g}, ${b})`
  } else if (normalized <= 0.75) {
    // 黄色到橙色
    const ratio = (normalized - 0.5) / 0.25
    const r = 255
    const g = Math.floor(255 * (1 - ratio))
    const b = 0
    return `rgb(${r}, ${g}, ${b})`
  } else {
    // 橙色到红色
    const ratio = (normalized - 0.75) / 0.25
    const r = 255
    const g = Math.floor(255 * (1 - ratio))
    const b = 0
    return `rgb(${r}, ${g}, ${b})`
  }
}

// 验证邮箱格式
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// 防抖函数
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

// 节流函数
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean = false
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

// 生成随机ID
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9)
}

// 深拷贝
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') return obj
  if (obj instanceof Date) return new Date(obj.getTime()) as any
  if (obj instanceof Array) return obj.map(item => deepClone(item)) as any
  if (typeof obj === 'object') {
    const clonedObj = {} as any
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        clonedObj[key] = deepClone(obj[key])
      }
    }
    return clonedObj
  }
  return obj
}
