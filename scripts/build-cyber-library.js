// Cybersecurity curriculum. Generate with node scripts/build-cyber-library.js.
// The regular lesson build also registers and materializes this curriculum.
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const groups = [];
let group;
for (const line of fs.readFileSync(path.join(__dirname, "cyber-curriculum.txt"), "utf8").split(/\r?\n/).filter(Boolean)) {
  if (line.startsWith("@")) {
    const [id, title, summary] = line.slice(1).split("|");
    group = { id, title, summary, lessons: [] };
    groups.push(group);
  } else {
    const [id, title, hook, ...rest] = line.split("|");
    if (!group || rest.length !== 7) throw Error("Invalid cyber lesson: " + id);
    const steps = rest.slice(0, 4).map(s => {
      const i = s.indexOf(":");
      if (i < 1) throw Error("Invalid cyber step: " + s);
      return { label: s.slice(0, i), note: s.slice(i + 1) };
    });
    group.lessons.push({ id, title, hook, steps, pitfall: rest[4], question: rest[5], answer: rest[6] });
  }
}
const color = "#0b827c";
const reading = [
  ["Existing security lessons", "security"], ["AWS IAM", "aws/iam"],
  ["Container security", "docker/security"], ["CI/CD security gates", "cicd/quality-gates"]
];
const labs = {
  "cyber-fundamentals": ["Asset risk worksheet", "For a fictional orders service, list the database, API and backups. Assign each an owner and one confidentiality, integrity or availability concern.", "A useful worksheet names an asset, a plausible threat, its impact and a control owner."],
  "cyber-threat-modeling": ["Model a checkout", "Draw a browser, checkout API and payment provider. Mark trust boundaries and label the data crossing each. Pick one threat and propose a control.", "The map distinguishes the browser from trusted services and records a test for the chosen control."],
  "cyber-api-security": ["Review an order API", "Write a small access matrix for two fictional users and two orders. Include read, update and admin operations. Specify allowed and denied results.", "Each user can access only their own order; admin operations require a separate permission."],
  "cyber-soc": ["Triage sample events", "Use three fictional sign-in events: two failed attempts followed by a success from a new device. List the context you would request before escalating.", "The assessment records the time window and asks for device and account context before drawing conclusions."],
  "cyber-incident-response": ["Run a tabletop", "Assign an incident lead, service owner and communications contact. Discuss a reported exposed test credential and record decisions to revoke it and review access.", "The plan names action owners, evidence to preserve and a recovery check."],
  "cyber-forensics": ["Verify a local copy", "Create a text file with fictional log entries. Copy it, compute SHA-256 digests for both files and record the results. Change only the copy and compare again.", "The original digest remains the same; the modified copy has a different digest."],
  "cyber-vulnerability": ["Prioritize three findings", "Compare a low impact issue on an isolated test service with a moderate issue on a public production service. Record reachability, impact, owner and remediation date.", "The priority decision includes exposure and business impact, plus a validation plan."],
  "cyber-governance": ["Build a control register", "For the secure service capstone, record one access review control, its owner, frequency, evidence and next review date. Map it to a relevant CSF outcome.", "The register identifies who performs the review and what evidence demonstrates completion."]
};
const analogies = {
  "cyber-fundamentals": "A building inventory helps you decide which rooms need locks and which doors must remain open for emergencies.",
  "cyber-threat-modeling": "A checkout floor plan shows where visitors, staff and payment desks exchange information.",
  "cyber-api-security": "A service desk checks both a visitor's identity and whether they may see the requested record.",
  "cyber-soc": "A control room compares several alarms and their context before dispatching a response.",
  "cyber-incident-response": "A response team uses a shared checklist to contain a problem, recover and record lessons.",
  "cyber-forensics": "A sealed evidence envelope and a custody log help show whether a sample changed hands or contents.",
  "cyber-vulnerability": "A maintenance team prioritizes an exposed broken lock over a similar fault in an isolated storage room.",
  "cyber-governance": "A building inspection register names each control, its owner and the evidence of the last review."
};
function questions(l) {
  return [
    { q: l.question, a: l.answer },
    ...l.steps.slice(0, 2).map(s => ({ q: `What does ${s.label} contribute to ${l.title}?`, a: s.note }))
  ];
}
function register(win) {
  win.CATEGORIES.push({ id: "cyber-library", title: "Cybersecurity", icon: "Security", blurb: "Defensive security and risk management." });
  win.SUBTOPICS = win.SUBTOPICS || {};
  for (const g of groups) {
    win.TOPICS.push({ id: g.id, title: g.title, category: "cyber-library",
      note: "notes/cybersecurity/" + g.id + ".md", tags: ["Cybersecurity", g.title], summary: g.summary });
    win.SUBTOPICS[g.id] = g.lessons.map((l, i) => ({ id: l.id, title: l.title, summary: l.hook,
      level: i < 2 ? "Beginner" : "Intermediate" }));
  }
}
function order() { return groups.map(g => ({ id: g.id, color, accent: "sage", level: "Beginner" })); }
function write(file, body) {
  const dest = path.join(root, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, body);
}
function entries() {
  return groups.flatMap(g => {
    const overview = { id: "overview", title: g.title, hook: g.summary,
      steps: g.lessons.map(l => ({ label: l.title, note: l.hook })),
      pitfall: "Review each lesson's assumptions before applying controls to a real system.",
      question: "What should you record as you work through this course?",
      answer: "Record the evidence, decisions and remaining risks for each example." };
    return [overview, ...g.lessons].map((l, i) => ({
      g, l, key: i ? g.id + "/" + l.id : g.id, index: i,
      notePath: "notes/cybersecurity/" + g.id + (i ? "/" + l.id : "") + ".md"
    }));
  });
}
function materialize() {
  for (const { g, l, key, index, notePath } of entries()) {
    const md = [
      "# " + l.title, "", "> " + l.hook, "", "## In one line", "", l.hook, "",
      "## Real-life analogy", "", analogies[g.id], "",
      "## Why it exists", "", index ? `Use ${l.title} to make security decisions explicit and reviewable.` : g.summary, "",
      "## How it works", "",
      ...l.steps.flatMap((s, i) => ["### " + (i + 1) + ". " + s.label, "", s.note, ""]),
      "## Small example", "", l.steps[0].note + " " + l.steps[l.steps.length - 1].note, "",
      "## Real project use", "", index ? `Apply this lesson to the course exercise: ${labs[g.id][1]}` :
        labs[g.id][1], "", "**Expected result:** " + labs[g.id][2], "",
      "## Common mistakes", "", "- " + l.pitfall,
      "- Treating an unverified assumption as a confirmed finding.",
      "- Recording a decision without an owner or a way to verify it.", "",
      "## Interview corner", "", ...questions(l).flatMap(({ q, a }) => [
        "<details><summary>" + q + "</summary>", "", a, "", "</details>", ""]),
      "## Quick revision", "", ...l.steps.map(s => "- **" + s.label + ":** " + s.note),
      "- **Watch out:** " + l.pitfall, "",
      ...(index === 0 ? ["## Hands on lab: " + labs[g.id][0], "",
        "Use the project exercise above as a tabletop practice activity.", ""] : []),
      ...(index === 0 ? ["## Lessons in this course", "", ...g.lessons.map(s =>
        "- [" + s.title + "](#lesson=" + g.id + "%2F" + s.id + ") — " + s.hook), "",
        "## Related studio lessons", "", ...reading.map(([title, id]) => "- [" + title + "](#lesson=" + encodeURIComponent(id) + ")"), ""] : []),
      "## Further reading", "",
      ...(g.id === "cyber-api-security" ? ["[OWASP API Security](https://owasp.org/www-project-api-security/)", ""] :
        g.id === "cyber-incident-response" || g.id === "cyber-forensics" ?
          ["[NIST incident response guidance](https://csrc.nist.gov/pubs/sp/800/61/r3/final)", ""] :
          ["[NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)", ""])
    ].join("\n");
    write(notePath, md);
    const nodes = l.steps.map((s, i) => ({ id: "n" + i, label: s.label, sub: "Stage " + (i + 1),
      icon: "", kind: "box", x: [115, 370, 630, 885][i], y: 230, w: 165, h: 66 }));
    const edges = index ? nodes.slice(1).map((n, i) => ({ from: nodes[i].id, to: n.id })) : [];
    const steps = l.steps.map((s, i) => ({
      id: "s" + (i + 1), shortTitle: s.label, title: s.label, tag: "CONCEPT",
      scenario: "", explanation: s.note, watchOut: "", whatChanged: [s.note], code: null,
      metrics: [{ label: "STEP", value: (i + 1) + " / 5", status: "neutral", icon: "layers" }],
      diagram: { mode: "projected", caption: (index ? "Walkthrough" : "Learning map") + " · " + (i + 1) + "/5",
        nodeStates: Object.fromEntries(nodes.map((n, j) => [n.id, { state: j === i ? "active" : j < i ? "done" : "idle" }])),
        packets: index && i ? [{ from: nodes[i - 1].id, to: nodes[i].id, label: s.label, kind: "req" }] : [] }
    }));
    steps.push({ ...steps[3], id: "s5", shortTitle: "Review", title: "Review the pitfall", tag: "PROBLEM",
      explanation: l.pitfall, watchOut: l.pitfall, whatChanged: [l.pitfall],
      diagram: { ...steps[3].diagram, caption: "Review", packets: [] } });
    const lesson = { id: key, topicId: g.id, subId: l.id, title: l.title, hook: l.hook,
      diagramTitle: l.title, duration: "8 min", level: index > 2 ? "Intermediate" : "Beginner",
      tags: ["Cybersecurity", g.title], notePath, handcrafted: true, isCheatsheet: false, isBlueprint: false,
      nodes, groups: [], edges, objectives: l.steps.map((s, i) => ({ text: s.note, step: i })), steps };
    write("assets/js/lessons/" + key + ".js",
      "// Generated by scripts/build-cyber-library.js\nwindow.LESSONS = window.LESSONS || {};\nwindow.LESSONS[" + JSON.stringify(key) + "] = " + JSON.stringify(lesson) + ";\n");
    const flow = { title: l.title, nodes, scenarios: [{ name: "Walkthrough", steps: l.steps.map((s, i) =>
      i ? { from: nodes[i - 1].id, to: nodes[i].id, label: s.label, note: s.note } :
        { at: nodes[0].id, label: s.label, note: s.note }) }] };
    write("assets/js/flows/" + key + ".js", "FLOWS[" + JSON.stringify(key) + "] = " + JSON.stringify(flow) + ";\n");
  }
}
// Append only the new catalog entries, preserving other local catalog edits.
function updateCatalog(file = path.join(root, "assets/js/course-data.js")) {
  const source = fs.readFileSync(file, "utf8");
  const match = source.match(/window\.COURSE_DATA\s*=\s*([\s\S]*);\s*$/);
  if (!match) throw Error("Unrecognized course catalog");
  const data = JSON.parse(match[1]);
  if (data.modules.some(m => groups.some(g => g.id === m.id))) throw Error("Cyber courses already exist; use the full lesson build to regenerate.");
  let num = data.modules.length;
  for (const g of groups) {
    const moduleNum = String(++num).padStart(2, "0");
    const rows = entries().filter(e => e.g.id === g.id);
    const lessonIds = rows.map(e => e.key);
    data.modules.push({ id: g.id, num: moduleNum, title: g.title, category: "cyber-library",
      categoryTitle: "Cybersecurity", color, accent: "sage", lessonCount: rows.length, lessonIds });
    for (const { l, key, index, notePath } of rows) data.lessons.push({
      id: key, topicId: g.id, moduleId: g.id, moduleNum, moduleTitle: g.title,
      lessonNum: index + 1, lessonTotal: rows.length, title: l.title, hook: l.hook, duration: "8 min",
      level: index > 2 ? "Intermediate" : "Beginner", stepCount: 5, category: "cyber-library",
      categoryTitle: "Cybersecurity", accent: "sage", color, notePath,
      isBlueprint: false, isCheatsheet: false, handcrafted: true, tags: ["Cybersecurity", g.title],
      keywords: ["Security", "How it works", "Practice check", "Quick revision"] });
  }
  fs.writeFileSync(file, source.slice(0, match.index) + "window.COURSE_DATA = " + JSON.stringify(data) + ";\n");
}
function updateStudyData() {
  for (const [file, variable, make] of [
    ["practice-data.js", "PRACTICE_DATA", ({ g, l, key }) => questions(l).map(({ q, a }, i) => ({
      id: key + "#q" + (i + 1), lessonId: key, lessonTitle: l.title, topicId: g.id,
      moduleTitle: g.title, accent: "sage", q, a
    }))],
    ["flashcards-data.js", "FLASHCARDS", ({ g, l, key }) => [
      { front: "What is " + l.title + ", in one line?", back: l.hook },
      ...l.steps.map(s => ({ front: l.title + ": " + s.label + "?", back: s.note }))
    ].map((c, i) => ({ id: key + "#c" + (i + 1), lessonId: key, topicId: g.id, lessonTitle: l.title, ...c }))]
  ]) {
    const dest = path.join(root, "assets/js", file);
    const source = fs.readFileSync(dest, "utf8");
    const marker = "window." + variable + " = ";
    const start = source.indexOf(marker);
    if (start < 0) throw Error("Unrecognized " + file);
    const old = JSON.parse(source.slice(start + marker.length).trim().replace(/;$/, "")).filter(row => !row.lessonId.startsWith("cyber-"));
    const rows = entries().flatMap(make);
    fs.writeFileSync(dest, source.slice(0, start) + "window." + variable + " = " + JSON.stringify([...old, ...rows]) + ";\n");
  }
}
if (require.main === module) { materialize(); updateCatalog(); updateStudyData(); }
module.exports = { register, order, materialize, updateCatalog, updateStudyData };
