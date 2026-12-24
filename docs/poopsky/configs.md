# 配置文件

配置文件位于 Minecraft 实例的 `config` 文件夹。修改后请重启游戏或服务器。

## 客户端配置

文件：`config/poopsky-client.toml`

| 配置项 | 默认值 | 作用 |
| --- | --- | --- |
| `introAnimation` | `true` | 第一次进入空中厕所世界时播放开场动画 |
| `endAnimation` | `true` | 第一次通过末地厕所进入末地时播放动画 |
| `introText` | `"poopsky"` | 开场动画显示的文字 |
| `introYear` | `"2026"` | 开场动画显示的数字 |

```toml
#Whether to play the intro animation when entering a PoopSky world for the first time
introAnimation = true
#Whether to play the Toilet End Poem before traveling through an End Toilet for the first time
endAnimation = true
introText = "poopsky"
introYear = "2026"
```


## 通用配置

文件：`config/poopsky-common.toml`

| 配置项 | 默认值 | 作用 |
| --- | --- | --- |
| `world.setPoopskyDefault` | `true` | 将服务端默认世界类型设为空中厕所 |
| `world.voidNetherGeneration` | `true` | 让下界也使用虚空生成 |
| `world.spawnToiletMode` | `"WOODEN_TOILET"` | 选择出生点厕所 |
| `world.desperateWorld` | `false` | 启用绝望的世界；可能影响性能 |
| `world.lavaFluid` | `true` | 关闭地下熔岩湖 |
| `world.generatePoopIslands` | `true` | 是否生成屎莱姆空岛，包括出生点附近的保底空岛 |
| `crafting.compooperCrafting` | `false` | 关闭用木棍合成时消耗液体的规则 |
| `trades.upgradeTemplate` | `false` | 关闭升级模板交易 |
| `timeStop.unlimitedFreeze` | `false` | 启用无限时停 |
| `timeStop.freezeFilter` | `true` | 关闭时停滤镜 |

```toml
[world]
	#Whether the dedicated server level-type default should be set to poopsky
	setPoopskyDefault = true
	#Whether the custom void generator should also keep the nether empty
	voidNetherGeneration = true
	#Which toilet to generate at the PoopSky spawn point.
	#Allowed values: WOODEN_TOILET, SKY_FLUSH_TOILET, RANDOM_TOILET
	#Allowed Values: WOODEN_TOILET, SKY_FLUSH_TOILET, RANDOM_TOILET
	spawnToiletMode = "WOODEN_TOILET"
	#Whether to Enable the Desperate World (Enabling it will cause the device to lag)
	desperateWorld = false
	#Whether to Disable the underground lava lake
	lavaFluid = true
	#Whether to generate poop islands, including the guaranteed spawn island.
	generatePoopIslands = true

[crafting]
	#Whether to Disable the consumption of liquid when sticks crafting
	compooperCrafting = false

[trades]
	#Whether to Disable the upgrade template trades
	upgradeTemplate = false

[timeStop]
	#Whether to Enable the unlimited freeze
	unlimitedFreeze = false
	#Whether to Disable the freeze filter
	freezeFilter = true
```
