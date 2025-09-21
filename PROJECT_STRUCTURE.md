# MagTouch - 磁力数据采集与可视化平台

## 项目结构

```
magtouch/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── globals.css         # 全局样式
│   │   ├── layout.tsx         # 根布局
│   │   ├── page.tsx           # 首页
│   │   ├── about/             # 关于我们页面
│   │   ├── contact/           # 联系我们页面
│   │   ├── data/              # 数据采集页面
│   │   ├── analysis/          # 磁力图分析页面
│   │   ├── data-management/   # 数据管理页面
│   │   ├── privacy/           # 隐私政策页面
│   │   └── terms/             # 服务条款页面
│   ├── components/            # 可复用组件
│   │   ├── ui/                # 基础UI组件
│   │   ├── layout/            # 布局组件
│   │   ├── charts/            # 图表组件
│   │   └── forms/             # 表单组件
│   ├── lib/                   # 工具库
│   │   ├── supabase.ts        # Supabase客户端
│   │   ├── utils.ts           # 工具函数
│   │   └── constants.ts       # 常量定义
│   ├── types/                 # TypeScript类型定义
│   │   ├── database.ts        # 数据库类型
│   │   └── api.ts             # API类型
│   └── hooks/                 # 自定义Hooks
│       ├── useMagneticData.ts # 磁力数据Hook
│       └── useVisualization.ts # 可视化Hook
├── netlify/                   # Netlify Functions
│   └── functions/             # 服务器端函数
├── public/                    # 静态资源
│   ├── images/                # 图片资源
│   └── icons/                 # 图标资源
├── database/                  # 数据库相关
│   └── schema.sql             # 数据库表结构
├── docs/                      # 文档
│   ├── API.md                 # API文档
│   └── DEPLOYMENT.md          # 部署文档
└── tests/                     # 测试文件
    ├── components/            # 组件测试
    └── utils/                 # 工具函数测试
```

## 技术栈

- **前端框架**: Next.js 14 (App Router)
- **数据库**: Supabase (PostgreSQL)
- **部署平台**: Netlify
- **样式框架**: Tailwind CSS
- **数据可视化**: D3.js / Chart.js
- **状态管理**: React Context
- **API**: Netlify Functions

## 核心功能模块

### 1. 磁力数据采集模块
- 485串口通信
- 3个磁探头数据采集
- 100Hz高频数据采集
- 实时数据流处理

### 2. 磁力图可视化模块
- 红高蓝低热力图
- 实时数据更新
- 交互式缩放和平移
- 数据点标记

### 3. 危险点检测模块
- 自动标记高于平均值20%的高点
- 实时危险区域预警
- 历史危险点分析

### 4. 数据管理模块
- 分页加载数据
- 完善的排序和筛选功能
- 数据导出功能
- 历史数据查询

### 5. 用户反馈模块
- 反馈表单
- 反馈状态跟踪
- 管理员回复功能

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

## 环境配置

### 开发环境
```bash
npm install
npm run dev
```

### 生产环境
```bash
npm run build
npm start
```

## 部署说明

项目将部署到Netlify平台，使用以下配置：
- 构建命令: `npm run build`
- 发布目录: `.next`
- 环境变量: Supabase配置
- 函数目录: `netlify/functions`

## 许可证

MIT License
