import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { isValidEmail } from '@/lib/utils'
import { VALIDATION_RULES } from '@/lib/constants'

// 反馈数据结构
interface FeedbackInput {
  name: string
  email: string
  subject: string
  message: string
}

// 获取反馈列表
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')
    const orderBy = searchParams.get('order_by') || 'created_at'
    const orderDirection = searchParams.get('order_direction') || 'desc'

    // 构建查询
    let query = supabase
      .from('feedback')
      .select('*')

    // 添加筛选条件
    if (status) {
      query = query.eq('status', status)
    }

    // 添加排序和分页
    query = query
      .order(orderBy, { ascending: orderDirection === 'asc' })
      .range(offset, offset + limit - 1)

    const { data, error, count } = await query

    if (error) {
      console.error('获取反馈列表失败:', error)
      return NextResponse.json(
        { error: '获取反馈失败', details: error.message },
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

// 提交反馈
export async function POST(request: NextRequest) {
  try {
    const body: FeedbackInput = await request.json()

    // 验证输入数据
    if (!body.name || !body.email || !body.subject || !body.message) {
      return NextResponse.json(
        { error: '请填写所有必填字段' },
        { status: 400 }
      )
    }

    // 验证邮箱格式
    if (!isValidEmail(body.email)) {
      return NextResponse.json(
        { error: VALIDATION_RULES.email.message },
        { status: 400 }
      )
    }

    // 验证姓名长度
    if (body.name.length < VALIDATION_RULES.name.minLength || body.name.length > VALIDATION_RULES.name.maxLength) {
      return NextResponse.json(
        { error: VALIDATION_RULES.name.message },
        { status: 400 }
      )
    }

    // 验证消息长度
    if (body.message.length < VALIDATION_RULES.message.minLength || body.message.length > VALIDATION_RULES.message.maxLength) {
      return NextResponse.json(
        { error: VALIDATION_RULES.message.message },
        { status: 400 }
      )
    }

    // 插入反馈数据
    const { data, error } = await supabase
      .from('feedback')
      .insert({
        name: body.name.trim(),
        email: body.email.trim().toLowerCase(),
        subject: body.subject.trim(),
        message: body.message.trim(),
        status: 'pending',
      })
      .select()
      .single()

    if (error) {
      console.error('提交反馈失败:', error)
      return NextResponse.json(
        { error: '反馈提交失败', details: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: '反馈提交成功',
      data,
    })
  } catch (error) {
    console.error('API错误:', error)
    return NextResponse.json(
      { error: '服务器内部错误' },
      { status: 500 }
    )
  }
}

// 更新反馈状态
export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const body = await request.json()
    const { status } = body

    if (!id) {
      return NextResponse.json(
        { error: '请提供反馈ID' },
        { status: 400 }
      )
    }

    if (!status || !['pending', 'processing', 'resolved'].includes(status)) {
      return NextResponse.json(
        { error: '无效的状态值' },
        { status: 400 }
      )
    }

    // 更新反馈状态
    const { data, error } = await supabase
      .from('feedback')
      .update({ 
        status,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('更新反馈状态失败:', error)
      return NextResponse.json(
        { error: '状态更新失败', details: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: '状态更新成功',
      data,
    })
  } catch (error) {
    console.error('API错误:', error)
    return NextResponse.json(
      { error: '服务器内部错误' },
      { status: 500 }
    )
  }
}

// 删除反馈
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: '请提供反馈ID' },
        { status: 400 }
      )
    }

    // 删除反馈
    const { error } = await supabase
      .from('feedback')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('删除反馈失败:', error)
      return NextResponse.json(
        { error: '反馈删除失败', details: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: '反馈删除成功',
    })
  } catch (error) {
    console.error('API错误:', error)
    return NextResponse.json(
      { error: '服务器内部错误' },
      { status: 500 }
    )
  }
}
