import { Handler } from '@netlify/functions'
import { createClient } from '@supabase/supabase-js'

// Supabase配置
const supabaseUrl = process.env.SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabase = createClient(supabaseUrl, supabaseServiceKey)

// 磁力数据结构
interface MagneticData {
  probe_id: number
  x_value: number
  y_value: number
  z_value: number
  scalar_value: number
  timestamp: string
  is_dangerous: boolean
}

// 485串口数据解析
function parseSerialData(data: string): MagneticData[] {
  const lines = data.trim().split('\n')
  const results: MagneticData[] = []

  for (const line of lines) {
    try {
      // 假设数据格式: "PROBE_ID,X_VALUE,Y_VALUE,Z_VALUE"
      const parts = line.split(',')
      if (parts.length !== 4) continue

      const probeId = parseInt(parts[0])
      const xValue = parseFloat(parts[1])
      const yValue = parseFloat(parts[2])
      const zValue = parseFloat(parts[3])

      if (isNaN(probeId) || isNaN(xValue) || isNaN(yValue) || isNaN(zValue)) {
        continue
      }

      if (probeId < 1 || probeId > 3) {
        continue
      }

      // 计算合成标量
      const scalarValue = Math.sqrt(xValue * xValue + yValue * yValue + zValue * zValue)

      results.push({
        probe_id: probeId,
        x_value: xValue,
        y_value: yValue,
        z_value: zValue,
        scalar_value: scalarValue,
        timestamp: new Date().toISOString(),
        is_dangerous: false, // 将在后续处理中更新
      })
    } catch (error) {
      console.error('解析数据行失败:', line, error)
      continue
    }
  }

  return results
}

// 检测危险点
async function detectDangerousPoints(data: MagneticData[]): Promise<MagneticData[]> {
  try {
    // 获取最近1小时的平均标量值
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString()
    
    const { data: avgData, error: avgError } = await supabase
      .from('magnetic_data')
      .select('scalar_value')
      .gte('timestamp', oneHourAgo)

    if (avgError || !avgData || avgData.length === 0) {
      console.error('获取平均数据失败:', avgError)
      return data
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
      return data
    }

    const thresholdPercentage = thresholdData?.threshold_percentage || 20
    const thresholdValue = averageScalar * (1 + thresholdPercentage / 100)

    // 标记危险点
    return data.map(item => ({
      ...item,
      is_dangerous: item.scalar_value > thresholdValue,
    }))
  } catch (error) {
    console.error('检测危险点时发生错误:', error)
    return data
  }
}

// 保存磁力数据到数据库
async function saveMagneticData(data: MagneticData[]): Promise<void> {
  try {
    const { error } = await supabase
      .from('magnetic_data')
      .insert(data)

    if (error) {
      console.error('保存磁力数据失败:', error)
      throw error
    }

    console.log(`成功保存 ${data.length} 条磁力数据`)
  } catch (error) {
    console.error('保存数据时发生错误:', error)
    throw error
  }
}

// 主处理函数
export const handler: Handler = async (event, context) => {
  // 设置CORS头
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  }

  // 处理预检请求
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: '',
    }
  }

  try {
    if (event.httpMethod === 'POST') {
      // 处理485数据采集
      const body = JSON.parse(event.body || '{}')
      const { serialData } = body

      if (!serialData) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: '缺少串口数据' }),
        }
      }

      // 解析串口数据
      const parsedData = parseSerialData(serialData)
      
      if (parsedData.length === 0) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: '无效的串口数据格式' }),
        }
      }

      // 检测危险点
      const dataWithDanger = await detectDangerousPoints(parsedData)

      // 保存到数据库
      await saveMagneticData(dataWithDanger)

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          message: '数据采集成功',
          count: dataWithDanger.length,
          dangerous_count: dataWithDanger.filter(item => item.is_dangerous).length,
        }),
      }
    }

    if (event.httpMethod === 'GET') {
      // 获取最近的磁力数据
      const { data, error } = await supabase
        .from('magnetic_data')
        .select('*')
        .order('timestamp', { ascending: false })
        .limit(100)

      if (error) {
        console.error('获取磁力数据失败:', error)
        return {
          statusCode: 500,
          headers,
          body: JSON.stringify({ error: '获取数据失败' }),
        }
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          data,
          count: data?.length || 0,
        }),
      }
    }

    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: '不支持的HTTP方法' }),
    }
  } catch (error) {
    console.error('处理请求时发生错误:', error)
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: '服务器内部错误' }),
    }
  }
}
