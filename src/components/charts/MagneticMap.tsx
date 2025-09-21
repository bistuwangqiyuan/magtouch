'use client'

import React, { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import { MagneticData } from '@/lib/supabase'
import { generateColorGradient } from '@/lib/utils'
import { VISUALIZATION_CONFIG } from '@/lib/constants'

interface MagneticMapProps {
  data: MagneticData[]
  width?: number
  height?: number
  showDangerPoints?: boolean
  onPointClick?: (point: MagneticData) => void
}

interface GridPoint {
  x: number
  y: number
  value: number
  isDangerous: boolean
  probeId: number
  originalData: MagneticData
}

export default function MagneticMap({
  data,
  width = VISUALIZATION_CONFIG.width,
  height = VISUALIZATION_CONFIG.height,
  showDangerPoints = true,
  onPointClick,
}: MagneticMapProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [gridPoints, setGridPoints] = useState<GridPoint[]>([])
  const [minValue, setMinValue] = useState(0)
  const [maxValue, setMaxValue] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  // 处理数据并生成网格点
  useEffect(() => {
    if (!data || data.length === 0) {
      setIsLoading(false)
      return
    }

    setIsLoading(true)

    // 计算值的范围
    const scalarValues = data.map(d => d.scalar_value)
    const min = Math.min(...scalarValues)
    const max = Math.max(...scalarValues)
    
    setMinValue(min)
    setMaxValue(max)

    // 生成网格点
    const gridSize = VISUALIZATION_CONFIG.gridSize
    const margin = VISUALIZATION_CONFIG.margin
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom

    const points: GridPoint[] = []

    // 为每个数据点创建网格位置
    data.forEach((item, index) => {
      // 根据探头ID和时间戳生成位置
      const x = margin.left + (index % gridSize) * (innerWidth / gridSize)
      const y = margin.top + Math.floor(index / gridSize) * (innerHeight / gridSize)
      
      points.push({
        x,
        y,
        value: item.scalar_value,
        isDangerous: item.is_dangerous,
        probeId: item.probe_id,
        originalData: item,
      })
    })

    setGridPoints(points)
    setIsLoading(false)
  }, [data, width, height])

  // 绘制磁力图
  useEffect(() => {
    if (!svgRef.current || gridPoints.length === 0) return

    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const margin = VISUALIZATION_CONFIG.margin
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom

    // 创建主组
    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`)

    // 绘制背景网格
    g.append('rect')
      .attr('width', innerWidth)
      .attr('height', innerHeight)
      .attr('fill', '#1a1a1a')
      .attr('stroke', '#333')
      .attr('stroke-width', 1)

    // 绘制数据点
    const circles = g.selectAll('circle')
      .data(gridPoints)
      .enter()
      .append('circle')
      .attr('cx', d => d.x - margin.left)
      .attr('cy', d => d.y - margin.top)
      .attr('r', 8)
      .attr('fill', d => generateColorGradient(d.value, minValue, maxValue))
      .attr('stroke', d => d.isDangerous ? '#ff0000' : '#666')
      .attr('stroke-width', d => d.isDangerous ? 3 : 1)
      .attr('opacity', 0.8)
      .style('cursor', 'pointer')

    // 添加危险点动画
    if (showDangerPoints) {
      circles.filter(d => d.isDangerous)
        .transition()
        .duration(VISUALIZATION_CONFIG.animationDuration)
        .attr('r', 12)
        .transition()
        .duration(VISUALIZATION_CONFIG.animationDuration)
        .attr('r', 8)
        .on('end', function() {
          d3.select(this)
            .transition()
            .duration(VISUALIZATION_CONFIG.animationDuration)
            .attr('r', 12)
            .transition()
            .duration(VISUALIZATION_CONFIG.animationDuration)
            .attr('r', 8)
        })
    }

    // 添加点击事件
    circles.on('click', (event, d) => {
      if (onPointClick) {
        onPointClick(d.originalData)
      }
    })

    // 添加悬停效果
    circles.on('mouseover', function(event, d) {
      d3.select(this)
        .transition()
        .duration(200)
        .attr('r', 12)
        .attr('opacity', 1)

      // 显示工具提示
      const tooltip = d3.select('body')
        .append('div')
        .attr('class', 'magnetic-tooltip')
        .style('position', 'absolute')
        .style('background', 'rgba(0, 0, 0, 0.8)')
        .style('color', 'white')
        .style('padding', '8px')
        .style('border-radius', '4px')
        .style('font-size', '12px')
        .style('pointer-events', 'none')
        .style('z-index', '1000')
        .html(`
          <div>探头 ${d.probeId}</div>
          <div>X: ${d.originalData.x_value.toFixed(2)}</div>
          <div>Y: ${d.originalData.y_value.toFixed(2)}</div>
          <div>Z: ${d.originalData.z_value.toFixed(2)}</div>
          <div>标量: ${d.value.toFixed(2)}</div>
          <div>${d.isDangerous ? '⚠️ 危险点' : '✅ 正常'}</div>
        `)

      d3.select(event.target.parentNode)
        .call(d3.drag()
          .on('drag', function(event) {
            tooltip
              .style('left', (event.x + 10) + 'px')
              .style('top', (event.y - 10) + 'px')
          }))
    })

    circles.on('mousemove', function(event) {
      d3.select('.magnetic-tooltip')
        .style('left', (event.pageX + 10) + 'px')
        .style('top', (event.pageY - 10) + 'px')
    })

    circles.on('mouseout', function() {
      d3.select(this)
        .transition()
        .duration(200)
        .attr('r', 8)
        .attr('opacity', 0.8)

      d3.select('.magnetic-tooltip').remove()
    })

    // 添加颜色图例
    const legendWidth = 200
    const legendHeight = 20
    const legendX = innerWidth - legendWidth - 10
    const legendY = innerHeight - legendHeight - 10

    const legend = g.append('g')
      .attr('transform', `translate(${legendX}, ${legendY})`)

    // 创建渐变定义
    const defs = svg.append('defs')
    const gradient = defs.append('linearGradient')
      .attr('id', 'magnetic-gradient')
      .attr('x1', '0%')
      .attr('x2', '100%')
      .attr('y1', '0%')
      .attr('y2', '0%')

    gradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#0000ff')

    gradient.append('stop')
      .attr('offset', '25%')
      .attr('stop-color', '#00ff00')

    gradient.append('stop')
      .attr('offset', '50%')
      .attr('stop-color', '#ffff00')

    gradient.append('stop')
      .attr('offset', '75%')
      .attr('stop-color', '#ff8000')

    gradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#ff0000')

    // 绘制图例
    legend.append('rect')
      .attr('width', legendWidth)
      .attr('height', legendHeight)
      .attr('fill', 'url(#magnetic-gradient)')
      .attr('stroke', '#666')
      .attr('stroke-width', 1)

    // 添加图例标签
    legend.append('text')
      .attr('x', 0)
      .attr('y', -5)
      .attr('font-size', '10px')
      .attr('fill', '#666')
      .text('低')

    legend.append('text')
      .attr('x', legendWidth)
      .attr('y', -5)
      .attr('font-size', '10px')
      .attr('fill', '#666')
      .attr('text-anchor', 'end')
      .text('高')

    legend.append('text')
      .attr('x', legendWidth / 2)
      .attr('y', legendHeight + 15)
      .attr('font-size', '10px')
      .attr('fill', '#666')
      .attr('text-anchor', 'middle')
      .text('磁力强度')

  }, [gridPoints, minValue, maxValue, width, height, showDangerPoints, onPointClick])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center" style={{ width, height }}>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="magnetic-map-container">
      <svg
        ref={svgRef}
        width={width}
        height={height}
        className="border border-gray-300 rounded-lg"
      />
      
      {/* 统计信息 */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <div className="bg-gray-100 p-3 rounded">
          <div className="font-semibold text-gray-600">数据点数</div>
          <div className="text-lg font-bold">{gridPoints.length}</div>
        </div>
        <div className="bg-gray-100 p-3 rounded">
          <div className="font-semibold text-gray-600">危险点数</div>
          <div className="text-lg font-bold text-red-600">
            {gridPoints.filter(p => p.isDangerous).length}
          </div>
        </div>
        <div className="bg-gray-100 p-3 rounded">
          <div className="font-semibold text-gray-600">最小值</div>
          <div className="text-lg font-bold">{minValue.toFixed(2)}</div>
        </div>
        <div className="bg-gray-100 p-3 rounded">
          <div className="font-semibold text-gray-600">最大值</div>
          <div className="text-lg font-bold">{maxValue.toFixed(2)}</div>
        </div>
      </div>
    </div>
  )
}
