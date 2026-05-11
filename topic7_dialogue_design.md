### Topic 7: Dialogue design (`Lec05-1Dialog.pdf`, `Lec05_2Dialog.pdf`, `Lec06-01-Voice Assistant.pdf`, `Lec06-02-Device.pdf`)

Major **dialog styles** in course taxonomy:

1. Command languages  
2. **WIMP** (windows, icons, menus, pointers)  
3. **Direct manipulation**  
4. **Speech / natural language**  
5. **Devices** as mediators of input/output  

*(Slides also reference gesture, pen, multi-touch, VR—often folded under DM or device modality.)*

---

## 1. Command language (CL)

**Nature:** User recalls and types **commands** (MS-DOS shell, UNIX). Heavy **recall** load; little visible affordance.

**Properties:** User initiates operations on a **current data collection**; often **single-threaded** control; separate display region for results.

**Why experts like it:** Speed, conciseness, **pipes/flags**, **scripts/macros**, extensibility, sometimes easier implementation.

**Dangers:** Power without guardrails—classic **`rm -r *`** style catastrophes.

**Design goals**

- **Consistency** of syntax and ordering (slides discuss **SVO** habits vs typical **verb–object** CLI patterns).  
- **Good naming** and **abbreviation strategy** (truncation, vowel-drop, consistent fallback rules; avoid abbreviations in **system output**).  
- Keep **terminology** symmetric where helpful (forward/back, next/prev).  
- Balance **specific vs generic** command names.

---

## 2. WIMP — menus, buttons, forms

**Core advantage:** **Recognition** beats recall—menus list legal actions.

**Menu variants:** pull-down, pop-up, **pie** menus, hierarchical trees, **radio** clusters.

**Organization**

- **Group** logically similar items; ensure categories **non-overlapping** (avoid duplicate paths to “almost same” choice—travel site confusion example).  
- **Coverage:** include needed actions without contradictory duplicates.

**Presentation sequence**

- Prefer **natural** order when it exists (meal times, geographic hierarchy).  
- Otherwise consider **frequency**, **importance**, **conventional** orders, **alphabetical**, categorical bundles.  
- **Do not reorder dynamically** once users learn positions—breaks muscle memory.

**User studies (slide takeaway):** novices often prefer **alphabetical** ordering in experiments; **experts** favor **categories**—design for your dominant audience or offer personalization.

**Forms:** clear labels, formats, defaults—support recognition and error prevention.

---

## 3. Direct manipulation (DM)

**Hallmarks (Schneiderman / slides):**

- Continuous visibility of **objects** and **actions**.  
- Rapid **incremental** operations with immediate feedback.  
- **Reversible** actions (undo encourages exploration).  
- **Syntactic correctness**—every gesture maps to a legal operation (no mysterious parse errors).  
- Often replaces CL syntax by acting **on the object** itself.

**Examples:** **WYSIWYG** editors; CAD; desktop metaphor; many games.

**Advantages:** easier learning; WYSIWYG; exploits spatial cues; **provides context & instant visual feedback** (common exam T/F); emotionally reassuring undo.

**Limits:** consumes **screen space**; visual vocab must be learned; mice/touch can be slower than keyboard for experts; weak at **global refactor** tasks (“change every italic to bold”); representations can mislead; layouts may push key info off-screen.

**DM syntax note:** Many DM grammars feel **postfix**—select object, then verb (**object-first**).

**Locality:** DM works best when related edits cluster spatially (sentence words, spreadsheet columns)—low locality ⇒ weaker DM fit.

#### Gulfs (Hutchins, Hollan, Norman)

- **Gulf of execution** — gap between **user goals** and **actions the system affords** (“Can I do what I intend?”).  
- **Gulf of evaluation** — effort to **interpret feedback** and decide if goals are met (“Do I know how it turned out?”).

#### Types of directness

- **Semantic directness** — can user express intent concisely with available commands?  
- **Articulatory directness** — does physical/form match expectations (**clear**, culturally familiar gestures)?

#### Engagement

Sense of manipulating real objects; promoted by **small gulfs**, unobtrusive chrome, responsive feedback.

#### Translational “distance” metaphor

Interfaces vary from **weak** (early gamepads) → **medium** (touch) → **strong** (data glove, tangible UIs) → **immersive** (VR).

---

## 4. Three-dimensional, augmented, virtual reality, telepresence (`Lec05-1`)

**3D fits** medical modeling, product design, scientific viz where depth matters; otherwise **2D** may simplify interaction.

