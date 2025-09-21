import React from 'react'
import { Users, Target, Award, Heart } from 'lucide-react'

export default function AboutPage() {
  const teamMembers = [
    {
      name: '张工程师',
      role: '首席技术官',
      description: '10年磁力测量经验，专注于数据采集系统设计',
      avatar: '👨‍💻',
    },
    {
      name: '李研究员',
      role: '算法专家',
      description: '磁力数据分析专家，危险点检测算法设计者',
      avatar: '👩‍🔬',
    },
    {
      name: '王设计师',
      role: 'UI/UX设计师',
      description: '用户体验设计师，致力于简洁直观的界面设计',
      avatar: '👨‍🎨',
    },
  ]

  const values = [
    {
      icon: Target,
      title: '专业精准',
      description: '我们专注于磁力数据采集领域，提供专业的技术解决方案',
    },
    {
      icon: Award,
      title: '质量至上',
      description: '严格的质量控制，确保数据的准确性和系统的稳定性',
    },
    {
      icon: Heart,
      title: '用户为本',
      description: '以用户需求为中心，提供简洁易用的产品体验',
    },
    {
      icon: Users,
      title: '团队协作',
      description: '跨领域团队协作，共同打造优秀的产品',
    },
  ]

  const milestones = [
    {
      year: '2024',
      title: '项目启动',
      description: 'MagTouch项目正式启动，开始核心功能开发',
    },
    {
      year: '2024',
      title: '技术突破',
      description: '成功实现485接口数据采集和磁力图可视化',
    },
    {
      year: '2024',
      title: '产品发布',
      description: 'MagTouch平台正式发布，开始为用户提供服务',
    },
    {
      year: '2025',
      title: '持续优化',
      description: '持续优化产品功能，提升用户体验',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">关于我们</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              我们是一支专注于磁力数据采集与分析的团队，
              致力于为个人用户提供专业、简洁、高效的磁力数据分析工具。
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              我们的使命
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              让磁力数据采集变得简单、直观、高效。我们相信，通过先进的技术和用户友好的设计，
              每个人都能轻松掌握磁力数据分析，为科研、工程和教学提供有力支持。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              我们的团队
            </h2>
            <p className="text-xl text-gray-600">
              由经验丰富的工程师、算法专家和设计师组成的专业团队
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm text-center">
                <div className="text-6xl mb-4">{member.avatar}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-blue-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              发展历程
            </h2>
            <p className="text-xl text-gray-600">
              我们的成长足迹
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                      <div className="text-blue-600 font-semibold text-lg mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center relative z-10">
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              技术栈
            </h2>
            <p className="text-xl text-gray-600">
              我们使用先进的技术构建可靠的产品
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'Next.js', description: 'React框架' },
              { name: 'Supabase', description: '数据库服务' },
              { name: 'Netlify', description: '部署平台' },
              { name: 'Tailwind CSS', description: '样式框架' },
              { name: 'D3.js', description: '数据可视化' },
              { name: 'TypeScript', description: '类型安全' },
              { name: '485接口', description: '数据采集' },
              { name: '实时处理', description: '高频采集' },
            ].map((tech, index) => (
              <div key={index} className="bg-white p-6 rounded-lg text-center shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {tech.name}
                </h3>
                <p className="text-gray-600 text-sm">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            与我们联系
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            有任何问题或建议？我们很乐意听到您的声音
          </p>
          <a
            href="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-block"
          >
            联系我们
          </a>
        </div>
      </section>
    </div>
  )
}
