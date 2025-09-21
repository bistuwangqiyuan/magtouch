# MagTouch - 磁力数据采集与可视化平台

## 项目概述

MagTouch是一个专业的磁力数据采集与可视化平台，通过485接口采集3个磁探头的实时数据，提供磁力图可视化、危险点检测等功能。项目采用Next.js + Supabase技术栈，为个人用户提供简洁高效的磁力数据分析工具。

## 技术栈

- **前端框架**: Next.js 14 (App Router)
- **数据库**: Supabase (PostgreSQL)
- **部署平台**: Netlify
- **样式框架**: Tailwind CSS
- **数据可视化**: D3.js / Chart.js
- **状态管理**: React Context
- **API**: Netlify Functions

## 核心功能

### 1. 磁力数据采集
- 485接口采集3个磁探头数据
- 每个探头返回x、y、z三轴磁数据矢量
- 100Hz高频数据采集
- 实时合成标量计算

### 2. 磁力图可视化
- 红高蓝低的热力图显示
- 实时数据更新
- 交互式缩放和平移
- 数据点标记

### 3. 危险点检测
- 自动标记高于平均值20%的高点
- 实时危险区域预警
- 历史危险点分析

### 4. 数据管理
- 分页加载数据
- 完善的排序和筛选功能
- 数据导出功能
- 历史数据查询

## 页面结构

```
/
├── 首页 (/)
│   ├── 实时磁力图
│   ├── 数据统计概览
│   └── 快速操作入口
├── 数据采集 (/data)
│   ├── 实时数据流
│   ├── 探头状态监控
│   └── 采集参数设置
├── 磁力图分析 (/analysis)
│   ├── 磁力图可视化
│   ├── 危险点标记
│   └── 历史对比分析
├── 数据管理 (/data-management)
│   ├── 数据列表
│   ├── 筛选和排序
│   └── 数据导出
├── 关于我们 (/about)
├── 联系我们 (/contact)
├── 隐私政策 (/privacy)
└── 服务条款 (/terms)
```

## 数据库设计

### 表结构

#### magnetic_data (磁力数据表)
```sql
- id: uuid (主键)
- probe_id: integer (探头ID: 1,2,3)
- x_value: float (X轴磁力值)
- y_value: float (Y轴磁力值)
- z_value: float (Z轴磁力值)
- scalar_value: float (合成标量)
- timestamp: timestamp (采集时间)
- is_dangerous: boolean (是否危险点)
- created_at: timestamp
```

#### feedback (用户反馈表)
```sql
- id: uuid (主键)
- name: text (用户姓名)
- email: text (邮箱)
- subject: text (主题)
- message: text (反馈内容)
- status: text (处理状态)
- created_at: timestamp
```

## 环境配置

### Supabase配置
- URL: https://cuprcattoobasioddbjg.supabase.co
- Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN1cHJjYXR0b29iYXNpb2RkYmpnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE0NDgyODYsImV4cCI6MjA2NzAyNDI4Nn0.PAwrJcYJLzZ6qwrTaYjlDrotL7ipu4Mmhuh_v1r3YVQ
- Service Role Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN1cHJjYXR0b29iYXNpb2RkYmpnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MTQ0ODI4NiwiZXhwIjoyMDY3MDI0Mjg2fQ.YtezlTIFAcPHbvVa2UOO0pNOVX4df4S93OyCBWLjYSI

## 开发规范

### 代码风格
- 使用ES6+语法
- 模块化组织代码
- camelCase变量命名
- 响应式设计原则
- 移动端优先

### 安全要求
- 所有数据权限由Supabase管理
- 无后端软件，使用Supabase API
- Netlify Functions作为后端服务

### 性能要求
- 页面加载时间 < 2秒
- 数据更新延迟 < 100ms
- SEO友好的静态生成

## 任务进度

### 已完成任务
- [x] 2025-01-27: 创建项目基础结构和README文档
- [x] 2025-01-27: 配置Supabase数据库和表结构
- [x] 2025-01-27: 设置Next.js项目基础配置
- [x] 2025-01-27: 开发485磁探头数据采集API
- [x] 2025-01-27: 实现磁力图可视化（红高蓝低）
- [x] 2025-01-27: 实现危险高点自动标记功能
- [x] 2025-01-27: 开发前端页面（首页、关于我们、联系我们等）
- [x] 2025-01-27: 实现用户反馈系统
- [x] 2025-01-27: 实现数据分页、排序和筛选功能
- [x] 2025-01-27: 部署到Netlify生产环境

### 进行中任务
- 无

### 发现的新任务
- 暂无

## 部署说明

项目将部署到Netlify平台，使用以下配置：
- 构建命令: `npm run build`
- 发布目录: `.next`
- 环境变量: Supabase配置
- 函数目录: `netlify/functions`

## 许可证

MIT License
