# Web Design Playbook Skill

一个可复用的 Codex Agent Skill，用于设计克制、可交互、具备技术可信度的网页体验。

它从本地项目中提炼设计方法，但不会复制原项目的完整配色、字体、文案、素材、私有架构或项目身份。重点包括：

- 编辑感层级和有意图的布局；
- 真实 Playground、预览和动态证明；
- 有状态、可访问、支持 Reduced Motion 的动效；
- 适度解释技术机制，但不倾倒完整架构；
- 响应式产品界面；
- 隐私安全的 Mock 数据；
- README 优先的开源展示方式。

## 安装

复制到个人 Skills 目录：

```bash
cp -R web-design-playbook-skill ~/.agents/skills/web-design-playbook
```

如果希望 Skill 随项目一起分发，也可以放在仓库的 `.agents/skills/web-design-playbook/`。

## 使用

当任务涉及 Landing Page、开发者工具、交互 Demo、模拟器 UI、创意编程展示、开源项目首页或视觉优化时，让 Codex 使用这个 Skill。

## 审计

```bash
npm install
npm test
npm run audit -- .
```

审计脚本只做轻量检查：本地绝对路径、疑似凭据、Reduced Motion、玻璃效果和配色熵。它不能替代人工视觉 QA 和语义隐私审查。

## License

MIT。
