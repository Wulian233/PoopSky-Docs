---
layout: doc
title: KubeJS
outline: deep
---

# KubeJS

PoopSky 支持通过 KubeJS 添加**苍蝇品种、苍蝇配方和模组配方**。

<LargeLinkCard title="自定义苍蝇" desc="添加苍蝇、名称和贴图" href="fly-type" icon="🪰" />
<MediumLinkCard title="苍蝇配方" href="fly-recipes" icon="🧬" />
<MediumLinkCard title="模组配方" href="recipes" icon="⚙️" />

## 文件位置

<FileTree title="KubeJS" :items="[
  {
    name: 'kubejs',
    type: 'folder',
    children: [
      {
        name: 'startup_scripts',
        type: 'folder',
        children: [
          { name: 'poopsky_fly_types.js', type: 'file' }
        ]
      },
      {
        name: 'server_scripts',
        type: 'folder',
        children: [
          { name: 'poopsky_fly_recipes.js', type: 'file' },
          { name: 'poopsky_recipes.js', type: 'file' }
        ]
      },
      {
        name: 'assets',
        type: 'folder',
        children: [
          { name: 'poopsky', type: 'folder' }
        ]
      }
    ]
  }
]" />

:::stepper
@tab 苍蝇品种
放在 `startup_scripts`，修改后重启游戏。

@tab 配方
放在 `server_scripts`，修改后执行 `/reload`。

@tab 贴图
放在 `assets`，修改后可使用 `F3 + T`。
:::