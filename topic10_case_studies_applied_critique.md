### Topic 10: Case studies as HCI reasoning drills (`Lec08-Case Studies.pdf`)

Case studies translate abstract heuristics into **argument structures** you can reuse on exams: **observe friction → classify mechanism (perception / cognition / motor / trust) → cite principle → propose measurable redesign**. They reinforce themes from **dialogue design** (automating formerly clerk-mediated flows shifts **error responsibility** to users) and preview **AI-mediated interfaces** assigned later (**case study 2**): recommendation engines inherit **transparency**, **control**, and **fairness** concerns analogous to EV routing trust issues below.

---

## 1. Self-checkout retail

### Motivations

- **Labor cost reduction** — fewer staffed lanes.
- **Speed / convenience** perception—especially short baskets.

### Difference from traditional lanes

- Customer performs portions of **cashier cognitive work** (scanning, lookup codes).
- **Automation boundary** moves—more **interaction** burden on shopper.
- **Error handling** liability shifts—ambiguous scans frustrate users without expert clerks.

### Chronic UX failures (slides)

- Instructions unclear or **sequence unintuitive** (**progressive disclosure** failure).
- **Tiny typography**—hurts aging shoppers—perceptual error risk.
- Slow scanners / POS lag—violates **response-time** expectations; invites duplicate taps (**motor slips**).
- **Recovery loops** opaque (“unexpected item” loops)—high **gulf of evaluation**.

### Remediation themes

- Larger touch targets and legible type—reduces **Fitts** index of difficulty $\mathrm{ID}=\log_2(D/W+1)$ for critical controls.

- Color-coded states (**green success**) — reinforces evaluation fast (**parallel redundancy** with text).

- Predictive assist (**Pick → Scan → Bag → Go**) — chunked workflow lowers cognitive branch factor (**Hick**).

---

## 2. Electric-vehicle navigation

### Structural differences vs ICE vehicles

- Manage **battery charge state**, not liquid fuel volume alone—psychological range anxiety.

- **Station discovery** replaces fuel pumps—staleness & occupancy matter.

- Routing trades **time vs energy** vs elevation (**terrain**) nuances.

### Failure modes

- **Information overload**—range arcs + maps + lists simultaneously—violates progressive disclosure.

- **Prediction inaccuracy**—model mismatch erodes **trust** faster than aesthetic flaws.

- **Stale charger database**—classic trust cascade—mirrors documentation accuracy requirement.

- Suboptimal routing algorithms—objective metrics degrade without UI polish saving them.

### Improvements

- **Predictive routing** integrating terrain + traffic + habits—systems-level fix reducing cognitive monitoring burden.

- **Color-coded risk bands** for remaining charge vs distance—pairs urgency perception.

- **Crowdsourced live charger info**—wait times / offline stalls—community augmented sensing.

- **Adaptive UI** simplifying motion-heavy layouts while parked vs driving—mode-awareness counters overload (**mode error** prevention).

---

## 3. Television remote controls

### Typical ergonomic failures

- Button **sprawl**—excessive choices raise Hick decision latency and physical search time (Fitts path across face).

- **Inconsistent** placement across product generations—kills **consistency** heuristic + learned motor programs.

- **Junk features**—rarely used keys dominate—signal-to-noise problem.

- Ergonomics—cramped shapes cause **motor** strain.

### Improvements

- **Standardize** control locations across models while **pruning** features to essentials.

- **Tactile landmarks** for frequent keys—reduces **description errors** in dark rooms.

- **Voice** search / control—offloads visual hunt when NLU reliable—trade privacy & noise constraints from voice lecture.

---

## 4. ATM iteration narrative

Slides trace evolution from mechanical keypad emphasis toward richer touch feedback, clearer tone messages, improved typography and color for comprehension, **security** affordances mitigating skimming—shows **iterative** convergence toward clarity + trust similar to summative evaluation loops.

---

## 5. Mapping cases to exam essays

For each domain produce:

1. **Stakeholder goals** (throughput, safety, delight).
2. **Observable breakdown** (where users stall / err).
3. **Mechanism** (which human limit—memory, attention, motor precision).
4. **Principle** (Nielsen #, Shneiderman bucket, measurable goal).
5. **Metric** (time-to-recover, task success %, SUS delta).

---

## 6. Bridge to AI case study themes

Course **Case Study 2** asks how chatbots / voice assistants / recommenders embody learnability, efficiency, memorability, error prevention, accessibility—reuse argument scaffold above but add **algorithmic transparency**, **feedback when models uncertain**, **bias mitigation**, aligning with trust patterns from EV navigation case.
