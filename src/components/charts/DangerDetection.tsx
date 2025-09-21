'use client'

import React, { useEffect, useState } from 'react'
import { MagneticData } from '@/lib/supabase'
import { formatDate, formatRelativeTime } from '@/lib/utils'
import { AlertTriangle, Clock, MapPin, Activity } from 'lucide-react'

interface DangerDetectionProps {
  data: MagneticData[]
  thresholdPercentage?: number
  autoRefresh?: boolean
  refreshInterval?: number
}

interface DangerAlert {
  id: string
  probeId: number
  scalarValue: number
  timestamp: string
  location: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  isActive: boolean
}

export default function DangerDetection({
  data,
  thresholdPercentage = 20,
  autoRefresh = true,
  refreshInterval = 5000,
}: DangerDetectionProps) {
  const [dangerAlerts, setDangerAlerts] = useState<DangerAlert[]>([])
  const [isMonitoring, setIsMonitoring] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())

  // 计算危险点
  useEffect(() => {
    if (!data || data.length === 0) return

    // 计算平均标量值
    const scalarValues = data.map(item => item.scalar_value)
    const averageScalar = scalarValues.reduce((sum, val) => sum + val, 0) / scalarValues.length
    const thresholdValue = averageScalar * (1 + thresholdPercentage / 100)

    // 识别危险点
    const dangerousPoints = data.filter(item => item.scalar_value > thresholdValue)

    // 生成危险警报
    const alerts: DangerAlert[] = dangerousPoints.map((point, index) => {
      const severity = getSeverityLevel(point.scalar_value, thresholdValue)
      
      return {
        id: `${point.id}-${index}`,
        probeId: point.probe_id,
        scalarValue: point.scalar_value,
        timestamp: point.timestamp,
        location: getLocationByProbeId(point.probe_id),
        severity,
        isActive: true,
      }
    })

    // 按严重程度排序
    alerts.sort((a, b) => {
      const severityOrder = { critical: 4, high: 3, medium: 2, low: 1 }
      return severityOrder[b.severity] - severityOrder[a.severity]
    })

    setDangerAlerts(alerts)
    setLastUpdate(new Date())
  }, [data, thresholdPercentage])

  // 自动刷新监控
  useEffect(() => {
    if (!autoRefresh) return

    setIsMonitoring(true)
    const interval = setInterval(() => {
      setLastUpdate(new Date())
    }, refreshInterval)

    return () => {
      clearInterval(interval)
      setIsMonitoring(false)
    }
  }, [autoRefresh, refreshInterval])

  // 获取严重程度等级
  const getSeverityLevel = (scalarValue: number, thresholdValue: number): 'low' | 'medium' | 'high' | 'critical' => {
    const ratio = scalarValue / thresholdValue
    
    if (ratio >= 2.0) return 'critical'
    if (ratio >= 1.5) return 'high'
    if (ratio >= 1.2) return 'medium'
    return 'low'
  }

  // 根据探头ID获取位置
  const getLocationByProbeId = (probeId: number): string => {
    const locations = {
      1: '位置A - 东侧',
      2: '位置B - 南侧',
      3: '位置C - 西侧',
    }
    return locations[probeId as keyof typeof locations] || `未知位置 - 探头${probeId}`
  }

  // 获取严重程度颜色
  const getSeverityColor = (severity: string) => {
    const colors = {
      low: 'text-yellow-600 bg-yellow-50 border-yellow-200',
      medium: 'text-orange-600 bg-orange-50 border-orange-200',
      high: 'text-red-600 bg-red-50 border-red-200',
      critical: 'text-red-800 bg-red-100 border-red-300',
    }
    return colors[severity as keyof typeof colors] || colors.low
  }

  // 获取严重程度图标
  const getSeverityIcon = (severity: string) => {
    const iconClasses = {
      low: 'text-yellow-500',
      medium: 'text-orange-500',
      high: 'text-red-500',
      critical: 'text-red-700',
    }
    return iconClasses[severity as keyof typeof iconClasses] || iconClasses.low
  }

  // 清除警报
  const clearAlert = (alertId: string) => {
    setDangerAlerts(prev => prev.filter(alert => alert.id !== alertId))
  }

  // 清除所有警报
  const clearAllAlerts = () => {
    setDangerAlerts([])
  }

  if (dangerAlerts.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <div className="flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-green-800 mb-2">系统正常</h3>
            <p className="text-green-600 text-sm">
              当前无危险点检测，所有磁力值在安全范围内
            </p>
            <div className="mt-3 text-xs text-green-500">
              阈值: {thresholdPercentage}% | 最后更新: {formatRelativeTime(lastUpdate)}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* 监控状态栏 */}
      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${isMonitoring ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
          <span className="text-sm font-medium text-gray-700">
            {isMonitoring ? '实时监控中' : '监控已停止'}
          </span>
          <span className="text-xs text-gray-500">
            最后更新: {formatRelativeTime(lastUpdate)}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">
            危险点: <span className="font-semibold text-red-600">{dangerAlerts.length}</span>
          </span>
          <button
            onClick={clearAllAlerts}
            className="px-3 py-1 text-xs bg-gray-200 hover:bg-gray-300 rounded transition-colors"
          >
            清除所有
          </button>
        </div>
      </div>

      {/* 危险警报列表 */}
      <div className="space-y-3">
        {dangerAlerts.map((alert) => (
          <div
            key={alert.id}
            className={`p-4 rounded-lg border-l-4 ${getSeverityColor(alert.severity)}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getSeverityColor(alert.severity)}`}>
                  <AlertTriangle className={`w-4 h-4 ${getSeverityIcon(alert.severity)}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-semibold">
                      危险点检测 - 探头 {alert.probeId}
                    </h4>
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
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">{alert.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">{formatDate(alert.timestamp)}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Activity className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">
                        标量值: <span className="font-semibold">{alert.scalarValue.toFixed(2)}</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-2 text-xs text-gray-500">
                    相对时间: {formatRelativeTime(alert.timestamp)}
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => clearAlert(alert.id)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                title="清除警报"
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 统计信息 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-red-50 p-3 rounded-lg">
          <div className="text-sm text-red-600 font-medium">严重警报</div>
          <div className="text-lg font-bold text-red-800">
            {dangerAlerts.filter(alert => alert.severity === 'critical').length}
          </div>
        </div>
        <div className="bg-orange-50 p-3 rounded-lg">
          <div className="text-sm text-orange-600 font-medium">高危险</div>
          <div className="text-lg font-bold text-orange-800">
            {dangerAlerts.filter(alert => alert.severity === 'high').length}
          </div>
        </div>
        <div className="bg-yellow-50 p-3 rounded-lg">
          <div className="text-sm text-yellow-600 font-medium">中危险</div>
          <div className="text-lg font-bold text-yellow-800">
            {dangerAlerts.filter(alert => alert.severity === 'medium').length}
          </div>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="text-sm text-gray-600 font-medium">低危险</div>
          <div className="text-lg font-bold text-gray-800">
            {dangerAlerts.filter(alert => alert.severity === 'low').length}
          </div>
        </div>
      </div>
    </div>
  )
}
