// Build static, accessible SVG reference diagrams from the lesson sources.
// Run from the repository root: node scripts/build-diagrams.js
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const out = path.join(root, "assets/diagrams");
global.window = global;
require(path.join(root, "assets/js/course-data.js"));
const cyberOnly = process.argv.includes("--cyber");
if (cyberOnly) require(path.join(root, "assets/js/diagram-index.js"));
const index = cyberOnly ? { ...global.DIAGRAM_INDEX } : {};
const xml = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;"
})[c]);

const icons = {
  box: '<rect x="4" y="5" width="16" height="14" rx="3"/><path d="M8 10h8M8 14h5"/>',
  cloud: '<path d="M7 18h11a4 4 0 0 0 0-8 6 6 0 0 0-11-2 5 5 0 0 0 0 10z"/>',
  database: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0"/>',
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 19v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5"/>',
  server: '<rect x="4" y="4" width="16" height="7" rx="2"/><rect x="4" y="13" width="16" height="7" rx="2"/><path d="M8 7.5h.1M8 16.5h.1M12 7.5h5M12 16.5h5"/>',
  model: '<circle cx="5" cy="7" r="2"/><circle cx="5" cy="17" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="m7 8 3 3m-3 5 3-3m4-3 3-3m-3 7 3 3"/>'
};
function iconFor(n) {
  const s = [n.kind, n.label, n.sub].join(" ").toLowerCase();
  if (/database|\bdb\b|sql|storage|redis|index|volume|bucket|wal\b/.test(s)) return "database";
  if (/cloud|aws|azure|gateway|network|vpc|cdn/.test(s)) return "cloud";
  if (/user|client|browser|developer|people/.test(s)) return "users";
  if (/model|neural|embedding|llm|inference|learning/.test(s)) return "model";
  if (/code|api|compiler|build|git|script|function/.test(s)) return "code";
  if (/server|service|container|runtime|engine|host/.test(s)) return "server";
  return "box";
}

function wrap(value, size, max = 2) {
  const words = String(value || "").trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (let word of words) {
    while (word.length > size) {
      if (line) { lines.push(line); line = ""; }
      lines.push(word.slice(0, size)); word = word.slice(size);
    }
    if (!word) continue;
    if (line && (line + " " + word).length > size) { lines.push(line); line = ""; }
    line += (line ? " " : "") + word;
  }
  if (line) lines.push(line);
  if (lines.length > max) {
    lines.length = max;
    lines[max - 1] = lines[max - 1].replace(/[.…]+$/, "").slice(0, size - 1) + "…";
  }
  return lines;
}

function sections(note) {
  const match = note.match(/^## How it works\s*\n([\s\S]*?)(?=^## |$(?![\s\S]))/m);
  if (!match) return [];
  const items = [];
  const re = /^###\s+(?:\d+[.)]\s*)?(.+)\n([\s\S]*?)(?=^###\s|$(?![\s\S]))/gm;
  for (const m of match[1].matchAll(re)) {
    const sub = m[2].trim().split(/\n\s*\n/)[0].replace(/[*`]/g, "").replace(/\s+/g, " ");
    items.push({ id: "s" + items.length, label: m[1].replace(/[*`]/g, "").trim(), sub });
  }
  return items;
}

// Overview lessons often contain a syllabus instead of a process. These
// examples supply actual system flows for the main AI courses.
const overviewFlows = {
  "data-foundations": [
    ["Collect", "Raw records"], ["Inspect", "Types and missing values"],
    ["Split", "Train and evaluation sets"], ["Prepare", "Fit transforms on training data"]
  ],
  "machine-learning": [
    ["Data", "Labeled examples"], ["Split", "Hold out test data"],
    ["Train", "Fit preprocessing and model"], ["Evaluate", "Measure on held-out data"],
    ["Predict", "Serve with the same transforms"]
  ],
  "deep-learning": [
    ["Input batch", "Prepared tensors"], ["Forward pass", "Network predictions"],
    ["Loss", "Compare with targets"], ["Backpropagation", "Compute gradients"],
    ["Optimizer", "Update weights"]
  ],
  "generative-ai": [
    ["User input", "Prompt and constraints"], ["Context", "Add relevant evidence"],
    ["Model", "Generate a candidate"], ["Validate", "Check output and policy"],
    ["Response", "Return accepted output"]
  ],
  "llms": [
    ["Prompt", "Text and context"], ["Tokenizer", "Convert text to token IDs"],
    ["Transformer", "Compute next-token scores"], ["Decode", "Select a token"],
    ["Output", "Repeat until stopping"]
  ],
  "rag": [
    ["Documents", "Source material"], ["Chunk", "Split into passages"],
    ["Embed + index", "Store vectors and source IDs"], ["Retrieve", "Find passages for the question"],
    ["Generate", "Answer using the evidence"], ["Check citations", "Verify support or abstain"]
  ],
  "agentic-ai": [
    ["Goal", "Define the task and limits"], ["Plan", "Choose the next action"],
    ["Tool call", "Run an authorized action"], ["Observe", "Read the result"],
    ["Decide", "Continue or finish"]
  ],
  "ollama": [
    ["Client", "CLI or HTTP request"], ["Ollama server", "Accept the request"],
    ["Local model", "Run inference on available hardware"], ["Response", "Stream generated tokens"]
  ],
  "local-models": [
    ["Application", "Send a prompt"], ["Local runtime", "Load model and tokenizer"],
    ["Inference", "Run on CPU or GPU"], ["Response", "Return generated text"]
  ],
  "ai-projects": [
    ["Define", "Task and success metric"], ["Prepare", "Collect and split data"],
    ["Build", "Train or connect a model"], ["Evaluate", "Check quality and failures"],
    ["Deploy", "Monitor real usage"]
  ],
  "cicd": [
    ["Developer", "Push a change"], ["GitHub", "Trigger the pipeline"],
    ["Build", "Package the application"], ["Test", "Run automated checks"],
    ["Quality gate", "Scan before release"], ["Registry", "Store the built image"],
    ["Staging", "Run smoke tests"], ["Approval", "Authorize release"],
    ["Production", "Roll out the image"], ["Monitoring", "Check service health"],
    ["Rollback", "If unhealthy, restore prior image"]
  ]
};

