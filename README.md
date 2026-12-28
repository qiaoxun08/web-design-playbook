# Web Design Playbook

**Give visitors something to try on the first screen.** An agent skill for turning a product description into a clear headline, a working demonstration and one obvious next step.

[简体中文](README_CN.md) · [Read the skill](SKILL.md) · [![CI](https://github.com/qiaoxun08/web-design-playbook/actions/workflows/ci.yml/badge.svg)](https://github.com/qiaoxun08/web-design-playbook/actions/workflows/ci.yml) [![MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

![Playbook illustration with headline and interface hierarchy](assets/playbook-hero.svg)

## Try it on a developer tool

| Design choice | Example for a form scanner |
| --- | --- |
| Headline | Turn a paper survey into an editable spreadsheet. |
| First action | Load a sample survey without signing in. |
| Proof | Edit one uncertain answer and download the corrected row. |

[See three worked examples](examples.md) · [Review checklist](reference.md)

## Install in Codex

```bash
mkdir -p "$HOME/.agents/skills"
git clone --depth 1 https://github.com/qiaoxun08/web-design-playbook.git "$HOME/.agents/skills/web-design-playbook"
```

> Use web-design-playbook to review my homepage. Identify the visitor’s first task. Propose one headline, one working demo and one primary action. Show the mobile reading order and a keyboard-only path through the demo.

For an optional code check, run this from your project root with Node.js 20+.

```bash
node "$HOME/.agents/skills/web-design-playbook/scripts/design-audit.mjs" ./src
```

The [script](scripts/design-audit.mjs) flags patterns such as excessive colors and missing reduced-motion handling per file. Check layout and interactions in a browser.

[Architecture](ARCHITECTURE.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md) · [MIT](LICENSE)
