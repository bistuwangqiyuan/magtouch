'use client'

import React, { useEffect, useState } from 'react'
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { MagneticData } from '@/lib/supabase'
import { formatDate } from '@/lib/utils'

interface MagneticChartProps {
  data: MagneticData[]
  probeId?: number
  showDangerPoints?: boolean
  timeRange?: '1h' | '24h' | '7d' | '30d'
}

interface ChartDataPoint {
  timestamp: string
  time: string
  scalar: number
  x: number
  y: number
  z: number
  isDangerous: boolean
  probeId: number
}

export default function MagneticChart({
  data,
  probeId,
  showDangerPoints = true,
  timeRange = '24h',
}: MagneticChartProps) {
  const [chartData, setChartData] = useState<ChartDataPoint[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!data || data.length === 0) {
      setIsLoading(false)
      return
    }

    setIsLoading(true)

    // 过滤数据
    let filteredData = data
    if (probeId) {
      filteredData = data.filter(item => item.probe_id === probeId)
    }

    // 按时间排序
    filteredData.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())

    // 转换数据格式
    const chartPoints: ChartDataPoint[] = filteredData.map(item => ({
      timestamp: item.timestamp,
      time: formatDate(item.timestamp),
      scalar: item.scalar_value,
      x: item.x_value,
      y: item.y_value,
      z: item.z_value,
      isDangerous: item.is_dangerous,
      probeId: item.probe_id,
    }))

    setChartData(chartPoints)
    setIsLoading(false)
  }, [data, probeId, timeRange])

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
          <p className="font-semibold">{`时间: ${label}`}</p>
          <p className="text-blue-600">{`探头 ${data.probeId}`}</p>
          <p className="text-green-600">{`标量值: ${data.scalar.toFixed(2)}`}</p>
          <p className="text-gray-600">{`X: ${data.x.toFixed(2)}`}</p>
          <p className="text-gray-600">{`Y: ${data.y.toFixed(2)}`}</p>
          <p className="text-gray-600">{`Z: ${data.z.toFixed(2)}`}</p>
          {data.isDangerous && (
            <p className="text-red-600 font-semibold">⚠️ 危险点</p>
          )}
        </div>
      )
    }
    return null
  }

  const CustomDot = (props: any) => {
    const { cx, cy, payload } = props
    if (!payload) return null

    return (
      <circle
        cx={cx}
        cy={cy}
        r={payload.isDangerous ? 6 : 4}
        fill={payload.isDangerous ? '#ef4444' : '#3b82f6'}
        stroke={payload.isDangerous ? '#dc2626' : '#1d4ed8'}
        strokeWidth={payload.isDangerous ? 2 : 1}
        className={payload.isDangerous ? 'animate-pulse' : ''}
      />
    )
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg">
        <div className="text-center">
          <div className="text-gray-500 text-lg mb-2">暂无数据</div>
          <div className="text-gray-400 text-sm">请检查数据采集状态</div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          磁力数据趋势图
          {probeId && ` - 探头 ${probeId}`}
        </h3>
        <p className="text-sm text-gray-600">
          时间范围: {timeRange} | 数据点数: {chartData.length}
        </p>
      </div>

      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="time" 
              stroke="#6b7280"
              fontSize={12}
              tickFormatter={(value) => {
                const date = new Date(value)
                return `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`
              }}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
              label={{ value: '磁力值', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            
            {/* 标量值线 */}
            <Line
              type="monotone"
              dataKey="scalar"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={<CustomDot />}
              name="合成标量"
              connectNulls={false}
            />
            
            {/* X轴磁力值线 */}
            <Line
              type="monotone"
              dataKey="x"
              stroke="#10b981"
              strokeWidth={1}
              dot={false}
              name="X轴"
              connectNulls={false}
            />
            
            {/* Y轴磁力值线 */}
            <Line
              type="monotone"
              dataKey="y"
              stroke="#f59e0b"
              strokeWidth={1}
              dot={false}
              name="Y轴"
              connectNulls={false}
            />
            
            {/* Z轴磁力值线 */}
            <Line
              type="monotone"
              dataKey="z"
              stroke="#ef4444"
              strokeWidth={1}
              dot={false}
              name="Z轴"
              connectNulls={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 统计信息 */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="text-sm text-blue-600 font-medium">平均标量</div>
          <div className="text-lg font-bold text-blue-800">
            {(chartData.reduce((sum, item) => sum + item.scalar, 0) / chartData.length).toFixed(2)}
          </div>
        </div>
        <div className="bg-red-50 p-3 rounded-lg">
          <div className="text-sm text-red-600 font-medium">危险点数</div>
          <div className="text-lg font-bold text-red-800">
            {chartData.filter(item => item.isDangerous).length}
          </div>
        </div>
        <div className="bg-green-50 p-3 rounded-lg">
          <div className="text-sm text-green-600 font-medium">最大标量</div>
          <div className="text-lg font-bold text-green-800">
            {Math.max(...chartData.map(item => item.scalar)).toFixed(2)}
          </div>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="text-sm text-gray-600 font-medium">最小标量</div>
          <div className="text-lg font-bold text-gray-800">
            {Math.min(...chartData.map(item => item.scalar)).toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  )
}