function diagram(lesson) {
  const overview = overviewFlows[lesson.id];
  if (overview) {
    const nodes = overview.map(([label, sub], i) => ({ id: "s" + i, label, sub }));
    const edges = nodes.slice(1).map((n, i) => ({ from: nodes[i].id, to: n.id }));
    if (lesson.id === "deep-learning") edges.push({ from: "s4", to: "s1" });
    if (lesson.id === "agentic-ai") edges.push({ from: "s4", to: "s1" });
    if (lesson.id === "cicd") edges.push({ from: "s10", to: "s8", conditional: true });
    if (lesson.id === "cicd") edges[9].conditional = true;
    return { nodes, edges, kind: "Process overview" };
  }
  const original = lesson.nodes || [];
  const generic = !original.length || original.every((n) => /^Stage \d+$/i.test(n.sub || ""));
  let nodes, edges, kind;
  if (generic) {
    let note = "";
    try { note = fs.readFileSync(path.join(root, lesson.notePath), "utf8"); } catch {}
    nodes = sections(note);
    if (nodes.length < 2) nodes = (lesson.steps || []).filter((s) => s.tag !== "PROBLEM")
      .map((s, i) => ({ id: "s" + i, label: s.title, sub: s.explanation }));
    if (nodes.length < 2) nodes = original;
    kind = lesson.id === lesson.topicId ? "Learning map" : "Process overview";
    edges = kind === "Learning map" ? [] : nodes.slice(1).map((n, i) => ({
      from: nodes[i].id, to: n.id,
      conditional: /^(abstain|rollback|fallback|reject|retry|failure)\b/i.test(n.label)
    }));
  } else {
    nodes = original.map((n) => ({ id: n.id, label: n.label, sub: n.sub, kind: n.kind }));
    edges = (lesson.edges || []).filter((e) => nodes.some((n) => n.id === e.from) && nodes.some((n) => n.id === e.to));
    kind = edges.length ? "Component workflow" : "Component map";
  }
  if (!nodes.length) nodes = [{ id: "topic", label: lesson.title, sub: lesson.hook }];
  return { nodes, edges, kind };
}

