### Topic 4: Task analysis (`Lec02-TaskAnalysis.pdf`)

#### What task analysis is

Learning how people perform real work by studying them **in context**, then describing **goals**, **tasks**, and **subtasks** precisely enough to drive design.

#### Two-phase view (`Lec02`)

1. **Gather** data about what users must accomplish and under what conditions.  
2. **Represent** that knowledge for designers (outlines, diagrams, models).

---

#### Information to gather

- **Users** — roles, skills, constraints.  
- **Environment** — where work happens (noise, mobility, interruptions).  
- **Major goals** — what defines success.  
- **Preferences and prerequisites** — tools, paperwork, ritual steps before work begins.  
- **Tasks and subtasks** — physical actions, **cognitive** steps, **communication** with others.  
- **Conditions** — time pressure, interruptions, regulations.  
- **Outcomes** — artifacts produced; failure modes.

Broad methods listed on slides: observe existing systems; derive **requirements**; use **HTA**, **knowledge-based analysis**, **entity–relationship** views.

---

#### Data gathering techniques

1. **Observation** — often from a distance; video; detailed notes then abstract into subtasks.  
2. **Interviews** — structured (efficient, needs training), unstructured (flexible), **semi-structured** (common balance).  
3. **Ethnography** — deep contextual inquiry; “live among” users; sociological/anthropological roots.  

*(Slides note techniques 1–3 differ in how “plugged in” the researcher is—tradeoffs apply.)*

Also commonly combined:

4. **Surveys & questionnaires** — subjective answers in quantitative form (**Likert** common).  
   - Design tips: **exploratory** vs **confirmatory** intent; **open vs categorical**; **“If you ask it, use it.”**  
5. **Focus groups & expert debriefing** — typically **3–10** people; manage dominance; capture preferences/views (**not** timed performance).  
6. **Competitive product review** — borrow patterns; note success drivers—but **successful ≠ necessarily usable**.  
7. **Documentation mining** — manuals, standards, histories, best-practice docs.  
8. **Data logging** — keystrokes, clicks, timings, transactions, location traces.

---

#### Semi-structured interview prompts (examples from slides)

How / why / what / who / what happens after / consequence of **not** doing X — template surfaces dependencies designers forget.

---

#### Representation techniques

1. **Task outlines** — hierarchical numbered steps.  
2. **Narratives** — prose; weak for branching/parallelism alone.  
3. **Hierarchies & networks** — **HTA** (goals, operations, **plans**); **entity–relationship** style diagrams (objects, actors, relationships).  
4. **Flowcharts** — sequence, branches, parallelism.  
5. **Knowledge-based analysis / card sorting** — taxonomy of domain objects and actions (often expert-assisted).

---

#### Task conformance (preview tied to robustness)

- **Task coverage** — can the system perform all needed tasks?  
- **Task adequacy** — can the **user** accomplish real-world tasks with it? Does it match **actual** work?

*(**Robustness** elaborates observability, recoverability, responsiveness—conceptually the same “does the system actually cover real tasks?” question—walked principle-by-principle in the cognitive lecture (`Lec03`) summarized later in this repo.)*

---

#### Recognize–act cycle (cognitive linkage on slides)

Working-memory contents trigger actions linked in long-term memory; actions update WM—helps explain **errors** and **expertise** transitions.

---

#### Interface guideline themes (`Lec02` bridge slides)

Categories called out for applying analysis results: **navigating** the interface; **organizing** the display; capturing **attention**; choosing **interaction style** by skill level; facilitating **data entry**.

---

#### Evaluation methods named early (`Lec02` agenda slide)

Later lectures unpack each method: **heuristic evaluation** scores cheap expert inspections against Nielsen rules; **discount usability tests** run handfuls of real users on benchmark tasks; **cognitive walkthrough** walks novice hypotheses step-by-step; predictive models estimate expert seconds via operator sums—the evaluation lecture develops logistics (questionnaires, consent, between-subjects designs) behind those names.
