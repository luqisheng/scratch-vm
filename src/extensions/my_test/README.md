# my_test 综合示例扩展

扩展 ID：`myTest`
颜色：`#FF6680`
路径：`src/extensions/my_test/index.js`

---

## 积木类型一览

| 类型 | opcode | 积木文本 | 说明 |
|---|---|---|---|
| LABEL | — | `── 命令类积木 ──` | 分组标题，不可拖拽 |
| COMMAND | `logMessage` | 记录消息 [MSG] | 将字符串写入内部日志 |
| COMMAND | `setCounter` | 设置计数器为 [VALUE] | 直接设置计数器值 |
| COMMAND | `changeCounter` | 将计数器 [OP] [AMOUNT] | 通过菜单选择操作方式修改计数器 |
| COMMAND | `moveByAngle` | 朝 [ANGLE] 方向移动 [STEPS] 步 | 演示 ANGLE 参数，输出位移到控制台 |
| COMMAND | `printColor` | 记录颜色 [COLOR] | 演示 COLOR 参数，输出色值到控制台 |
| COMMAND | `logIf` | 如果 [COND] 则记录 [MSG] | 演示 BOOLEAN 参数嵌入命令块 |
| LABEL | — | `── 报告类积木 ──` | 分组标题 |
| REPORTER | `getCounter` | 计数器 | 返回当前计数器值 |
| REPORTER | `formatText` | 格式化 [TEMPLATE] 值= [VALUE] | 拼接字符串并返回 |
| REPORTER | `getMathConst` | 数学常数 [CONST] | 通过菜单返回 π / e / √2 / ∞ |
| REPORTER | `getLogCount` | 日志条数 | 返回日志数组长度 |
| REPORTER | `getLastLog` | 最后一条日志 | 返回最新一条日志内容 |
| LABEL | — | `── 布尔判断积木 ──` | 分组标题 |
| BOOLEAN | `counterGreaterThan` | 计数器 > [THRESHOLD] | 计数器是否大于阈值 |
| BOOLEAN | `counterEquals` | 计数器 = [TARGET] | 计数器是否等于目标值 |
| BOOLEAN | `stringContains` | [STR] 包含 [SUB] | 字符串是否包含子串（忽略大小写） |
| BOOLEAN | `isLogEmpty` | 日志为空 | 日志数组是否为空 |
| LABEL | — | `── 帽子积木 ──` | 分组标题 |
| HAT | `whenCounterExceeds` | 当计数器超过 [THRESHOLD] | 边缘触发（isEdgeActivated: true），每帧轮询 |
| EVENT | `whenEventFired` | 当收到事件 [EVENT_NAME] | 由外部 `runtime.emit()` 触发，不轮询 |
| LABEL | — | `── 循环类积木 ──` | 分组标题 |
| LOOP | `repeatN` | 重复 [TIMES] 次 | 循环执行子分支 N 次，使用 `util.startBranch` |
| CONDITIONAL | `ifThen` | 如果 [COND] 那么 | 条件满足时执行子分支一次（不循环） |
| LABEL | — | `── 其他 ──` | 分组标题 |
| COMMAND | `clearLog` | 清空日志 | 清空内部日志数组 |
| BUTTON | `showHelp` | 查看帮助 | 工具栏按钮，点击输出帮助信息到控制台 |

---

## 参数类型一览

| ArgumentType | 使用积木 | UI 控件 | 说明 |
|---|---|---|---|
| `STRING` | `logMessage`、`logIf`、`formatText`、`stringContains` 等 | 文本输入框 | 普通字符串输入 |
| `NUMBER` | `setCounter`、`changeCounter`、`moveByAngle`、`repeatN` 等 | 数字输入框 | 数值输入 |
| `BOOLEAN` | `logIf`、`ifThen` | 六边形占位槽 | 接收布尔报告块 |
| `ANGLE` | `moveByAngle` | 旋转盘选择器 | 输入 0~360° 角度 |
| `COLOR` | `printColor` | 颜色选择器 | 返回 `#RRGGBB` 字符串 |
| `STRING` + `menu` | `changeCounter`（OP）、`getMathConst`（CONST） | 下拉菜单 | 静态或动态菜单，可设置 `acceptReporters` |

---

## 菜单定义

### `changeOpMenu`（不允许拖入报告块）

| 显示文本 | value |
|---|---|
| 增加 | `increase` |
| 减少 | `decrease` |
| 乘以 | `multiply` |
| 重置为 | `reset` |

### `mathConstMenu`（允许拖入报告块）

| 显示文本 | value | 实际值 |
|---|---|---|
| π | `PI` | `Math.PI` |
| e | `E` | `Math.E` |
| √2 | `SQRT2` | `Math.SQRT2` |
| ∞ | `INF` | `Infinity` |

---

## 内部状态

| 属性 | 类型 | 说明 |
|---|---|---|
| `_counter` | number | 计数器，初始为 `0` |
| `_lastEvent` | string | 最近触发的事件名，用于 HAT 过滤 |
| `_log` | string[] | 简易日志数组 |

---

## 积木脚本示例

下面用伪代码展示如何在 Scratch 编辑器中组合使用本扩展的积木。
积木缩进代表"嵌套在上方积木的分支内"。

---

### 示例 1：COMMAND + REPORTER —— 计数器基础操作

