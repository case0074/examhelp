### Topic 11: Error psychology, recovery, and documentation (`Lec09-Errors+Doc.pdf`)

This lecture bridges **Nielsen’s error heuristic** (already listed in design-principles notes) into mechanics: **what** goes wrong in perception, cognition, and motor output; **how** slips differ from mistakes; and **how** systems should respond without trapping users. It connects backward to **direct manipulation** (reversible incremental actions reduce catastrophic slips) and forward to **advanced UX** error-message wording and **response-time** expectations—slow error dialogs compound frustration because users cannot confirm recovery quickly.

---

## 1. Errors mapped to dialog phases

User–computer interaction can be partitioned into phases—roughly **read/scan**, **think**, **respond**:

| Phase | Typical failure mode |
|--------|----------------------|
| Read / scan | **Perceptual** errors |
| Think | **Cognitive** errors |
| Respond | **Motor** errors |

---

## 2. Slips vs mistakes (Norman framing on slides)

- **Slip** — User **knows** the correct goal but executes the wrong action (typo, wrong similar button). Associated with **gulf of execution** framing in the deck—intent OK, action wrong.
- **Mistake** — User forms the **wrong goal** or misreads system capability (icon looks like search but zooms). Tied to **gulf of evaluation** / wrong mental model—you interpret state incorrectly, so subsequent actions are logically consistent but globally wrong.

---

## 3. Perceptual errors

Caused by insufficient cues: visually similar icons, tiny fonts, invisible states, missing feedback, failure to capture attention.

**Design direction:** Increase discriminability; enlarge critical text; redundant encoding (**color + icon + text**); motion for urgent alerts—without unnecessary distraction.

---

## 4. Cognitive errors

Sources include STM overload, poor mnemonics, **inconsistent** terminology, missing context (“where am I in this wizard?”), forced mental transforms, **bias exploitation** and dark patterns.

Includes slips under cognitive load, mistaken mental models, overload, and deliberate deception.

---

## 5. Motor errors

Physical slips—nearby buttons, double-click vs single, jitter on touchscreens, speed pressure.

Mitigation: spacing (**Fitts**: targets $\mathrm{MT}$ rises with $\mathrm{ID}$), undo, confirmation on destructive acts.

---

## 6. Slip taxonomy (know names + story)

1. **Capture error** — Familiar habit overrides intention (wrong word completion; confirm delete instead of cancel).
2. **Description error** — Intended action overlaps others—especially under distraction (**Ctrl vs Cmd** proximity).
3. **Data-driven error** — External stimulus intrudes (hear number, dial wrong number).
4. **Associative activation** — Irrelevant thought triggers wrong behavior.
5. **Loss of activation** — Forget mid-sequence why you entered a room / dialog path.
6. **Mode error** — Believe you are in mode A while system is in mode B (**delete in wrong directory**).

---

## 7. Prevention strategies

- Eliminate ambiguous **modes** or **surface mode** prominently.
- Differentiate dangerous commands visually and motorically.
- Maximize **recognition**, minimize arbitrary recall.
- Reduce unnecessary typing.
- Instrument logs in testing; remove systematic failure clusters.
- Allow reconsideration paths (**Trash**, staging uploads).

**Slips vs mistakes:** slips → tighter layout, confirmations; mistakes → better conceptual models, onboarding, realistic metaphors—may require redesign not skin-deep tweaks.

---

## 8. Recovery response types

| Type | Behavior | Example |
|------|-----------|---------|
| **Gag** | Block progress until resolved | Failed login lockout with recovery path |
| **Warn** | Signal anomaly | Confirmation on destructive delete |
| **Nothing** | Silent failure—dangerous | File lands in wrong folder—user must discover |
| **Self-correct** | Autofix when confident | Spell-check replacement |
| **Dialog** | Cooperative debugging | Runtime debugger, guided repair wizard |
| **Query** | Ask user intent | CLI “did you mean…” |

