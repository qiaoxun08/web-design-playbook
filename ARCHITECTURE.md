# Architecture

## Skill layer

`SKILL.md` defines the design-engineering workflow and review criteria.

## Reference layer

`reference.md` and `examples.md` provide generalized composition patterns, anti-patterns, and application examples without private assets or production tokens.

## Tooling layer

`scripts/design-audit.mjs` checks common accessibility, privacy, motion, and visual-system risks. Tests keep the audit rules deliberate and low-noise.

## Distribution boundary

The offline exercise and its screenshot use a synthetic survey. The CLI reads local files and emits rule names, relative paths and line numbers. It has no network or browser dependency.
