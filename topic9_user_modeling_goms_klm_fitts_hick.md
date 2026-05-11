### Topic 9: User modeling, laws, GOMS, and KLM (`Lec07-01-Models.pdf`, `Lec07-02-Models.pdf`)

This material builds on the **Model Human Processor** idea from earlier lectures—your brain has perceptual, cognitive, and motor loops with measurable timings—which is why laws like Fitts and models like KLM can predict interaction time. **Menu versus command-line tradeoffs** (covered under dialogue design in the midterm notes) become quantitative here: Hick’s law explains why breadth hurts one-shot menus, and Fitts explains touch-target sizing.

---

## 1. What user modeling is

**User modeling** means building an explicit representation of a user’s **knowledge, preferences, goals, context**, and behavior so that:

- Designers can **predict** interaction time and errors before prototypes ship.
- Systems can **adapt** (personalization, accessibility, adaptive help).

Slides list motivators: better **usability**, **personalization** (e.g., recommendations), **accessibility**, and **optimized task performance** with lower cognitive and motor friction.

Two families of models:

1. **Stimulus–response laws** — describe motor decisions and practice: **power law of practice**, **Hick’s law**, **Fitts’s law**.
2. **Cognitive sequence models** — describe structured expert tasks: **GOMS**, **Keystroke-Level Model (KLM)**.

---

## 2. Power law of practice

**Statement:** Repeated practice speeds performance; the curve is **logarithmic**—the **first** repetitions yield the largest gains, then improvements taper.

### Formula (course slide)

$$T_n = T_1 \, n^{-a}$$

- $T_n$ — time to complete the task on repetition number $n$.
- $T_1$ — time on the **first** trial.
- $n$ — trial index ($n \geq 1$).
- $a$ — **learning-rate exponent**, treated as a positive constant in this form so that raising $n$ **decreases** $T_n$. Slides quote typical $a$ roughly **0.2–0.6**, with **~0.4** as a common ballpark.

**Intuition:** Skill acquisition for **stimulus–response** tasks—typing, mouse pointing to predictable stimuli, button pushes—follows this curve. It does **not** replace teaching **declarative** facts; it describes **automaticity** of procedures.

**Design use:** Measure $T_1$ in a pilot; choose target completion time for “acceptable expert”; **solve for $n$** or compare alternative trainings/UIs that shift the curve downward.

**Slide caveat:** A toy example on the deck mixes narrative (“time decreases by 5 seconds per iteration”) with the power law—on exams, use the **structured relationship** between $T_n$, $T_1$, and $n$, not ad-hoc subtraction.

---

## 3. Hick’s law

**Statement:** Decision time grows with the **number of equally likely alternatives** the user must discriminate among.

### Formula

$$\mathrm{RT} = a + b \log_2(n)$$

- $\mathrm{RT}$ — reaction / decision time.
- $n$ — number of **choices** at a decision point.
- $a$ — base time (perceptual + motor overhead not scaling with $\log n$).
- $b$ — incremental processing cost per **bit** of choice.

**Intuition:** Each doubling of alternatives adds a **constant** amount of time if choices are equally discriminable—information-theoretic view of menu depth versus breadth.

**Design moves**

- Replace one flat list of **64** items with **hierarchical** menus (e.g., **8×8**): same leaf count but **two** decisions of ~8 options each instead of one decision of 64—Hick cost applies **per stage**.
- Keep **5–7** visible choices per screen where possible; use **categories**, **progressive disclosure** in forms, **defaults** that reduce effective $n$.
- **Google search home page** used as minimal-choice contrast to cluttered nav bars.

**Connection to Gestalt:** Grouping related controls (**proximity**) reduces perceived unrelated alternatives—psychologically lowering effective clutter even though Hick’s formula counts discrete targets.

---

## 4. Fitts’s law

**Statement:** Time to acquire a target grows with **distance** to the target and shrinks with target **width** (size along the approach axis).

### Index of difficulty (Shannon formulation on slides)

$$\mathrm{ID} = \log_2\left(\frac{D}{W} + 1\right) \quad \text{(bits)}$$

- $D$ — distance from cursor (or finger home) to target **center** (or effective start point).
- $W$ — target **width** along movement direction (tolerance).

### Movement time

$$\mathrm{MT} = k_1 + k_2 \cdot \mathrm{ID} = k_1 + k_2 \, \log_2\left(\frac{D}{W} + 1\right)$$

- $k_1$, $k_2$ — **empirical** constants fitted per **device** (mouse, trackpad, touch) and population.

**Intuition:** Hard moves are **far + small**; easy moves are **near + big**. Bits of difficulty map linearly to time.

**2D targets:** Rectangular buttons—effective width may depend on **approach angle**; slides flag that direction matters for non-square widgets.

**Design checklist**

- Enlarge **touch** targets (mobile); respect **thumb zones**.
- Cluster related actions to reduce **average $D$** between frequent sequences.
- Scrollbar arrows: placing controls consistently reduces repeated long moves.
- **Prime pixel / magic pixel** language on slides—position frequent controls near cursor rest or screen corners that minimize average distance.