Cross-cutting guidelines: **undo**, **cancel**, confirmations for irreversible ops, **sanity checks** (“Order 5000 units?”), focus return to invalid fields, concrete repair steps, **context-sensitive help** links.

---

## 9. Empirical motivation

Slides cite studies—**many repeated errors** within minutes often trace to poor recovery messages—motivates investing in **error copy** and **next-step guidance**.

---

## 10. Help vs documentation

- **Help** — **Problem-oriented**, answers “how do I accomplish this task now?”
- **Documentation / manual** — **System-oriented**, exhaustive reference.

Neither substitutes broken IA—but rich apps still need support surfaces.

---

## 11. User support quality requirements

- **Availability** — whenever user operates system.
- **Consistency** — across sections; online vs print aligned in terminology and tone.
- **Robustness** — help itself must not crash or lie.
- **Accuracy & completeness** — version drift is a classic failure mode.
- **Flexibility** — layered depth for novice→expert (expandable sections).
- **Unobtrusiveness** — does not derail primary workflow.

---

## 12. Types of help (`Lec09`)

1. **Tutorial / tour** — onboarding; conveys conceptual model; demos essentials.
2. **Quick reference** — syntax reminders; experts scanning flags.
3. **Full reference manual** — deep command semantics (`man` pages).
4. **Context-sensitive help** — tied to focused widget or workflow step (balloon help, hesitation dialogs).

---

## 13. Delivery channels

**Command assistance** (`man`), **error-triggered prompts**, **menus/icons** as embedded reminders, **context help**, **guided tutorials**.

**Online vs paper:** electronic emphasizes search, hypertext, indexes—slides note reading from monitors can be **15–30% slower** than paper for comprehension—motivates chunking, typography, search-first patterns.

---

## 14. Presentation design for help

Integrate help like any feature—no bolt-on aesthetic mismatch.

1. **Invocation** — dedicated key, icon, menu, separate app.
2. **Surface** — modal window, pane, bubble, lightbulb cursor.
3. **Language** — active voice, minimal jargon, parallel structure to UI strings.
4. **Performance** — fast retrieval; decide storage (files vs DB).

Example active-voice procedural sentence on slides: pointer to close box with **X**, click once—mirrors **error message** clarity principles.

---

## 15. Adaptive help

**Goal:** Match depth and tone to user skill—requires maintaining a **user model**.

### Three levels

1. **Designer model** — single persona baked into defaults—cheap but brittle across populations.
2. **Adaptable** — user edits explicit profile (skill settings)—user stays in control.
3. **Adaptive** — system updates inferred model dynamically—risk of “system says you’re inefficient” backlash.

### Issues called out

**Initiative & control** — does adaptation feel bossy? **Usefulness** — was modeling worth engineering cost? **Scope** — which tasks or help surfaces adapt?

### Maintaining models

Slides mention **quantification**—numeric expertise levels derived from usage telemetry (frequency, errors, feature breadth)—ethics tie to evaluation lecture (consent, transparency).

---

## 16. Documentation craft

### Recommendations hierarchy

**OK:** exhaustive technical prose per command.

**Better:** conceptual subsets, abundant **examples**, minimal jargon without losing precision.

### Organization principles

State learning objectives; order concepts by difficulty; avoid forward references students cannot satisfy yet; balance section sizes; include **complete sample sessions**; TOC + index; maintain **simple reading level**.

### Reading-level study (slide)

Performance depended on **reader’s** skill more than doc reading-level band—but participants **preferred** simpler text (~**5th grade** readability) among options tested—supports plain language even for expert audiences skimming.

---

## 17. Exam synthesis

Combine **slip type** → **recovery mechanism** → **Nielsen heuristic** (visibility, error prevention, recognition).

Pair **documentation type** to user scenario (first-run tutorial vs expert quick ref).

Explain why **adaptive** help needs ethics + evaluation loops—same reasoning as personalized systems in **case studies** (AI interfaces).
