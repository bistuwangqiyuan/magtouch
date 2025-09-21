import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// 获取统计数据
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const timeRange = searchParams.get('time_range') || '24h' // 24h, 7d, 30d
    const probeId = searchParams.get('probe_id')

    // 计算时间范围
    const now = new Date()
    let startTime: Date
    
    switch (timeRange) {
      case '1h':
        startTime = new Date(now.getTime() - 60 * 60 * 1000)
        break
      case '24h':
        startTime = new Date(now.getTime() - 24 * 60 * 60 * 1000)
        break
      case '7d':
        startTime = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        break
      case '30d':
        startTime = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
        break
      default:
        startTime = new Date(now.getTime() - 24 * 60 * 60 * 1000)
    }

    // 构建基础查询
    let query = supabase
      .from('magnetic_data')
      .select('*')
      .gte('timestamp', startTime.toISOString())

    if (probeId) {
      query = query.eq('probe_id', parseInt(probeId))
    }

    const { data, error } = await query

    if (error) {
      console.error('获取统计数据失败:', error)
      return NextResponse.json(
        { error: '获取统计数据失败', details: error.message },
        { status: 500 }
      )
    }

    if (!data || data.length === 0) {
      return NextResponse.json({
        total_records: 0,
        average_scalar: 0,
        max_scalar: 0,
        min_scalar: 0,
        dangerous_count: 0,
        probe_stats: [],
        time_range: timeRange,
        start_time: startTime.toISOString(),
        end_time: now.toISOString(),
      })
    }

    // 计算基础统计
    const scalarValues = data.map(item => item.scalar_value)
    const totalRecords = data.length
    const averageScalar = scalarValues.reduce((sum, val) => sum + val, 0) / totalRecords
    const maxScalar = Math.max(...scalarValues)
    const minScalar = Math.min(...scalarValues)
    const dangerousCount = data.filter(item => item.is_dangerous).length

    // 按探头分组统计
    const probeStats = data.reduce((acc, item) => {
      const probeId = item.probe_id
      if (!acc[probeId]) {
        acc[probeId] = {
          probe_id: probeId,
          count: 0,
          scalar_values: [],
        }
      }
      acc[probeId].count++
      acc[probeId].scalar_values.push(item.scalar_value)
      return acc
    }, {} as Record<number, { probe_id: number; count: number; scalar_values: number[] }>)

    const probeStatsArray = Object.values(probeStats).map(stat => ({
      probe_id: stat.probe_id,
      count: stat.count,
      average_scalar: stat.scalar_values.reduce((sum, val) => sum + val, 0) / stat.count,
      max_scalar: Math.max(...stat.scalar_values),
      min_scalar: Math.min(...stat.scalar_values),
    }))

    // 计算趋势数据（最近24小时的小时级统计）
    const hourlyStats = data.reduce((acc, item) => {
      const hour = new Date(item.timestamp).getHours()
      if (!acc[hour]) {
        acc[hour] = {
          hour,
          count: 0,
          average_scalar: 0,
          dangerous_count: 0,
        }
      }
      acc[hour].count++
      acc[hour].average_scalar += item.scalar_value
      if (item.is_dangerous) {
        acc[hour].dangerous_count++
      }
      return acc
    }, {} as Record<number, { hour: number; count: number; average_scalar: number; dangerous_count: number }>)

    // 计算每小时的平均值
    Object.values(hourlyStats).forEach(stat => {
      stat.average_scalar = stat.average_scalar / stat.count
    })

    const hourlyTrend = Object.values(hourlyStats).sort((a, b) => a.hour - b.hour)

    return NextResponse.json({
      total_records: totalRecords,
      average_scalar: Math.round(averageScalar * 100) / 100,
      max_scalar: Math.round(maxScalar * 100) / 100,
      min_scalar: Math.round(minScalar * 100) / 100,
      dangerous_count: dangerousCount,
      dangerous_percentage: Math.round((dangerousCount / totalRecords) * 100 * 100) / 100,
      probe_stats: probeStatsArray,
      hourly_trend: hourlyTrend,
      time_range: timeRange,
      start_time: startTime.toISOString(),
      end_time: now.toISOString(),
    })
  } catch (error) {
    console.error('API错误:', error)
    return NextResponse.json(
      { error: '服务器内部错误' },
      { status: 500 }
    )
  }
}
