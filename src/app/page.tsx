'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Activity, Map, Database, AlertTriangle, TrendingUp, Users, Zap, Shield } from 'lucide-react'
import MagneticMap from '@/components/charts/MagneticMap'
import MagneticChart from '@/components/charts/MagneticChart'
import DangerDetection from '@/components/charts/DangerDetection'
import { MagneticData } from '@/lib/supabase'

export default function HomePage() {
  const [magneticData, setMagneticData] = useState<MagneticData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState({
    totalRecords: 0,
    averageScalar: 0,
    dangerousCount: 0,
    activeProbes: 0,
  })

  // 模拟数据加载
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true)
      
      // 模拟API调用
      setTimeout(() => {
        const mockData: MagneticData[] = Array.from({ length: 50 }, (_, index) => ({
          id: `mock-${index}`,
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
          is_dangerous: Math.random() > 0.8,
          created_at: new Date(Date.now() - index * 60000).toISOString(),
        }))

        setMagneticData(mockData)
        
        // 计算统计数据
        const scalarValues = mockData.map(d => d.scalar_value)
        const averageScalar = scalarValues.reduce((sum, val) => sum + val, 0) / scalarValues.length
        const dangerousCount = mockData.filter(d => d.is_dangerous).length
        const activeProbes = new Set(mockData.map(d => d.probe_id)).size

        setStats({
          totalRecords: mockData.length,
          averageScalar: Math.round(averageScalar * 100) / 100,
          dangerousCount,
          activeProbes,
        })
        
        setIsLoading(false)
      }, 1000)
    }

    loadData()
  }, [])

  const features = [
    {
      icon: Activity,
      title: '实时数据采集',
      description: '通过485接口采集3个磁探头的实时数据，100Hz高频采集',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Map,
      title: '磁力图可视化',
      description: '红高蓝低的热力图显示，实时更新，交互式操作',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: AlertTriangle,
      title: '危险点检测',
      description: '自动标记高于平均值20%的高点，实时预警',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      icon: Database,
      title: '数据管理',
      description: '完善的数据存储、查询、导出功能',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ]

  const statsCards = [
    {
      icon: TrendingUp,
      title: '总数据点',
      value: stats.totalRecords.toLocaleString(),
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Activity,
      title: '平均标量',
      value: stats.averageScalar.toFixed(2),
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: AlertTriangle,
      title: '危险点数',
      value: stats.dangerousCount,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      icon: Users,
      title: '活跃探头',
      value: stats.activeProbes,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              MagTouch
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              专业的磁力数据采集与可视化平台
            </p>
            <p className="text-lg mb-12 text-blue-200 max-w-3xl mx-auto">
              通过485接口采集3个磁探头的实时数据，提供磁力图可视化、危险点检测等功能，
              为个人用户提供简洁高效的磁力数据分析工具。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/data"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                开始采集数据
              </Link>
              <Link
                href="/analysis"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                查看磁力图
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              核心功能
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              提供完整的磁力数据采集、分析和可视化解决方案
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow"
              >
                <div className={`w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              实时统计
            </h2>
            <p className="text-xl text-gray-600">
              当前系统运行状态和数据统计
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {statsCards.map((stat, index) => (
              <div
                key={index}
                className={`${stat.bgColor} p-6 rounded-lg text-center`}
              >
                <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visualization Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              实时可视化
            </h2>
            <p className="text-xl text-gray-600">
              磁力图和数据分析图表
            </p>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="space-y-12">
              {/* 磁力图 */}
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">磁力图</h3>
                <MagneticMap
                  data={magneticData}
                  width={800}
                  height={400}
                  showDangerPoints={true}
                />
              </div>

              {/* 趋势图 */}
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">数据趋势</h3>
                <MagneticChart
                  data={magneticData}
                  showDangerPoints={true}
                  timeRange="24h"
                />
              </div>

              {/* 危险点检测 */}
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">危险点检测</h3>
                <DangerDetection
                  data={magneticData}
                  thresholdPercentage={20}
                  autoRefresh={true}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            开始使用 MagTouch
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            立即开始采集和分析您的磁力数据
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/data"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              开始数据采集
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              联系我们
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
