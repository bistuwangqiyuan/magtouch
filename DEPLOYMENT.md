# MagTouch 部署指南

## 部署概述

MagTouch项目已准备好部署到Netlify生产环境。项目采用Next.js + Supabase + Netlify技术栈，提供完整的磁力数据采集与可视化功能。

## 部署前准备

### 1. 环境变量配置

在Netlify控制台中设置以下环境变量：

```bash
# Supabase配置
NEXT_PUBLIC_SUPABASE_URL=https://cuprcattoobasioddbjg.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN1cHJjYXR0b29iYXNpb2RkYmpnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE0NDgyODYsImV4cCI6MjA2NzAyNDI4Nn0.PAwrJcYJLzZ6qwrTaYjlDrotL7ipu4Mmhuh_v1r3YVQ
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN1cHJjYXR0b29iYXNpb2RkYmpnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MTQ0ODI4NiwiZXhwIjoyMDY3MDI0Mjg2fQ.YtezlTIFAcPHbvVa2UOO0pNOVX4df4S93OyCBWLjYSI

# 应用配置
NEXT_PUBLIC_APP_NAME=MagTouch
NEXT_PUBLIC_APP_DESCRIPTION=磁力数据采集与可视化平台
NEXT_PUBLIC_APP_URL=https://magtouch.netlify.app

# 485串口配置
SERIAL_PORT_PATH=/dev/ttyUSB0
SERIAL_BAUD_RATE=9600
DATA_COLLECTION_FREQUENCY=100

# 磁力数据配置
MAGNETIC_PROBE_COUNT=3
DANGER_THRESHOLD_PERCENTAGE=20
VISUALIZATION_UPDATE_INTERVAL=1000
```

### 2. Supabase数据库设置

1. 登录Supabase控制台
2. 执行 `database/schema.sql` 中的SQL语句创建表结构
3. 配置行级安全策略
4. 测试数据库连接

### 3. Netlify Functions配置

项目包含以下Netlify Functions：
- `magnetic-collector.ts` - 485数据采集函数

## 部署步骤

### 方法1: Git连接部署（推荐）

1. 将代码推送到GitHub/GitLab仓库
2. 在Netlify控制台连接Git仓库
3. 配置构建设置：
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: 18
4. 设置环境变量
5. 触发部署

### 方法2: 手动部署

1. 构建项目：
   ```bash
   npm install
   npm run build
   ```

2. 创建部署包：
   ```bash
   zip -r magtouch-deploy.zip .next netlify public package.json package-lock.json
   ```

3. 在Netlify控制台上传部署包

### 方法3: Netlify CLI部署

```bash
# 安装Netlify CLI
npm install -g netlify-cli

# 登录
netlify login

# 初始化项目
netlify init

# 部署
netlify deploy --prod
```

## 部署后验证

### 1. 功能测试

- [ ] 首页加载正常
- [ ] 磁力图可视化正常
- [ ] 数据采集功能正常
- [ ] 危险点检测正常
- [ ] 用户反馈系统正常
- [ ] 数据管理功能正常

### 2. 性能测试

- [ ] 页面加载时间 < 2秒
- [ ] 数据更新延迟 < 100ms
- [ ] 移动端响应式正常

### 3. SEO测试

- [ ] Meta标签完整
- [ ] 站点地图正常
- [ ] 搜索引擎收录正常

## 监控和维护

### 1. 性能监控

- 使用Netlify Analytics监控网站性能
- 监控Supabase数据库使用情况
- 设置错误日志收集

### 2. 安全维护

- 定期更新依赖包
- 监控安全漏洞
- 备份重要数据

### 3. 功能更新

- 通过Git推送更新代码
- 使用Netlify的预览部署测试新功能
- 监控用户反馈

## 故障排除

### 常见问题

1. **构建失败**
   - 检查Node.js版本（需要18+）
   - 检查依赖包安装
   - 查看构建日志

2. **环境变量问题**
   - 确认所有必需的环境变量已设置
   - 检查变量名拼写
   - 验证Supabase连接

3. **数据库连接问题**
   - 检查Supabase URL和密钥
   - 验证数据库表结构
   - 检查网络连接

4. **Functions错误**
   - 查看Netlify Functions日志
   - 检查函数代码
   - 验证权限设置

## 联系支持

如遇到部署问题，请通过以下方式联系：

- 邮箱: support@magtouch.com
- GitHub Issues: https://github.com/magtouch/issues
- 文档: https://docs.magtouch.com

## 更新日志

### v1.0.0 (2025-01-27)
- 初始版本发布
- 完整的磁力数据采集功能
- 磁力图可视化
- 危险点检测
- 用户反馈系统
- 数据管理功能
