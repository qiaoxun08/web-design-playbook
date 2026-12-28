---
name: web-design-playbook
description: >-
  Designs polished, interactive web experiences with editorial hierarchy,
  restrained color, responsive playgrounds, accessible motion, and credible
  technical storytelling. Use for landing pages, developer tools, interactive
  demos, simulation UIs, creative coding showcases, and open-source project
  front pages.
---

# Web Design Playbook

Use this skill when the user wants a website that feels designed, not merely
assembled. The goal is a page where the product, the interaction, and the
engineering story are understandable within seconds.

## Core principles

1. **Explain the product before decorating it.**
   The first viewport should answer three questions: what is it, why is it
   interesting, and what can I do next.

2. **Use layout as the main design tool.**
   Build hierarchy with alignment, spacing, column rhythm, line length, and
   deliberate asymmetry. Do not rely on gradients, glass effects, excessive
   shadows, or decorative cards to create structure.

3. **Keep the visual system restrained.**
   Use one dominant ink color, one warm or cool neutral field, and one primary
   accent. Add at most one or two supporting pastels. Do not introduce a new
   color merely because a section looks empty.

4. **Make the hero demonstrate the idea.**
   Put the actual interaction, simulation, preview, generated artifact, or
   meaningful motion beside the headline. A static illustration is weaker than
   a small live proof.

5. **Let type carry personality.**
   Use a compact display/body pairing. Display type can be large, tight, and
   slightly unexpected; body copy should remain calm and readable. Keep the
   page to at most two font families.

6. **Motion should explain state.**
   Prefer springs, inertia, staggered entrances, progress, and reversible
   transitions over decorative loops. Respect `prefers-reduced-motion` and
   provide a visible way to pause or reset interactive demos.

7. **Controls are part of the product.**
   Sliders, selectors, toggles, seeds, metrics, and export actions should look
   like a coherent instrument panel, not a pile of form fields.

8. **Design the proof surface.**
   Include a playground, preview, screenshot, GIF, or minimal live demo near
   the top. The README should show the outcome before explaining the internals.

9. **Keep technical credibility visible.**
   Name the important mechanism—simulation, parser, state machine, cache,
   scheduler, rendering loop—without dumping the whole architecture. A short
   “how it works” strip is better than a giant architecture diagram.

10. **Design for the real viewport.**
    Check desktop, narrow laptop, tablet, and mobile. Avoid fixed heights for
    content, make panels stack in a sensible order, and keep interactive
    controls reachable.

## Recommended page anatomy

Use this as a flexible structure, not a rigid template:

1. Compact identity bar with a short wordmark and one utility action.
2. Hero with a plain-language promise and a live proof surface.
3. Playground or product surface with controls and live metrics.
4. Three short proof points: mechanism, interaction, and practical use.
5. Installation or quick-start block.
6. Privacy, accessibility, or performance notes when relevant.
7. License and repository links.

## Color and surface guidance

- Choose a background with a slight paper, ink, or mineral character.
- Keep primary text high-contrast and secondary text visibly quieter.
- Use borders and spacing to separate content before using shadows.
- Avoid large blurred “glass” surfaces unless transparency is functionally
  necessary. If transparency is necessary, retain a solid fallback.
- Do not use gradients as the primary source of hierarchy.
- Keep accent usage sparse: CTA, active state, key metric, or one phrase.

## Motion and interaction guidance

- Use `transform` and `opacity` for smooth, inexpensive movement.
- For physics motion, make the input explicit and expose the important
  parameters in the demo.
- For stateful animation, show the state: running, paused, complete, stale,
  low-confidence, or reduced.
- Do not animate every section on scroll. Reserve animation for orientation,
  feedback, and memorable product moments.
- Always include keyboard operation and visible focus styles.

## Documentation guidance

The public front page should include:

- a short, concrete value proposition;
- one image or GIF showing the real result;
- one copy-paste quick start;
- the smallest useful usage example;
- a plain explanation of the main mechanism;
- privacy and deployment notes when the tool processes user data;
- tests and build commands;
- a license.

Do not publish raw internal architecture, private endpoints, real user data,
production paths, secret configuration, or a complete copy of the source
project’s visual identity.

## “Hide the recipe” rule

This skill intentionally preserves the design logic but not a complete clone of
the author’s system. When applying it:

- change the exact palette, typography, spacing, naming, and copy;
- vary the hero composition and control placement;
- keep the principles but introduce a new visual metaphor;
- avoid reproducing proprietary screenshots, assets, slogans, or project names;
- do not expose exact production values or private implementation details.

## Before delivery

Verify:

- [ ] The first viewport communicates the product.
- [ ] The live demo or proof is visible and usable.
- [ ] The design still works with animation disabled.
- [ ] Mobile stacking and overflow are intentional.
- [ ] Keyboard focus and labels are present.
- [ ] No private paths, tokens, domains, or personal data are included.
- [ ] README shows the result before the implementation details.
- [ ] The design feels specific to the product, not like a generic UI kit.
