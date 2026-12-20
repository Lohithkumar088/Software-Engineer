#!/usr/bin/env node
// Materializes the original AI curriculum as notes and animated flows.
// The normal lesson builder consumes the same files as the rest of the site.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const examples = require("./ai-library-examples");
const deepDives = require("./ai-library-deep-dives");
const labs = require("./ai-library-labs");
const neural = require("./ai-neural-lessons");
const cases = {
  "ai-foundations": "A help desk routes tickets to a team. Compare a fixed keyword rule with a learned classifier and check mistakes before allowing automatic routing.",
  "machine-learning": "A shop wants to estimate next week's demand. Use past sales for training, reserve the latest weeks for evaluation, and compare with a last-week baseline.",
  "deep-learning": "An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.",
  "generative-ai": "A support application drafts a short answer from a product question. Check factual claims, output format and escalation behavior before showing the draft.",
  "llms": "A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.",
  "rag": "A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.",
  "agentic-ai": "A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.",
  "ollama": "Run a study assistant on a local machine. Confirm the model is installed, send a chat request and inspect the response before building a larger app.",
  "local-models": "A laptop needs a local code assistant. Compare two compatible model artifacts on the same prompts while recording memory use and latency.",
  "data-foundations": "An orders table contains customer IDs, dates and totals. Inspect missing values, aggregate spend by customer and verify the totals against the input.",
  "ai-projects": "Build a small prototype with a fixed evaluation set. Record the baseline, the candidate result and at least one failure case before deciding what to improve."
};
const analogies = {
  "ai-foundations": "A navigation app represents roads and compares possible routes to a destination.",
  "data-foundations": "A ledger is useful only when its rows and totals can be checked against the receipts.",
  "machine-learning": "A student practices on exercises and takes an exam on unseen questions.",
  "deep-learning": "A series of filters extracts increasingly complex patterns from an image.",
  "generative-ai": "A draft assistant proposes text that an editor checks before publication.",
  "llms": "A text writer repeatedly chooses the next piece of text using the context so far.",
  "rag": "A librarian finds relevant pages before a researcher writes a sourced answer.",
  "agentic-ai": "A coordinator assigns tasks to specialists and checks their results.",
  "ollama": "A local media player loads an installed file using a runtime on the same computer.",
  "local-models": "Packing a suitcase requires room for both the contents and the container.",
  "ai-projects": "A pilot project checks a small measurable outcome before a larger rollout."
};
const source = fs.readFileSync(path.join(__dirname, "ai-library-curriculum.txt"), "utf8");
const groups = [];
let group;
for (const line of source.split(/\r?\n/).map(s => s.trim()).filter(s => s && !s.startsWith("#"))) {
  if (line.startsWith("@")) {
    const [id, title, summary] = line.slice(1).split("|");
    group = { id, title, summary, lessons: [] };
    groups.push(group);
  } else {
    const [id, title, hook, ...rest] = line.split("|");
    if (!group || rest.length !== 5) throw new Error("Invalid curriculum row: " + id);
    const steps = rest.slice(0, 4).map(s => {
      const pos = s.indexOf("=");
      if (pos < 1) throw new Error("Invalid step: " + s);
      return { label: s.slice(0, pos), note: s.slice(pos + 1) };
    });
    group.lessons.push({ id, title, hook, steps, pitfall: rest[4] });
  }
}
const colors = ["#2588bc", "#397db5", "#596bc1", "#467fc1", "#516bb2", "#2489a8", "#6374bf", "#317da4", "#487fa8", "#367f91", "#4972ae"];

