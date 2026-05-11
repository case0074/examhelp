# HCI Full Review

Course study guides (Markdown) and an interactive exam web app built from those notes.

## Contents

- **`topic1_intro_hci.md` … `topic14_*.md`** — Topic-by-topic review notes.
- **`exam-app/`** — TypeScript + Vite app with true/false and multiple-choice questions, answer feedback, topic filter, shuffle, and score tracking.

## Run the exam (development)

Requires [Node.js](https://nodejs.org/) (LTS recommended).

```bash
cd exam-app
npm install
npm run dev
```

Open the URL Vite prints in the terminal (usually `http://localhost:5173`).

## Build a static version

```bash
cd exam-app
npm install
npm run build
```

The production files are written to **`dist/`** at the repository root (`../dist` from `exam-app`). Open **`dist/index.html`** in a browser. Paths are relative, so the `dist` folder can be moved or hosted as a static site as long as the `assets` subfolder stays next to `index.html`.

## Edit questions

Question text and answers live in [`exam-app/src/questions.ts`](exam-app/src/questions.ts). UI logic is in [`exam-app/src/main.ts`](exam-app/src/main.ts).

## License

Add a license file if you plan to share this repository publicly.
