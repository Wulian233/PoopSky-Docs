# KubeJS相关教程

PoopSky 提供了与 KubeJS 的深度集成功能，允许玩家通过JS自定义苍蝇品种和配方。

本指南将介绍：

- 如何使用 `PoopSkyStartupEvents.flyType` 注册自定义 `FlyType`
- 如何使用 `PoopSkyServerEvents.flyType` 添加自定义 `Fly` 配方
- 如何使用 `event.recipes.poopsky.*()` 添加 PoopSky 自定义配方

## 文件位置

使用 `.js` 扩展名的 JavaScript 文件。

FlyType 注册放在：

```text
kubejs/startup_scripts/
```

# 自定义 FlyType

PoopSky 的 `FlyType` 不是 Minecraft Registry，而是由 `FlyTypeManager` 管理的苍蝇品种列表。

注册方式：

```javascript
PoopSkyStartupEvents.flytype(event => {
    event.register('apple')
        .name('Apple Fly')
})
```

注册后会自动：

- 加入 `FlyTypeManager`
- 加入 PoopSky 创造模式生物分组
- 自动生成 `fly_<id>.json` 物品模型
- 自动生成 `fly_type.poopsky.<id>` 翻译

## 可用配置方法

| 方法名 | 参数 | 必须 | 描述 | 默认值 |
|--------|------|------|------|--------|
| `.name()` | 字符串 | ❌ | 设置苍蝇显示名称 | 自动从 ID 生成 |
| `.texture()` | 资源路径，例如 `'minecraft:item/apple'` | ❌ | 设置苍蝇物品模型贴图 | `poopsky:item/fly_<id>` |

### 贴图自定义

```javascript
PoopSkyStartupEvents.flytype(event => {
    event.register('apple')
        .name('Apple Fly')
        .texture('minecraft:item/apple') // 原版的苹果
})
```

如果使用默认贴图路径 `poopsky:item/fly_<id>`，可以把贴图放在：

```text
kubejs/assets/poopsky/textures/item/fly_apple.png
```


FlyType 配方放在：

```text
kubejs/server_scripts/
```

配方类脚本修改后可以通过 `/reload` 热重载。

| 方法名 | 参数 | 必须 | 描述 | 默认值 |
|--------|------|------|------|--------|
| `.flyBarrel()` | 物品 ID，可选数量 | ❌ | 添加苍蝇桶产出配方 | 无 |
| `.breeding()` | 两个父本品种，可选概率 | ❌ | 添加繁育箱变异配方 | `0.2` |

### 添加苍蝇桶配方

```javascript
PoopSkyServerEvents.flyType(event => {
    event.register('apple')
        .flyBarrel('minecraft:apple', 2)
})
```

含义：`apple` 苍蝇放入苍蝇桶后，产出 `2` 个苹果。

### 添加繁育配方

```javascript
PoopSkyServerEvents.flyType(event => {
    event.register('apple')
        .breeding('red', 'orange', 0.35)
})
```

含义：`red + orange` 有 `35%` 概率变异成当前注册的 `apple`。

不填写概率时，默认概率为 `20%`：

```javascript
PoopSkyServerEvents.flyType(event => {
    event.register('apple')
        .breeding('red', 'orange')
})
```

### 完整示例

```text
kubejs/startup_scripts/
```
```javascript
PoopSkyServerEvents.flyType(event => {
    event.register('apple')
        .name('Apple Fly')
        .texture('minecraft:item/apple')
})
```

```text
kubejs/server_scripts/
```
```javascript
PoopSkyServerEvents.flyType(event => {
    event.register('apple')
        .flyBarrel('minecraft:apple', 2)
        .breeding('red', 'orange', 0.35)
        .breeding('white', 'orange', 0.5)
})
```

# 自定义模组配方

PoopSky 为 KubeJS 注册了 `poopsky` 配方命名空间。

所有配方通过以下格式添加：

```javascript
ServerEvents.recipes(event => {
    event.recipes.poopsky.xxx()
})
```

### Sieve

筛网配方：

```javascript
event.recipes.poopsky.sieve(
    'minecraft:gravel',
    [
        { item: 'minecraft:iron_ingot', chance: 0.5 },
        { item: 'minecraft:flint', chance: 0.25 }
    ],
    100
)
```

第三个参数 `processingTime` 可省略，默认 `200`。

### FlyBarrel

苍蝇桶配方：

```javascript
event.recipes.poopsky.fly_barrel(
    'red',
    Item.of('minecraft:redstone', 2)
)
```

第一个参数是苍蝇品种 ID，第二个参数是产出物品。

### BreedingChest

繁育箱配方：

```javascript
event.recipes.poopsky.breeding_chest(
    'red',
    'blue',
    'purple',
    0.2
)
```

最后一个参数概率可省略，默认 `0.2`。

### PopExplosion

PoopTNT 爆炸转化配方：

```javascript
event.recipes.poopsky.pop_explosion(
    'minecraft:cobblestone',
    'minecraft:gravel',
    1
)
```

输出可以是方块，也可以是物品。

### AnalPressing

肛气冲压转化配方：

```javascript
event.recipes.poopsky.anal_pressing(
    'poopsky:poop_block',
    'minecraft:stone',
    'minecraft:cobblestone',
    1
)
```

参数顺序为：`input`、`output`、`replaceTarget`、`radius`。

### Compooper

堆肥配方：

```javascript
event.recipes.poopsky.compooper(
    'water',
    'minecraft:stone',
    'minecraft:cobblestone'
)
```

参数顺序为：`fluidType`、`input`、`output`。

## 完整示例

```javascript
ServerEvents.recipes(event => {
    let poopsky = event.recipes.poopsky;
    poopsky.sieve(
        'minecraft:gravel',
        [
            { item: 'minecraft:iron_ingot', chance: 0.5 }
        ],
        100
    )

    poopsky.fly_barrel(
        'red',
        Item.of('minecraft:redstone', 2)
    )

    poopsky.breeding_chest(
        'red',
        'blue',
        'purple',
        0.2
    )

    poopsky.pop_explosion(
        'minecraft:cobblestone',
        'minecraft:gravel',
        1
    )

    poopsky.anal_pressing(
        'poopsky:poop_block',
        'minecraft:stone',
        'minecraft:cobblestone',
        1
    )

    poopsky.compooper(
        'water',
        'minecraft:stone',
        'minecraft:cobblestone'
    )
})
```

## 热重载

FlyType 注册和配方都放在 `server_scripts`，因此修改后可以执行：

```text
/reload
```

注意：

- FlyType ID、显示名、苍蝇桶配方、繁育配方会随服务端脚本重载。
- `event.recipes.poopsky.*()` 配方也会随 KubeJS 服务端脚本重载。
- 即使不使用 KubeJS，数据包中的 `poopsky_data/fly_types.json` 也会随 `/reload` 重新加载。
- 客户端模型和贴图属于客户端资源，如果只看到 ID 更新但模型没变，需要执行 `F3+T` 重载客户端资源，或重启游戏。

## 注意事项

- `toilet_shaped` 当前未提供 `event.recipes.poopsky` 兼容。
- 自定义 FlyType 不需要额外添加装备标签；它注册后会自动进入创造模式、苍蝇桶和繁育箱逻辑。
- 如果注册的 ID 已经存在于内置 `FlyType` 中，会直接报错，请使用新的 ID。
