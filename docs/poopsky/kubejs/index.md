---
layout: doc
title: KubeJS
outline: deep
---

# KubeJS

想改 PoopSky 的内容，又不想写模组代码时，可以用 KubeJS。这里可以自定义苍蝇、苍蝇配方、扭蛋会抽到的生物、弹幕游戏 Boss，以及模组的机器配方。

<LargeLinkCard title="自定义苍蝇" href="fly-type" icon="🪰" />
<MediumLinkCard title="苍蝇配方" href="fly-recipes" icon="🧬" />
<MediumLinkCard title="扭蛋生物" href="gachapon-mob" icon="🎲" />
<MediumLinkCard title="弹幕游戏 Boss" href="danmaku-boss" icon="🔴" />
<MediumLinkCard title="模组配方" href="recipes" icon="⚙️" />

## 脚本放哪里

KubeJS 会按目录在不同时间加载脚本。放错目录时，代码通常不会按预期生效。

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
          { name: 'poopsky_gachapon_mobs.js', type: 'file' },
          { name: 'poopsky_danmaku_bosses.js', type: 'file' },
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
放在 `startup_scripts`。修改后需要重启游戏。

@tab 配方和标签
放在 `server_scripts`。修改后在游戏内执行 `/reload`，或重启服务器。

@tab 贴图
放在 `assets`。修改后按 `F3 + T` 刷新资源。
:::
