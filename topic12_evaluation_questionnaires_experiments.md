### Topic 12: Evaluation methods, questionnaires, and experiments (`Lec10-Experiment.pdf`)

Evaluation picks up where **task analysis** stops: once you know what users must accomplish, you must **verify** whether an interface actually supports those tasks. Early slides in task analysis only **name** heuristic evaluation and cognitive walkthrough as coming attractions—here you learn **what each method does**, when it is cheap versus rigorous, and how **between-subjects** and **within-subjects** designs trade sample size against carryover bias—choices that later interact with **statistical power** if you analyze quantitative times.

---

## 1. Evaluation families

### Interpretive / predictive (lower participant burden early)

- **Heuristic evaluation** — usability specialists inspect UI against **Nielsen-style principles**, aggregate findings, assign severity. Cheap before codifying behaviors.

- **Cognitive walkthrough** — analysts simulate **novice reasoning**: for each step toward a goal, ask whether the correct control is **discoverable**, whether feedback confirms progress, and whether the next action is inferable—mirrors **gulf of execution/evaluation** thinking from dialogue design without running participants yet.

- **Discount usability testing** — **~5 participants** often uncover majority of major flaws (**Nielsen argument**)—not statistically representative samples but extremely cost-effective **formative** sweeps.

- **Predictive modeling** — **GOMS/KLM** predicts expert times by summing primitive operators with durations tied to the Model Human Processor—useful when comparing two prototypes numerically before measuring humans.

- **Ethnography / contextual inquiry** — overlaps heavily with **task-analysis** field methods—observe authentic workflows before prescribing UI.

### Human-centered empirical methods

- **Field / lab observation** with protocol analysis.

- **Controlled experiments** — manipulate UI variants; measure outcomes.

- **Interviews / debriefs** — subjective perception and diagnostic explanations after tasks.

**Human-centered design** explicitly foregrounds direct user involvement—not replacing expert inspection but grounding claims.

---

## 2. Formative vs summative timing

- **Formative** — runs continuously during design—cheap iterations, frequent fixes.

- **Summative** — judges near-final or shipped product against benchmarks—often contractual or certification oriented.

Same questionnaire instrument might serve formative discovery (open-ended frustration probes) or summative benchmarking (standardized satisfaction scales).

---

## 3. Data types

### Subjective vs objective

- **Subjective** — preference, trust, perceived workload—gathered via Likert items, interviews.

- **Objective** — timestamps, click counts, error tallies, physiological sensors—logged or scored from recordings.

### Qualitative vs quantitative

- **Qualitative** — themes from think-aloud transcripts.

- **Quantitative** — mean task time $\bar{t}$, success rates $p$, Likert averages.

Mixed methods combine—for example counts (**quantitative**) plus quotes explaining **why** (**qualitative**).

---

## 4. Questionnaires

**Economics:** Expensive to **design**, cheap to **deploy** at scale once validated.

**Modes:** Oral (follow-ups possible; costly to administer) vs written / web (scalable).

### Closed formats

Restrict responses—multiple choice, semantic differential scales.

### Likert scales

Typically **5**, **7**, or **9** ordered labels (often symmetric agree/disagree). Odd counts preserve a **neutral** midpoint.

Example sentence stem on slides: agreement about agent helpfulness on **1–7** anchors—shows spacing of numeric labels.

### Design pitfalls

- **Leading** wording (“Don’t you love…”).
- **Prestige bias** — respondents answer to impress researcher.
- **Embarrassment** — sensitive items skipped.
- **Hypotheticals** — users poorly predict future behavior.
- **Halo effect** — strong impression on dimension A bleeds into unrelated ratings.

### Open-ended items

Capture unexpected insights (“Suggest improvements”)—harder to score statistically but invaluable early.

### Deployment recipe

Team critique draft → **pilot** on handful of users → revise wording → launch—mirrors iterative UI philosophy.

---

## 5. Ethics

People should know they evaluate **software**, not personal worth—reduces anxiety that skews motor performance.

Allow withdrawal without penalty; anonymize stores when promised.

**Attribution theory** note on slides—people explain success/failure differently; debrief neutrally.

---

## 6. Observation techniques

### Direct vs indirect

**Direct** same-room observation enables clarification questions but risks **Hawthorne-like** awareness.

**Indirect** video lowers intrusion but increases coding cost.

### Lab vs field

**Lab** controls tasks and devices—good for comparative experiments.

**Field** preserves ecological validity—confounds multiply.

### Think-aloud

Users verbalize thoughts—reveals **mental models** and misconception mistakes.

Downsides: awkwardness; may slow experts; changes timing estimates—pair objective logs.

### Alternatives

**Co-discovery** pairs reduce awkwardness.

**Retrospective** commentary after session avoids disrupting experts but risks memory loss.

### Capture modalities

Paper logs; audio; multi-camera video; **instrumentation logs**—dense but may need aggregation because raw keystrokes overflow analysts.

---

## 7. Usability specifications

Define quantitative targets early—**maximum** acceptable task time, **minimum** success rate—mirrors engineering requirements style.

---

## 8. Experimental design

### Between-subjects

Each participant experiences **exactly one** treatment level.

**Pros:** avoids cross-condition learning contamination.

**Cons:** higher participant count to equalize individual differences—random assignment matters.

**Worked banking-app narrative on slides:** Group A vs B complete identical benchmark tasks; compare completion times and satisfaction surveys.

### Within-subjects

Same participant performs **all** conditions—powerful because subjects serve as their own control.

**Must counterbalance order** (AB vs BA) to wash out practice and fatigue asymmetry—slides emphasize **randomized** presentation sequence.

**Risk:** learning effects—first exposure trains strategies benefiting later UI unless ordering rotated across participants.

### Variables vocabulary

- **Independent variable (IV)** — designer-controlled manipulation (layout theme, device class).

- **Dependent variable (DV)** — measured outcome (completion time $ T $, error count $ e $, SUS score).

---

## 9. Benchmark tasks

Concrete scenarios—for example calendar instruction **“Schedule Prof. Smith Thursday 3pm”**—ensure comparable trials across participants.

---

## 10. Usability attributes to measure

Initial vs long-term performance; learnability curves; retention of skill; adoption of advanced features; first impressions; longitudinal satisfaction—pick subset aligned to product lifecycle stage.

---

## 11. Instrument summary

Pair **benchmark tasks** with **questionnaires**—objective times plus subjective acceptance.

---

## 12. Tie-back to earlier curriculum

**Task analysis** defines benchmark scenarios; **heuristic evaluation** finds obvious defects cheaply; **experiments** quantify redesign deltas—often final exam essays chain them in order.
