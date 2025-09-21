import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { calculateScalarValue, isDangerousPoint } from '@/lib/utils'
import { MAGNETIC_CONFIG } from '@/lib/constants'

// 磁力数据结构
interface MagneticDataInput {
  probe_id: number
  x_value: number
  y_value: number
  z_value: number
  timestamp?: string
}

// 获取磁力数据
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const probeId = searchParams.get('probe_id')
    const startDate = searchParams.get('start_date')
    const endDate = searchParams.get('end_date')
    const isDangerous = searchParams.get('is_dangerous')
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')
    const orderBy = searchParams.get('order_by') || 'timestamp'
    const orderDirection = searchParams.get('order_direction') || 'desc'

    // 构建查询
    let query = supabase
      .from('magnetic_data')
      .select('*')

    // 添加筛选条件
    if (probeId) {
      query = query.eq('probe_id', parseInt(probeId))
    }
    if (startDate) {
      query = query.gte('timestamp', startDate)
    }
    if (endDate) {
      query = query.lte('timestamp', endDate)
    }
    if (isDangerous !== null) {
      query = query.eq('is_dangerous', isDangerous === 'true')
    }

    // 添加排序和分页
    query = query
      .order(orderBy, { ascending: orderDirection === 'asc' })
      .range(offset, offset + limit - 1)

    const { data, error, count } = await query

    if (error) {
      console.error('获取磁力数据失败:', error)
      return NextResponse.json(
        { error: '获取数据失败', details: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      data,
      count,
      limit,
      offset,
      hasMore: data && data.length === limit,
    })
  } catch (error) {
    console.error('API错误:', error)
    return NextResponse.json(
      { error: '服务器内部错误' },
      { status: 500 }
    )
  }
}

// 创建磁力数据
export async function POST(request: NextRequest) {
  try {
    const body: MagneticDataInput | MagneticDataInput[] = await request.json()

    // 处理单个数据或批量数据
    const dataArray = Array.isArray(body) ? body : [body]
    
    // 验证数据格式
    for (const data of dataArray) {
      if (!data.probe_id || data.probe_id < 1 || data.probe_id > MAGNETIC_CONFIG.probeCount) {
        return NextResponse.json(
          { error: '无效的探头ID' },
          { status: 400 }
        )
      }
      if (typeof data.x_value !== 'number' || typeof data.y_value !== 'number' || typeof data.z_value !== 'number') {
        return NextResponse.json(
          { error: '磁力值必须是数字' },
          { status: 400 }
        )
      }
    }

    // 计算合成标量和危险点标记
    const processedData = dataArray.map(data => {
      const scalarValue = calculateScalarValue(data.x_value, data.y_value, data.z_value)
      
      return {
        probe_id: data.probe_id,
        x_value: data.x_value,
        y_value: data.y_value,
        z_value: data.z_value,
        scalar_value: scalarValue,
        timestamp: data.timestamp || new Date().toISOString(),
        is_dangerous: false, // 将在后续处理中更新
      }
    })

    // 插入数据
    const { data: insertedData, error } = await supabase
      .from('magnetic_data')
      .insert(processedData)
      .select()

    if (error) {
      console.error('插入磁力数据失败:', error)
      return NextResponse.json(
        { error: '数据保存失败', details: error.message },
        { status: 500 }
      )
    }

    // 异步更新危险点标记
    updateDangerousPoints()

    return NextResponse.json({
      message: '数据保存成功',
      data: insertedData,
      count: insertedData?.length || 0,
    })
  } catch (error) {
    console.error('API错误:', error)
    return NextResponse.json(
      { error: '服务器内部错误' },
      { status: 500 }
    )
  }
}

// 删除磁力数据
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const probeId = searchParams.get('probe_id')
    const startDate = searchParams.get('start_date')
    const endDate = searchParams.get('end_date')

    if (!id && !probeId && !startDate) {
      return NextResponse.json(
        { error: '请提供删除条件' },
        { status: 400 }
      )
    }

    let query = supabase.from('magnetic_data').delete()

    if (id) {
      query = query.eq('id', id)
    } else {
      if (probeId) {
        query = query.eq('probe_id', parseInt(probeId))
      }
      if (startDate) {
        query = query.gte('timestamp', startDate)
      }
      if (endDate) {
        query = query.lte('timestamp', endDate)
      }
    }

    const { error } = await query

    if (error) {
      console.error('删除磁力数据失败:', error)
      return NextResponse.json(
        { error: '数据删除失败', details: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: '数据删除成功',
    })
  } catch (error) {
    console.error('API错误:', error)
    return NextResponse.json(
      { error: '服务器内部错误' },
      { status: 500 }
    )
  }
}

// 更新危险点标记
async function updateDangerousPoints() {
  try {
    // 获取最近1小时的平均标量值
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString()
    
    const { data: avgData, error: avgError } = await supabase
      .from('magnetic_data')
      .select('scalar_value')
      .gte('timestamp', oneHourAgo)

    if (avgError || !avgData || avgData.length === 0) {
      console.error('获取平均数据失败:', avgError)
      return
    }

    const averageScalar = avgData.reduce((sum, item) => sum + item.scalar_value, 0) / avgData.length

    // 获取危险阈值配置
    const { data: thresholdData, error: thresholdError } = await supabase
      .from('danger_threshold')
      .select('threshold_percentage')
      .eq('is_enabled', true)
      .single()

    if (thresholdError) {
      console.error('获取阈值配置失败:', thresholdError)
      return
    }

    const thresholdPercentage = thresholdData?.threshold_percentage || MAGNETIC_CONFIG.dangerThresholdPercentage
    const thresholdValue = averageScalar * (1 + thresholdPercentage / 100)

    // 更新危险点标记
    const { error: updateError } = await supabase
      .from('magnetic_data')
      .update({ is_dangerous: true })
      .gte('timestamp', oneHourAgo)
      .gt('scalar_value', thresholdValue)

    if (updateError) {
      console.error('更新危险点标记失败:', updateError)
    }
  } catch (error) {
    console.error('更新危险点标记时发生错误:', error)
  }
}
