import { defineConfig } from 'vitepress'
import { BiDirectionalLinks } from '@nolebase/markdown-it-bi-directional-links'
import { InlineLinkPreviewElementTransform } from '@nolebase/vitepress-plugin-inline-link-preview/markdown-it'
// @ts-ignore
import mdAbbr from 'markdown-it-abbr'
// @ts-ignore
import mdFootnote from 'markdown-it-footnote'
import { demo } from './theme/plugins/DemoContainer'
import { stepper } from './theme/plugins/StepperContainer'

export default defineConfig({
  head: [['link', { rel: 'icon', href: '/img/logo.png' }]],
  vite: {
    optimizeDeps: {
      exclude: [
        '@nolebase/vitepress-plugin-inline-link-preview/client',
        '@nolebase/vitepress-plugin-enhanced-readabilities/client',
        'vitepress',
        '@nolebase/ui',
      ],
    },
    ssr: {
      noExternal: [
        '@nolebase/vitepress-plugin-inline-link-preview',
        '@nolebase/vitepress-plugin-enhanced-readabilities',
        '@nolebase/ui',
      ],
    },
  },
  lang: 'zh-CN',
  title: '空中厕所文档',
  description: '空中厕所开发文档',
  themeConfig: {
    outlineTitle: '目录',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',
    lastUpdatedText: '最后更新',
    docFooter: {
      prev: '上一页',
      next: '下一页',
    },
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    langMenuLabel: '选择语言',

    logo: { src: '/img/logo.png' },
    nav: [{ text: '空中厕所文档', link: '/poopsky/' }],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Altnoir/PoopSkyMod' },
      { icon: 'bilibili', link: 'https://space.bilibili.com/256237451' },
    ],
    sidebar: [
      {
        text: '空中厕所文档',
        collapsed: false,
        base: '/poopsky/',
        link: '/',
        items: [
          {
            text: '更新日志',
            base: '/poopsky/changelog/',
            link: '/',
          },
          {
            text: '配置文件',
            base: '/poopsky/configs/',
            link: '/',
          },
          { text: '数据包', link: 'datapack' },
          {
            text: 'KubeJS',
            collapsed: false,
            base: '/poopsky/kubejs/',
            link: '/',
            items: [
              { text: '苍蝇品种', link: 'fly-type' },
              { text: '苍蝇配方', link: 'fly-recipes' },
              { text: '扭蛋生物', link: 'gachapon-mob' },
              { text: '弹幕游戏', link: 'danmaku-boss' },
              { text: '模组配方', link: 'recipes' },
            ],
          },
        ],
      },
      {
        text: '文档示例',
        collapsed: true,
        base: '/example/',
        link: '/',
        items: [
          { text: '特有组件示例', link: 'component' },
          { text: 'Markdown 示例', link: 'markdown' },
        ],
      },
    ],
  },
  markdown: {
    config: (md) => {
      md.use(
        BiDirectionalLinks({
          dir: 'docs/',
        }),
      )
      md.use(InlineLinkPreviewElementTransform)
      md.use(mdAbbr)
      md.use(mdFootnote)
      md.use(demo)
      md.use(stepper)
    },
  },
})
