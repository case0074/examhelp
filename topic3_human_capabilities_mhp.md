### Topic 3: Human capabilities & the Model Human Processor (`Lec01_Human_Capabilities.pdf`)

#### Goal

Design from **measured human abilities and limits**—perception, cognition, motor output, memory. Later lectures reuse these numbers: **Fitts’s law** expresses movement time as a linear function of index of difficulty (derived from distance $D$ and target width $W$), and **Hick’s law** scales choice reaction time with $\log_2$ of alternative count—both assume plausible perceptual-motor cycle scales compatible with the processor timings summarized here.

---

#### Senses (HCI-relevant)

##### Sight

- **Rods:** monochrome, sensitive, distributed across retina.
- **Cones:** trichromatic ($\sim$ red/green/blue sensitivities), concentrated in **fovea** (about $2^\circ$ central field—high acuity fixation).
- **Color blindness** reduces discriminability—never encode safety-critical states by hue alone without redundant cues.

##### Hearing

- **Pitch** maps to frequency; **loudness** to amplitude; **timbre** distinguishes sources.
- Audible band slides cite roughly **20 Hz–22 kHz** for young listeners—upper limit drops with age.
- Localization uses **interaural time difference** and **interaural intensity difference**; elevation ambiguity creates **cone of confusion**.

##### Touch

Pressure channels; intense stimuli (**pain**); warmth/cold—relevant for vibration alerts, haptics, wearable alarms.

---

#### Model Human Processor (Card, Moran, Newell)

Three loosely coupled processors with empirical cycle-time ranges:

| Processor | Nominal cycle | Slide range (typical bounds) |
|-----------|----------------|-------------------------------|
| Perceptual | $\sim 100\ \text{ms}$ | $50$–$200\ \text{ms}$ |
| Cognitive | $\sim 70\ \text{ms}$ | varies with effort |
| Motor | $\sim 70\ \text{ms}$ | device dependent |

**Serial vs parallel:** laboratory reaction tasks emphasize serial stimulus→response chains; real tasks combine **parallel preattentive recognition** (road signs while listening)—interfaces must not assume exclusive attention.

Variable cognitive rate: **demand** and **practice** shorten effective cognitive cycle times—ties to **power law of practice** when skills automatize.

---

#### Sensory stores

Pre-categorical sensory persistence:

- **Visual sensory store:** capacity quoted up to **$\sim 17$ letters** of text in nominal tables; decay near **$200\ \text{ms}$** though slides cite broad **$70$–$1000\ \text{ms}$** experimental ranges.

- **Auditory sensory store:** shorter iconic span expressed as letter-equivalents; decay near **$\sim 1500\ \text{ms}$** with wide variance (**$900$–$3500\ \text{ms}$**).

---

#### Working memory (STM)

- Capacity classic rule **$7 \pm 2$ chunks** (often bounded **$5$–$9$**).
- Decay on order of **$\sim 7\ \text{s}$** without rehearsal (large measured spread).
- Access from WM cited near **$\sim 70\ \text{ms}$** nominal.

Chunking example: phone digits **4048946328** vs grouped **404-894-6328** reduces effective load.

##### Intermediate memory label

Slides list **intermediate** memory storing **intermediate results** and **future plans**—exam items treat this as part of the working-memory story for multi-step tasks.

---

#### Long-term memory (LTM)

- Very large capacity; access slower—slides cite **$\sim 100\ \text{ms}$** order vs WM.
- **Low decay** relative to STM—so “high decay rate” is **not** characteristic of LTM on typical exams.
- **Episodic** vs **semantic** distinction guides tutorial design (stories vs reference facts).

Transfer STM→LTM via rehearsal, practice, contextual elaboration. Forgetting via decay + **interference**.

---

#### Recognize–act cycle

WM contents cue productions stored in LTM; actions update WM. Retrieval competition yields **interference** when similar chunks activate—explains mis-selection among neighboring commands.

---

#### Perceptual fusion & frame rate

Two stimuli separated less than about one perceptual cycle **fuse**—supports animation frame-rate guidance: need frame period $<$ perceptual processor cycle → rule-of-thumb **$>\!10\ \text{fps}$** cited from $1 / T_p$ with $T_p \approx 100\ \text{ms}$.

---

#### Predictive modeling outputs

Human-performance models estimate:

- time to execute skilled tasks,
- time to learn,
- error likelihood,
- recovery latency after errors.

These motivate later **GOMS/KLM** timing tables.

---

#### Physical ergonomics & pointing

Alternative keyboards, trackpads, **TrackPoint**, accessible layouts change **motor noise** and effective target width $W$—when comparing two hardware setups, **movement time** predictions change because Fitts index $\mathrm{ID}=\log_2(D/W+1)$ grows when $W$ shrinks or $D$ grows—i.e., cramped controls force slower, more error-prone acquisition even before cognitive factors.
