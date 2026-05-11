### Topic 8: Cognitive processes and Shneiderman UI principles (`Lec03-Cog+UsabilityPrinciples.pdf`)

This lecture deepens **why** the measurable usability goals and dialogue choices matter: it connects perception, memory, learning, and problem solving to **predictable** interface failures (overload, wrong metaphor, invisible mode). The short principle **names** also appear in the Introduction HCI notes; here each principle gets **operational meaning**—what you would check in a critique—rather than only a label.

It builds directly on the **Model Human Processor**: perceptual cycles (~100 ms scale), cognitive decisions (~70 ms scale in simplified tables), motor output, and the distinction between **serial** step-by-step actions versus **parallel** recognition of familiar patterns—same themes as human-capabilities slides, but applied to **design tradeoffs** (menus showing legal actions vs shells demanding recall).

---

## 1. Human information processing recap

### Three subsystems

- **Perceptual** — sensory intake and early pattern formation into sensory stores.
- **Cognitive** — attention, working memory, reasoning, language.
- **Motor** — execute keystrokes, speech, gestures; subject to **Fitts** difficulty and motor slips.

### Serial vs parallel (slide emphasis)

Simple reaction-time experiments look **serial** (stimulus → response). Everyday tasks often mix **parallel recognition** (reading signage while navigating). Interfaces that assume exclusive attention fail when users multitask.

---

## 2. Four cognitive process clusters

### Selective attention

Users can filter one conversational or visual stream amid noise (**cocktail party** phenomenon).

**Design tie-in:** Use **salience**—size, contrast, motion, spacing—not noise. Competing salience sources cause **perceptual errors** (missed warnings)—expanded later in the errors lecture.

### Learning

- **Procedural** — skills and habits (keyboard shortcuts, gestures).
- **Declarative** — facts, concepts, vocabulary.

Facilitators: **analogy**, structured presentation in **incremental** chunks, **repetition**, leveraging **prior knowledge**. Poor structure forces unnecessary procedural load—slides joke about PowerPoint 2007 as violating incremental clarity.

### Problem solving

Uses long-term memory stores with **deductive**, **inductive**, and **abductive** reasoning.

**Observation:** People behave **heuristically**—good enough for low-stakes tasks; they upgrade strategies with practice (**power law** in motor/cognitive routines).

**Design tie-in:** Offer **shortcuts** and avoid rigid long wizards for expert workflows; long forced paths increase abandonment.

### Language

Rule-governed yet **productive** (infinite utterances from finite rules). Interfaces may use **keywords**, **positional** grammar (CLI verb-first), or **natural language**.

**Design question:** Natural language promises flexibility but raises issues of **coverage**, **discoverability** (“what can I say?”), and **error recovery**—themes that overlap speech-assistant slides in dialogue design.

---

## 3. What people are good and bad at (slide lists)

**Strengths:** Large-capacity **LTM**, learning capacity, selective attention, pattern recognition.

**Limits:** Small **STM** capacity and duration, **unreliable LTM retrieval**, error-prone reasoning under load, comparatively **slow** deliberate processing.

**Implication:** Prefer **recognition** over **recall**, externalize memory (**visible objects, menus**), reduce mental arithmetic and transformation unless expert domain demands it.

---

## 4. Shneiderman principle categories

Three umbrellas—**learnability**, **flexibility**, **robustness**—each contains named principles. Think of learnability as “can I figure it out and transfer knowledge?”; flexibility as “can I work **my** way?”; robustness as “when reality breaks, can I recover and trust the system?”

---

### 4.1 Learnability

#### Predictability

“I believe this control will do X before I act.”

Mechanisms: **operation visibility**—menus list legal verbs; grayed items show unavailable but imaginable actions; shells hide affordances → lower predictability for novices.

#### Synthesizability

“Given this screen, I can infer what I just caused.”

Compare opaque CLI feedback with rich GUI state change. Raises questions about consistent feedback across apps sharing cut/paste idioms.

#### Familiarity

Mapping tasks to **real-world** or domain metaphors (**desktop**, **shopping cart**).

**Pitfalls:** Metaphor breaks (**trash** vs eject); culturally local cues (**blinking green traffic light** Oklahoma example on slides).

#### Generalizability

Knowledge transfers across apps (**Ctrl+C**) or within one product (**consistent file browser**). Platform **HIG** documents exist to strengthen transfer.

#### Consistency

Same task → same command locations, terminology, visuals—until a **domain exception** truly requires divergence (slides ask whether universal consistency always helps specialists).

---

### 4.2 Flexibility

#### Dialog initiative

- **System-preemptive** — system asks step-by-step (ATM wizard); good when novices must not skip compliance steps.
- **User-preemptive** — user drives order (creative apps); supports exploration.

#### Multithreading

- **Concurrent** — attention multiplexed across simultaneous tasks (hard on cognition—dangerous with safety systems unless carefully designed).
- **Interleaved** — single focus but rapid task switching—common desktop pattern.

#### Task migratability

Shift responsibility to whichever agent is stronger—**spell checker** automates boring verification; pilot hands off to **autopilot** when appropriate. Requires visible **mode** and trust calibration.

#### Substitutivity

Multiple input modalities or command surfaces—mouse vs keyboard vs voice—for same logical operation.

#### Customizability

- **Adaptability** — user explicitly sets preferences.
- **Adaptivity** — system updates behavior from inferred **user model** (ties forward to adaptive help in documentation lecture).

---

### 4.3 Robustness

#### Observability

Can the user infer internal state from output?

- **Browsability** — inspect state without committing irreversible acts.
- **Reachability** — navigate state space without dead ends.
- **Persistence** — states remain visible long enough to compare and decide.

#### Recoverability

Continue toward goal after detecting error.

- **Backward** — undo stacks.
- **Forward** — repair paths when undo impossible (dialogues that patch bad entries).

Recovery cost should track original task difficulty—simple typo vs catastrophic deletion.

#### Responsiveness

Stable **response-time** expectations—users build temporal mental models; variance feels worse than modest fixed delay (expanded in Advanced UX).

#### Task conformance

**Coverage** — system implements needed tasks.

**Adequacy** — user can complete **real** job tasks end-to-end—same vocabulary as task-analysis slides (**task coverage / adequacy**).

---

## 5. Relation to task representations

The same lecture deck reviews **task outlines**, **HTA**, **ER diagrams**, **flowcharts**, **card sorting**—these were introduced systematically in task analysis. Here the emphasis is **why** each representation helps: HTA for procedural ordering; ERD for objects and relationships; card sorting for taxonomy that becomes menus or manual sections.

---

## 6. Exam articulation templates

- “**Predictability** fails here because…” (visibility / grayed actions).
- “**Recoverability** needs backward undo vs forward repair because…”
- Tie **migratability** to autopilot/spellcheck scenarios with risk analysis.
