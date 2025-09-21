// 应用常量
export const APP_CONFIG = {
  name: 'MagTouch',
  description: '磁力数据采集与可视化平台',
  version: '1.0.0',
  author: 'MagTouch Team',
  url: 'https://magtouch.netlify.app',
} as const

// 磁力数据配置
export const MAGNETIC_CONFIG = {
  probeCount: 3,
  dataCollectionFrequency: 100, // Hz
  dangerThresholdPercentage: 20,
  visualizationUpdateInterval: 1000, // ms
  maxDataPoints: 1000,
} as const

// 485串口配置
export const SERIAL_CONFIG = {
  defaultPath: '/dev/ttyUSB0',
  baudRate: 9600,
  dataBits: 8,
  stopBits: 1,
  parity: 'none',
} as const

// 磁力图配置
export const VISUALIZATION_CONFIG = {
  width: 800,
  height: 600,
  margin: { top: 20, right: 20, bottom: 20, left: 20 },
  colorScale: {
    min: '#0000ff', // 蓝色
    max: '#ff0000', // 红色
  },
  gridSize: 20,
  animationDuration: 500,
} as const

// 分页配置
export const PAGINATION_CONFIG = {
  defaultPageSize: 20,
  pageSizeOptions: [10, 20, 50, 100],
  maxPageSize: 1000,
} as const

// API端点
export const API_ENDPOINTS = {
  magneticData: '/api/magnetic-data',
  feedback: '/api/feedback',
  probeConfig: '/api/probe-config',
  dangerThreshold: '/api/danger-threshold',
  stats: '/api/stats',
} as const

// 错误消息
export const ERROR_MESSAGES = {
  networkError: '网络连接错误，请检查网络设置',
  serverError: '服务器错误，请稍后重试',
  validationError: '输入数据格式错误',
  unauthorized: '未授权访问',
  notFound: '请求的资源不存在',
  rateLimitExceeded: '请求过于频繁，请稍后重试',
} as const

// 成功消息
export const SUCCESS_MESSAGES = {
  dataSaved: '数据保存成功',
  feedbackSubmitted: '反馈提交成功',
  configUpdated: '配置更新成功',
  dataDeleted: '数据删除成功',
} as const

// 导航菜单
export const NAVIGATION_MENU = [
  { name: '首页', href: '/', icon: 'Home' },
  { name: '数据采集', href: '/data', icon: 'Activity' },
  { name: '磁力图分析', href: '/analysis', icon: 'Map' },
  { name: '数据管理', href: '/data-management', icon: 'Database' },
  { name: '关于我们', href: '/about', icon: 'Info' },
  { name: '联系我们', href: '/contact', icon: 'Mail' },
] as const

// 社交媒体链接
export const SOCIAL_LINKS = {
  github: 'https://github.com/magtouch',
  twitter: 'https://twitter.com/magtouch',
  linkedin: 'https://linkedin.com/company/magtouch',
  email: 'mailto:contact@magtouch.com',
} as const

// 法律页面
export const LEGAL_PAGES = [
  { name: '隐私政策', href: '/privacy' },
  { name: '服务条款', href: '/terms' },
  { name: 'Cookie政策', href: '/cookies' },
] as const

// 图表配置
export const CHART_CONFIG = {
  colors: {
    primary: '#3b82f6',
    secondary: '#10b981',
    danger: '#ef4444',
    warning: '#f59e0b',
    info: '#06b6d4',
  },
  animation: {
    duration: 1000,
    easing: 'easeInOut',
  },
  responsive: true,
  maintainAspectRatio: false,
} as const

// 表单验证规则
export const VALIDATION_RULES = {
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: '请输入有效的邮箱地址',
  },
  name: {
    required: true,
    minLength: 2,
    maxLength: 50,
    message: '姓名长度应在2-50个字符之间',
  },
  message: {
    required: true,
    minLength: 10,
    maxLength: 1000,
    message: '消息长度应在10-1000个字符之间',
  },
} as const
