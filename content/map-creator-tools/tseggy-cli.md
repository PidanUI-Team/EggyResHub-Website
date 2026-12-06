---
title: TSEggy CLI
date: 2026-12-06 18:00:00
categories: [地图工具]
tags: [地图工具, 开源工具]
description: TSEggy CLI 是一款面向《蛋仔派对》PC 端地图编辑器的开源 TypeScript 转 Lua 工具，可用 TypeScript 编写地图脚本并转换为编辑器可运行的 Lua 5.4 代码。
stickypost: false
cover: https://img.remit.ee/i/ldgpprxNwFYJ
---

TSEggy CLI 是由水杨酸酸（别名 Salicylic、syss11）开发的开源 TypeScript → Lua 工具，面向《蛋仔派对》PC 端地图编辑器 Eggitor。项目基于 [TypeScriptToLua](https://github.com/TypeScriptToLua/TypeScriptToLua)，可用 TypeScript 的强类型、现代语法和 IDE 提示编写地图脚本，再转换为编辑器可运行的 Lua 5.4 代码。

根据蛋仔编辑器的 [Lua 快速入门](https://u5-creator.s3.game.163.com/manual/pc_md/lua/lua_quickstart.html)，Lua 脚本可通过 `require("helper")` 加载模块；需要被蛋码调用的函数使用 EmmyLua 风格的 `---@export`、`---@desc`、`---@param`、`---@return` 注释标记；编辑器运行时还提供了 `GameAPI`、`LuaAPI`、`EVENT`、`math.Vector3`、`Fixed` 等接口与类型。TSEggy CLI 负责把 TypeScript 转换成 Lua，这些运行时接口与调用规范仍以编辑器官方文档为准。

## 演示视频

<iframe src="https://player.bilibili.com/player.html?isOutside=true&aid=115423186062429&bvid=BV1VWsVzrEGC&cid=33329251000&p=1" scrolling="no" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" style="border: none; width: 100%; height: 100%; aspect-ratio: 16 / 9;"></iframe>

## 安装与初始化

使用前需要[安装 Node.js](https://nodejs.org/zh-cn)（项目声明要求 `>=16.0.0`），然后全局安装 CLI：

```bash
npm install -g tseggy
```

在工作目录初始化项目：

```bash
tseggy init -i
```

初始化后会生成 `src/`、`config.json`、`tsconfig.json` 和 `package.json`。`src/main.ts` 是代码入口，`src/types/` 下包含编辑器 API、事件与类型补丁声明；`-i` 会额外包含 README 等说明文件。

## 使用方法

1. 在 `src/main.ts` 中编写 TypeScript 代码，例如给场景中的第一个角色施加力：

   ```typescript
   GameAPI.get_all_characters().at(0)?.apply_force(math.Vector3(0, 1000, 0));
   ```

   编写事件回调时，可结合项目提供的类型声明使用 `EVENTTYPE` 类型断言：

   ```typescript
   LuaAPI.unit_register_trigger_event(unit, [EVENT.SPEC_LIFEENTITY_RUSH], (name, eventUnit, data: EVENTTYPE.SPEC_LIFEENTITY_RUSH) => {
       data.unit.apply_force(data.dir.mul(250));
       data.unit.get_role().show_tips("冲刺！", Fixed(2));
   });
   ```

   这里与原生 Lua 有几个明显差异：向量运算需要调用方法（如 `data.dir.mul(250)`），不能直接使用运算符；部分接口要求定点数，例如 `show_tips` 需要写成 `Fixed(2)`。

2. 运行开发模式：

   ```bash
   tseggy dev
   ```

   CLI 会监听 `.ts` 文件变化，并在保存时自动生成同名 `.lua` 文件。默认配置把 `src` 作为输入目录、当前目录作为输出目录，目标 Lua 版本为 `5.4`，Lualib 以内联方式写入输出文件，转换结果无需在编辑器中额外 `require` 辅助库。

3. 将生成的 `.lua` 文件拷贝到蛋仔编辑器的脚本目录；也可以把 `config.json` 的 `outputDir` 直接设置为编辑器脚本目录。模块按官方快速入门的方式用 `require("helper")` 加载；需要在蛋码中调用的函数按 EmmyLua 注释导出，再在蛋码中添加事件、选择动作并填入参数。

编辑器运行时提供了创建与销毁单位、查询单位、玩家角色与控制单位、UI 操作、触发器事件、自定义事件、触发区域、定时器、随机数、自定义属性等接口。转换后的脚本仍需在编辑器中运行测试，尤其要注意参数类型、定点数和事件数据结构。

## 配置说明

项目根目录的 `config.json` 示例：

```json
{
  "inputDir": "./src",
  "outputDir": ".",
  "luaTarget": "5.4",
  "luaLibImport": "inline",
  "noImplicitSelf": true
}
```

- `inputDir`：TypeScript 源代码目录。
- `outputDir`：Lua 代码输出目录。
- `luaTarget`：目标 Lua 版本，默认 `5.4`。
- `luaLibImport`：Lualib 导入方式，默认 `inline`。
- `noImplicitSelf`：禁止函数隐式 `self` 参数。

`tseggy dev` 也支持用 `-i, --input <path>` 和 `-o, --output <path>` 临时覆盖输入、输出目录。

## 项目仓库

- [GitHub 仓库](https://github.com/syss11/TSeggy_CLI)：较新的主仓库，已发布 2.0.0，最近一次代码推送为 2026-07-31。
- [Gitee 仓库](https://gitee.com/syss11/TSeggy_CLI)：较早的镜像，最近一次推送为 2025-10-23，文档仍停留在 1.0.x 阶段。

**两个仓库的状态并不同步**。Gitee 页面仍写着「仅支持 TypeScript 基本语法，不支持异步、复杂泛型等」，而 GitHub 与 npm 上的 2.0.0 文档已列出 `async/await`、`Promise` 等 TypeScriptToLua 支持范围；请以 GitHub 仓库和 npm 包为准，并对高级特性保持谨慎。

## 已知问题

- **维护不活跃**：截至 2026-12-06，GitHub 与 npm 均停留在 2026-07-31 的 2.0.0，Gitee 更是停留在 2025-10-23；两个仓库都没有活跃的 Issue 讨论，使用前请自行评估维护风险（水杨酸酸现在正在备战高考，[详情见此](https://www.bilibili.com/opus/1260904047706112000)）。
- **仓库与包元数据不一致**：npm 包 `tseggy` 的仓库与问题反馈地址仍指向旧的 `EggyParty-TypeScript`，而不是当前的 `TSeggy_CLI` 仓库，反馈问题时可能找不到正确入口。
- **文档存在冲突**：Gitee 与 GitHub 的 TypeScript 支持范围描述不同，异步、复杂泛型等高级特性不建议直接用于需要公开发布的地图，应先在编辑器中验证。
- **类型声明可能滞后**：项目自带的编辑器 API 声明基于整理时的版本；官方 API 更新后，部分接口、事件结构或枚举可能需要自行补充。
- **运行时差异需要手动适配**：向量运算、定点数转换、事件数据结构等与原生 Lua 写法不同，生成代码能通过编译不代表在蛋仔编辑器中一定正确运行。
- **生成结果不会自动进入编辑器**：默认仍需把 `.lua` 文件复制到编辑器脚本目录，或自行把 `outputDir` 指向正确位置。

## 文档

- [项目 README（GitHub）](https://github.com/syss11/TSeggy_CLI)
- [蛋仔编辑器 Lua 快速入门](https://u5-creator.s3.game.163.com/manual/pc_md/lua/lua_quickstart.html)
- [蛋仔编辑器 EggyAPI 手册](https://u5-creator.s3.game.163.com/manual/pc_md/lua/EggyAPI.html)
- [蛋仔编辑器官方文档](https://u5-creator.s3.game.163.com/manual)

## 注意事项

- TSEggy CLI 是第三方开源工具，并非《蛋仔派对》官方出品；本站仅提供相关链接与说明，不提供技术等相关支持。
- 《蛋仔派对》是网易游戏的注册商标；该项目与网易无隶属或赞助关系。