```
┌─────────────────────────────────────┐
│ 当 🏴 被点击                         │  ← 内置帽子
├─────────────────────────────────────┤
│ 设置计数器为  (0)                    │  ← COMMAND / NUMBER
│ 记录消息  "游戏开始"                 │  ← COMMAND / STRING
│ 将计数器  [增加 ▼]  (5)             │  ← COMMAND / MENU + NUMBER
│ 将计数器  [乘以 ▼]  (3)             │
│ 说出  (计数器)  秒                   │  ← 内置积木，嵌入 REPORTER
│                                     │    → 说出 "15"
│ 记录消息  (格式化 "当前值" 值=(计数器))│  ← COMMAND 嵌入 REPORTER
│                                     │    → 日志写入 "当前值: 15"
└─────────────────────────────────────┘
```

---

### 示例 2：BOOLEAN —— 布尔判断与条件命令

```
┌─────────────────────────────────────────┐
│ 当 🏴 被点击                             │
├─────────────────────────────────────────┤
│ 设置计数器为  (20)                      │
│                                         │
│ 如果  <计数器 > (10)>  那么             │  ← 内置"如果...那么"，嵌入 BOOLEAN
│   记录消息  "计数器大于10"              │
│                                         │
│ 如果  <"Hello World" 包含 "hello">  那么 │  ← BOOLEAN / STRING
│   记录消息  "字符串匹配成功"            │
│                                         │
│ 如果  <日志为空>  那么                  │  ← BOOLEAN / 无参数
│   记录消息  "日志是空的"               │
│ 否则                                    │
│   说出  (日志条数)                      │  ← REPORTER
└─────────────────────────────────────────┘
```

---

### 示例 3：LOOP + CONDITIONAL —— 自定义循环与条件分支

```
┌──────────────────────────────────────────┐
│ 当 🏴 被点击                              │
├──────────────────────────────────────────┤
│ 设置计数器为  (0)                        │
│ 清空日志                                 │
│                                          │
│ 重复  (5)  次                            │  ← LOOP
│   将计数器  [增加 ▼]  (1)               │
│   记录消息  (格式化 "第" 值=(计数器))    │  ← REPORTER 嵌入 COMMAND
│                                          │
│ 如果  <计数器 = (5)>  那么              │  ← CONDITIONAL（扩展自带）
│   记录消息  "循环恰好跑了5次，成功！"   │
│                                          │
│ 说出  (最后一条日志)                     │  ← REPORTER → "第: 5"
└──────────────────────────────────────────┘
```

---

### 示例 4：HAT —— 边缘触发事件监听

```
┌─────────────────────────────────────┐
│ 当 🏴 被点击                         │  ← 脚本1：持续累加计数器
├─────────────────────────────────────┤
│ 重复执行                             │  ← 内置无限循环
│   将计数器  [增加 ▼]  (1)           │
│   等待  (0.1)  秒                   │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ 当计数器超过  (50)                  │  ← HAT（边缘触发，每帧轮询）
├─────────────────────────────────────┤
│ 记录消息  "计数器突破50！"          │
│ 说出  (计数器)                      │
└─────────────────────────────────────┘
```

> 说明：`当计数器超过` 是 `isEdgeActivated: true` 的 HAT，
> 运行时每帧调用 `whenCounterExceeds()`，返回 `true` 时触发脚本。
> 只在**从 false 变为 true 的瞬间**触发一次，不会持续重复。

---

### 示例 5：ANGLE + COLOR + 菜单 —— 特殊参数类型

```
┌──────────────────────────────────────────────┐
│ 当 🏴 被点击                                  │
├──────────────────────────────────────────────┤
│ 朝  (⟳ 45°)  方向移动  (100)  步            │  ← ANGLE 旋转盘选择器
│ 朝  (⟳ 135°) 方向移动  (100)  步            │
│                                              │
│ 记录颜色  (🎨 #3A86FF)                       │  ← COLOR 颜色选择器
│ 记录颜色  (🎨 #FF006E)                       │
│                                              │
│ 说出  (数学常数  [π ▼])                      │  ← REPORTER / 下拉菜单
│                                              │    → 说出 3.141592653589793
│ 说出  (数学常数  [√2 ▼])                     │
│                                              │    → 说出 1.4142135623730951
└──────────────────────────────────────────────┘
```

---

### 示例 6：logIf —— BOOLEAN 参数嵌入 COMMAND

```
┌────────────────────────────────────────────────────┐
│ 当 🏴 被点击                                        │
├────────────────────────────────────────────────────┤
│ 设置计数器为  (8)                                  │
│                                                    │
│ 如果  <计数器 > (5)>  则记录  "大于5"             │  ← COMMAND，BOOLEAN 槽
│ 如果  <计数器 = (10)>  则记录  "等于10"           │  ← 条件不成立，不记录
│ 如果  <"Scratch" 包含 "at">  则记录  "包含at"     │  ← 成立，写入日志
│                                                    │
│ 说出  (日志条数)                                   │  → 说出 "2"
│ 说出  (最后一条日志)                               │  → 说出 "包含at"
└────────────────────────────────────────────────────┘
```

---

## 注册位置

[extension-manager.js](../../extension-support/extension-manager.js)

```js
myTest: () => require('../extensions/my_test')
```
