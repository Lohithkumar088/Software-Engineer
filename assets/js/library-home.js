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
    { id: "ai", title: "AI & ML", text: "From data basics to local models.", cats: ["ai-library"], first: ["data-foundations", "ai-foundations", "machine-learning", "deep-learning", "generative-ai", "llms", "rag", "agentic-ai", "ollama", "local-models", "ai-projects"] },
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
    ].map(([n, label]) => `<span><strong>${n.toLocaleString()}</strong> ${label}</span>`).join("");
  }
  function renderTracks() {
    $("#home-track-grid").innerHTML = tracks.map((t, i) => `
      <button type="button" class="home-track${track === t.id ? " selected" : ""}" data-track="${t.id}" aria-pressed="${track === t.id}">
        <span class="home-track-number">${String(i + 1).padStart(2, "0")}</span>
        <span class="home-track-copy"><strong>${esc(t.title)}</strong><small>${esc(t.text)}</small></span>
        <span class="home-track-arrow">${arrow}</span>
      </button>`).join("");
  }
  function renderFilters() {
    const options = [["all", "All"], ["starred", "Starred"], ...categories];
    $("#home-filters").innerHTML = options.map(([id, title]) =>
      `<button type="button" data-filter="${esc(id)}" aria-pressed="${filter === id}">${esc(title)}</button>`
    ).join("");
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
      const color = /^#[0-9a-f]{6}$/i.test(m.color) ? m.color : "#429ed5";
      return `<article class="home-course" style="--course-color:${color}">
        <div class="home-card-meta"><span class="home-category">${esc(m.categoryTitle)}</span><span class="home-count" title="Completed lessons">${done}/${total}</span></div>
        <h3><span class="home-course-dot" aria-hidden="true"></span><a class="home-course-link" href="#lesson=${encodeURIComponent(m.id)}">${esc(m.title)}</a></h3>
        <p>${esc(summary(m))}</p>
        <div class="home-progress" role="progressbar" aria-label="${esc(m.title)} lesson progress" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><span style="width:${pct}%"></span></div>
        <button class="home-star${isStarred ? " is-starred" : ""}" type="button" data-star="${esc(m.id)}" aria-label="${isStarred ? "Remove star from" : "Star"} ${esc(m.title)}" aria-pressed="${isStarred}">${starSvg}</button>
      </article>`;
    }).join("");
  }
  function render() { renderStats(); renderTracks(); renderFilters(); renderCourses(); }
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
  $("#home-search").addEventListener("input", (e) => {
    query = e.target.value;
    renderCourses();
  });
  $("#home-course-grid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-star]");
    if (!b) return;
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
