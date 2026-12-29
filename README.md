# Web Design Playbook · Agent Skill

Can a visitor correct one survey answer and download it using only a keyboard? Review a homepage with this agent skill, an offline HTML exercise and a dependency-free Node.js checker.

[Live demo](https://demo.xunqiao.xyz/web-design-playbook/) ([GitHub Pages fallback](https://qiaoxun08.github.io/web-design-playbook/)) · [More projects](https://xunqiao.xyz/projects) · [简体中文](README_CN.md) · [Read the skill](SKILL.md) · [![CI](https://github.com/qiaoxun08/web-design-playbook/actions/workflows/ci.yml/badge.svg)](https://github.com/qiaoxun08/web-design-playbook/actions/workflows/ci.yml) [![MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

[![A keyboard exercise with a real CSV download](assets/review.png)](examples/review.html)

## Example homepage review

| Design choice | Example for a form scanner |
| --- | --- |
| Headline | Turn a paper survey into an editable spreadsheet. |
| First action | Load a sample survey without signing in. |
| Proof | Edit one uncertain answer and download the corrected row. |

[See three worked examples](examples.md) · [Review checklist](reference.md)

## Try one review locally

```bash
git clone https://github.com/qiaoxun08/web-design-playbook.git
cd web-design-playbook
node scripts/design-audit.mjs examples --strict
```

Open [examples/review.html](examples/review.html) in a browser. Tab to the dropdown, change Robotics to Design to match the paper, then download the CSV. The second line should read `A-17,Design`. Try again at phone width. This example works offline. The check needs only Node.js 20+.

Remove the `@media (prefers-reduced-motion: reduce)` line in a scratch copy and rerun the check. Expect `reduced-motion` with a file and line number, and exit code `1` in strict mode.

## Install in Codex

```bash
mkdir -p "$HOME/.agents/skills"
git clone --depth 1 https://github.com/qiaoxun08/web-design-playbook.git "$HOME/.agents/skills/web-design-playbook"
```

> Use web-design-playbook to review my homepage. Identify the visitor’s first task. Propose one headline, one working demo and one primary action. Show the mobile reading order and a keyboard-only path through the demo.

For an optional code check, run this from your project root with Node.js 20+.

```bash
node "$HOME/.agents/skills/web-design-playbook/scripts/design-audit.mjs" ./src --json
```

The [script](scripts/design-audit.mjs) flags patterns such as excessive colors and missing reduced-motion handling per file. Reports include relative paths and line numbers and omit source excerpts. Errors exit `1`. With `--strict`, warnings do too. Invalid input or an empty scan exits `2`. Verify shared styles and keyboard behavior in the browser.

[Architecture](ARCHITECTURE.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md) · [MIT](LICENSE)
