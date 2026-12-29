---
name: web-design-playbook
description: >-
  Review or build a product homepage, open-source README or interactive demo.
  Use when visitors need a clearer first action, a working example, or a
  mobile and keyboard path from headline to verifiable result.
---

# Web Design Playbook

## Start with the visitor's task

For a review, keep the source unchanged unless edits were requested. Identify
the intended visitor and what they can accomplish before signing up. Trace one
real path through the current page. Report the first obstacle with a screenshot
or file location where available, a proposed change and a concrete retest.
Distinguish observed failures from hypotheses. Preserve existing copy and
brand constraints when requested.

For implementation, make one useful task work end to end. Use the
[examples](examples.md) to pick a comparable interaction and the
[worksheet](reference.md) for the layout. The [offline example](examples/review.html)
shows a corrected field flowing into a real CSV. Test the artifact itself.

For a local code review, run `node <skill-directory>/scripts/design-audit.mjs <source-directory> --json`
if Node.js is available. These are per-file hints. Check shared styles before
reporting a missing fallback. If browser testing is unavailable, identify what
remains unverified.

## Design stance

### 1. Strategic clarity precedes visual expression

Establish the product promise before choosing a layout. The first viewport
should resolve four questions without interpretation:

- What is this?
- Why does it matter?
- What makes it credible?
- What should the visitor do next?

Avoid abstract brand language when a concrete outcome can be shown.

### 2. Composition creates authority

Build hierarchy through proportion, alignment, negative space, line length,
and controlled asymmetry. Structure should remain legible before color,
effects, or illustration are applied.

Do not manufacture hierarchy with repeated cards, decorative gradients,
excessive blur, or arbitrary badges.

### 3. Art direction should be controlled

Use a limited visual system:

- one dominant ink;
- one quiet field;
- one decisive accent;
- at most two supporting tones.

Color should communicate state, emphasis, or meaning. Typography should create
character without compromising reading performance. Prefer one display voice
and one body voice.

### 4. The product proof is part of the narrative

Place the real interaction, generated artifact, simulation, preview, or
measurable output beside the promise. The artifact should make the product
understandable before documentation is read.

A live proof is stronger than a decorative illustration. A concise GIF is
stronger than a generic screenshot.

### 5. Motion must carry semantics

Use motion to communicate causality, weight, progress, hierarchy, or system
state. Springs, inertia, staged transitions, and reversible interactions are
preferred over ornamental loops.

Every animated system should expose:

- its trigger;
- its current state;
- a pause or reset path;
- a reduced-motion behavior;
- a non-visual or keyboard-safe equivalent.

### 6. Controls should feel engineered

Treat interactive controls as a coherent instrument, not a collection of form
fields. Group them by user intent: input, parameters, state, and output.

Surface only metrics that change decisions. Preserve stable dimensions so
values do not cause layout shifts.

### 7. Technical storytelling should be selective

Explain the mechanism that creates the value:

1. the input or trigger;
2. the transformation or state model;
3. the observable result.

Name the important algorithm, protocol, constraint, or performance decision.
Do not publish a complete architecture merely to appear sophisticated.

### 8. Responsive behavior is part of the concept

Recompose for the viewport instead of shrinking the desktop page. Preserve
reading order, control access, proof visibility, and interaction intent across
mobile, tablet, laptop, and wide desktop layouts.

### 9. Trust is designed

For tools that process personal or operational data, make boundaries explicit:

- what stays local;
- what is uploaded;
- where secrets are held;
- what is persisted;
- how exports are generated;
- what the user can delete or disable.

### 10. Open-source presentation is a product surface

The repository front page should establish outcome, evidence, installation,
usage, accessibility, privacy, and licensing in that conceptual order.

The result should appear before internal details. Public documentation should
omit private endpoints, production paths, credentials, real data, proprietary
screenshots, and unnecessary architecture.

## Recommended narrative structure

Use this as a flexible composition:

1. **Identity** — restrained wordmark and one utility action.
2. **Promise** — one precise outcome.
3. **Proof** — live interaction, artifact, simulation, or preview.
4. **Instrument** — controls, metrics, and visible state.
5. **Mechanism** — three concise principles or implementation ideas.
6. **Adoption** — installation and the smallest useful example.
7. **Trust** — privacy, accessibility, performance, and deployment notes.
8. **Stewardship** — license, testing, and project status.

## Quality criteria

A successful result should be:

- immediately understandable;
- visually calm at rest;
- memorable during interaction;
- technically credible;
- fast and stable;
- explicit about state and failure;
- accessible by keyboard and reduced-motion settings;
- specific to the product rather than a generic component library.

## Scope boundary

This skill is not:

- a component library or page template;
- permission to imitate another product’s identity;
- a mandate to animate every surface;
- a substitute for product strategy, accessibility review, or privacy review;
- a reason to expose private architecture for visual credibility.

Use it to make deliberate design decisions, not to accumulate effects.

## Originality boundary

This skill preserves transferable design logic while intentionally withholding
a complete copy of any source system.

When applying it:

- derive new palette relationships, type scales, spacing, and visual metaphors;
- vary the hero composition and control architecture;
- rewrite all public copy;
- use original or licensed assets only;
- remove project names, private concepts, screenshots, and production values;
- make the resulting system belong to the new product.

## Pre-delivery review

Verify before presenting:

- [ ] The product promise is specific and testable.
- [ ] The proof appears near the promise.
- [ ] The interaction communicates meaningful state.
- [ ] The visual system remains coherent without animation.
- [ ] Responsive layouts preserve intent rather than merely fitting.
- [ ] Keyboard, focus, contrast, and reduced motion are handled.
- [ ] Privacy and data boundaries are explicit where relevant.
- [ ] Documentation leads with the outcome.
- [ ] No private paths, credentials, domains, data, or identities remain.
- [ ] The design is recognizable as a system, not a collection of effects.
