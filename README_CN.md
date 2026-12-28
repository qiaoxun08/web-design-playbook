# Web Design Playbook
> **让产品第一眼就像一个完整作品，而不是一堆组件。**
>
> 网页设计工程 Skill：用战略层级、克制视觉、真实交互证明和技术叙事，把产品门面做得有说服力、可访问、可落地。

[![CI](https://github.com/qiaoxun08/web-design-playbook/actions/workflows/ci.yml/badge.svg)](https://github.com/qiaoxun08/web-design-playbook/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

一个用于设计高可信数字产品的 Codex Agent Skill，强调战略层级、克制的视觉指导、有意义的交互、可访问动效，以及有选择性的技术叙事。

它不是主题、组件库或视觉复制品，而是一套适用于产品首页、开发者工具、模拟器、交互 Demo、创意编程展示和开源项目门面的工作方法。

## 为什么值得下载

- 首屏直接证明产品价值，而不是堆砌营销文案。
- 交互会暴露核心机制，方便理解和二次开发。
- 仓库可运行、可测试、可响应式适配，也方便安全改造。

## 设计目标

- 把产品定位转化为清晰、可验证的承诺。
- 在实现细节之前展示真实产品证据。
- 让控制面板像一套有意图的仪器，而不是表单堆叠。
- 让动效表达状态、因果和重量，而不是单纯装饰。
- 在不同视口中保持设计概念，而不是只把桌面版缩小。
- 将隐私、可访问性和性能纳入设计本身。
- 在公开价值与私有系统边界之间保持恰当的信息密度。

## 刻意隐藏的内容

Skill 保留可迁移的方法，但不包含：

- 原项目的精确配色和字体；
- 私有文案、口号和命名；
- 专有截图和视觉素材；
- 完整组件结构；
- 内部架构和生产配置。

每次应用都应产生新的视觉系统，而不是旧系统的复制品。

## 文件结构

| 文件 | 作用 |
|---|---|
| `SKILL.md` | 核心设计立场、叙事结构和交付检查 |
| `reference.md` | 构图、视觉系统和动效策略 |
| `examples.md` | 应用模式和常见反模式 |
| `scripts/design-audit.mjs` | 轻量设计/安全审计 |
| `tests/design-audit.test.mjs` | 审计规则测试 |

## 安装

将本仓库 clone 到 Skills 目录：

```bash
git clone <本仓库地址> ~/.agents/skills/web-design-playbook
```

如果希望随项目分发，可 clone 到 `.agents/skills/web-design-playbook/`。这是一个开源 Skill 包，不是仅供个人使用的私有技能。

## License

MIT。