**Effective 3D guidelines (samples):** careful occlusion/shadow/perspective; minimize navigation steps; keep text readable; reduce clutter/reflections; provide **overviews**; **semantic zoom**; coordinated views; landmarks; filters/dynamic queries.

**Teleoperation:** inherits DM mental model but adds **delay**, **incomplete feedback**, **multiple feedback channels**, interference—critical for remote robotics / medicine.

**AR vs VR:** VR replaces environment; **AR** overlays information on real world for **situational awareness**.

---

## 5. Speech and natural language (`Lec06-01`)

#### Applications

Store/replay guides; dictation; captioning; phone transactions; mobile assistants; hands-free use; accessibility; translation; alerts; **speaker identification**.

#### Pipeline concepts

- **Speech recognition** — identify **words** (wake words; continuous dictation).  
- **Speaker recognition / verification** — who is speaking (**voice print**); security phrases in banking.  
- **Natural language understanding (NLU)** — extract **meaning** from words (typed or spoken)—hard AI problem.

#### Linguistic factors

**Syntactic** (grammar / POS tagging); **prosodic** (stress, pitch, timing—changes meaning); **pragmatic** (context: time, place, situation); **semantic** (polysemy, opposites).

#### Pros / cons

**Pros:** easy to learn conceptually; hands-free; little screen chrome when it works.

**Cons:** imperfect recognition; domain vocabulary; **no menu prompt** listing options; invisible feature growth; cost; privacy; noisy environments; social acceptability.

#### When speech helps (slide list)

Hands/eyes busy; mobility; harsh environments; constrained vocabulary domains; literacy limits; certain accessibility needs.

#### Obstacles

Noise/mics; must memorize commands; accents; socially inappropriate contexts; slow error correction; high cognitive load vs typing; math/programming generally poor without customization.

#### Speech production issues

TTS slower than skimming visual UI; ephemeral audio; privacy; hard to **scan** speech logs.

#### Speech production methods

1. **Formant** synthesis — algorithmic.  
2. **Concatenated** synthesis — stitched micro-recordings.  
3. **Canned** speech — fixed clips.

Use cases: alerts, tours, accessibility, IVR.

#### Recognition error types (`Lec06-01`)

**Substitution**, **rejection**, **insertion**, **deletion** — design dialogs and confirmation accordingly.

#### Voice UI design checklist

**Initiation**; **discoverability** (“what can I say?”); handle **misrecognition**; map utterances to **actions**; structured **feedback** and clarification prompts.

#### Human language technology (HLT)

NLU stacks power chatbots, QA (e.g., statistical models, large corpora), information extraction, translation—ties to **Case Study 2** themes (AI + HCI).

---

## 6. Devices and displays (`Lec06-02`)

**Role:** Physical channels for input/output—choices constrain layout (**Fitts**, thumb reach), ergonomics, and accessibility.

#### Pointing task taxonomy

**Select**; **position**; **orient**; **path**; **quantify**; **gesture**; **text** entry/manipulation.

#### Input hardware examples

Keyboards (including specialized accessible keyboards), mice, trackpads, **TrackPoint**, touchscreens, stylus, **Leap**-class gestural sensors, game controllers.

#### Display characteristics

Diagonal size/depth; **resolution**; color depth and accuracy; **luminance/contrast/glare**; power; **refresh** for motion; cost; reliability.

**Examples:** **E-Ink** e-readers (sunlight, power only on change); **tiled wall displays** (Reality Deck, Virginia Tech wall); **tabletop** shared vs **tablet** personal surfaces; smartwatches/fitness bands.

#### Trends

**Responsive design** across breakpoints; **deformable / shape-changing** displays for tactile physicalizations.

#### Activity framing

Same feature must adjust **usage**, **interaction**, and **presentation** across desktop vs large wall vs handheld constraints.

---

#### Quantitative laws & evaluation (later topics)

- **Hick’s law** states decision latency grows with $\log_2$ of alternative count—explains why sprawling menus or-filter chips slow experts down unless hierarchies chunk choices (full formulas and menu-depth examples live with user-modeling notes).

- **Fitts’s law** relates movement time linearly to $\log_2(D/W+1)$—why thumbreachable hotspots and large touch targets materially reduce acquisition time for the same tasks.

- Empirical **evaluation** (think-aloud usability sessions, controlled A/B tests) validates whether a multimodal design actually meets time/error targets—methods include formative observation and summative experiments detailed alongside questionnaires.
