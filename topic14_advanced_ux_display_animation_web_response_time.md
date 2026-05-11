### Topic 14: Advanced UX — display, windows, animation, web, color, errors, timing (`Lec12-Advanced UX.pdf`)

This lecture synthesizes polished interaction craft: how **dense information displays** trade clutter against expert throughput; how **animation** bridges **gulf of evaluation** when layouts change; how **color** semantics intersect culture and accessibility; how **error messages** operationalize recovery guidelines from the errors lecture; and how **system response time** interacts with attention—because delays aren’t only annoyance: they change **error rates** when users guess state prematurely.

---

## 1. User experience definition

**UX** spans **usability**, **accessibility**, **efficiency**, **aesthetics**, **emotional response**—not decoration alone. HCI ties UX to cognition and responsiveness—overlaps **Shneiderman robustness** (predictable timing = trustworthy feel).

---

## 2. Display design foundations

### Mullet & Sano themes (six principle clusters on slides)

**Simplicity** — unity, refinement, fitness to purpose.

**Scale / contrast / proportion** — hierarchy without noise.

**Organization & visual structure** — grouping (Gestalt), balance.

**Module & program** — repeatable patterns; predictable rhythm.

**Image & representation** — faithful metaphors; cohesive styling.

**Style** — distinctive yet appropriate brand voice.

### Smith & Mosier-style data-display guidelines (examples)

Ensure needed data visible **per step**; consistent formats and ordering; label clarity; align numeric columns for scanning; purposeful color coding; adapt layouts as tasks evolve (user or admin control).

### Empirical notes

Removing clutter improved completion times dramatically in cited studies—validates progressive disclosure earlier in course.

**Expert domains** (trading floors, ATC) sometimes demand **dense** dashboards—novice apps should not mimic without equivalent training.

### Mobile NN/g reminders

Prioritize touch ergonomics; ensure responsive layouts—ties to **Fitts thumb zones**.

---

## 3. Window & view management

Goal: minimize **housekeeping** effort—resize, move, scroll, window juggling.

### Patterns illustrated

- **Synchronized scrolling** — compare two documents line-by-line (diff tools).

- **Hierarchical browsing** — tree + detail pane—reduces Hick breadth at each step.

- **Dependent windows** — child dialogs tied intelligently to parent state.

- **Persistent layout state** — resume workspace—supports **recognition** over re-navigation.

- **Tabs** — multiplex documents without full spatial overlap cost.

- **Tiled vs overlapping** — trading screen real estate vs depth cues.

- **Design patterns & ribbons & start surfaces** — encapsulate repeated tasks.

### Large canvas browsing (Plaisant task taxonomy)

Tasks: **image generation**; **open exploration**; **diagnostics** scan; **navigation** along paths with overview knowledge; **monitoring** overview with drill-down on anomalies—mirrors **overview-zoom-detail** visualization mantra.

---

## 4. Animation

### Roles

- **Orientation** — morph transitions show where objects moved after layout reflow.

- **Affordance** — pulsing affordances hint draggable regions.

- **Feedback** — progress animation proves system received input—closes **evaluation gulf**.

- **Storytelling** — temporal phenomena (Gapminder GDP animation).

### Motion perception

Motion grabs attention; common fate groups elements—avoid gratuitous motion that hijacks attention from critical warnings.

### Good practice

Smooth meaningful transitions; **stage** complex motions (move identical elements first); provide **pause/skip/replay**; tune tempo—urgent alerts vs ambient status differ.

---

## 5. Web design quality

### Frequent mistakes (Tullis top-10 style list)

Buried pages; overloaded screens; confusing IA; surprising placements; cryptic links; malformed tables; unreadable text/color; broken forms; missing search/help.

### Site-level guidance

Balance **navigation depth vs breadth**—too deep hides content; too shallow overwhelms.

### Page-level guidance

Column layouts aid scanning; **sans-serif** body text on screens; short meaningful link phrases (**2–3 words**) easing screen readers and skim reading.

### Special affordances

Site maps, search boxes, contextual assistance—reduce reliance on memorized paths (**recognition**).

### Responsive & touch

Adapt layouts and gesture targets—ties mobile hardware lecture.

---

## 6. Color design

### Functions

Highlight warnings; segment regions; encode categorical roles; evoke emotion.

### Conservative palette discipline

Slides recommend caps such as **≤ 4** saturated accents per screen and **≤ 7** distinctive hues across product—avoid rainbow clutter confusing novices.

### Semantic consistency

Keep colors meaning-stable (**red == destructive/error** in Western conventions)—changing semantics mid-flow violates **consistency** heuristic.

### Applications called out

Banking status colors; stock tickers; weather maps—always pair hue with icon/text for **color-blind** accessibility—parallel **error prevention**.

### Pitfalls

Vibrating complementary pairs fatigue eyes; low-contrast pairs (yellow on white) fail WCAG contrast.

### Cultural variance

Red prosperity vs danger depending locale—in global apps localize semantics not just strings.

---

## 7. Error messages as UX surface

Poor messages spike anxiety; strong messages accelerate recovery—implements **positive error handling** heuristic.

### Pitfalls

Inconsistent voice; vague remediation; blame tone; weak localization.

### Better patterns

State **what** failed and **why**; give **next steps**; courteous tone; uniform terminology—examples contrast cryptic **404** codes with actionable guidance.

---

## 8. System response time (SRT)

**Definition:** Latency between user action and perceivable system reaction.

### Qualitative impacts

Short latency keeps **cause-effect** binding tight—supports learning and confidence.

Long stalls (> ~**15 s** cited as disruptive band on slides) invite attention wander, duplicate clicks (**motor slips**), abandonment—especially if repetitive.

Very fast micro-feedback on complex reasoning tasks can paradoxically encourage shallow confirmations—context-dependent.

### Guideline bands (slide anchors — memorize relationships not arbitrary decimals)

- **~50–150 ms** class interactions — keystroke echo, tiny UI confirmations.

- **~2–4 s** common tasks — page loads with visible progress.

- **~8–12 s** heavy jobs — acceptable only with explicit progress + cancel + explanation.

Always pair uncertain-duration operations with **progress indicators**, **cancel**, stable expectations—implements **visibility of system status** + **robustness responsiveness**.

---

## 9. Integration exam prompts

Pair **animation** choice with **orientation vs gratuitous motion**.

Pick **color** encoding + redundant cue for accessibility.

Compute qualitative Fitts impact when enlarging confirm button during destructive flow—ties law models to emotional safety.