function register(win) {
  win.CATEGORIES.push({ id: "ai-library", title: "Artificial Intelligence", icon: "AI", blurb: "AI, ML, deep learning, language models and local AI." });
  win.SUBTOPICS = win.SUBTOPICS || {};
  groups.forEach((g, i) => {
    win.TOPICS.push({ id: g.id, title: g.title, category: "ai-library", note: "notes/ai-library/" + g.id + ".md",
      tags: ["Artificial Intelligence", g.title], summary: g.summary });
    win.SUBTOPICS[g.id] = g.lessons.map((l, j) => ({ id: l.id, title: l.title, summary: l.hook,
      level: j < 2 ? "Beginner" : j < 6 ? "Intermediate" : "Advanced" }));
  });
}
function order() {
  return groups.map((g, i) => ({ id: g.id, color: colors[i % colors.length], accent: "sky", level: "Beginner" }));
}
function write(file, contents) {
  const dest = path.join(root, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, contents);
}
function materialize() {
  for (const g of groups) {
    const overview = {
      id: "overview", title: g.title, hook: g.summary,
      steps: g.lessons.slice(0, 4).map(l => ({ label: l.title, note: l.hook })),
      pitfall: "Work through the foundations before attempting the advanced lessons."
    };
    for (const l of [overview, ...g.lessons]) {
      const key = l.id === "overview" ? g.id : g.id + "/" + l.id;
      const example = neural.examples[key] || examples[key];
      const deepDive = neural.deepDives[key] || deepDives[key];
      const lessonCase = neural.cases[key] || cases[g.id];
      const analogy = neural.analogies[key] || analogies[g.id];
      const notePath = "notes/ai-library/" + g.id + (l.id === "overview" ? "" : "/" + l.id) + ".md";
      const md = [
        "# " + l.title, "", "> " + l.hook, "",
        "## In one line", "", l.hook, "",
        "## Real-life analogy", "", analogy, "",
        "## Why it exists", "", lessonCase, "",
        "## How it works", "",
        ...l.steps.flatMap((s, i) => ["### " + (i + 1) + ". " + s.label, "", s.note, ""]),
        ...(deepDive ? ["### Deeper explanation", "", deepDive[0], "", "**Practice check:** " + deepDive[1], ""] : []),
        "## Small example", "",
        ...(example ? [example[1], "", "```" + example[0], example[2], "```", ""] :
          ["Trace " + l.steps.map(s => s.label).join(" → ") + " using the scenario below. Identify the input and output of each stage.", ""]),
        ...(neural.extras[key] || []),
        "## Real project use", "", lessonCase, "",
        ...(l.id === "overview" && labs[g.id] ? ["## Hands on lab: " + labs[g.id][0], "", labs[g.id][1], "", "**Check your result:** " + labs[g.id][2], ""] : []),
        "### Try it", "",
        "Use the " + l.title + " workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: " + l.pitfall, "",
        "## Common mistakes", "",
        "- " + l.pitfall,
        "- Skipping the input assumptions makes the result hard to interpret.",
        "- Checking only a successful example can hide failure cases.", "",
        "## Interview corner", "",
        ...l.steps.slice(1).flatMap(s => ["<details><summary>What happens at the " + s.label + " stage in " + l.title + "?</summary>", "", s.note, "", "</details>", ""]),
        "## Quick revision", "",
        ...l.steps.map(s => "- **" + s.label + ":** " + s.note),
        "- **Pitfall:** " + l.pitfall, "",
        ...(g.id === "ollama" ? ["## Further reading", "", "[Ollama CLI](https://docs.ollama.com/cli) · [Chat API](https://docs.ollama.com/api/chat) · [Embeddings API](https://docs.ollama.com/api/embed) · [Modelfile reference](https://docs.ollama.com/modelfile)", ""] : [])
      ].join("\n");
      write(notePath, md);
      const nodes = l.steps.map((s, i) => ({ id: "n" + i, label: s.label.length > 22 ? s.label.slice(0, 20) + "…" : s.label,
        sub: "Stage " + (i + 1), x: [115, 370, 630, 885][i], y: 230, w: 165, h: 66,
        kind: ["users", "server", "cache", "server"][i] }));
      const steps = l.steps.map((s, i) => i === 0
        ? { at: "n0", label: s.label, note: s.note }
        : { from: "n" + (i - 1), to: "n" + i, label: s.label, note: s.note });
      if (example) { steps[2].code = example[2]; steps[2].lang = example[0]; }
      steps.push({ at: "n3", label: "Common pitfall", note: l.pitfall, kind: "warn" });
      const flow = { title: l.title, nodes, scenarios: [{ name: "Walkthrough", steps }] };
      write("assets/js/flows/" + key + ".js", "FLOWS[" + JSON.stringify(key) + "] = " + JSON.stringify(flow, null, 2) + ";\n");
    }
  }
}
if (require.main === module) materialize();
module.exports = { register, order, materialize, groups };
