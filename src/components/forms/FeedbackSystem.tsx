'use client'

import React, { useState, useEffect } from 'react'
import { Mail, MessageSquare, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { Feedback } from '@/lib/supabase'
import { formatDate, isValidEmail } from '@/lib/utils'

interface FeedbackForm {
  name: string
  email: string
  subject: string
  message: string
}

interface FeedbackSystemProps {
  onFeedbackSubmit?: (feedback: Feedback) => void
}

export default function FeedbackSystem({ onFeedbackSubmit }: FeedbackSystemProps) {
  const [form, setForm] = useState<FeedbackForm>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [recentFeedbacks, setRecentFeedbacks] = useState<Feedback[]>([])
  const [showRecent, setShowRecent] = useState(false)

  // 模拟获取最近的反馈
  useEffect(() => {
    const mockFeedbacks: Feedback[] = [
      {
        id: '1',
        name: '张工程师',
        email: 'zhang@example.com',
        subject: '数据采集频率建议',
        message: '建议增加数据采集频率到200Hz，以提高精度',
        status: 'pending',
        created_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      },
      {
        id: '2',
        name: '李研究员',
        email: 'li@example.com',
        subject: '磁力图颜色优化',
        message: '希望磁力图的颜色渐变更加平滑',
        status: 'processing',
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      },
      {
        id: '3',
        name: '王用户',
        email: 'wang@example.com',
        subject: '危险点检测阈值',
        message: '危险点检测阈值是否可以自定义？',
        status: 'resolved',
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      },
    ]
    setRecentFeedbacks(mockFeedbacks)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // 验证表单
    if (!form.name.trim()) {
      toast.error('请输入您的姓名')
      return
    }
    if (!form.email.trim()) {
      toast.error('请输入您的邮箱地址')
      return
    }
    if (!isValidEmail(form.email)) {
      toast.error('请输入有效的邮箱地址')
      return
    }
    if (!form.subject.trim()) {
      toast.error('请输入反馈主题')
      return
    }
    if (!form.message.trim()) {
      toast.error('请输入反馈内容')
      return
    }
    if (form.message.length < 10) {
      toast.error('反馈内容至少需要10个字符')
      return
    }

    setIsSubmitting(true)

    try {
      // 模拟API调用
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        throw new Error('提交失败')
      }

      const result = await response.json()
      
      toast.success('反馈提交成功！我们会尽快回复您。')
      
      // 重置表单
      setForm({ name: '', email: '', subject: '', message: '' })
      
      // 调用回调函数
      if (onFeedbackSubmit) {
        onFeedbackSubmit(result.data)
      }
      
      // 刷新最近反馈列表
      setRecentFeedbacks(prev => [result.data, ...prev])
      
    } catch (error) {
      console.error('提交反馈失败:', error)
      toast.error('提交失败，请稍后重试。')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'processing':
        return 'text-blue-600 bg-blue-50 border-blue-200'
      case 'resolved':
        return 'text-green-600 bg-green-50 border-green-200'
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-600" />
      case 'processing':
        return <MessageSquare className="w-4 h-4 text-blue-600" />
      case 'resolved':
        return <CheckCircle className="w-4 h-4 text-green-600" />
      default:
        return <AlertCircle className="w-4 h-4 text-gray-600" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return '待处理'
      case 'processing':
        return '处理中'
      case 'resolved':
        return '已解决'
      default:
        return '未知'
    }
  }

  return (
    <div className="space-y-8">
      {/* 反馈表单 */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center space-x-3 mb-6">
          <Mail className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-semibold text-gray-900">用户反馈</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                姓名 *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="请输入您的姓名"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                邮箱地址 *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="请输入您的邮箱地址"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
              主题 *
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="请输入反馈主题"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
              反馈内容 *
            </label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
              placeholder="请详细描述您的问题或建议..."
            />
            <div className="mt-1 text-sm text-gray-500">
              {form.message.length}/1000 字符
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-sm text-gray-600">
              提交反馈即表示您同意我们的隐私政策和服务条款
            </span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                提交中...
              </>
            ) : (
              <>
                <Mail className="w-5 h-5 mr-2" />
                提交反馈
              </>
            )}
          </button>
        </form>
      </div>

      {/* 最近反馈 */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <MessageSquare className="w-6 h-6 text-green-600" />
            <h3 className="text-xl font-semibold text-gray-900">最近反馈</h3>
          </div>
          <button
            onClick={() => setShowRecent(!showRecent)}
            className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
          >
            {showRecent ? '隐藏' : '显示'} ({recentFeedbacks.length})
          </button>
        </div>

        {showRecent && (
          <div className="space-y-4">
            {recentFeedbacks.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <MessageSquare className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p>暂无反馈记录</p>
              </div>
            ) : (
              recentFeedbacks.map((feedback) => (
                <div
                  key={feedback.id}
                  className={`p-4 rounded-lg border-l-4 ${getStatusColor(feedback.status)}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      {getStatusIcon(feedback.status)}
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-semibold text-gray-900">
                            {feedback.name}
                          </span>
                          <span className="text-sm text-gray-500">
                            {feedback.email}
                          </span>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            feedback.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            feedback.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {getStatusText(feedback.status)}
                          </span>
                        </div>
                        <h4 className="font-medium text-gray-900 mb-1">
                          {feedback.subject}
                        </h4>
                        <p className="text-gray-600 text-sm mb-2">
                          {feedback.message}
                        </p>
                        <div className="text-xs text-gray-500">
                          {formatDate(feedback.created_at)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* 反馈统计 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-yellow-50 p-4 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="w-5 h-5 text-yellow-600" />
            <span className="text-sm font-medium text-yellow-800">待处理</span>
          </div>
          <div className="text-2xl font-bold text-yellow-900">
            {recentFeedbacks.filter(f => f.status === 'pending').length}
          </div>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <MessageSquare className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">处理中</span>
          </div>
          <div className="text-2xl font-bold text-blue-900">
            {recentFeedbacks.filter(f => f.status === 'processing').length}
          </div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-green-800">已解决</span>
          </div>
          <div className="text-2xl font-bold text-green-900">
            {recentFeedbacks.filter(f => f.status === 'resolved').length}
          </div>
        </div>
      </div>
    </div>
  )
}
