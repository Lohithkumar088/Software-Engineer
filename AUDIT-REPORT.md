# Audit report

## Results

- `node scripts/validate.js`: passed, 742 pages across 66 topics.
- Playwright `interact.js`: 86/86 passed.
- Playwright `all-lessons.js`: 742 lessons, 5,159 steps, 0 problems on the final run; no failed requests or bad HTTP statuses.
- Playwright `race.js`: consistent final lesson after rapid navigation; listener count 1,128 → 1,129 after 240 opens. Heap grew during the run; this is not a long-duration leak test.
- Playwright `smoke.js`: no console errors, page errors or failed requests at desktop, laptop, tablet and mobile sizes.
- Axe: zero violations in scanned Learn, Practice, Review, Progress and Blueprints views in light and dark themes. Mobile top bar fits at 320px and 390px.
- `node scripts/check-style.js`: 906 editorial issues remain (907 in the snapshot). These include revision bullet, Q&A and lesson ordering rules. The notes were not mass-edited.

## Fixes

The audit changes address lesson and notes races, navigation and rapid input, keyboard and modal focus handling, storage failures, practice card state, reduced motion, and accessibility labels. Markdown code spans and generated content were corrected, comparison tables were excluded from practice questions, and handcrafted objective steps were brought into range. The final pass also fixed a raw generic type inside a Markdown details block, the search button accessible name, and the mobile drawer height.

The lesson build produced 2,024 practice questions and 2,592 flashcards. Lohith's branding and existing notes and features were retained.

## Changed files

Compared with the supplied pre-audit snapshot using `diff -rq`:

- `README.md`
- `assets/css/course.css`
- `assets/css/studio.css`
- `assets/js/app.js`
- `assets/js/features.js`
- `assets/js/flashcards-data.js`
- `assets/js/flows/java/generics.js`
- `assets/js/iso-engine.js`
- `assets/js/lessons/dsa-stack.js`
- `assets/js/lessons/hld/caching.js`
- `assets/js/lessons/hld/load-balancing.js`
- `assets/js/lessons/java/generics.js`
- `assets/js/lessons/java/wrappers.js`
- `assets/js/lessons/linux/cron-jobs.js`
- `assets/js/lessons/linux/reading-logs.js`
- `assets/js/lessons/linux/systemd-services.js`
- `assets/js/lessons/linux.js`
- `assets/js/lessons/maven/multi-module.js`
- `assets/js/lessons/zepto-devops/ci-cd-pipelines.js`
- `assets/js/lessons/zepto-devops.js`
- `assets/js/practice-data.js`
- `index.html`
- `notes/backend/redis.md`
- `notes/cloud/linux/reading-logs.md`
- `notes/cloud/linux/systemd-services.md`
- `notes/dsa/dsa-binary-search/time-based-key-value.md`
- `notes/dsa/dsa-stack.md`
- `notes/programming/java/generics.md`
- `notes/programming/maven/profiles-properties.md`
- `scripts/build-flashcards.js`
- `scripts/build-lessons.js`

This report is new and is not included in the comparison above.

## Run locally

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Limits

Browser checks used Chrome via Playwright. Safari, Firefox, real touch devices, screen readers and real slow networks remain untested. Git was not initialized; nothing was deployed.
