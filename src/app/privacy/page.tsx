import React from 'react'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">隐私政策</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              最后更新日期：2025年1月27日
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. 信息收集</h2>
              <p className="text-gray-700 mb-4">
                我们收集以下类型的信息：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>磁力数据：通过485接口采集的磁探头数据</li>
                <li>用户反馈：通过反馈表单提交的信息</li>
                <li>使用统计：网站访问和使用情况数据</li>
                <li>技术信息：浏览器类型、IP地址等</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. 信息使用</h2>
              <p className="text-gray-700 mb-4">
                我们使用收集的信息用于：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>提供磁力数据采集和可视化服务</li>
                <li>改进产品功能和服务质量</li>
                <li>响应用户反馈和技术支持请求</li>
                <li>分析使用模式以优化用户体验</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. 信息共享</h2>
              <p className="text-gray-700 mb-4">
                我们不会出售、交易或转让您的个人信息给第三方，除非：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>获得您的明确同意</li>
                <li>法律要求或法院命令</li>
                <li>保护我们的权利和财产</li>
                <li>保护用户和公众的安全</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. 数据安全</h2>
              <p className="text-gray-700 mb-4">
                我们采取适当的安全措施来保护您的个人信息：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>使用SSL加密传输数据</li>
                <li>定期更新安全补丁</li>
                <li>限制数据访问权限</li>
                <li>监控异常活动</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Cookie使用</h2>
              <p className="text-gray-700 mb-4">
                我们使用Cookie来：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>记住您的偏好设置</li>
                <li>分析网站使用情况</li>
                <li>提供个性化体验</li>
                <li>改善网站性能</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. 第三方服务</h2>
              <p className="text-gray-700 mb-4">
                我们使用以下第三方服务：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>Supabase：数据存储和处理</li>
                <li>Netlify：网站托管和部署</li>
                <li>Google Analytics：网站分析</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. 用户权利</h2>
              <p className="text-gray-700 mb-4">
                您有权：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>访问您的个人信息</li>
                <li>更正不准确的信息</li>
                <li>删除您的个人信息</li>
                <li>限制信息处理</li>
                <li>数据可携带性</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. 政策更新</h2>
              <p className="text-gray-700 mb-4">
                我们可能会不时更新此隐私政策。重大更改将通过网站通知或电子邮件告知用户。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. 联系我们</h2>
              <p className="text-gray-700 mb-4">
                如果您对此隐私政策有任何疑问，请通过以下方式联系我们：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>邮箱：privacy@magtouch.com</li>
                <li>电话：+86 400-123-4567</li>
                <li>地址：北京市海淀区中关村科技园区</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
