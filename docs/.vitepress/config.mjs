import { defineConfig } from 'vitepress';

export default defineConfig({
  base: '/PureTavern/',
  cleanUrls: true,
  ignoreDeadLinks: true,
  srcExclude: ['architecture/**', 'migration/**'],
  rewrites: {
    'index.en.md': 'en/index.md',
  },
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'PureTavern',
      description: '多端 SillyTavern 发行与打包套件',
      themeConfig: {
        nav: [
          { text: '首页', link: '/' },
          
          { text: 'GitHub', link: 'https://github.com/jiozhaoyue/PureTavern' },
        ],
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      title: 'PureTavern',
      description: 'Multi-Platform SillyTavern Distribution Suite',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'GitHub', link: 'https://github.com/jiozhaoyue/PureTavern' },
        ],
      },
    },
  },
  themeConfig: {
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/jiozhaoyue/PureTavern' }],
  },
});