function render(lesson, graph) {
  const { nodes, edges, kind } = graph;
  const cols = nodes.length <= 2 ? nodes.length : nodes.length === 4 || nodes.length > 9 ? 4 : 3;
  const gap = cols === 4 ? 34 : 50, margin = 30, width = 1000;
  const nw = (width - margin * 2 - gap * (cols - 1)) / cols;
  const nh = 124, rowGap = 74, top = 132;
  const rows = Math.ceil(nodes.length / cols), height = top + rows * nh + (rows - 1) * rowGap + 30;
  const pos = new Map();
  nodes.forEach((n, i) => {
    const row = Math.floor(i / cols), col0 = i % cols;
    const col = edges.length && row % 2 ? cols - 1 - col0 : col0;
    pos.set(n.id, { x: margin + col * (nw + gap), y: top + row * (nh + rowGap), row });
  });
  const paths = edges.map((e, i) => {
    const line = (d) => `<path d="${d}" fill="none" stroke="#4986ac" stroke-width="2.5" ${e.conditional ? 'stroke-dasharray="6 5"' : ""} stroke-linejoin="round" marker-end="url(#arrow)"/>`;
    const a = pos.get(e.from), b = pos.get(e.to);
    if (!a || !b) return "";
    const ax = a.x + nw / 2, bx = b.x + nw / 2;
    const lane = 12 + (i % 4) * 4;
    const reversePair = edges.some((other) => other.from === e.to && other.to === e.from);
    if (a.row === b.row && e.from !== e.to && Math.abs(ax - bx) < nw + gap + 2 && !(reversePair && ax > bx)) {
      return ax < bx ? line(`M ${a.x + nw} ${a.y + nh / 2} H ${b.x - 4}`)
        : line(`M ${a.x} ${a.y + nh / 2} H ${b.x + nw + 4}`);
    }
    if (a.row === b.row) {
      const y = a.y - lane;
      return line(`M ${ax - (e.from === e.to ? 22 : 0)} ${a.y} V ${y} H ${bx + (e.from === e.to ? 22 : 0)} V ${b.y - 4}`);
    }
    const forward = a.row < b.row;
    const ay = forward ? a.y + nh : a.y, by = forward ? b.y : b.y + nh;
    const sign = forward ? 1 : -1;
    if (Math.abs(a.row - b.row) === 1) {
      const mid = (ay + by) / 2 + (i % 3 - 1) * 5;
      return line(`M ${ax} ${ay} V ${mid} H ${bx} V ${by - sign * 4}`);
    }
    const side = ax + bx < width ? 12 + (i % 3) * 4 : width - 12 - (i % 3) * 4;
    return line(`M ${ax} ${ay} V ${ay + sign * lane} H ${side} V ${by - sign * lane} H ${bx} V ${by - sign * 4}`);
  }).join("");
  const text = (x, y, lines, size, color, weight, spacing) => `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}">${lines.map((s, i) => `<tspan x="${x}" dy="${i ? spacing : 0}">${xml(s)}</tspan>`).join("")}</text>`;
  const cards = nodes.map((n, i) => {
    const { x, y } = pos.get(n.id);
    const chars = Math.floor((nw - 28) / 9);
    const label = wrap(n.label, chars, 2), sub = wrap(n.sub, Math.floor((nw - 28) / 7.5), 2);
    return `<g><rect x="${x}" y="${y + 3}" width="${nw}" height="${nh}" rx="15" fill="#c7deed" opacity=".65"/>
      <rect x="${x}" y="${y}" width="${nw}" height="${nh}" rx="15" fill="#fff" stroke="#92c2df" stroke-width="1.5"/>
      <rect x="${x + 12}" y="${y + 10}" width="28" height="28" rx="8" fill="#d8efff"/>
      <use href="#icon-${iconFor(n)}" x="${x + 17}" y="${y + 15}" width="18" height="18" fill="none" stroke="#08679d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      ${text(x + nw - 25, y + 27, [String(i + 1).padStart(2, "0")], 11, "#47738f", 700, 0)}
      ${text(x + 14, y + 59, label, 17, "#15354d", 700, 20)}
      ${text(x + 14, y + 101, sub, 14, "#36556c", 500, 17)}
    </g>`;
  }).join("");
  const desc = nodes.map((n) => n.label).join(kind === "Learning map" || kind === "Component map" ? ", " : " · ");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="system-ui, -apple-system, sans-serif" role="img" aria-labelledby="title desc">
    <title id="title">${xml(lesson.title)} — ${xml(kind)}</title><desc id="desc">${xml(desc)}</desc>
    <defs>${Object.entries(icons).map(([name, body]) => `<symbol id="icon-${name}" viewBox="0 0 24 24">${body}</symbol>`).join("")}
    <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 24 0 L 0 0 0 24" fill="none" stroke="#d7eaf6" stroke-width="1"/></pattern>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#4986ac"/></marker></defs>
    <rect width="${width}" height="${height}" rx="20" fill="#eef8ff"/><rect width="${width}" height="${height}" rx="20" fill="url(#grid)"/>
    ${text(30, 30, [kind.toUpperCase()], 13, "#08679d", 700, 0)}
    ${text(30, 65, wrap(lesson.title, 66, 2), 25, "#15354d", 750, 27)}
    ${paths}${cards}</svg>\n`;
}

for (const meta of global.COURSE_DATA.lessons) {
  if (cyberOnly && meta.category !== "cyber-library") continue;
  require(path.join(root, "assets/js/lessons", meta.id + ".js"));
  const lesson = global.LESSONS[meta.id];
  if (!lesson) throw Error("Missing lesson: " + meta.id);
  const graph = diagram(lesson);
  const file = path.join(out, meta.id + ".svg");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(lesson, graph));
  const names = new Map(graph.nodes.map((n) => [n.id, n.label]));
  index[meta.id] = {
    kind: graph.kind,
    labels: graph.nodes.map((n) => n.label),
    conditional: graph.edges.some((e) => e.conditional),
    connections: graph.edges.map((e) => names.get(e.from) + " → " + names.get(e.to) + (e.conditional ? " (if needed)" : ""))
  };
}
fs.writeFileSync(path.join(root, "assets/js/diagram-index.js"),
  "/* Generated by scripts/build-diagrams.js */\nwindow.DIAGRAM_INDEX = " + JSON.stringify(index) + ";\n");
console.log("Created " + Object.keys(index).length + " static lesson diagrams.");