---

## 5. GOMS (Goals, Operators, Methods, Selection rules)

**Purpose:** Predict **expert** performance on tasks whose **operator sequence is known**.

### Components

| Piece | Meaning |
|--------|---------|
| **Goals** | Outcomes users intend (possibly hierarchical). |
| **Operators** | Lowest-level actions the interface allows—click, keypress, drag segment, short **read** of a stable chunk of UI. |
| **Methods** | Fixed sequences of operators that accomplish a goal or subgoal. |
| **Selection rules** | When multiple methods exist (cut via menu vs **Ctrl+X**), rules describe **when** each applies (preference, training, discoverability). |

### Procedure

1. Decompose top-level goal into **subgoals** (e.g., move sentence → select, cut, navigate, paste).
2. Attach **methods** per subgoal.
3. Walk operators left-to-right; assign durations (often via **KLM** tables).
4. Sum to estimate total expert time.

### Assumptions and limits

- Best when users are **skilled** and task structure is **stable**.
- Weak for **exploratory** search (“where is that feature?”) or **novices** still hunting methods—GOMS models **execution** of known procedures, not problem solving.

**Slide example:** Moving a sentence—select via drag vs keyboard; cut via menu vs shortcut—selection rules pick the faster habitual path for an expert.

---

## 6. Keystroke-Level Model (KLM)

**Relation to GOMS:** KLM is the **operator-timing layer**—Card, Moran, Newell (*The Psychology of Human–Computer Interaction*, 1983). It assumes **skilled** users doing **routine** tasks so timings stabilize.

### Operators (examples from slides)

Letters vary slightly by source; course examples include:

- **K** — keystroke-level input.
- **P** — point with mouse to a target (Fitts governs difficulty inside $P$).
- **H** — **home** hands between keyboard and mouse.
- **M** — **mental preparation** before a chunk of actions (rules insert $M$ at boundaries).
- **B** — button press (course bold example).
- **D** — drawing strokes where relevant.

Each symbol has a **fixed** expected duration from empirical tables tied to the **Model Human Processor** cycle times.

### Worked comparison (slides)

**Bold a word — keyboard path**

- $M$ prepare (~1.35 s in slide numbers)
- $K$ select with Shift+arrows (~0.8 s)
- $K$ Ctrl+B (~0.2 s)  
→ Total ~**2.35 s**

**Bold — mouse toolbar path**

- $M$ prepare (~1.35 s)
- $K$ click-drag select (~1.1 s)
- $P$ move to toolbar (~1.1 s)
- $B$ click Bold (~0.1 s)  
→ Total ~**3.65 s**

**Takeaway:** Shortcuts win for experts because they eliminate long **$P$** moves—exactly what **Fitts** predicts is expensive.

### Why KLM matters (slides)

- **Predict** interface efficiency.
- **Optimize** by removing operators or shortening **$P$** segments.
- **Justify** shortcut investment for frequent tasks.
- **Locate** slow interactions before usability testing.

---

## 7. User profiles and design implications (`Lec07-02`)

### Attributes

Attitude, motivation, reading level, typing skill, education, **system** vs **task** experience, computer literacy, frequency of use, training, color blindness, handedness, gender (among others)—slides stress profiling **before** choosing dialog style.

### Novice → intermediate → expert

Interfaces should shift **density of prompting**, **abbreviation tolerance**, and **error forgiveness** as expertise grows—ties to **power law** (speed) and **GOMS** (valid only when expert methods exist).

### Motivation matrix (slide)

| Motivation | Example stance | Design emphasis |
|-------------|----------------|-----------------|
| Low + discretionary | Casual consumer app | **Ease of learning** |
| Low + mandatory | Unwanted enterprise task | **Control**, robustness |
| High + fear | Safety-critical | **Robustness**, clarity |
| High + interest | Hobby power user | **Power** + usability balance |

### Knowledge vs task-system complexity

Low/low → heavy prompts; high/high → terse expert commands; mismatched pairs → **semantic help** vs **syntactic prompting** mixes—same conceptual distinction as **menus vs CLI**, now tied to user modeling.

### Frequency and mandatory use

- **High frequency** → optimize **ease of continued use** (Fitts, shortcuts).
- **Low frequency** → optimize **ease of learning and remembering** (recognition, defaults).

### Modeling pitfalls (slides)

1. **Terminology** — “frequent expert” vs “infrequent novice” is fuzzy; same UI may need adaptive modes.
2. **Grain of analysis** — coffee-making can be 7, 20, or 50 operators—predictions scale with decomposition depth.
3. Models **omit desires**—they predict performance, not whether users **want** the task.
4. Full GOMS/KLM passes are **labor-intensive**.

---

## 8. Exam-style prompts

- Derive qualitatively whether splitting a **64-item** menu helps **Hick** cost.
- Given $D$ and $W$, argue whether **Fitts** ID rises or falls after a redesign.
- Enumerate **GOMS** components for a dialog and explain why **novices** invalidate pure GOMS timing.
- Sum a **KLM** trace for two competing flows and interpret which wins for **experts**.
