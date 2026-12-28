# Web Design Playbook
> **让产品第一眼就像一个完整作品，而不是一堆组件。**
>
> 网页设计工程 Skill：用战略层级、克制视觉、真实交互证明和技术叙事，把产品门面做得有说服力、可访问、可落地。
>
> A design-engineering skill for turning product promises into persuasive, accessible, technically credible web experiences.


[![CI](https://github.com/qiaoxun08/web-design-playbook/actions/workflows/ci.yml/badge.svg)](https://github.com/qiaoxun08/web-design-playbook/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A Codex Agent Skill for designing high-trust digital products with strategic hierarchy, restrained art direction, meaningful interaction, accessible motion, and selective technical storytelling.

This is not a theme, component library, or visual clone. It is a working design methodology for product landing pages, developer tools, simulations, interactive demos, creative coding showcases, and open-source project front pages.

## Why teams download it

- The first viewport proves the idea instead of describing it.
- The interaction exposes the mechanism instead of hiding it behind marketing copy.
- The repository is usable, testable, responsive, and safe to adapt.

## Design objective

The skill helps an agent turn a product into a coherent public experience:

- Positioning becomes a clear, testable promise.
- The product proof appears before implementation detail.
- Controls behave like an intentional instrument.
- Motion communicates state rather than decoration.
- Responsive layouts preserve the concept at every viewport.
- Privacy, accessibility, and performance become part of the design.
- Public documentation reveals enough value without exposing private systems.

## What is intentionally hidden

The skill preserves transferable design logic but omits:

- exact production palettes and typography;
- private copy, slogans, and naming;
- proprietary screenshots and visual assets;
- complete component structures;
- internal architecture and production configuration.

Each application should produce a new visual system rather than a reproduction.

## Contents

| File | Purpose |
|---|---|
| `SKILL.md` | Core design stance, narrative structure, and delivery review |
| `reference.md` | Strategic composition, visual-system, and motion guidance |
| `examples.md` | Application patterns and common anti-patterns |
| `scripts/design-audit.mjs` | Lightweight automated design/security review |
| `tests/design-audit.test.mjs` | Audit rule tests |

## Install

Clone this repository into your skills directory:

```bash
git clone <this-repository> ~/.agents/skills/web-design-playbook
```

For project-scoped use, clone it into `.agents/skills/web-design-playbook/`. This is an open-source skill package, not a private personal-only skill.

## Use

Invoke the skill when a request involves:

- landing-page design;
- interactive product surfaces;
- simulation or creative-coding UI;
- developer-tool presentation;
- visual polish and interaction quality;
- responsive experience design;
- open-source project storytelling.

## Audit

```bash
npm install
npm test
npm run audit -- .
```

The audit identifies local absolute paths, credential-like literals, missing reduced-motion handling, decorative glass styling, palette entropy, and type-system fragmentation. It is a prompt for review, not a substitute for visual QA or semantic privacy analysis.

## License

MIT.
