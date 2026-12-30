# CAI115 Interactive CS & C++ Study Hub

**Developer:** Mohab Rabea · Group GD1 · طالب في كلية الحاسبات والذكاء الاصطناعي (FCAI, May University in Cairo)

Bilingual (**English / Arabic**) interactive study platform covering the full **CAI115 — Introduction to Computer Sciences & C++** curriculum:
- **13 Modules** (7 C++ Mastery + 6 Core CS Foundations)
- **Offline C++ Compiler & Step Tracer** with **40 starter programs**, **25 Fix-the-Bug challenges**, and **32 Predict-the-Output traces**
- **Interactive CS Simulators:** Base Converter + 10 Traps, Binary Arithmetic & 1's/2's Complement Workbench, Logic Gates & Bitwise Lab, CPU Instruction Cycle & Flowcharts
- **Question & Exam Bank:** **141 MCQs/T&F** + **27 Essay Questions** + Infinite Practice Generator + Timed Mock Exams
- **Works both as a GitHub Pages Web App (with Offline PWA support)** and as a **100% offline single-file HTML bundle**

---

## Project Structure | هيكل المشروع

- `src/data/` — Complete curriculum modules (`cppModules1to4.ts`, `cppModules5to7.ts`, `csModules8to10.ts`, `csModules11to13.ts`), Essay Bank (`essayBank.ts`), and index (`courseIndex.ts`).
- `src/engine/` — 100% offline C++ compiler/interpreter & step-tracer (`cppEngine.ts`), Number Systems & Binary Arithmetic engine (`numberSystems.ts`), Logic Gates & Bitwise engine (`logicEngine.ts`), Exam pool & deduplication (`examPool.ts`), and Dynamic Problem Generator (`questionGenerator.ts`).
- `src/components/` — React + Tailwind UI views (`DashboardView.tsx`, `ModuleView.tsx`, `ExamsHubView.tsx`, `QuickRefView.tsx`, `FormattedText.tsx`, C++ labs in `cpp/`, interactive CS simulators in `sims/`).
- `public/` — PWA web manifest (`manifest.webmanifest`), offline Service Worker (`sw.js`), SVG app icon (`icon.svg`), and `.nojekyll`.
- `.github/workflows/deploy-pages.yml` — Automated GitHub Actions CI/CD workflow (runs Vitest → builds `dist/` → deploys to GitHub Pages).
- `tests/` — Vitest test suites (`cppEngine.test.ts`, `numberSystems.test.ts`, `logicAndExams.test.ts`).
- `scripts/` — Single-file offline Chrome bundler (`build-chrome-singlefile.mjs`) and headless Chromium verifier (`verify-chrome.mjs`).

---

## Quick Commands | أوامر التشغيل والبناء

```powershell
# 1. Install dependencies (first time only)
npm install

# 2. Run local development server
npm run dev

# 3. Run all Vitest automated tests (35 tests)
npm test

# 4. Build production web app for GitHub Pages (outputs to dist/)
npm run build

# 5. Build the 100% offline single-file HTML (outputs to release/CAI115-CS-Interactive-Study-Hub.html)
npm run build:chrome
```

---

## GitHub Pages Deployment | النشر على GitHub Pages

1. Push this directory to a GitHub repository on branch `main`.
2. In your GitHub repo, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Every push to `main` automatically runs `npm test`, builds `dist/`, and publishes the live website (with offline PWA caching via `sw.js`).
