---
layout: doc
title: 特有组件示例
outline: deep
---

# 特有组件示例 <Badge type="danger" text="Alpha" />

## `LinkCard` 示例

### `LargeLinkCard` 示例

#### EmojiTextIcon

:::demo EmojiTextIcon示例
<LargeLinkCard title="查看文档规范" desc="统一命名、结构和维护方式。" href="/guide/conventions" icon="📘"/>
<LargeLinkCard title="Vue 官方网站" desc="外部链接示例，会在新窗口打开。" href="https://vuejs.org/" icon="🟢" :external="true"/>
:::

#### ImageIcon

:::demo ImageIcon
<LargeLinkCard title="空中厕所" desc="图片图标示例" href="/poopsky/index" iconSrc="/img/logo.png" />
:::

#### IconifyIcon

:::demo IconifyIcon示例
<LargeLinkCard title="Modrinth" desc="Iconify图标示例" href="https://modrinth.com/mod/poopsky" iconify="simple-icons:modrinth" iconifyColor="#60e499" :external="true" />
:::

#### WithoutDesc

:::demo WithoutDesc示例
<LargeLinkCard title="Github" href="https://github.com/Altnoir/PoopSkyMod" iconify="simple-icons:github" :external="true"/>
:::

### `MediumLinkCard` 示例

#### EmojiTextIcon

:::demo EmojiTextIcon示例
<MediumLinkCard title="FAQ" href="/guide/faq" icon="❓" />
<MediumLinkCard title="空中厕所" href="/poopsky/index" icon="🧭" />
<MediumLinkCard title="Vue 官网" href="https://vuejs.org/" icon="🟢" :external="true" />
:::

#### ImageIcon

:::demo ImageIcon示例
<MediumLinkCard title="空中厕所" href="/poopsky/index" iconSrc="/img/logo.png" />
:::

#### IconifyIcon

:::demo IconifyIcon示例
<MediumLinkCard title="Modrinth" href="https://modrinth.com/mod/poopsky" iconify="simple-icons:modrinth" iconifyColor="#60e499" :external="true" />
:::

#### WithDesc

:::demo WithDesc示例
<MediumLinkCard title="Github" desc="空中厕所" href="https://github.com/Altnoir/PoopSkyMod" iconify="simple-icons:github" :external="true"/>
:::

### `MiniLinkCard` 示例

#### EmojiTextIcon

:::demo EmojiTextIcon示例
<MiniLinkCard title="FAQ" href="/guide/faq" icon="❓" />
<MiniLinkCard title="空中厕所" href="/poopsky/index" icon="🧭" />
<MiniLinkCard title="Vue 官网" href="https://vuejs.org/" icon="🟢" :external="true" />
:::

#### ImageIcon

:::demo ImageIcon示例
<MiniLinkCard title="空中厕所" href="/poopsky/index" iconSrc="/img/example/icon.png" />
:::

#### IconifyIcon

:::demo IconifyIcon示例
<MiniLinkCard title="Modrinth" href="https://modrinth.com/mod/poopsky" iconify="simple-icons:modrinth" iconifyColor="#60e499" :external="true"/>
:::

## `FileTree` 示例

:::demo 目录示例
<FileTree title="带标识的目录" :items="[
    {
      name: 'docs',
      type: 'folder',
      children: [
        { name: 'index.md', type: 'file', flag: 'i' },
        {
          name: 'guide',
          type: 'folder',
          children: [
            { name: 'getting-started.md', type: 'file', flag: '-' },
            { name: 'conventions.md', type: 'file', flag: '+' }
          ]
        }
      ]
    }
  ]"
/>
:::
