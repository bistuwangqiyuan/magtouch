'use client'

import React, { useEffect, useState } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { MagneticData } from '@/lib/supabase'

interface ProbeDistributionProps {
  data: MagneticData[]
}

interface ProbeData {
  probeId: number
  count: number
  percentage: number
  averageScalar: number
  dangerousCount: number
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

export default function ProbeDistribution({ data }: ProbeDistributionProps) {
  const [probeData, setProbeData] = useState<ProbeData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!data || data.length === 0) {
      setIsLoading(false)
      return
    }

    setIsLoading(true)

    // 按探头分组统计
    const probeStats = data.reduce((acc, item) => {
      const probeId = item.probe_id
      if (!acc[probeId]) {
        acc[probeId] = {
          probeId,
          count: 0,
          totalScalar: 0,
          dangerousCount: 0,
        }
      }
      acc[probeId].count++
      acc[probeId].totalScalar += item.scalar_value
      if (item.is_dangerous) {
        acc[probeId].dangerousCount++
      }
      return acc
    }, {} as Record<number, { probeId: number; count: number; totalScalar: number; dangerousCount: number }>)

    // 计算百分比和平均值
    const totalCount = data.length
    const processedData: ProbeData[] = Object.values(probeStats).map(stat => ({
      probeId: stat.probeId,
      count: stat.count,
      percentage: Math.round((stat.count / totalCount) * 100 * 100) / 100,
      averageScalar: Math.round((stat.totalScalar / stat.count) * 100) / 100,
      dangerousCount: stat.dangerousCount,
    }))

    // 按探头ID排序
    processedData.sort((a, b) => a.probeId - b.probeId)

    setProbeData(processedData)
    setIsLoading(false)
  }, [data])

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
          <p className="font-semibold">{`探头 ${data.probeId}`}</p>
          <p className="text-blue-600">{`数据点数: ${data.count}`}</p>
          <p className="text-green-600">{`占比: ${data.percentage}%`}</p>
          <p className="text-purple-600">{`平均标量: ${data.averageScalar}`}</p>
          <p className="text-red-600">{`危险点数: ${data.dangerousCount}`}</p>
        </div>
      )
    }
    return null
  }

  const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        fontSize={12}
        fontWeight="bold"
      >
        {`${(percent * 100).toFixed(1)}%`}
      </text>
    )
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (probeData.length === 0) {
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
        <h3 className="text-lg font-semibold text-gray-800">探头数据分布</h3>
        <p className="text-sm text-gray-600">各探头的数据采集情况统计</p>
      </div>

      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 饼图 */}
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={probeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={CustomLabel}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {probeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* 详细统计表格 */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-700">详细统计</h4>
            {probeData.map((probe, index) => (
              <div
                key={probe.probeId}
                className="p-3 rounded-lg border"
                style={{ borderLeftColor: COLORS[index % COLORS.length], borderLeftWidth: 4 }}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-800">探头 {probe.probeId}</span>
                  <span
                    className="px-2 py-1 rounded text-xs font-medium"
                    style={{
                      backgroundColor: COLORS[index % COLORS.length] + '20',
                      color: COLORS[index % COLORS.length],
                    }}
                  >
                    {probe.percentage}%
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                  <div>数据点数: <span className="font-medium">{probe.count}</span></div>
                  <div>平均标量: <span className="font-medium">{probe.averageScalar}</span></div>
                  <div>危险点数: <span className="font-medium text-red-600">{probe.dangerousCount}</span></div>
                  <div>
                    危险率: 
                    <span className="font-medium text-red-600 ml-1">
                      {probe.count > 0 ? ((probe.dangerousCount / probe.count) * 100).toFixed(1) : 0}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 总体统计 */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="text-sm text-blue-600 font-medium">总数据点</div>
          <div className="text-lg font-bold text-blue-800">
            {probeData.reduce((sum, item) => sum + item.count, 0)}
          </div>
        </div>
        <div className="bg-red-50 p-3 rounded-lg">
          <div className="text-sm text-red-600 font-medium">总危险点</div>
          <div className="text-lg font-bold text-red-800">
            {probeData.reduce((sum, item) => sum + item.dangerousCount, 0)}
          </div>
        </div>
        <div className="bg-green-50 p-3 rounded-lg">
          <div className="text-sm text-green-600 font-medium">活跃探头</div>
          <div className="text-lg font-bold text-green-800">{probeData.length}</div>
        </div>
        <div className="bg-purple-50 p-3 rounded-lg">
          <div className="text-sm text-purple-600 font-medium">平均危险率</div>
          <div className="text-lg font-bold text-purple-800">
            {probeData.length > 0 
              ? (probeData.reduce((sum, item) => sum + (item.dangerousCount / item.count), 0) / probeData.length * 100).toFixed(1)
              : 0}%
          </div>
        </div>
      </div>
    </div>
  )
}
