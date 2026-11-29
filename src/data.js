// ============================================================
// 全站唯一的内容配置文件
// 改这个对象，页面上的名字、简介、项目、链接全部跟着变。
// 类比：这是网站的“通讯录”，页面只是按通讯录念稿子的人。
// ============================================================

export const site = {
  // 基础信息
  name: '十三',
  role: '前端开发者 · 创意构建者',
  tagline: '把想法变成可交互的产品',
  location: '中国',
  email: 'hello@example.com',
  github: 'https://github.com/tomajun',
  status: '开放合作中',

  // Hero 区自我介绍
  intro:
    '你好，我是十三。一名专注于用户体验的前端开发者，喜欢把复杂的问题拆成简单、好用的界面。相信好的产品不是功能的堆砌，而是细节的克制。',

  // 数字亮点（按实际情况改，别写虚的）
  stats: [
    { value: '5+', label: '年开发经验' },
    { value: '20+', label: '完成项目' },
    { value: '10+', label: '开源贡献' },
  ],

  // 技能分组
  skillGroups: [
    {
      title: '前端核心',
      items: ['React', 'Vue 3', 'TypeScript', 'JavaScript', 'Vite', 'CSS / Tailwind'],
    },
    {
      title: '工程与部署',
      items: ['Git', 'Node.js', 'AWS Amplify', 'CI/CD', 'Figma', 'REST API'],
    },
  ],

  // 项目列表（示例内容，请替换成你自己的作品）
  projects: [
    {
      title: '云笔记协作台',
      desc: '支持多人实时协作的笔记应用，含光标同步、版本历史与离线编辑。',
      tags: ['React', 'Node.js', 'WebSocket'],
      year: '2025',
      link: '#',
    },
    {
      title: '数据可视化看板',
      desc: '面向业务团队的指标看板，用图表把散落的数据变成可行动的洞察。',
      tags: ['Vue 3', 'ECharts', 'TypeScript'],
      year: '2024',
      link: '#',
    },
    {
      title: '轻量天气 PWA',
      desc: '可安装到桌面的天气应用，聚焦极简交互与首屏速度。',
      tags: ['React', 'PWA', 'Vite'],
      year: '2024',
      link: '#',
    },
    {
      title: '个人作品集模板',
      desc: '基于 Vite + React 的响应式作品集模板，支持一处配置全站更新。',
      tags: ['React', 'CSS', 'Amplify'],
      year: '2026',
      link: '#',
    },
  ],

  // 社交链接
  socials: [
    { label: 'GitHub', href: 'https://github.com/tomajun', icon: 'github' },
    { label: '邮箱', href: 'mailto:hello@example.com', icon: 'mail' },
  ],
}

export default site
