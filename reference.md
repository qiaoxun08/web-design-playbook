# Strategic Reference

These notes describe transferable design direction. Exact production tokens,
private copy, screenshots, and source architecture are intentionally excluded.

## Narrative architecture

### Product-led hero

Use a two-part composition when the product has a visible artifact:

- **Promise:** a concrete outcome in plain language.
- **Evidence:** the artifact, simulation, preview, or interaction itself.

The proof should be large enough to inspect but should not impersonate a full
product screenshot. On narrow screens, preserve the promise before the proof.

### Interactive product surface

Treat the playground as a designed instrument:

- organize controls by intent rather than implementation;
- separate input, parameters, state, and output;
- show only decision-relevant metrics;
- preserve stable control and metric dimensions;
- expose pause, reset, export, or recovery when state can continue over time.

### Technical proof

Make the mechanism legible in three beats:

1. **Trigger** — the user or system input.
2. **Model** — the meaningful transformation.
3. **Evidence** — the result that can be observed or verified.

Use diagrams only when they reduce ambiguity.

## Visual system worksheet

Fill these roles independently for every project:

| Role | Strategic purpose |
|---|---|
| Field | Quiet substrate for content and artifact |
| Ink | Primary meaning and high contrast |
| Secondary ink | Supporting information without visual competition |
| Accent | Decision, state, or memorable phrase |
| Supporting tone A | Data, illustration, or secondary state |
| Supporting tone B | Optional second state |
| Display voice | Authority, pace, and product character |
| Body voice | Clarity, rhythm, and sustained reading |
| Surface language | Flat, translucent, or material—chosen for function |
| Motion language | Energetic, restrained, mechanical, organic, or cinematic |

## Motion semantics

Choose motion because it explains behavior:

- **Spring** — weight, interruption, and physical return.
- **Stagger** — hierarchy or ordered arrival.
- **Progress** — work, validation, or system state.
- **Morph** — relationship between two representations.
- **Transition** — spatial continuity or navigation context.
- **Idle motion** — use sparingly, only when the product has ambient behavior.

## Performance and accessibility

- Prefer transform and opacity.
- Avoid layout-changing animation in dense interfaces.
- Provide pause/reset for continuous systems.
- Implement `prefers-reduced-motion`.
- Maintain stable focus order and visible focus treatment.
- Keep text and controls usable without hover.

## Distinction rule

Do not seek novelty through random visual effects. Seek distinction through the
relationship between the product’s real behavior and its interface.
