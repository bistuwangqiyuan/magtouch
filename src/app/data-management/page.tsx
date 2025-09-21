'use client'

import React, { useEffect, useState } from 'react'
import { Activity, Database, Download, RefreshCw, AlertTriangle } from 'lucide-react'
import DataTable from '@/components/ui/DataTable'
import { MagneticData } from '@/lib/supabase'
import { formatDate } from '@/lib/utils'

export default function DataManagementPage() {
  const [magneticData, setMagneticData] = useState<MagneticData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState({
    totalRecords: 0,
    dangerousRecords: 0,
    averageScalar: 0,
    lastUpdate: new Date(),
  })

  // 加载数据
  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setIsLoading(true)
    try {
      // 模拟API调用
      const mockData: MagneticData[] = Array.from({ length: 150 }, (_, index) => ({
        id: `data-${index}`,
        probe_id: (index % 3) + 1,
        x_value: Math.random() * 100 - 50,
        y_value: Math.random() * 100 - 50,
        z_value: Math.random() * 100 - 50,
        scalar_value: Math.sqrt(
          Math.pow(Math.random() * 100 - 50, 2) +
          Math.pow(Math.random() * 100 - 50, 2) +
          Math.pow(Math.random() * 100 - 50, 2)
        ),
        timestamp: new Date(Date.now() - index * 60000).toISOString(),
        is_dangerous: Math.random() > 0.85,
        created_at: new Date(Date.now() - index * 60000).toISOString(),
      }))

      setMagneticData(mockData)
      
      // 计算统计数据
      const scalarValues = mockData.map(d => d.scalar_value)
      const averageScalar = scalarValues.reduce((sum, val) => sum + val, 0) / scalarValues.length
      const dangerousRecords = mockData.filter(d => d.is_dangerous).length

      setStats({
        totalRecords: mockData.length,
        dangerousRecords,
        averageScalar: Math.round(averageScalar * 100) / 100,
        lastUpdate: new Date(),
      })
    } catch (error) {
      console.error('加载数据失败:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDataChange = (newData: MagneticData[]) => {
    setMagneticData(newData)
  }

  const handleExport = (data: MagneticData[]) => {
    // 导出功能已在DataTable组件中实现
    console.log('导出数据:', data.length, '条记录')
  }

  const refreshData = () => {
    loadData()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">数据管理</h1>
              <p className="mt-2 text-gray-600">
                管理和分析磁力数据，支持筛选、排序和导出功能
              </p>
            </div>
            <button
              onClick={refreshData}
              disabled={isLoading}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              <span>刷新数据</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <Database className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">总记录数</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalRecords.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">危险记录</p>
                <p className="text-2xl font-bold text-red-600">{stats.dangerousRecords}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">平均标量</p>
                <p className="text-2xl font-bold text-green-600">{stats.averageScalar}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
                <RefreshCw className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">最后更新</p>
                <p className="text-sm font-bold text-purple-600">
                  {formatDate(stats.lastUpdate.toISOString())}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">磁力数据列表</h2>
            <p className="text-sm text-gray-600 mt-1">
              查看、筛选和管理所有磁力数据记录
            </p>
          </div>
          
          <div className="p-6">
            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                  <p className="text-gray-600">加载数据中...</p>
                </div>
              </div>
            ) : (
              <DataTable
                data={magneticData}
                onDataChange={handleDataChange}
                onExport={handleExport}
              />
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center mb-4">
              <Download className="w-6 h-6 text-blue-600 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">数据导出</h3>
            </div>
            <p className="text-gray-600 mb-4">
              支持CSV、JSON等多种格式的数据导出
            </p>
            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
              导出全部数据
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center mb-4">
              <AlertTriangle className="w-6 h-6 text-red-600 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">危险数据分析</h3>
            </div>
            <p className="text-gray-600 mb-4">
              分析危险点的分布和趋势
            </p>
            <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors">
              分析危险点
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center mb-4">
              <Activity className="w-6 h-6 text-green-600 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">数据统计</h3>
            </div>
            <p className="text-gray-600 mb-4">
              查看详细的数据统计信息
            </p>
            <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
              查看统计
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
