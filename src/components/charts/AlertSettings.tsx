'use client'

import React, { useEffect, useState } from 'react'
import { MagneticData } from '@/lib/supabase'
import { formatDate } from '@/lib/utils'
import { Bell, Settings, AlertTriangle, CheckCircle } from 'lucide-react'

interface AlertSettingsProps {
  thresholdPercentage: number
  onThresholdChange: (percentage: number) => void
  isEnabled: boolean
  onToggleEnabled: (enabled: boolean) => void
}

interface AlertHistoryItem {
  id: string
  timestamp: string
  probeId: number
  scalarValue: number
  thresholdValue: number
  severity: 'low' | 'medium' | 'high' | 'critical'
  isResolved: boolean
}

export default function AlertSettings({
  thresholdPercentage,
  onThresholdChange,
  isEnabled,
  onToggleEnabled,
}: AlertSettingsProps) {
  const [alertHistory, setAlertHistory] = useState<AlertHistoryItem[]>([])
  const [showHistory, setShowHistory] = useState(false)

  // 模拟警报历史数据
  useEffect(() => {
    const mockHistory: AlertHistoryItem[] = [
      {
        id: '1',
        timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30分钟前
        probeId: 1,
        scalarValue: 125.5,
        thresholdValue: 100.0,
        severity: 'high',
        isResolved: true,
      },
      {
        id: '2',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2小时前
        probeId: 2,
        scalarValue: 95.2,
        thresholdValue: 100.0,
        severity: 'low',
        isResolved: true,
      },
      {
        id: '3',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(), // 4小时前
        probeId: 3,
        scalarValue: 150.8,
        thresholdValue: 100.0,
        severity: 'critical',
        isResolved: false,
      },
    ]
    setAlertHistory(mockHistory)
  }, [])

  const getSeverityColor = (severity: string) => {
    const colors = {
      low: 'text-yellow-600 bg-yellow-50 border-yellow-200',
      medium: 'text-orange-600 bg-orange-50 border-orange-200',
      high: 'text-red-600 bg-red-50 border-red-200',
      critical: 'text-red-800 bg-red-100 border-red-300',
    }
    return colors[severity as keyof typeof colors] || colors.low
  }

  const getSeverityIcon = (severity: string) => {
    if (severity === 'critical') return <AlertTriangle className="w-4 h-4 text-red-700" />
    if (severity === 'high') return <AlertTriangle className="w-4 h-4 text-red-500" />
    if (severity === 'medium') return <AlertTriangle className="w-4 h-4 text-orange-500" />
    return <AlertTriangle className="w-4 h-4 text-yellow-500" />
  }

  return (
    <div className="space-y-6">
      {/* 警报设置 */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <Settings className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-800">警报设置</h3>
        </div>

        <div className="space-y-4">
          {/* 启用/禁用警报 */}
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">启用危险点检测</label>
              <p className="text-xs text-gray-500">自动检测并标记高于阈值的磁力点</p>
            </div>
            <button
              onClick={() => onToggleEnabled(!isEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isEnabled ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* 阈值设置 */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              危险阈值: {thresholdPercentage}%
            </label>
            <p className="text-xs text-gray-500">
              当磁力值超过平均值 {thresholdPercentage}% 时触发警报
            </p>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              value={thresholdPercentage}
              onChange={(e) => onThresholdChange(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              disabled={!isEnabled}
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>5%</span>
              <span>50%</span>
            </div>
          </div>

          {/* 阈值说明 */}
          <div className="bg-blue-50 p-3 rounded-lg">
            <h4 className="text-sm font-semibold text-blue-800 mb-2">阈值说明</h4>
            <ul className="text-xs text-blue-700 space-y-1">
              <li>• <strong>5-15%:</strong> 敏感检测，适合高精度要求</li>
              <li>• <strong>15-25%:</strong> 标准检测，平衡精度和误报</li>
              <li>• <strong>25-35%:</strong> 宽松检测，减少误报</li>
              <li>• <strong>35%+:</strong> 宽松检测，仅检测明显异常</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 警报历史 */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Bell className="w-5 h-5 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-800">警报历史</h3>
          </div>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
          >
            {showHistory ? '隐藏' : '显示'}历史
          </button>
        </div>

        {showHistory && (
          <div className="space-y-3">
            {alertHistory.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
                <p>暂无警报历史</p>
              </div>
            ) : (
              alertHistory.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-lg border-l-4 ${getSeverityColor(alert.severity)}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      {getSeverityIcon(alert.severity)}
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-sm font-semibold">
                            探头 {alert.probeId} 警报
                          </span>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            alert.severity === 'critical' ? 'bg-red-200 text-red-800' :
                            alert.severity === 'high' ? 'bg-red-100 text-red-700' :
                            alert.severity === 'medium' ? 'bg-orange-100 text-orange-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {alert.severity === 'critical' ? '严重' :
                             alert.severity === 'high' ? '高' :
                             alert.severity === 'medium' ? '中' : '低'}
                          </span>
                          {alert.isResolved && (
                            <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
                              已解决
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-gray-600">
                          <div>时间: {formatDate(alert.timestamp)}</div>
                          <div>标量值: {alert.scalarValue.toFixed(2)} (阈值: {alert.thresholdValue.toFixed(2)})</div>
                          <div>超出阈值: {((alert.scalarValue - alert.thresholdValue) / alert.thresholdValue * 100).toFixed(1)}%</div>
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

      {/* 统计信息 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-red-50 p-3 rounded-lg">
          <div className="text-sm text-red-600 font-medium">未解决警报</div>
          <div className="text-lg font-bold text-red-800">
            {alertHistory.filter(alert => !alert.isResolved).length}
          </div>
        </div>
        <div className="bg-green-50 p-3 rounded-lg">
          <div className="text-sm text-green-600 font-medium">已解决警报</div>
          <div className="text-lg font-bold text-green-800">
            {alertHistory.filter(alert => alert.isResolved).length}
          </div>
        </div>
        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="text-sm text-blue-600 font-medium">总警报数</div>
          <div className="text-lg font-bold text-blue-800">{alertHistory.length}</div>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="text-sm text-gray-600 font-medium">当前阈值</div>
          <div className="text-lg font-bold text-gray-800">{thresholdPercentage}%</div>
        </div>
      </div>
    </div>
  )
}
