### Topic 1: Introduction to HCI (`Intro_HCI.pdf`)

#### Definition

- **HCI** is what happens when a **human** and a **computer** work together to perform a **task** (writing, budgeting, designing slides, gaming, etc.).
- Scope includes joint performance of tasks—not only graphics but cognition, errors, and fit to real work.

#### Why it matters

- Computing is pervasive; **ease of use**, **safety**, and **effectiveness** strongly influence whether products succeed.

---

#### Goals of HCI (Shneiderman & Plaisant)

Allow users to carry out tasks:

- **Safely**
- **Effectively**
- **Efficiently**
- **Enjoyably** (sometimes phrased as subjective satisfaction)

---

#### Goals of system engineering (slide synthesis)

Slide treats **usability** as tied to measurable UI goals, alongside engineering constraints:

- **Functionality** — tasks and subtasks the system must support  
- **Reliability** — maintaining trust through dependable behavior  
- **Standardization, integration, consistency, portability**  
- **Schedules and budgets** — human-factors work can reduce downstream cost  
- **Usability** — operationalized via the **five measurable goals** below  

*(Exam MCQs often probe “interpretability” vs engineering goals—interpretability aligns more with HCI communication than classic system-engineering bullet lists.)*

---

#### Five measurable goals of UI design (usability)

1. **Ease of learning** (learnability)  
2. **High speed of user task performance** (efficiency / effectiveness in timing)  
3. **Low user error rate** (error prevention and recovery)  
4. **Subjective user satisfaction**  
5. **User retention over time** (memorability / long-term use)

---

#### Interests in human factors vary by domain (`Intro_HCI`)

- **Life-critical** (ATC, emergency, utilities): very high **reliability**, low tolerance for error; training may be long; satisfaction sometimes secondary.  
- **Industrial / commercial** (banking, reservations): **cost** vs reliability tradeoffs; errors weighed economically.  
- **Office / home / entertainment**: discretionary use—**ease of learning**, **low errors**, **satisfaction** matter intensely; novice-to-expert range.  
- **Exploratory / collaborative / web**: domain experts with uneven computer skill—**direct manipulation** of familiar objects often fits best; harder to design and evaluate.

---

#### Accommodating humans (`Intro_HCI`)

Design must account for variation in **physical** abilities, workplaces, **cognitive and perceptual** limits, **personality**, **culture**, users with **disabilities**, **older adults**, and diverse motivations.

---

#### Improving interfaces (`Intro_HCI`)

1. Change the attitude that UIs can be “slapped on” at the end.  
2. Draw on the growing **body of knowledge** for human–computer interfaces.  
3. Integrate **UI methods** into mainstream **software development** processes.

#### Know the user

Consider **physical** and **cognitive** abilities, **personality**, **skills**, **culture**, **motivation**, and **special needs**.

---

#### Three crucial errors in interface design

1. Assume **all users are alike**.  
2. Assume **all users are like the designer**.  
3. (**Third error**) **Have the user design it**—users know the **problem** and current tools well but usually lack **design** training.

---

#### UI design / development process (`Intro_HCI` slide)

Typical loop:

1. **Analyze** users’ goals  
2. **Create** design alternatives  
3. **Analyze** designs  
4. **Implement** prototype  
5. **Test**  
6. **Refine**  

*(Exam T/F sometimes collapses “test” into “refine”; know both the expanded cycle and shorthand versions.)*

#### Things we can measure

Time to learn; speed of performance; error rates; retention over time; subjective satisfaction.

---

#### Key HCI principle buckets (Shneiderman)

These names are unpacked operationally in the cognitive lecture (`Lec03`): for example **predictability** asks whether legal actions are visible before acting (menus vs blank shells), while **recoverability** pairs with undo stacks—names alone are insufficient for essays; use those expanded definitions when writing critiques.

- **Learnability:** predictability, synthesizability, familiarity, generalizability, consistency  
- **Flexibility:** dialog initiative, multithreading, task migratability, substitutivity, customizability  
- **Robustness:** observability, recoverability, responsiveness, task conformance  
