#!/usr/bin/env node
// Check the static site's catalog, lesson links, diagrams and study data.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.resolve(__dirname, '..');
const ctx = vm.createContext({ window: {} });
const issues = new Map();
const add = (kind, detail) => {
  if (!issues.has(kind)) issues.set(kind, []);
  issues.get(kind).push(detail);
};
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const exists = file => fs.existsSync(path.join(root, file));
const run = file => vm.runInContext(read(file), ctx, { filename: file });
for (const name of ['course-data', 'diagram-index', 'practice-data', 'flashcards-data']) {
  run(`assets/js/${name}.js`);
}
const data = ctx.window.COURSE_DATA;
const ids = new Set(data.lessons.map(l => l.id));
const modules = new Set(data.modules.map(m => m.id));
if (ids.size !== data.lessons.length) add('duplicate lessons', data.lessons.length - ids.size);
if (modules.size !== data.modules.length) add('duplicate courses', data.modules.length - modules.size);
let steps = 0, links = 0, scripts = 0;
for (const mod of data.modules) {
  if (!ids.has(mod.id)) add('missing course overview', mod.id);
  if (mod.lessonCount !== mod.lessonIds.length) add('course count', mod.id);
  for (const id of mod.lessonIds) if (!ids.has(id)) add('missing course lesson', id);
}
for (const lesson of data.lessons) {
  if (!modules.has(lesson.moduleId)) add('missing course', lesson.id);
  if (!exists(lesson.notePath)) add('missing notes', lesson.id);
  else {
    for (const match of read(lesson.notePath).matchAll(/\]\(#lesson=([^\s)&]+)(?:&[^)]*)?\)/g)) {
      links++;
      let target;
      try { target = decodeURIComponent(match[1]); } catch { target = match[1]; }
      if (!ids.has(target)) add('invalid lesson link', `${lesson.id} -> ${target}`);
    }
  }
  const file = `assets/js/lessons/${lesson.id}.js`;
  try { run(file); } catch (error) { add('lesson script', `${lesson.id}: ${error.message}`); continue; }
  const detail = ctx.window.LESSONS?.[lesson.id];
  if (!detail) { add('missing lesson registration', lesson.id); continue; }
  if (detail.steps.length !== lesson.stepCount) add('step count', lesson.id);
  const nodes = new Set((detail.nodes || []).map(n => n.id));
  for (const step of detail.steps) {
    steps++;
    for (const packet of step.diagram?.packets || []) {
      for (const node of [packet.from, packet.to].flat().filter(Boolean)) {
        if (!nodes.has(node)) add('unknown packet node', `${lesson.id}: ${node}`);
      }
    }
    for (const node of Object.keys(step.diagram?.nodeStates || {})) {
      if (!nodes.has(node)) add('unknown diagram node', `${lesson.id}: ${node}`);
    }
  }
  if (ctx.window.DIAGRAM_INDEX?.[lesson.id] && !exists(`assets/diagrams/${lesson.id}.svg`)) {
    add('missing diagram', lesson.id);
  }
}
for (const [name, rows] of [['practice', ctx.window.PRACTICE_DATA], ['flashcards', ctx.window.FLASHCARDS]]) {
  const seen = new Set();
  for (const row of rows) {
    if (!ids.has(row.lessonId)) add(`orphan ${name}`, row.lessonId);
    if (seen.has(row.id)) add(`duplicate ${name}`, row.id);
    seen.add(row.id);
  }
}
function walk(dir) {
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (file.endsWith('.js')) {
      scripts++;
      try { new vm.Script(read(file), { filename: file }); }
      catch (error) { add('JavaScript syntax', `${file}: ${error.message}`); }
    }
  }
}
walk('assets/js');
walk('scripts');
console.log(`Checked ${modules.size} courses, ${ids.size} lessons, ${steps} steps, ${links} lesson links, ${scripts} scripts, ${ctx.window.PRACTICE_DATA.length} practice questions and ${ctx.window.FLASHCARDS.length} flashcards.`);
for (const [kind, details] of issues) console.error(`${kind} (${details.length}): ${details.slice(0, 12).join('; ')}`);
if (issues.size) process.exitCode = 1;
else console.log('Project audit passed.');
