# Web Design Playbook · Agent Skill

访客能不能只用键盘，把纸上的一个答案改对并下载？一个给编程助手用的首页评审 Skill，附能离线操作的 HTML 案例和零依赖 Node.js 检查器。

[在线体验](https://demo.xunqiao.xyz/web-design-playbook/)（[海外 / GitHub Pages 备用](https://qiaoxun08.github.io/web-design-playbook/)）· [更多项目](https://xunqiao.xyz/projects) · [English](README.md) · [阅读技能](SKILL.md) · [![CI](https://github.com/qiaoxun08/web-design-playbook/actions/workflows/ci.yml/badge.svg)](https://github.com/qiaoxun08/web-design-playbook/actions/workflows/ci.yml) [![MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

[![在浏览器中校对问卷并下载一行 CSV](assets/review.png)](examples/review.html)

## 问卷识别示例

| 页面内容 | 示例 |
| --- | --- |
| 首屏标题 | 把纸质问卷变成可以修改的 Excel 表格。 |
| 第一步 | 不用登录，直接加载一张样例问卷。 |
| 演示重点 | 改掉一个识别不确定的答案，下载表格核对结果。 |

[三个应用示例](examples.md) · [评审清单](reference.md)

## 在本地试一次

```bash
git clone https://github.com/qiaoxun08/web-design-playbook.git
cd web-design-playbook
node scripts/design-audit.mjs examples --strict
```

用浏览器打开 [examples/review.html](examples/review.html)。按 Tab 选中下拉框，把 Robotics 改成纸面勾选的 Design，下载 CSV。用文本编辑器打开，第二行应为 `A-17,Design`。在手机宽度下再试一次。页面离线可用，检查脚本只需 Node.js 20+。

试着删掉示例里的 `@media (prefers-reduced-motion: reduce)` 这一行，再运行检查。你会看到 `reduced-motion`、文件名和行号，严格模式退出码为 `1`。

## 安装到 Codex

```bash
mkdir -p "$HOME/.agents/skills"
git clone --depth 1 https://github.com/qiaoxun08/web-design-playbook.git "$HOME/.agents/skills/web-design-playbook"
```

> 用 web-design-playbook 评审我的首页。先判断访客最想完成的任务，再给出一个标题、一个能操作的演示和一个主要按钮。列出手机上的阅读顺序，以及只用键盘完成演示的操作路径。

**可选的代码检查**需要 Node.js 20+，在目标项目根目录运行以下命令。

```bash
node "$HOME/.agents/skills/web-design-playbook/scripts/design-audit.mjs" ./src --json
```

[脚本](scripts/design-audit.mjs)会逐个文件提示颜色过多、缺少减少动态效果处理等问题。报告保留相对路径和行号，不复制源码。默认遇到错误返回 `1`，`--strict` 会把警告也算进去，输入有误或目录无可检查文件时返回 `2`。跨文件样式和键盘操作请在浏览器中复核。

[架构](ARCHITECTURE.md) · [贡献指南](CONTRIBUTING.md) · [安全反馈](SECURITY.md) · [更新记录](CHANGELOG.md) · [MIT](LICENSE)
