import React from 'react'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">服务条款</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              最后更新日期：2025年1月27日
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. 服务描述</h2>
              <p className="text-gray-700 mb-4">
                MagTouch是一个专业的磁力数据采集与可视化平台，提供以下服务：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>通过485接口采集3个磁探头的实时数据</li>
                <li>磁力图可视化（红高蓝低）</li>
                <li>危险点自动检测和标记</li>
                <li>数据管理和导出功能</li>
                <li>用户反馈系统</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. 使用条款</h2>
              <p className="text-gray-700 mb-4">
                使用本服务，您同意：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>仅将服务用于合法目的</li>
                <li>不干扰或破坏服务的正常运行</li>
                <li>不尝试未经授权访问系统</li>
                <li>遵守所有适用的法律法规</li>
                <li>尊重其他用户的权利</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. 用户责任</h2>
              <p className="text-gray-700 mb-4">
                用户负责：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>确保提供的数据准确可靠</li>
                <li>保护账户安全</li>
                <li>及时更新联系信息</li>
                <li>遵守使用规范</li>
                <li>承担使用服务的后果</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. 服务可用性</h2>
              <p className="text-gray-700 mb-4">
                我们努力保持服务的高可用性，但不保证：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>服务100%无中断</li>
                <li>数据100%不丢失</li>
                <li>响应时间恒定</li>
                <li>功能完全无错误</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. 知识产权</h2>
              <p className="text-gray-700 mb-4">
                本服务的知识产权归我们所有，包括：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>软件代码和算法</li>
                <li>用户界面设计</li>
                <li>商标和标识</li>
                <li>文档和说明</li>
                <li>数据可视化方法</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. 数据所有权</h2>
              <p className="text-gray-700 mb-4">
                关于数据所有权：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>用户保留其上传数据的所有权</li>
                <li>我们有权处理数据以提供服务</li>
                <li>用户可随时导出或删除数据</li>
                <li>我们不会将用户数据用于其他目的</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. 免责声明</h2>
              <p className="text-gray-700 mb-4">
                本服务按"现状"提供，我们不承担以下责任：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>服务中断或数据丢失</li>
                <li>第三方行为造成的损害</li>
                <li>用户使用服务产生的后果</li>
                <li>不可抗力因素造成的影响</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. 服务终止</h2>
              <p className="text-gray-700 mb-4">
                我们有权在以下情况下终止服务：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>用户违反服务条款</li>
                <li>法律要求或法院命令</li>
                <li>技术或商业原因</li>
                <li>用户请求终止</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. 争议解决</h2>
              <p className="text-gray-700 mb-4">
                因使用本服务产生的争议，应通过友好协商解决。协商不成的，提交有管辖权的人民法院解决。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. 条款修改</h2>
              <p className="text-gray-700 mb-4">
                我们保留随时修改服务条款的权利。修改后的条款将在网站上公布，继续使用服务视为接受修改后的条款。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. 联系我们</h2>
              <p className="text-gray-700 mb-4">
                如果您对服务条款有任何疑问，请通过以下方式联系我们：
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>邮箱：legal@magtouch.com</li>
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
