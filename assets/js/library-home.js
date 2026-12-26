/* Home catalog: uses the same course and progress data as the lesson workspace. */
(function () {
  const app = window.SEApp;
  if (!app) return;
  const { DATA, state, readJson, writeJson, escapeHtml: esc } = app;
  const $ = (s) => document.querySelector(s);
  const modules = DATA.modules;
  const lessons = app.LESSON_MAP;
  const categories = [...new Map(modules.map((m) => [m.category, m.categoryTitle])).entries()];
  const tracks = [
    { id: "foundations", title: "Programming foundations", text: "Languages, core CS and databases.", cats: ["programming", "fundamentals"], first: ["java", "python", "dbms"] },
    { id: "design", title: "System design", text: "Design APIs and scalable systems.", cats: ["design", "backend"], first: ["lld", "hld", "api-design"] },
    { id: "ai", title: "Artificial Intelligence", text: "From data basics to local models.", cats: ["ai-library"], first: ["data-foundations", "ai-foundations", "machine-learning", "deep-learning", "generative-ai", "llms", "rag", "agentic-ai", "ollama", "local-models", "ai-projects"] },
    { id: "cyber", title: "Cybersecurity", text: "Protect systems, investigate alerts and manage risk.", cats: ["cyber-library"], first: ["cyber-fundamentals", "cyber-threat-modeling", "cyber-api-security", "cyber-soc", "cyber-incident-response", "cyber-forensics", "cyber-vulnerability", "cyber-governance"] },
    { id: "cloud", title: "Cloud & DevOps", text: "Build, deploy and operate software.", cats: ["cloud", "process", "observability"], first: ["git", "cicd", "docker", "kubernetes"] },
    { id: "dsa", title: "DSA practice", text: "Work through problem solving patterns.", cats: ["dsa"], first: ["dsa-roadmap", "dsa-arrays-hashing"] },
    { id: "career", title: "Projects & interviews", text: "Apply knowledge and prepare for interviews.", cats: ["projects", "interview"], first: [] }
  ];
  const starKey = "se-starred-topics";
  const readStars = () => {
    const saved = readJson(starKey, []);
    return new Set(Array.isArray(saved) ? saved : []);
  };
  let starred = readStars();
  let filter = "all";
  let track = null;
  let query = "";
  const starSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.8 5.7 6.3.9-4.55 4.44 1.07 6.27L12 17.35l-5.62 2.96 1.07-6.27L2.9 9.6l6.3-.9z"/></svg>';
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
  const icons = {
    cyber: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11zM9 12l2 2 4-5"/>',
    foundations: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>',
    design: '<rect x="9" y="2" width="6" height="6" rx="1.5"/><rect x="2" y="16" width="6" height="6" rx="1.5"/><rect x="16" y="16" width="6" height="6" rx="1.5"/><path d="M12 8v4H5v4m7-4h7v4"/>',
    ai: '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="12" cy="12" r="2.5"/><circle cx="19" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="m7 7 3 3m-3 7 3-3m4-4 3-3m-3 7 3 3"/>',
    cloud: '<path d="M7 19h11a4 4 0 0 0 .5-8 6.5 6.5 0 0 0-12-2 5 5 0 0 0 .5 10z"/>',
    dsa: '<path d="M5 5h5v5H5zM14 14h5v5h-5zM14 5h5v5h-5zM10 7h4m-7 3v6h7"/>',
    career: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18m-11 0v2h4v-2"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
    book: '<path d="M3 4h6a4 4 0 0 1 4 4v12a4 4 0 0 0-4-3H3zM21 4h-5a4 4 0 0 0-3 3v13a4 4 0 0 1 4-3h4z"/>'
  };
  const categoryIcons = {
    programming: "foundations", fundamentals: "database", design: "design", backend: "design",
    process: "cloud", cloud: "cloud", observability: "cloud", interview: "career",
    projects: "career", dsa: "dsa", "ai-library": "ai", "cyber-library": "cyber"
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.book}</svg>`;
  const trackLibraries = {
    foundations: "programming", design: "design", ai: "ai-library", cyber: "cyber-library",
    cloud: "cloud", dsa: "dsa", career: "projects"
  };

  function renderContinue() {
    let last = null;
    try { last = localStorage.getItem(app.KEYS.lastLesson); } catch {}
    const lesson = lessons[last] || lessons.java || DATA.lessons[0];
    if (!lesson) { $("#home-continue").hidden = true; return; }
    const mod = modules.find((m) => m.id === lesson.moduleId);
    const done = mod ? progress(mod) : 0;
    const total = mod ? mod.lessonIds.length : 0;
    const pct = total ? Math.round(done / total * 100) : 0;
    const resume = !!lessons[last];
    $("#home-continue").dataset.library = lesson.category;
    $("#home-continue").innerHTML = `
      <div class="continue-top"><span class="continue-icon">${icon("book")}</span><span>${resume ? "PICK UP WHERE YOU LEFT OFF" : "RECOMMENDED START"}</span></div>
      <div class="continue-title">${esc(lesson.title)}</div>
      <div class="continue-meta">${esc(lesson.moduleTitle)} · Lesson ${lesson.lessonNum} of ${lesson.lessonTotal}</div>
      <div class="continue-progress" role="progressbar" aria-label="Course progress" aria-valuemin="0" aria-valuemax="${total || 1}" aria-valuenow="${done}"><span style="width:${pct}%"></span></div>
      <a class="continue-link" href="#lesson=${encodeURIComponent(lesson.id)}">${resume ? "Continue lesson" : "Start learning"} ${arrow}</a>`;
  }

  function progress(mod) {
    return mod.lessonIds.filter((id) => state.done.has(id)).length;
  }
  function orderedTrack(t) {
    const selected = modules.filter((m) => t.cats.includes(m.category));
    const order = new Map(t.first.map((id, i) => [id, i]));
    return selected.sort((a, b) => (order.get(a.id) ?? 999) - (order.get(b.id) ?? 999));
  }
  function renderStats() {
    $("#home-stats").innerHTML = [
      [modules.length, "courses"], [DATA.lessons.length, "lessons"], [state.done.size, "completed"]
    ].map(([n, label]) => `<span><strong>${n.toLocaleString()}</strong><small>${label}</small></span>`).join("");
  }
  function renderTracks() {
    $("#home-track-grid").innerHTML = tracks.map((t, i) => `
      <button type="button" class="home-track${track === t.id ? " selected" : ""}" data-track="${t.id}" data-library="${trackLibraries[t.id]}" aria-pressed="${track === t.id}">
        <span class="home-track-number">${icon(t.id)}</span>
        <span class="home-track-copy"><small class="track-index">PATH ${String(i + 1).padStart(2, "0")} · ${orderedTrack(t).length} COURSES</small><strong>${esc(t.title)}</strong><small>${esc(t.text)}</small></span>
        <span class="home-track-arrow">${arrow}</span>
      </button>`).join("");
  }
  function renderFilters() {
    const primary = ["programming", "fundamentals", "design"];
    const options = [["all", "All"], ["starred", "Starred"], ...categories.filter(([id]) => primary.includes(id))];
    const other = categories.filter(([id]) => !primary.includes(id));
    $("#home-filters").innerHTML = options.map(([id, title]) =>
      `<button type="button" data-filter="${esc(id)}" ${id !== "all" && id !== "starred" ? `data-library="${esc(id)}"` : ""} aria-pressed="${filter === id}">${esc(title)}</button>`
    ).join("") + `<select class="home-more-filters" aria-label="More course categories">
      <option value="">More categories</option>${other.map(([id, title]) => `<option value="${esc(id)}" ${filter === id ? "selected" : ""}>${esc(title)}</option>`).join("")}
    </select>`;
  }
  function summary(mod) {
    const raw = (lessons[mod.id] && lessons[mod.id].hook || "").trim();
    if (!raw) return `Explore ${mod.title} through guided lessons and examples.`;
    const sentence = raw.charAt(0).toUpperCase() + raw.slice(1);
    return /[.!?]$/.test(sentence) ? sentence : sentence + ".";
  }
  function renderCourses() {
    const activeTrack = tracks.find((t) => t.id === track);
    $("#home-clear-track").hidden = !activeTrack;
    const source = activeTrack ? orderedTrack(activeTrack) : modules;
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const matches = source.filter((m) => {
      if (filter === "starred" && !starred.has(m.id)) return false;
      if (filter !== "all" && filter !== "starred" && m.category !== filter) return false;
      if (!words.length) return true;
      const hay = [m.title, m.categoryTitle, summary(m), ...m.lessonIds.flatMap((id) => {
        const l = lessons[id];
        return l ? [l.title, ...(l.tags || [])] : [];
      })].join(" ").toLowerCase();
      return words.every((word) => hay.includes(word));
    });
    $("#home-result-count").textContent = `${matches.length} ${matches.length === 1 ? "course" : "courses"}${activeTrack ? " · " + activeTrack.title : ""}`;
    $("#home-empty").hidden = matches.length > 0;
    $("#home-course-grid").innerHTML = matches.map((m) => {
      const done = progress(m);
      const total = m.lessonIds.length;
      const pct = total ? Math.round(done / total * 100) : 0;
      const isStarred = starred.has(m.id);
      return `<article class="home-course" data-library="${esc(m.category)}">
        <div class="home-card-meta"><span class="home-category">${esc(m.categoryTitle)}</span></div>
        <h3><span class="home-course-icon">${icon(categoryIcons[m.category])}</span><a class="home-course-link" href="#lesson=${encodeURIComponent(m.id)}">${esc(m.title)}</a></h3>
        <p>${esc(summary(m))}</p>
        <div class="home-progress-label"><span>${done} of ${total} lessons</span><strong>${pct}%</strong></div>
        <div class="home-progress" role="progressbar" aria-label="${esc(m.title)} lesson progress" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><span style="width:${pct}%"></span></div>
        <button class="home-star${isStarred ? " is-starred" : ""}" type="button" data-star="${esc(m.id)}" aria-label="${isStarred ? "Remove star from" : "Star"} ${esc(m.title)}" aria-pressed="${isStarred}">${starSvg}</button>
      </article>`;
    }).join("");
  }
  function render() { renderStats(); renderContinue(); renderTracks(); renderFilters(); renderCourses(); }
  function resetTrack() {
    track = null;
    renderTracks();
  }
  $("#home-track-grid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-track]");
    if (!b) return;
    track = track === b.dataset.track ? null : b.dataset.track;
    filter = "all";
    query = "";
    $("#home-search").value = "";
    renderTracks(); renderFilters(); renderCourses();
    if (track) {
      $("#library-title").focus({ preventScroll: true });
      $("#home-library").scrollIntoView({ behavior: document.body.dataset.motion === "on" ? "smooth" : "auto" });
    }
  });
  $("#home-clear-track").addEventListener("click", () => {
    resetTrack();
    renderCourses();
    $("#home-filters [data-filter='all']").focus();
  });
  $("#home-filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    filter = b.dataset.filter;
    resetTrack();
    renderFilters(); renderCourses();
    $("#home-filters [data-filter='" + filter + "']").focus();
  });
  $("#home-filters").addEventListener("change", (e) => {
    if (!e.target.matches(".home-more-filters") || !e.target.value) return;
    filter = e.target.value;
    resetTrack(); renderFilters(); renderCourses();
    $("#home-filters .home-more-filters").focus();
  });
  $("#home-search").addEventListener("input", (e) => {
    query = e.target.value;
    renderCourses();
  });
  function openCourse(id) {
    window.scrollTo({ top: 0, behavior: "instant" });
    app.openLesson(id, 0, true);
  }
  $("#home-continue").addEventListener("click", (e) => {
    const link = e.target.closest(".continue-link");
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openCourse(new URLSearchParams(link.hash.slice(1)).get("lesson"));
  });
  $("#home-course-grid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-star]");
    if (!b) {
      const card = e.target.closest(".home-course");
      if (!card || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = card.querySelector(".home-course-link");
      e.preventDefault();
      openCourse(new URLSearchParams(link.hash.slice(1)).get("lesson"));
      return;
    }
    const id = b.dataset.star;
    if (starred.has(id)) starred.delete(id); else starred.add(id);
    writeJson(starKey, [...starred]);
    renderCourses();
    const next = [...$("#home-course-grid").querySelectorAll("[data-star]")].find((x) => x.dataset.star === id);
    (next || $("#home-filters [data-filter='starred']")).focus();
  });
  document.addEventListener("se:tab", (e) => {
    if (e.detail.tab === "home") { starred = readStars(); render(); }
  });
  window.addEventListener("storage", (e) => {
    if (e.key === starKey) { starred = readStars(); renderCourses(); }
  });
  render();
})();
