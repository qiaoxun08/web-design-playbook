# Web Design Playbook

**让访客在首屏就能试出产品的价值。** 这套 Agent Skill 帮你决定标题说什么、演示放哪里、下一步让用户做什么，适合开源项目、开发工具和交互演示。

[English](README.md) · [阅读技能](SKILL.md) · [![CI](https://github.com/qiaoxun08/web-design-playbook/actions/workflows/ci.yml/badge.svg)](https://github.com/qiaoxun08/web-design-playbook/actions/workflows/ci.yml) [![MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

![标题与界面层级示意图](assets/playbook-hero.svg)

## 用一个表单识别工具试试

| 设计决策 | 可以怎样落地 |
| --- | --- |
| 首屏标题 | 把纸质问卷变成可以修改的 Excel 表格。 |
| 第一步 | 不用登录，直接加载一张样例问卷。 |
| 演示重点 | 改掉一个识别不确定的答案，下载表格核对结果。 |

[三个应用示例](examples.md) · [评审清单](reference.md)

## 安装到 Codex

```bash
mkdir -p "$HOME/.agents/skills"
git clone --depth 1 https://github.com/qiaoxun08/web-design-playbook.git "$HOME/.agents/skills/web-design-playbook"
```

> 用 web-design-playbook 评审我的首页。先判断访客最想完成的任务，再给出一个标题、一个能操作的演示和一个主要按钮。列出手机上的阅读顺序，以及只用键盘完成演示的操作路径。

**可选的代码检查**需要 Node.js 20+，在目标项目根目录运行以下命令。

```bash
node "$HOME/.agents/skills/web-design-playbook/scripts/design-audit.mjs" ./src
```

[脚本](scripts/design-audit.mjs)会逐个文件提示颜色过多、缺少减少动态效果处理等问题。布局和交互仍需在浏览器中验证。

[架构](ARCHITECTURE.md) · [贡献指南](CONTRIBUTING.md) · [安全反馈](SECURITY.md) · [更新记录](CHANGELOG.md) · [MIT](LICENSE)
