### Topic 13: Data visualization (`Lec11- Vizualization.pdf`)

Visualization turns **tables of numbers** into **external cognition**—structured visual artifacts that augment memory and pattern recognition. That connects straight back to **human perception**: position and length judgments engage early vision; hue discrimination is categorical and limited—so bad encoding causes misread charts exactly like bad icons cause perceptual errors.

---

## 1. Definitions

**Visualization** — transforming abstract data into **interactive graphical** representations for **exploration**, **confirmation**, or **presentation**.

Quotes used on slides:

- Hamming: purpose of computing is **insight**, not numbers alone.
- Card on **external cognition**—offloading reasoning to visual artifacts.

---

## 2. Why visualize

- Statistics alone may hide structure—**Anscombe’s quartet**: four datasets sharing nearly identical summary stats ($\bar{x}$, $\bar{y}$, variance, correlation, regression line) yet radically different **scatterplot** shapes—proof that **plots reveal** what moments conceal.

- Large datasets exceed working-memory span—chunking into marks leverages **preattentive** processing.

- Supports **communication**, **storytelling**, **hypothesis generation**, **monitoring**.

Purposes split:

- **Presentation** — known story.
- **Open exploration** — ill-defined question.
- **Confirmation** — test hypothesis visually.

---

## 3. Shneiderman mantra

**Overview first, zoom and filter, details-on-demand.**

Implement as coordinated views: summary dashboard → drill-down → raw row inspector—mirrors window-management ideas (overview+detail) from Advanced UX.

---

## 4. Marks and channels

**Marks** — graphical primitives representing tuples (points, bars, lines).

**Channels** — visual variables carrying data attributes—**position**, **length**, **area**, **color hue**, **value** (luminance), **orientation**, etc.

### Position

Strongest quantitative channel on Cartesian plots—watch **overplotting** clutter.

### Length & size

Bars encode magnitude along one axis; **bubble** area encodes second dimension—area perception is less precise than length—use judiciously.

### Value / luminance / saturation

Works for **ordered** magnitude when few distinguishable steps—human discrimination of grayscale steps is limited—pair with **length** when precision matters.

### Color hue

Excellent for **categorical** identity (~**7–10** discriminable classes rule-of-thumb on slides).

**Poor alone for continuous magnitude**—rainbow maps distort perceived ordering—use sequential colormaps with luminance ramp instead.

---

## 5. Integrity pitfalls

- **Inverted axes** flipping intuitive direction—“when up is down”—produces conclusions opposite intent despite polished styling.

- **Cherry-picked axis ranges** exaggerate or flatten trends.

- **Dual axes** can imply bogus correlations.

---

## 6. HCI / data science pipeline role

Slides adapt pipeline from O’Neil & Schutt:

Raw world → collection → cleaning → exploratory analysis → modeling / ML → **communication via visualization** → decisions → shipped product.

Visualization is where humans **sanity-check** automation—ties to AI accountability themes from **case studies**.

---

## 7. Visual information seeking mantra applications

- Linked brushing—select subset in histogram highlights scatter points.

- Dynamic queries filter datasets without syntax.

- **Semantic zoom**—labels appear only when scale permits readability—mirrors 3D navigation guidelines.

---

## 8. Typology of datasets → idioms

| Structure | Example idioms |
|-----------|----------------|
| 1D distribution | Histogram, strip plot, word cloud (qualitative caution) |
| 2D spatial | Scatterplot, choropleth map, cartogram |
| Temporal | Line chart, horizon chart |
| Hierarchy | Treemap, sunburst, node–link tree |
| Network | Force layout, adjacency matrix |
| 3D volume | Medical imaging (VTK-class pipelines) |

Pick idioms matching **task**: compare absolute values → aligned bars; compare correlation → scatter.

---

## 9. Coordinated views & provenance

Graphical history / comic-strip thumbnails (Heer reference on slides) preserve **analysis provenance**—users revisit prior chart states—reduces gulf of evaluation when exploring.

---

## 10. Exam reasoning templates

- Justify **scatterplot** vs **bar chart** using channel precision.

- Explain Anscombe: identical $(\bar{x}, \bar{y}, r)$ yet different stories—must plot.

- Choose **hue** vs **value** encoding based on categorical vs ordered variable.

---

## 11. Connection to modeling laws

Dense clickable regions relate to **Fitts**: small legend swatches raise $\mathrm{ID}$ for interaction—design larger hit targets for filters.

Many categorical legend items raise effective **Hick** cost—cluster or search.
