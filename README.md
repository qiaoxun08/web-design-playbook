# Web Design Playbook Skill

A reusable Codex Agent Skill for designing restrained, interactive, technically credible web experiences.

This skill extracts the useful design logic from a set of polished local projects without copying their exact palette, typography, copy, assets, private architecture, or project identity. The emphasis is on:

- editorial hierarchy and deliberate layout;
- live proof surfaces and interactive playgrounds;
- accessible, stateful motion;
- technical storytelling without architecture dumps;
- responsive product UI;
- privacy-safe examples and Mock data;
- README-first open-source presentation.

## Install

Copy the folder into your personal skills directory:

```bash
cp -R web-design-playbook-skill ~/.agents/skills/web-design-playbook
```

Or include it in a repository at `.agents/skills/web-design-playbook/` when the skill should travel with the project.

## Use

Ask Codex to design or review a landing page, interactive demo, developer tool, simulation UI, creative coding showcase, or open-source project front page. The skill is intended to trigger when design quality, landing pages, demos, visual polish, or interaction design are part of the request.

## Included

- `SKILL.md` — core design instructions and delivery checklist.
- `reference.md` — composition recipes and a private-token worksheet.
- `examples.md` — abstract usage patterns and anti-patterns.
- `scripts/design-audit.mjs` — lightweight audit for paths, credential-like strings, motion fallback, glass styling, and palette entropy.
- `tests/design-audit.test.mjs` — tests for the audit rules.

## Audit

```bash
npm install
npm test
npm run audit -- .
```

The audit is intentionally lightweight. It is a prompt for design and security review, not a replacement for visual QA or semantic privacy review.

## Privacy

The skill contains no private project names, real design tokens, personal copy, screenshots, credentials, or production paths. It teaches principles and generalized patterns only.

## License

MIT.
