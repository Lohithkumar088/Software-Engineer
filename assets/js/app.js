/*
 * Software Engineer · Interactive Course App
 * Handles routing, localStorage persistence, sidebar tree, lesson player,
 * Ctrl+K search, Practice/Blueprints/Cheatsheets tabs, and keyboard controls.
 */
(function () {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const KEYS = {
    theme: "se-theme",
    done: "se-done",
    lastLesson: "se-last-lesson",
    stepProgress: "se-step-progress",
    practiced: "se-practiced",
    revised: "se-revised"
  };

  const DEFAULT_LESSON = "hld/scalability";
  const DATA = window.COURSE_DATA || { modules: [], lessons: [] };
  $("#studio-topics").textContent = DATA.modules.length.toLocaleString();
  $("#studio-lessons").textContent = DATA.lessons.length.toLocaleString();
  $("#search-modal-input").placeholder = `Search ${DATA.lessons.length.toLocaleString()} lessons, topics, and concepts...`;
  const LESSON_MAP = Object.assign(Object.create(null), Object.fromEntries(DATA.lessons.map((l) => [l.id, l])));
  window.LESSONS = window.LESSONS || {};

  // Persistent state helpers
  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  const state = {
    // The HTML starts on Home; the first route must initialize the visible view.
    tab: null,
    lessonId: null,
    lesson: null,
    stepIdx: 0,
    paused: false,
    done: new Set(readJson(KEYS.done, [])),
    stepProgress: readJson(KEYS.stepProgress, {}),
    practiced: new Set(readJson(KEYS.practiced, [])),
    revised: new Set(readJson(KEYS.revised, [])),
    openModules: new Set(),
    searchIndex: 0,
    searchMatches: [],
    practiceLoaded: false,
    notesExpanded: true,
    readingMode: false,
    readingWasPaused: false,
    transitioning: false,
    pendingStep: null,
    stepTimer: null,
    stepRaf: null
  };

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  // Decorative motion follows the system setting and can be turned off here too.
  const motionButton = $("#motion-toggle");
  const motionMedia = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  const heroArt = $(".studio-art");
  let motionEnabled = readJson("se-decorative-motion", true) !== false;
  let lessonEntrance = null;
  let lessonRequest = 0;
  let artFrame = null;
  function resetHeroArt() {
    if (artFrame !== null) cancelAnimationFrame(artFrame);
    artFrame = null;
    if (heroArt) {
      heroArt.style.removeProperty("--art-x");
      heroArt.style.removeProperty("--art-y");
    }
  }
  function syncMotion() {
    const enabled = motionEnabled && !prefersReducedMotion();
    document.body.dataset.motion = enabled ? "on" : "off";
    if (motionButton) {
      motionButton.textContent = enabled ? "Motion on" : "Motion off";
      motionButton.setAttribute("aria-pressed", String(enabled));
      motionButton.disabled = !!prefersReducedMotion();
      motionButton.title = prefersReducedMotion() ? "Motion is reduced by your system setting" : "Toggle decorative animations";
    }
    if (!enabled) {
      resetHeroArt();
      if (lessonEntrance) lessonEntrance.cancel();
    }
  }
  if (motionButton) motionButton.addEventListener("click", () => {
    motionEnabled = !motionEnabled;
    writeJson("se-decorative-motion", motionEnabled);
    syncMotion();
  });
  if (motionMedia && motionMedia.addEventListener) motionMedia.addEventListener("change", syncMotion);
  const hero = $(".studio-hero");
  if (hero && heroArt) {
    hero.addEventListener("pointermove", (event) => {
      if (document.body.dataset.motion !== "on" || event.pointerType !== "mouse") return;
      const rect = hero.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - .5) * 10;
      const y = ((event.clientY - rect.top) / rect.height - .5) * 8;
      if (artFrame !== null) cancelAnimationFrame(artFrame);
      artFrame = requestAnimationFrame(() => {
        heroArt.style.setProperty("--art-x", `${x}px`);
        heroArt.style.setProperty("--art-y", `${y}px`);
        artFrame = null;
      });
    });
    hero.addEventListener("pointerleave", resetHeroArt);
  }
  syncMotion();

  const iso = new window.IsoEngine($("#iso-stage"));

  // Resize the desktop library with the divider, buttons, or keyboard.
  const shell = $("#view-learn");
  const homeContainer = $("#home-container");
  const homeSidebarSlot = $("#home-sidebar-slot");
  const sidebar = $("#sidebar");
  function placeSidebar(tab) {
    if (tab === "home") {
      if (sidebar.parentElement !== homeSidebarSlot) homeSidebarSlot.appendChild(sidebar);
    } else if (sidebar.parentElement !== shell) {
      shell.insertBefore(sidebar, shell.firstChild);
    }
  }
  // On narrow screens, keep the step explanation beside the player in reading order.
  const workspace = shell.querySelector(".center-col");
  const inspector = shell.querySelector(".right-col");
  const notesCard = workspace.querySelector(".notes-card");
  const compactWorkspace = window.matchMedia("(max-width: 1260px)");
  function arrangeWorkspace() {
    if (compactWorkspace.matches) {
      if (inspector.parentElement !== workspace) workspace.insertBefore(inspector, notesCard);
    } else if (inspector.parentElement !== shell) {
      shell.appendChild(inspector);
    }
  }
  arrangeWorkspace();
  compactWorkspace.addEventListener("change", arrangeWorkspace);
  const resizeHandle = $("#library-resize");
  const narrowButton = $("#library-narrow");
  const wideButton = $("#library-wide");
  const minLibraryWidth = 200, maxLibraryWidth = 440, defaultLibraryWidth = 252;
  let libraryWidth = Number(readJson("se-library-width", defaultLibraryWidth)) || defaultLibraryWidth;
  let resizePointer = null;
  function setLibraryWidth(width, save = false) {
    libraryWidth = Math.round(Math.max(minLibraryWidth, Math.min(maxLibraryWidth, width)));
    shell.style.setProperty("--library-width", `${libraryWidth}px`);
    homeContainer.style.setProperty("--library-width", `${libraryWidth}px`);
    resizeHandle.setAttribute("aria-valuenow", String(libraryWidth));
    resizeHandle.setAttribute("aria-valuetext", `${libraryWidth} pixels`);
    narrowButton.disabled = libraryWidth <= minLibraryWidth;
    wideButton.disabled = libraryWidth >= maxLibraryWidth;
    if (save) writeJson("se-library-width", libraryWidth);
  }
  setLibraryWidth(libraryWidth);
  narrowButton.addEventListener("click", () => setLibraryWidth(libraryWidth - 24, true));
  wideButton.addEventListener("click", () => setLibraryWidth(libraryWidth + 24, true));
  resizeHandle.addEventListener("keydown", (event) => {
    const widths = { ArrowLeft: libraryWidth - 16, ArrowRight: libraryWidth + 16, Home: minLibraryWidth, End: maxLibraryWidth };
    if (!(event.key in widths)) return;
    event.preventDefault();
    setLibraryWidth(widths[event.key], true);
  });
  resizeHandle.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    resizePointer = event.pointerId;
    resizeHandle.setPointerCapture(event.pointerId);
    resizeHandle.focus();
    document.body.classList.add("library-resizing");
  });
  resizeHandle.addEventListener("pointermove", (event) => {
    if (event.pointerId !== resizePointer) return;
    setLibraryWidth(event.clientX - $("#sidebar").getBoundingClientRect().left);
  });
  function finishLibraryResize(event) {
    if (event.pointerId !== resizePointer) return;
    resizePointer = null;
    document.body.classList.remove("library-resizing");
    writeJson("se-library-width", libraryWidth);
  }
  resizeHandle.addEventListener("pointerup", finishLibraryResize);
  resizeHandle.addEventListener("pointercancel", finishLibraryResize);
  resizeHandle.addEventListener("lostpointercapture", finishLibraryResize);
  resizeHandle.addEventListener("dblclick", () => setLibraryWidth(defaultLibraryWidth, true));

  // The diagram can be tilted from its background or with the Rotate button.
  const depthButton = $("#depth-toggle"), rotateButton = $("#depth-rotate");
  const depthStage = $("#iso-stage"), depthHint = $("#depth-hint");
  let depthEnabled = readJson("se-diagram-depth", true) !== false;
  let viewAngle = 0, tiltPointer = null;
  function setViewAngle(angle) {
    viewAngle = Math.max(-24, Math.min(24, angle));
    depthStage.style.setProperty("--view-y", `${viewAngle}deg`);
    depthStage.style.setProperty("--view-x", `${-Math.abs(viewAngle) * .4}deg`);
  }
  function syncDepth() {
    iso.setDepth(depthEnabled);
    depthButton.setAttribute("aria-pressed", String(depthEnabled));
    rotateButton.hidden = !depthEnabled;
    depthHint.hidden = !depthEnabled;
    depthStage.classList.remove("is-tilting");
    tiltPointer = null;
    if (!depthEnabled) setViewAngle(0);
  }
  depthButton.addEventListener("click", () => {
    depthEnabled = !depthEnabled;
    writeJson("se-diagram-depth", depthEnabled);
    syncDepth();
  });
  rotateButton.addEventListener("click", () => setViewAngle(viewAngle >= 24 ? 0 : viewAngle + 12));
  depthStage.addEventListener("pointerdown", (event) => {
    if (!depthEnabled || event.button !== 0 || event.pointerType !== "mouse" ||
        event.target.closest(".iso-card-node, .iso-block, .iso-dot")) return;
    tiltPointer = { id: event.pointerId, x: event.clientX, angle: viewAngle };
    depthStage.setPointerCapture(event.pointerId);
    depthStage.classList.add("is-tilting");
  });
  depthStage.addEventListener("pointermove", (event) => {
    if (tiltPointer && event.pointerId === tiltPointer.id) setViewAngle(tiltPointer.angle + (event.clientX - tiltPointer.x) * .18);
  });
  function finishTilt(event) {
    if (!tiltPointer || event.pointerId !== tiltPointer.id) return;
    tiltPointer = null;
    depthStage.classList.remove("is-tilting");
  }
  depthStage.addEventListener("pointerup", finishTilt);
  depthStage.addEventListener("pointercancel", finishTilt);
  depthStage.addEventListener("lostpointercapture", finishTilt);
  if (motionButton) motionButton.addEventListener("click", () => { if (document.body.dataset.motion === "off") iso.cancelDepthAnimations(); });
  syncDepth();

  // Toast helper
  let toastTimer = null;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
  }

  // Inline markdown formatting for step explanation (bold & inline code)
  function escapeHtml(s) {
    return (s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
  }
  function renderExplanation(text) {
    const paras = (text || "").split(/\n{2,}/).filter(Boolean);
    return paras.map((p) => {
      let h = escapeHtml(p);
      h = h.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      h = h.replace(/`([^`]+)`/g, "<code>$1</code>");
      h = h.replace(/\n/g, "<br>");
      return `<p>${h}</p>`;
    }).join("");
  }

  // Icons for metric cards & sidebar
  const METRIC_ICONS = {
    users: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    activity: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    clock: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    alert: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    dollar: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/></svg>',
    cpu: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg>',
    layers: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    server: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/></svg>',
    check: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg>'
  };

  // =========================================================================
  // Theme & Language
  // =========================================================================
  function syncThemeIcon() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    $("#btn-theme").setAttribute("aria-pressed", String(isDark));
    $("#theme-icon").innerHTML = isDark
      ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
      : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  }
  syncThemeIcon();

  $("#btn-theme").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("se-theme", next); } catch {}
    syncThemeIcon();
  });

  $("#btn-lang").addEventListener("click", () => {
    toast("Language: English (EN)");
  });

  // =========================================================================
  // Course library: desktop panel and mobile drawer
  // =========================================================================
  const libraryMobile = window.matchMedia("(max-width: 920px)");
  const libraryMenu = $("#btn-menu");
  let libraryOpen = readJson("se-library-open", true) !== false;
  function syncLibraryMenu() {
    const open = ["home", "learn"].includes(state.tab) && (libraryMobile.matches ? sidebar.classList.contains("open") : libraryOpen);
    libraryMenu.setAttribute("aria-expanded", String(open));
    libraryMenu.title = open ? "Close course library" : "Open course library";
  }
  function setLibraryOpen(open, save = true) {
    libraryOpen = open;
    shell.classList.toggle("library-closed", !open);
    homeContainer.classList.toggle("library-closed", !open);
    if (save) writeJson("se-library-open", open);
    syncLibraryMenu();
  }
  function setDrawer(open) {
    const sidebar = $("#sidebar");
    const wasOpen = sidebar.classList.contains("open");
    sidebar.classList.toggle("open", open);
    $("#drawer-backdrop").classList.toggle("open", open);
    syncLibraryMenu();
    // Keyboard users: move focus into the drawer when it opens, back to the menu button when it closes
    if (!libraryMobile.matches || open === wasOpen) return;
    if (open) {
      const target = $("#course-tree .lesson-link.active") || $("#course-tree .mod-toggle");
      if (target) setTimeout(() => target.focus({ preventScroll: false }), 30);
    } else if (sidebar.contains(document.activeElement)) {
      $("#btn-menu").focus();
    }
  }
  libraryMenu.addEventListener("click", () => {
    if (!["home", "learn"].includes(state.tab)) {
      switchTab("learn");
      if (libraryMobile.matches) setDrawer(true);
      else setLibraryOpen(true);
      return;
    }
    if (libraryMobile.matches) setDrawer(!$("#sidebar").classList.contains("open"));
    else setLibraryOpen(!libraryOpen);
  });
  $("#library-close").addEventListener("click", () => {
    if (libraryMobile.matches) setDrawer(false);
    else { setLibraryOpen(false); libraryMenu.focus(); }
  });
  $("#drawer-backdrop").addEventListener("click", () => setDrawer(false));
  libraryMobile.addEventListener("change", () => { setDrawer(false); syncLibraryMenu(); });
  setLibraryOpen(libraryOpen, false);

  // =========================================================================
  // Sidebar Course Tree & Progress
  // =========================================================================
  // Every topic belongs to a category; project groups can nest one level deeper.
  const PARENT_FOLDERS = Object.fromEntries(DATA.modules.map((m) => [m.category, {
    id: `cat:${m.category}`, title: m.categoryTitle, strip: m.category === "dsa" ? /^DSA:\s*/ : null
  }]));
  const CATEGORY_ICONS = {
    "cyber-library": '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11zM9 12l2 2 4-5"/>',
    "ai-library": '<circle cx="12" cy="12" r="4"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M19 5l-3 3m-8 8-3 3"/>',
    programming: '<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-12-4 16"/>',
    fundamentals: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h4"/>',
    dsa: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="m11 7-5 9m7-9 5 9"/>',
    design: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M10 6h7v8M6 10v7h8"/>',
    process: '<path d="M20 8a8 8 0 0 0-14-2L3 9m0-5v5h5m-4 7a8 8 0 0 0 14 2l3-3m0 5v-5h-5"/>',
    cloud: '<path d="M7 19h11a4 4 0 0 0 .5-8 7 7 0 0 0-13.5-1A4.5 4.5 0 0 0 7 19Z"/>',
    backend: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h2m-2 9h2"/>',
    observability: '<path d="M3 13h4l3-8 4 14 3-8h4"/>',
    projects: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    interview: '<path d="M21 11a8 8 0 0 1-8 8H8l-5 3 1.5-6A8 8 0 1 1 21 11Z"/><path d="M8 11h8"/>'
  };
  const categoryIcon = (id) => `<svg class="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CATEGORY_ICONS[id] || CATEGORY_ICONS.design}</svg>`;
  function topicOptions() {
    const groups = new Map();
    DATA.modules.forEach((m) => {
      if (!groups.has(m.categoryTitle)) groups.set(m.categoryTitle, []);
      groups.get(m.categoryTitle).push(m);
    });
    return Array.from(groups, ([title, modules]) => `<optgroup label="${escapeHtml(title)}">${modules.map((m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.title)}</option>`).join("")}</optgroup>`).join("");
  }
  const groupFolderId = (group) => "group:" + group;
  function renderSidebar() {
    $("#sidebar-total").textContent = `${DATA.lessons.length} lessons`;
    const tree = $("#course-tree");
    const frag = document.createDocumentFragment();

    let topNum = 0;
    const folderSvg = (color) => `<svg class="mod-folder" viewBox="0 0 24 24" fill="${color}"><path d="M3 5a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z"/></svg>`;
    const caretSvg = `<svg class="mod-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`;
    const containers = {}; // folder id -> { children, count }
    const makeFolder = (folderId, title, color, lessonIds, into) => {
      const doneAll = lessonIds.filter((id) => state.done.has(id)).length;
      const pOpen = state.openModules.has(folderId);
      const parent = document.createElement("div");
      parent.className = "mod-group mod-parent" + (pOpen ? " open" : "");
      parent.dataset.modId = folderId;
      const category = folderId.startsWith("cat:") ? folderId.slice(4) : null;
      if (category) {
        parent.classList.add("category-group");
        parent.dataset.category = category;
        parent.dataset.library = category;
      }
      const pbtn = document.createElement("button");
      pbtn.className = "mod-toggle";
      pbtn.title = title;
      pbtn.setAttribute("aria-expanded", String(pOpen));
      pbtn.innerHTML = `${category ? categoryIcon(category) : `${caretSvg}${folderSvg(color)}`}<span class="mod-name">${escapeHtml(title)}</span><span class="mod-ratio">${category ? lessonIds.length : `${doneAll}/${lessonIds.length}`}</span>${category ? caretSvg : ""}`;
      pbtn.addEventListener("click", () => {
        if (state.openModules.has(folderId)) state.openModules.delete(folderId);
        else state.openModules.add(folderId);
        parent.classList.toggle("open");
        pbtn.setAttribute("aria-expanded", String(parent.classList.contains("open")));
      });
      parent.appendChild(pbtn);
      const children = document.createElement("div");
      children.className = "mod-children";
      parent.appendChild(children);
      into.appendChild(parent);
      containers[folderId] = { children, count: 0 };
      return containers[folderId];
    };

    const categoryOrder = ["programming", "fundamentals", "ai-library", "cyber-library", "dsa", "design", "process", "cloud", "backend", "observability", "projects", "interview"];
    const rank = (category) => { const i = categoryOrder.indexOf(category); return i < 0 ? categoryOrder.length : i; };
    [...DATA.modules].sort((a, b) => rank(a.category) - rank(b.category)).forEach((mod) => {
      const pf = PARENT_FOLDERS[mod.category];
      let target = frag;
      let shownNum;
      let shownTitle = mod.title;
      if (pf) {
        let box = containers[pf.id];
        if (!box) {
          const mods = DATA.modules.filter((m) => m.category === mod.category);
          box = makeFolder(pf.id, pf.title, mod.color, mods.flatMap((m) => m.lessonIds), frag);
        }
        if (pf.strip) shownTitle = shownTitle.replace(pf.strip, "");
        if (mod.group) {
          const gid = groupFolderId(mod.group);
          let gbox = containers[gid];
          if (!gbox) {
            const gm = DATA.modules.filter((m) => m.group === mod.group);
            gbox = makeFolder(gid, `${++box.count}. ${mod.group}`, mod.color, gm.flatMap((m) => m.lessonIds), box.children);
          }
          if (shownTitle.startsWith(mod.group + ":")) shownTitle = shownTitle.slice(mod.group.length + 1).trim();
          box = gbox;
        }
        shownNum = ++box.count;
        target = box.children;
      } else {
        shownNum = ++topNum;
      }
      const inParent = !!pf;
      const doneInMod = mod.lessonIds.filter((id) => state.done.has(id)).length;
      const isOpen = state.openModules.has(mod.id);

      const group = document.createElement("div");
      group.className = "mod-group" + (isOpen ? " open" : "");
      group.dataset.modId = mod.id;

      const btn = document.createElement("button");
      btn.className = "mod-toggle";
      btn.title = `${shownNum}. ${shownTitle}`; // full name when the sidebar truncates it
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.innerHTML = `
        ${caretSvg}${folderSvg(mod.color)}
        <span class="mod-name">${shownNum}. ${escapeHtml(shownTitle)}</span>
        <span class="mod-ratio">${doneInMod}/${mod.lessonCount}</span>
      `;
      btn.addEventListener("click", () => {
        if (state.openModules.has(mod.id)) state.openModules.delete(mod.id);
        else state.openModules.add(mod.id);
        group.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(group.classList.contains("open")));
      });
      group.appendChild(btn);

      const list = document.createElement("div");
      list.className = "mod-lessons";
      mod.lessonIds.forEach((lid) => {
        const meta = LESSON_MAP[lid];
        if (!meta) return;
        const isDone = state.done.has(lid);
        const isActive = lid === state.lessonId;
        const item = document.createElement("button");
        item.className = "lesson-link" + (isActive ? " active" : "") + (isDone ? " done" : "");
        item.dataset.lessonId = lid;
        const label = meta.lessonNum === 1 ? `${inParent ? shownTitle : meta.moduleTitle} Overview` : meta.title;
        item.innerHTML = isDone
          ? `<svg class="lesson-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><polyline points="8.5 12.5 11 15 16 9.5"/></svg><span class="lesson-link-text">${escapeHtml(label)}</span>`
          : `<svg class="lesson-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg><span class="lesson-link-text">${escapeHtml(label)}</span>`;
        item.addEventListener("click", () => {
          setDrawer(false);
          openLesson(lid, 0, true);
        });
        list.appendChild(item);
      });
      group.appendChild(list);
      target.appendChild(group);
    });

    tree.innerHTML = "";
    tree.appendChild(frag);
    updateProgressBar();
  }

  function updateProgressBar() {
    const total = DATA.lessons.length;
    const doneCount = DATA.lessons.filter((l) => state.done.has(l.id)).length;
    $("#progress-nums").textContent = `${doneCount} / ${total}`;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    $("#progress-fill").style.width = `${pct}%`;
  }

  const libraryFilter = $("#library-filter");
  function filterLibrary() {
    const query = libraryFilter.value.trim().toLowerCase();
    const tree = $("#course-tree"), results = $("#library-results");
    tree.hidden = !!query;
    results.hidden = !query;
    results.replaceChildren();
    if (!query) return;
    const matches = DATA.lessons.filter((l) =>
      `${l.title} ${l.moduleTitle} ${l.categoryTitle || ""}`.toLowerCase().includes(query));
    const caption = document.createElement("p");
    caption.className = "library-result-caption";
    caption.textContent = matches.length ? `${matches.length} matching lessons${matches.length > 80 ? " · showing 80" : ""}` : "No matching lessons";
    results.appendChild(caption);
    const groups = new Map();
    matches.slice(0, 80).forEach((lesson) => {
      const category = lesson.categoryTitle || PARENT_FOLDERS[lesson.category]?.title || "Lessons";
      if (!groups.has(category)) {
        const heading = document.createElement("div");
        heading.className = "library-result-heading";
        heading.textContent = category;
        results.appendChild(heading);
        groups.set(category, heading);
      }
    });
    groups.forEach((heading, category) => {
      const list = document.createElement("div");
      matches.slice(0, 80).filter((l) => (l.categoryTitle || PARENT_FOLDERS[l.category]?.title || "Lessons") === category).forEach((l) => {
        const button = document.createElement("button");
        button.className = "library-result";
        const title = document.createElement("span");
        title.textContent = l.title;
        const sub = document.createElement("small");
        sub.textContent = l.moduleTitle;
        button.append(title, sub);
        button.addEventListener("click", () => openLesson(l.id, 0, true));
        list.appendChild(button);
      });
      heading.after(list);
    });
  }
  libraryFilter.addEventListener("input", filterLibrary);

  // =========================================================================
  // Tab Navigation (Learn / Practice / Blueprints / Cheatsheets)
  // =========================================================================
  function switchTab(tab, updateHash = true) {
    if (tab === "learn" && !state.lessonId) {
      let last = null;
      try { last = localStorage.getItem(KEYS.lastLesson); } catch {}
      const id = last && LESSON_MAP[last] ? last : DEFAULT_LESSON;
      if (updateHash) history.pushState(null, "", `#lesson=${encodeURIComponent(id)}`);
      openLesson(id, 0, true, updateHash);
      return;
    }
    if (tab !== "learn" && state.readingMode) setReadingMode(false, false);
    state.tab = tab;
    placeSidebar(tab);
    document.body.dataset.view = tab;
    if (tab === "home") document.title = "Lohith Learning Studio · Software Engineer";
    if (tab === "learn" && LESSON_MAP[state.lessonId]) document.title = `${LESSON_MAP[state.lessonId].title} · Lohith's Software Engineer`;
    if (tab !== "learn") setDrawer(false);
    syncLibraryMenu();
    if (tab === "home") renderSidebar();
    $$(".nav-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tab);
      if (b.dataset.tab === tab) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    const activeTab = $(".nav-tab.active");
    const tabBar = activeTab?.parentElement;
    if (tabBar && tabBar.scrollWidth > tabBar.clientWidth) {
      const tabRect = activeTab.getBoundingClientRect();
      const barRect = tabBar.getBoundingClientRect();
      tabBar.scrollLeft += tabRect.left - barRect.left - (barRect.width - tabRect.width) / 2;
    }
    $("#view-learn").classList.toggle("hidden", tab !== "learn");
    $("#view-home").hidden = tab !== "home";
    $$(".alt-view").forEach((v) => v.classList.toggle("hidden", v.id !== `view-${tab}`));
    document.dispatchEvent(new CustomEvent("se:tab", { detail: { tab } }));

    if (tab === "practice") ensurePracticeView();
    if (tab === "blueprints") renderBlueprints();
    if (tab === "cheatsheets") renderCheatsheets();

    if (updateHash) {
      if (tab === "home") {
        if (location.hash !== "#home" && location.hash) history.pushState(null, "", "#home");
      } else if (tab === "learn" && state.lessonId) {
        const hash = `#lesson=${encodeURIComponent(state.lessonId)}${state.stepIdx ? `&step=${state.stepIdx + 1}` : ""}`;
        if (location.hash !== hash) history.pushState(null, "", hash);
      } else {
        const hash = `#tab=${tab}`;
        if (location.hash !== hash) history.pushState(null, "", hash);
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  $$(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  $("#brand-link").addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    switchTab("home");
  });

  // =========================================================================
  // Load & Render Lesson
  // =========================================================================
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      // The script has run once loaded; drop the element so visited lessons don't pile up in <head>
      s.onload = () => { s.remove(); resolve(); };
      s.onerror = () => { s.remove(); reject(new Error(`Failed to load ${src}`)); };
      document.head.appendChild(s);
    });
  }

  function renderLessonDiagram(meta) {
    const figure = $("#lesson-diagram");
    const diagram = window.DIAGRAM_INDEX && window.DIAGRAM_INDEX[meta.id];
    if (!figure) return;
    figure.hidden = !diagram;
    if (!diagram) return;
    const src = "assets/diagrams/" + meta.id.split("/").map(encodeURIComponent).join("/") + ".svg";
    $("#lesson-diagram-title").textContent = diagram.kind;
    $("#lesson-diagram-open").href = src;
    const image = $("#lesson-diagram-image");
    image.alt = diagram.kind + " for " + meta.title + ". Text details follow.";
    image.src = src;
    $("#lesson-diagram-legend").hidden = !diagram.conditional;
    const list = $("#lesson-diagram-labels");
    list.replaceChildren();
    const items = diagram.connections.length ? diagram.connections : diagram.labels;
    items.forEach((label) => {
      const li = document.createElement("li");
      li.textContent = label;
      list.appendChild(li);
    });
    figure.querySelector("details").open = false;
  }

  async function openLesson(lessonId, stepIdx = 0, scrollSidebar = false, updateHistory = true) {
    const meta = LESSON_MAP[lessonId];
    if (!meta) return;
    const request = ++lessonRequest;
    if (updateHistory) {
      const hash = `#lesson=${encodeURIComponent(meta.id)}${stepIdx ? `&step=${stepIdx + 1}` : ""}`;
      if (location.hash !== hash) history.pushState(null, "", hash);
    }
    // Stop the previous player's pending work before starting another lesson.
    clearTimeout(state.stepTimer);
    cancelAnimationFrame(state.stepRaf);
    state.transitioning = false;
    state.pendingStep = null;
    state.lesson = null;
    state.stepIdx = stepIdx;
    renderLessonDiagram(meta);
    if (libraryFilter.value) { libraryFilter.value = ""; filterLibrary(); }

    state.lessonId = meta.id;
    state.openModules.add(meta.moduleId);
    if (PARENT_FOLDERS[meta.category]) state.openModules.add(PARENT_FOLDERS[meta.category].id);
    const modOfLesson = DATA.modules.find((m) => m.id === meta.moduleId);
    if (modOfLesson && modOfLesson.group) state.openModules.add(groupFolderId(modOfLesson.group));
    try { localStorage.setItem(KEYS.lastLesson, meta.id); } catch {}

    if (state.tab !== "learn") switchTab("learn", false);
    document.body.dataset.library = meta.category;
    renderSidebar();
    if (scrollSidebar && !state.readingMode) {
      setTimeout(() => {
        const activeEl = $("#course-tree .lesson-link.active");
        if (activeEl) activeEl.scrollIntoView({ block: "nearest" });
      }, 20);
    }

    // Header chrome
    document.title = `${meta.title} · Lohith's Software Engineer`;
    $("#breadcrumb").textContent = `${meta.moduleNum}. ${meta.moduleTitle}  /  Lesson ${meta.lessonNum} of ${meta.lessonTotal}`;
    $("#lesson-title").textContent = meta.title;
    const hook = (meta.hook || "").replace(/^./, (letter) => letter.toUpperCase());
    $("#lesson-hook").textContent = hook;
    if (lessonEntrance) lessonEntrance.cancel();
    const title = $("#lesson-title");
    if (document.body.dataset.motion === "on" && !state.readingMode && title.animate) {
      lessonEntrance = title.animate(
        [{ opacity: .45, transform: "translateY(5px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 260, easing: "cubic-bezier(.2,.7,.2,1)" }
      );
    }
    $("#reading-title").textContent = meta.title;
    $("#reading-hook").textContent = hook;
    const lessonIndex = DATA.lessons.findIndex((l) => l.id === meta.id);
    $("#reading-prev").disabled = lessonIndex <= 0;
    $("#reading-next").disabled = lessonIndex >= DATA.lessons.length - 1;
    const levelTone = meta.level === "Advanced" ? "rose" : meta.level === "Intermediate" ? "peach" : "sage";
    $("#badge-row").innerHTML = `
      <span class="pill pill-peach">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        ${escapeHtml(meta.duration)}
      </span>
      <span class="pill pill-${levelTone}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
        ${escapeHtml(meta.level)}
      </span>
      <span class="pill pill-lavender">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
        ${meta.stepCount} steps
      </span>
    `;

    // Lazy-load lesson JS object
    if (!window.LESSONS[meta.id]) {
      try {
        await loadScript(`assets/js/lessons/${meta.id}.js`);
      } catch (err) {
        if (request !== lessonRequest) return;
        $("#step-explanation").innerHTML = `<p>Could not load lesson data (<code>${escapeHtml(meta.id)}</code>).</p>`;
        return;
      }
      // Another lesson was opened while this one was loading: let that one win
      if (request !== lessonRequest) return;
    }

    if (request !== lessonRequest) return;
    const lesson = window.LESSONS[meta.id];
    if (!lesson) return;
    state.lesson = lesson;
    state.paused = state.readingMode;
    iso.setPaused(state.paused);
    syncPauseButton();

    const clamped = Math.max(0, Math.min(lesson.steps.length - 1, stepIdx));
    // Cancel any in-flight step transition from the previous lesson
    clearTimeout(state.stepTimer);
    cancelAnimationFrame(state.stepRaf);
    state.transitioning = false;
    state.pendingStep = null;
    $("#inspector-body").classList.remove("is-fading");
    $("#step-title").classList.remove("is-fading");

    iso.load(lesson, clamped);
    renderStepper();
    renderObjectives(lesson);
    const goals = $("#reading-objectives");
    goals.replaceChildren();
    goals.hidden = !(lesson.objectives || []).length;
    if (!goals.hidden) {
      const heading = document.createElement("strong");
      heading.textContent = "What you’ll learn";
      const list = document.createElement("ul");
      (lesson.objectives || []).forEach((obj) => {
        const item = document.createElement("li");
        item.textContent = obj.text;
        list.appendChild(item);
      });
      goals.append(heading, list);
    }
    if (state.readingMode) window.scrollTo({ top: 0, behavior: "instant" });
    // Reset metrics cache when switching lessons
    $("#metrics-row").dataset.sig = "";
    goToStep(clamped, false, true);

    // Load original markdown notes asynchronously
    loadMarkdownNotes(meta.notePath, meta.id);

    const canonicalHash = `#lesson=${encodeURIComponent(meta.id)}${clamped ? `&step=${clamped + 1}` : ""}`;
    if (state.tab === "learn" && state.lessonId === meta.id && location.hash !== canonicalHash &&
        new URLSearchParams(location.hash.slice(1)).get("lesson") === meta.id) {
      history.replaceState(null, "", canonicalHash);
    }
  }

  async function loadMarkdownNotes(notePath, lessonId) {
    const target = $("#md-content");
    $("#notes-contents").hidden = true;
    $("#contents-links").replaceChildren();
    target.innerHTML = "<p>Loading full reference notes…</p>";
    try {
      const res = await fetch(notePath);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const md = await res.text();
      if (state.lessonId !== lessonId) return; // a newer lesson's notes own this panel now
      state.noteMd = md;
      state.noteLessonId = lessonId;
      document.dispatchEvent(new CustomEvent("se:notes", { detail: { lessonId, md } }));
      target.innerHTML = window.marked ? window.marked.parse(md, { gfm: true }) : `<pre>${escapeHtml(md)}</pre>`;
      buildNotesContents(target);
      target.querySelectorAll("table").forEach((table) => {
        const scroller = document.createElement("div");
        scroller.className = "table-scroll";
        table.before(scroller);
        scroller.appendChild(table);
      });
      target.querySelectorAll("pre code").forEach((block) => {
        try { if (window.hljs) window.hljs.highlightElement(block); } catch {}
        const pre = block.parentElement;
        if (pre && !pre.querySelector(".copy-code-btn")) {
          const btn = document.createElement("button");
          btn.className = "copy-code-btn";
          btn.textContent = "Copy";
          btn.addEventListener("click", () => copyText(block.textContent, btn));
          pre.appendChild(btn);
        }
      });
      if (lessonId === "interview-prep/revision-checklist") {
        mountRevisionChecklist(target);
      }
    } catch (e) {
      if (state.lessonId !== lessonId) return;
      target.innerHTML = `<p>Could not load notes (<code>${escapeHtml(notePath)}</code>). If viewing from disk, run a local server such as <code>python -m http.server</code>.</p>`;
    }
  }

  function buildNotesContents(target) {
    const links = $("#contents-links");
    const headings = Array.from(target.querySelectorAll(":scope > h2, :scope > h3"));
    links.replaceChildren();
    $("#notes-contents").hidden = !headings.length;
    let subsections = null;
    let subsectionGroup = null;
    let sectionTitle = "";
    const makeLink = (heading, i) => {
      const link = document.createElement("a");
      link.href = `#${heading.id}`;
      link.textContent = heading.textContent;
      link.dataset.sectionIndex = String(i);
      link.addEventListener("click", (e) => {
        e.preventDefault();
        heading.focus({ preventScroll: true });
        heading.scrollIntoView({ block: "start", behavior: prefersReducedMotion() ? "auto" : "smooth" });
      });
      return link;
    };
    headings.forEach((heading, i) => {
      heading.id = `reading-section-${i}`;
      heading.tabIndex = -1;
      if (heading.tagName === "H2") {
        sectionTitle = heading.textContent;
        subsectionGroup = null;
        links.appendChild(makeLink(heading, i));
      } else {
        if (!subsections) {
          subsections = document.createElement("details");
          subsections.className = "contents-subsections";
          const summary = document.createElement("summary");
          summary.textContent = "Subsections";
          subsections.appendChild(summary);
        }
        if (!subsectionGroup) {
          subsectionGroup = document.createElement("div");
          subsectionGroup.className = "contents-subgroup";
          if (sectionTitle) {
            const label = document.createElement("div");
            label.className = "contents-group-label";
            label.textContent = sectionTitle;
            subsectionGroup.appendChild(label);
          }
          subsections.appendChild(subsectionGroup);
        }
        subsectionGroup.appendChild(makeLink(heading, i));
      }
    });
    if (subsections) links.appendChild(subsections);
    updateReadingProgress();
  }

  function setReadingMode(enabled, moveFocus = true) {
    if (state.readingMode === enabled) return;
    state.readingMode = enabled;
    document.body.classList.toggle("reading-mode", enabled);
    $(".reading-masthead").hidden = !enabled;
    $(".reading-nav").hidden = !enabled;
    $$("[data-reading-toggle]").forEach((btn) => {
      btn.innerHTML = enabled ? 'Back to animation <span aria-hidden="true">↗</span>' : 'Read in focus mode <span aria-hidden="true">↗</span>';
      btn.setAttribute("aria-pressed", String(enabled));
    });
    if (enabled) { state.readingWasPaused = state.paused; state.paused = true; }
    else state.paused = state.readingWasPaused;
    iso.setPaused(state.paused);
    syncPauseButton();
    if (enabled) {
      state.notesExpanded = true;
      $("#notes-body").classList.remove("collapsed");
      $("#notes-toggle").setAttribute("aria-expanded", "true");
      $("#notes-toggle-label").textContent = "Hide ▲";
    }
    if (moveFocus) {
      if (enabled) {
        window.scrollTo({ top: 0, behavior: "instant" });
        $("#reading-title").focus({ preventScroll: true });
      } else {
        $(".stage-card [data-reading-toggle]").focus({ preventScroll: true });
        $(".stage-card").scrollIntoView({ block: "start" });
      }
    }
    updateReadingProgress();
  }

  function updateReadingProgress() {
    if (!state.readingMode) return;
    const card = $(".notes-card").getBoundingClientRect();
    const distance = Math.max(1, card.height - window.innerHeight + 64);
    const progress = Math.min(1, Math.max(0, (64 - card.top) / distance));
    $("#reading-progress-fill").style.width = `${progress * 100}%`;
    const headings = Array.from($("#md-content").querySelectorAll(":scope > h2, :scope > h3"));
    let current = -1;
    headings.forEach((h, i) => { if (h.getBoundingClientRect().top <= 100) current = i; });
    $$("#contents-links a").forEach((a) => {
      if (Number(a.dataset.sectionIndex) === current) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }

  $$("[data-reading-toggle]").forEach((btn) => btn.addEventListener("click", () => setReadingMode(!state.readingMode)));
  function adjacentReadingLesson(offset) {
    const index = DATA.lessons.findIndex((l) => l.id === state.lessonId);
    const next = DATA.lessons[index + offset];
    if (next) {
      openLesson(next.id).then(() => {
        if (state.readingMode) $("#reading-title").focus({ preventScroll: true });
      });
    }
  }
  $("#reading-prev").addEventListener("click", () => adjacentReadingLesson(-1));
  $("#reading-next").addEventListener("click", () => adjacentReadingLesson(1));
  const readingSize = $("#reading-size");
  const savedSize = readJson("se-reading-size", "standard");
  readingSize.value = ["standard", "large", "extra"].includes(savedSize) ? savedSize : "standard";
  document.body.dataset.readingSize = readingSize.value;
  readingSize.addEventListener("change", () => {
    document.body.dataset.readingSize = readingSize.value;
    writeJson("se-reading-size", readingSize.value);
    updateReadingProgress();
  });
  let readingFrame = 0;
  window.addEventListener("scroll", () => {
    if (!state.readingMode || readingFrame) return;
    readingFrame = requestAnimationFrame(() => { readingFrame = 0; updateReadingProgress(); });
  }, { passive: true });
  window.addEventListener("resize", updateReadingProgress);

  function mountRevisionChecklist(container) {
    const wrap = document.createElement("div");
    wrap.className = "rev-wrap";
    let filterMode = "all";
    let searchQ = "";

    const render = () => {
      const trackable = DATA.lessons.filter((l) => l.id !== "interview-prep/revision-checklist");
      const total = trackable.length;
      const done = trackable.filter((l) => state.revised.has(l.id)).length;
      const pct = total ? Math.round((done / total) * 100) : 0;

      wrap.innerHTML = `
        <div class="rev-head">
          <div>
            <div class="eyebrow">SAVED IN LOCALSTORAGE</div>
            <strong>${done} / ${total} lessons revised (${pct}%)</strong>
          </div>
          <div class="rev-controls">
            <input type="search" class="filter-input rev-search" placeholder="Filter topics..." value="${escapeHtml(searchQ)}">
            <select class="filter-select rev-filter">
              <option value="all"${filterMode === "all" ? " selected" : ""}>All</option>
              <option value="todo"${filterMode === "todo" ? " selected" : ""}>Remaining</option>
              <option value="done"${filterMode === "done" ? " selected" : ""}>Revised</option>
            </select>
            <button class="btn btn-sm" data-rev-reset>Reset</button>
          </div>
        </div>
        <div class="progress-track" style="margin-bottom:14px"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="rev-groups">
          ${DATA.modules.map((mod) => {
            const items = mod.lessonIds
              .map((id) => LESSON_MAP[id])
              .filter((l) => l && l.id !== "interview-prep/revision-checklist")
              .filter((l) => {
                const isR = state.revised.has(l.id);
                if (filterMode === "done" && !isR) return false;
                if (filterMode === "todo" && isR) return false;
                if (searchQ && !`${l.title} ${mod.title}`.toLowerCase().includes(searchQ.toLowerCase())) return false;
                return true;
              });
            if (!items.length) return "";
            const modDone = mod.lessonIds.filter((id) => state.revised.has(id)).length;
            return `
              <details class="rev-group" data-library="${escapeHtml(mod.category)}" ${searchQ || modDone > 0 ? "open" : ""}>
                <summary>
                  <span>${mod.num}. ${escapeHtml(mod.title)}</span>
                  <span class="pill pill-${mod.accent || "sage"}">${modDone} / ${mod.lessonCount}</span>
                </summary>
                <div class="rev-items">
                  ${items.map((l) => {
                    const checked = state.revised.has(l.id);
                    return `
                      <label class="rev-item${checked ? " is-done" : ""}">
                        <input type="checkbox" data-rev-id="${escapeHtml(l.id)}" ${checked ? "checked" : ""}>
                        <span class="rev-title">${escapeHtml(l.title)}</span>
                        <a href="#lesson=${encodeURIComponent(l.id)}" class="rev-open">Open →</a>
                      </label>
                    `;
                  }).join("")}
                </div>
              </details>
            `;
          }).join("") || `<p class="eyebrow" style="text-align:center;padding:16px">No lessons match this filter.</p>`}
        </div>
      `;

      wrap.querySelector(".rev-search").addEventListener("input", (e) => {
        searchQ = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const inp = wrap.querySelector(".rev-search");
        if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
      });
      wrap.querySelector(".rev-filter").addEventListener("change", (e) => {
        filterMode = e.target.value;
        render();
      });
      wrap.querySelector("[data-rev-reset]").addEventListener("click", () => {
        if (!confirm("Clear all revised checkmarks?")) return;
        state.revised.clear();
        writeJson(KEYS.revised, []);
        render();
        toast("Revision checklist reset");
      });
      wrap.querySelectorAll("input[data-rev-id]").forEach((cb) => {
        cb.addEventListener("change", () => {
          const id = cb.dataset.revId;
          if (cb.checked) state.revised.add(id);
          else state.revised.delete(id);
          writeJson(KEYS.revised, [...state.revised]);
          render();
        });
      });
    };

    render();
    container.prepend(wrap);
  }

  function renderStepper() {
    const track = $("#stepper-track");
    const steps = state.lesson ? state.lesson.steps : [];
    track.innerHTML = steps.map((s, i) => `
      <button class="step-node" data-step="${i}" title="${escapeHtml(s.title)}">
        <span class="step-circle">${i + 1}</span>
        <span class="step-label">${escapeHtml(s.title || s.shortTitle || `Step ${i + 1}`)}</span>
      </button>
    `).join("");

    $$("#stepper-track .step-node").forEach((btn) => {
      btn.addEventListener("click", () => goToStep(Number(btn.dataset.step)));
    });
  }

  function renderObjectives(lesson) {
    const learnList = $("#learn-list");
    learnList.innerHTML = "";
    const frag = document.createDocumentFragment();
    (lesson.objectives || []).forEach((obj, i) => {
      const li = document.createElement("li");
      li.className = "learn-item";
      li.dataset.objStep = String(obj.step);
      li.dataset.objIdx = String(i);
      const chk = document.createElement("span");
      chk.className = "learn-check";
      const txt = document.createElement("span");
      txt.textContent = obj.text;
      li.appendChild(chk);
      li.appendChild(txt);
      frag.appendChild(li);
    });
    learnList.appendChild(frag);
  }

  function syncObjectives(lesson, maxReached) {
    const isDone = state.done.has(lesson.id);
    $$("#learn-list .learn-item").forEach((li) => {
      const reqStep = Math.min(Number(li.dataset.objStep), lesson.steps.length - 1);
      const ticked = maxReached >= reqStep || isDone;
      if (li.classList.contains("done") !== ticked) {
        li.classList.toggle("done", ticked);
        const chk = li.querySelector(".learn-check");
        if (chk) chk.textContent = ticked ? "✓" : "";
      }
    });
  }

  function updateMetricsInPlace(metrics) {
    const mRow = $("#metrics-row");
    const list = metrics || [];
    const sig = list.map((m) => `${m.icon || ""}:${m.label}`).join("|");
    if (mRow.dataset.sig !== sig) {
      mRow.dataset.sig = sig;
      mRow.innerHTML = "";
      const frag = document.createDocumentFragment();
      list.forEach((m) => {
        const card = document.createElement("div");
        card.className = `metric-card is-${m.status || "neutral"}`;
        const lbl = document.createElement("div");
        lbl.className = "metric-label";
        lbl.innerHTML = `${METRIC_ICONS[m.icon] || ""}<span>${escapeHtml(m.label)}</span>`;
        const val = document.createElement("div");
        val.className = "metric-value";
        val.textContent = m.value;
        card.appendChild(lbl);
        card.appendChild(val);
        frag.appendChild(card);
      });
      mRow.appendChild(frag);
      return;
    }
    const cards = mRow.children;
    for (let i = 0; i < list.length; i++) {
      const m = list[i];
      const card = cards[i];
      if (!card) continue;
      const cls = `metric-card is-${m.status || "neutral"}`;
      if (card.className !== cls) card.className = cls;
      const val = card.querySelector(".metric-value");
      if (val && val.textContent !== m.value) val.textContent = m.value;
    }
  }

  function updateInlineCodeText(container, text) {
    // Only touch DOM when source text changes
    if (container.dataset.raw === text) return;
    container.dataset.raw = text;
    container.innerHTML = escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function updateWhatChanged(items) {
    const wcWrap = $("#what-changed-wrap");
    const listEl = $("#what-changed-list");
    const arr = items || [];
    if (!arr.length) {
      wcWrap.hidden = true;
      return;
    }
    wcWrap.hidden = false;
    while (listEl.children.length > arr.length) listEl.lastElementChild.remove();
    arr.forEach((text, i) => {
      let li = listEl.children[i];
      if (!li) {
        li = document.createElement("li");
        listEl.appendChild(li);
      }
      updateInlineCodeText(li, text);
    });
  }

  function applyStepDom(clamped, updateHash) {
    const lesson = state.lesson;
    if (!lesson) return;
    const total = lesson.steps.length;
    const step = lesson.steps[clamped];
    if (!step) return;

    // 1. Diagram (reuses SVG nodes)
    iso.renderStep(clamped);

    // 2. Metrics (reuses card DOM nodes)
    const metricsHook = window.SEApp && window.SEApp.metricsOverride;
    updateMetricsInPlace((metricsHook && metricsHook(step, clamped)) || step.metrics);

    // 3. Stepper
    $("#stepper-counter").textContent = `Step ${clamped + 1} of ${total}`;
    const maxReached = state.stepProgress[lesson.id] ?? clamped;
    $$("#stepper-track .step-node").forEach((btn, i) => {
      btn.classList.toggle("current", i === clamped);
      btn.classList.toggle("done", i < clamped || (i <= maxReached && i !== clamped));
      btn.setAttribute("aria-current", i === clamped ? "step" : "false");
    });
    const curBtn = $(`#stepper-track .step-node[data-step="${clamped}"]`);
    // Centre the current node by scrolling ONLY the stepper's own horizontal
    // scroller. scrollIntoView() also scrolls the page vertically to reach the
    // stepper, which made the Back/Next buttons jump on every click.
    if (curBtn) {
      let sc = curBtn.parentElement;
      while (sc && sc !== document.body && !(sc.scrollWidth > sc.clientWidth && /(auto|scroll)/.test(getComputedStyle(sc).overflowX))) sc = sc.parentElement;
      if (sc && sc !== document.body) {
        const left = curBtn.getBoundingClientRect().left - sc.getBoundingClientRect().left + sc.scrollLeft - (sc.clientWidth - curBtn.offsetWidth) / 2;
        sc.scrollTo({ left: Math.max(0, left), behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }
    }

    // 4. Right inspector (update only changed fields)
    $("#step-counter").textContent = `STEP ${clamped + 1} / ${total}`;
    const tagEl = $("#step-tag");
    const tagText = step.tag || "CONCEPT";
    if (tagEl.textContent !== tagText) tagEl.textContent = tagText;
    const tagCls = `step-tag tag-${tagText}`;
    if (tagEl.className !== tagCls) tagEl.className = tagCls;

    const titleEl = $("#step-title");
    const titleText = step.title || `Step ${clamped + 1}`;
    if (titleEl.textContent !== titleText) titleEl.textContent = titleText;

    const scenEl = $("#step-scenario");
    if (step.scenario) {
      const stxt = `Scenario: ${step.scenario}`;
      if (scenEl.textContent !== stxt) scenEl.textContent = stxt;
      scenEl.hidden = false;
    } else {
      scenEl.hidden = true;
    }

    const expEl = $("#step-explanation");
    if (expEl.dataset.raw !== (step.explanation || "")) {
      expEl.dataset.raw = step.explanation || "";
      expEl.innerHTML = renderExplanation(step.explanation);
    }

    const wo = $("#watch-out");
    if (step.watchOut) {
      updateInlineCodeText($("#watch-out-text"), step.watchOut);
      wo.hidden = false;
    } else {
      wo.hidden = true;
    }

    updateWhatChanged(step.whatChanged);

    const codeBox = $("#code-box");
    // Keep the most recent code on screen so each step can highlight its line in it
    let stepCode = step.code;
    for (let k = clamped; !(stepCode && stepCode.text) && k >= 0; k--) stepCode = lesson.steps[k].code;
    if (stepCode && stepCode.text) {
      const langLabel = (stepCode.lang || "code").toUpperCase();
      $("#code-lang").textContent = langLabel;
      const codeEl = $("#code-text");
      if (codeEl.dataset.raw !== stepCode.text) {
        codeEl.dataset.raw = stepCode.text;
        codeEl.textContent = stepCode.text;
        codeEl.className = stepCode.lang ? `language-${stepCode.lang}` : "";
        delete codeEl.dataset.highlighted;
        try { if (window.hljs) window.hljs.highlightElement(codeEl); } catch {}
      }
      codeBox.hidden = false;
    } else {
      codeBox.hidden = true;
    }

    // Reset scrollable body to top of the new step
    const bodyEl = $("#inspector-body");
    if (bodyEl) bodyEl.scrollTop = 0;

    // 5. Back / Next buttons (fixed width; ellipsis truncation + full title tooltip)
    const backBtn = $("#btn-back");
    backBtn.disabled = clamped === 0;

    const nextBtn = $("#btn-next");
    let nextText;
    if (clamped < total - 1) {
      const nextStep = lesson.steps[clamped + 1];
      const nextLabel = nextStep.shortTitle || `Step ${clamped + 2}`;
      nextText = `Next: ${nextLabel} →`;
    } else {
      const curIdx = DATA.lessons.findIndex((l) => l.id === lesson.id);
      const nextLesson = DATA.lessons[curIdx + 1];
      nextText = nextLesson ? `Next lesson →` : `Course complete ✓`;
    }
    if (nextBtn.textContent !== nextText) nextBtn.textContent = nextText;
    nextBtn.title = nextText;

    // 6. You'll learn checklist (toggles classes only)
    syncObjectives(lesson, maxReached);

    if (updateHash && state.tab === "learn") {
      history.replaceState(null, "", `#lesson=${encodeURIComponent(lesson.id)}${clamped ? `&step=${clamped + 1}` : ""}`);
    }
    document.dispatchEvent(new CustomEvent("se:step", { detail: { lesson, stepIdx: clamped, total } }));
  }

  function goToStep(idx, updateHash = true, immediate = false) {
    const lesson = state.lesson;
    if (!lesson) return;
    const total = lesson.steps.length;
    const clamped = Math.max(0, Math.min(total - 1, idx));

    // Debounce / wait for current transition on rapid clicks or arrow keys
    if (!immediate && state.transitioning) {
      state.pendingStep = { idx: clamped, updateHash };
      return;
    }
    if (!immediate && clamped === state.stepIdx && $("#inspector-body").dataset.loaded === lesson.id) {
      return;
    }

    state.stepIdx = clamped;
    $("#inspector-body").dataset.loaded = lesson.id;

    // Record max step reached
    const prevMax = state.stepProgress[lesson.id] ?? -1;
    if (clamped > prevMax) {
      state.stepProgress[lesson.id] = clamped;
      writeJson(KEYS.stepProgress, state.stepProgress);
    }

    // Mark lesson done when reaching the final step
    if (clamped === total - 1 && !state.done.has(lesson.id)) {
      state.done.add(lesson.id);
      writeJson(KEYS.done, [...state.done]);
      renderSidebar();
    }

    if (immediate || prefersReducedMotion()) {
      cancelAnimationFrame(state.stepRaf);
      state.stepRaf = requestAnimationFrame(() => applyStepDom(clamped, updateHash));
      return;
    }

    // Opacity-only crossfade (85ms out, swap in one rAF, 85ms in = ~170ms total)
    const bodyEl = $("#inspector-body");
    const titleEl = $("#step-title");
    state.transitioning = true;
    bodyEl.classList.add("is-fading");
    titleEl.classList.add("is-fading");

    clearTimeout(state.stepTimer);
    state.stepTimer = setTimeout(() => {
      cancelAnimationFrame(state.stepRaf);
      state.stepRaf = requestAnimationFrame(() => {
        applyStepDom(clamped, updateHash);
        requestAnimationFrame(() => {
          bodyEl.classList.remove("is-fading");
          titleEl.classList.remove("is-fading");
          state.stepTimer = setTimeout(() => {
            state.transitioning = false;
            if (state.pendingStep !== null) {
              const next = state.pendingStep;
              state.pendingStep = null;
              if (next.idx !== state.stepIdx) goToStep(next.idx, next.updateHash, false);
            }
          }, 95);
        });
      });
    }, 85);
  }

  // Controls
  function syncPauseButton() {
    $("#pause-label").textContent = state.paused ? "Play" : "Pause";
    $("#pause-icon").innerHTML = state.paused
      ? '<polygon points="5 3 19 12 5 21 5 3"/>'
      : '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';
  }

  $("#btn-replay").addEventListener("click", () => {
    state.paused = false;
    iso.replay();
    syncPauseButton();
  });

  $("#btn-pause").addEventListener("click", () => {
    state.paused = !state.paused;
    iso.setPaused(state.paused);
    syncPauseButton();
  });

  // The step the lesson is heading to: a step queued during a crossfade, else the current one.
  // Building on it means quick repeated clicks or key presses are not lost.
  function targetStep() {
    return state.pendingStep ? state.pendingStep.idx : state.stepIdx;
  }

  $("#btn-back").addEventListener("click", () => {
    const cur = targetStep();
    if (cur > 0) goToStep(cur - 1);
  });

  function nextIntercepted(idx = targetStep()) {
    const hook = window.SEApp && window.SEApp.beforeNext;
    return !!(hook && hook(idx));
  }

  $("#btn-next").addEventListener("click", () => {
    const lesson = state.lesson;
    if (!lesson) return;
    const cur = targetStep();
    if (cur < lesson.steps.length - 1) {
      if (nextIntercepted(cur)) return;
      goToStep(cur + 1);
    } else {
      const curIdx = DATA.lessons.findIndex((l) => l.id === lesson.id);
      const nextLesson = DATA.lessons[curIdx + 1];
      if (nextLesson) openLesson(nextLesson.id, 0, true);
      else toast("All lessons completed!");
    }
  });

  $("#btn-copy-code").addEventListener("click", (e) => {
    copyText($("#code-text").textContent, e.currentTarget);
  });

  const copyFeedback = new WeakMap();
  async function copyText(text, btn) {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {}
    if (!copied) {
      const focused = document.activeElement;
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
      document.body.appendChild(ta);
      try {
        ta.select();
        copied = document.execCommand("copy");
      } catch {} finally {
        ta.remove();
        focused?.focus({ preventScroll: true });
      }
    }
    if (!copied) {
      toast("Could not copy. Select the code and copy it manually.");
      return;
    }
    const previous = copyFeedback.get(btn);
    if (previous) clearTimeout(previous.timer);
    const label = previous?.label ?? btn.textContent;
    btn.textContent = "Copied!";
    const timer = setTimeout(() => {
      btn.textContent = label;
      copyFeedback.delete(btn);
    }, 1400);
    copyFeedback.set(btn, { label, timer });
  }

  $("#notes-toggle").addEventListener("click", () => {
    state.notesExpanded = !state.notesExpanded;
    $("#notes-body").classList.toggle("collapsed", !state.notesExpanded);
    $("#notes-toggle").setAttribute("aria-expanded", String(state.notesExpanded));
    $("#notes-toggle-label").textContent = state.notesExpanded ? "Hide ▲" : "Show ▼";
  });

  // =========================================================================
  // Ctrl+K Search Modal
  // =========================================================================
  let searchReturnFocus = null;
  function openSearch() {
    if ($("#search-modal").classList.contains("hidden")) searchReturnFocus = document.activeElement;
    $("#search-modal").classList.remove("hidden");
    const inp = $("#search-modal-input");
    inp.value = "";
    inp.focus();
    updateSearchResults("");
  }

  function closeSearch() {
    $("#search-modal").classList.add("hidden");
    // Give focus back to whatever opened the search (button or page)
    const back = searchReturnFocus;
    searchReturnFocus = null;
    if (back && back !== document.body && document.contains(back) && back.offsetParent !== null) back.focus({ preventScroll: true });
  }

  // Keep Tab / Shift+Tab inside an open dialog
  function trapTab(e, container) {
    const items = $$("button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex='-1'])")
      .filter((el) => container.contains(el) && el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || !container.contains(active))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (active === last || !container.contains(active))) { e.preventDefault(); first.focus(); }
  }

  function updateSearchResults(query) {
    const q = query.trim().toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);
    let matches = DATA.lessons;
    if (tokens.length) {
      matches = DATA.lessons.filter((l) => {
        const hay = `${l.title} ${l.moduleTitle} ${l.hook} ${(l.tags || []).join(" ")} ${(l.keywords || []).join(" ")}`.toLowerCase();
        return tokens.every((t) => hay.includes(t));
      });
    } else {
      // Show handcrafted flagship lessons & recent first
      matches = [
        ...DATA.lessons.filter((l) => l.handcrafted),
        ...DATA.lessons.filter((l) => !l.handcrafted).slice(0, 14)
      ];
    }
    state.searchMatches = matches.slice(0, 28);
    state.searchIndex = 0;

    const container = $("#search-results");
    if (!state.searchMatches.length) {
      container.innerHTML = `<div class="search-empty">No lessons matching "${escapeHtml(query)}"</div>`;
      return;
    }

    container.innerHTML = state.searchMatches.map((l, i) => `
      <button class="search-item${i === 0 ? " selected" : ""}" data-idx="${i}" data-library="${escapeHtml(l.category)}">
        <div>
          <div class="search-item-title">${state.done.has(l.id) ? "✓ " : ""}${escapeHtml(l.title)}</div>
          <div class="search-item-sub">${l.moduleNum}. ${escapeHtml(l.moduleTitle)} · ${escapeHtml(l.duration)} · ${l.stepCount} steps</div>
        </div>
        <span class="pill pill-${l.accent || "sage"}">${escapeHtml(l.level)}</span>
      </button>
    `).join("");

    $$("#search-results .search-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = state.searchMatches[Number(btn.dataset.idx)];
        closeSearch();
        if (item) openLesson(item.id, 0, true);
      });
    });
  }

  function highlightSearchItem() {
    $$("#search-results .search-item").forEach((btn, i) => {
      const sel = i === state.searchIndex;
      btn.classList.toggle("selected", sel);
      if (sel) btn.scrollIntoView({ block: "nearest" });
    });
  }

  $("#btn-search").addEventListener("click", openSearch);
  $("#search-modal").addEventListener("click", (e) => {
    if (e.target === $("#search-modal")) closeSearch();
  });
  $("#search-modal-input").addEventListener("input", (e) => updateSearchResults(e.target.value));

  // =========================================================================
  // Keyboard Shortcuts
  // =========================================================================
  document.addEventListener("keydown", (e) => {
    const key = e.key;
    const isMod = e.ctrlKey || e.metaKey;

    if (isMod && key.toLowerCase() === "k") {
      e.preventDefault();
      if ($("#search-modal").classList.contains("hidden")) openSearch();
      else closeSearch();
      return;
    }

    if (!$("#search-modal").classList.contains("hidden")) {
      if (key === "Tab") trapTab(e, $("#search-modal"));
      else if (key === "Escape") { e.preventDefault(); closeSearch(); }
      else if (key === "ArrowDown") {
        e.preventDefault();
        if (state.searchMatches.length) {
          state.searchIndex = (state.searchIndex + 1) % state.searchMatches.length;
          highlightSearchItem();
        }
      } else if (key === "ArrowUp") {
        e.preventDefault();
        if (state.searchMatches.length) {
          state.searchIndex = (state.searchIndex - 1 + state.searchMatches.length) % state.searchMatches.length;
          highlightSearchItem();
        }
      } else if (key === "Enter") {
        e.preventDefault();
        const item = state.searchMatches[state.searchIndex];
        closeSearch();
        if (item) openLesson(item.id, 0, true);
      }
      return;
    }

    if (key === "Escape") {
      if (state.readingMode) { setReadingMode(false); return; }
      setDrawer(false);
      return;
    }

    // Ignore when typing in inputs
    const tag = (e.target && e.target.tagName) || "";
    if (["INPUT", "TEXTAREA", "SELECT"].includes(tag) || (e.target && e.target.isContentEditable)) return;

    if (state.tab !== "learn") return;
    if (state.readingMode) return;
    if (document.querySelector(".fx-modal:not(.hidden)")) return;
    if (e.altKey || isMod) return; // leave browser/OS shortcuts (e.g. Cmd+← back) alone

    // A focused button, link or disclosure should react to Space as usual; a focused
    // code block keeps its arrow keys for scrolling.
    const focusedControl = e.target && e.target.closest && e.target.closest("button, a[href], summary, [role='button'], [tabindex]:not([tabindex='-1'])");
    const inScroller = e.target && e.target.closest && e.target.closest("pre, [role='region']");

    if (key === "ArrowRight") {
      if (inScroller) return;
      e.preventDefault();
      const cur = targetStep();
      if (state.lesson && cur < state.lesson.steps.length - 1 && !nextIntercepted(cur)) goToStep(cur + 1);
    } else if (key === "ArrowLeft") {
      if (inScroller) return;
      e.preventDefault();
      const cur = targetStep();
      if (cur > 0) goToStep(cur - 1);
    } else if ((key || "").toLowerCase() === "r" && !isMod) {
      e.preventDefault();
      state.paused = false;
      iso.replay();
      syncPauseButton();
    } else if (key === " ") {
      if (focusedControl) return;
      e.preventDefault();
      state.paused = !state.paused;
      iso.setPaused(state.paused);
      syncPauseButton();
    }
  });

  // =========================================================================
  // Secondary Views: Practice, Blueprints, Cheatsheets
  // =========================================================================
  let practiceInitDone = false;
  const practiceOpen = new Set(); // question ids whose answer is revealed, kept across re-renders
  async function ensurePracticeView() {
    if (!state.practiceLoaded) {
      $("#practice-list").innerHTML = `<div class="search-empty">Loading interview questions…</div>`;
      try {
        await loadScript("assets/js/practice-data.js");
        state.practiceLoaded = true;
      } catch {
        $("#practice-list").innerHTML = `<div class="search-empty">Could not load practice questions.</div>`;
        return;
      }
    }
    if (!practiceInitDone) {
      practiceInitDone = true;
      const sel = $("#practice-topic");
      sel.innerHTML = `<option value="">All topics (${DATA.modules.length})</option>` + topicOptions();
      sel.addEventListener("change", renderPracticeList);
      $("#practice-search").addEventListener("input", renderPracticeList);
    }
    renderPracticeList();
  }

  function renderPracticeList() {
    const all = window.PRACTICE_DATA || [];
    const q = ($("#practice-search").value || "").trim().toLowerCase();
    const topic = $("#practice-topic").value;
    // count only ids that still exist (questions can be renamed or removed when notes are rebuilt)
    $("#practice-stats").textContent = `${all.filter((item) => state.practiced.has(item.id)).length} / ${all.length} practiced`;

    const filtered = all.filter((item) => {
      if (topic && item.topicId !== topic) return false;
      if (q && !`${item.q} ${item.lessonTitle} ${item.moduleTitle}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const shown = filtered.slice(0, 60);
    const list = $("#practice-list");
    if (!shown.length) {
      list.innerHTML = `<div class="search-empty">No questions match your filter.</div>`;
      return;
    }

    list.innerHTML = shown.map((item) => {
      const done = state.practiced.has(item.id);
      const isOpen = practiceOpen.has(item.id);
      const ansHtml = window.marked ? window.marked.parseInline(item.a) : escapeHtml(item.a);
      return `
        <article class="qa-card${isOpen ? " open" : ""}" data-qid="${escapeHtml(item.id)}" data-library="${escapeHtml(LESSON_MAP[item.lessonId]?.category || "")}">
          <div class="qa-head" role="button" tabindex="0" aria-expanded="${isOpen}">
            <div>
              <span class="pill pill-${item.accent || "sage"}">${escapeHtml(item.moduleTitle)}</span>
              <div class="qa-q">${done ? "✓ " : ""}${escapeHtml(item.q)}</div>
            </div>
            <span class="eyebrow">Reveal ▼</span>
          </div>
          <div class="qa-a">
            <div>${ansHtml}</div>
            <div class="qa-actions">
              <button class="btn btn-sm ${done ? "btn-primary" : ""}" data-action="toggle">${done ? "✓ Practiced" : "Mark practiced"}</button>
              <button class="btn btn-sm" data-action="open" data-lesson="${escapeHtml(item.lessonId)}">Open lesson →</button>
            </div>
          </div>
        </article>
      `;
    }).join("") + (filtered.length > 60 ? `<div class="search-empty">Showing first 60 of ${filtered.length} questions — filter by topic or keyword to narrow down.</div>` : "");

    $$("#practice-list .qa-card").forEach((card) => {
      const qid = card.dataset.qid;
      const head = card.querySelector(".qa-head");
      head.addEventListener("click", () => {
        const open = card.classList.toggle("open");
        head.setAttribute("aria-expanded", String(open));
        if (open) practiceOpen.add(qid); else practiceOpen.delete(qid);
      });
      head.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); head.click(); }
      });
      card.querySelector('[data-action="toggle"]').addEventListener("click", (e) => {
        e.stopPropagation();
        if (state.practiced.has(qid)) state.practiced.delete(qid);
        else state.practiced.add(qid);
        writeJson(KEYS.practiced, [...state.practiced]);
        renderPracticeList(); // keeps this card open (practiceOpen)
        const again = $$("#practice-list .qa-card").find((c) => c.dataset.qid === qid);
        if (again) again.querySelector('[data-action="toggle"]').focus({ preventScroll: true });
      });
      card.querySelector('[data-action="open"]').addEventListener("click", (e) => {
        e.stopPropagation();
        openLesson(e.currentTarget.dataset.lesson, 0, true);
      });
    });
  }

  let blueprintsRendered = false;
  function renderBlueprints() {
    if (blueprintsRendered) return;
    blueprintsRendered = true;
    const items = DATA.lessons.filter((l) => l.isBlueprint);
    $("#blueprints-count").textContent = `${items.length} blueprints`;
    $("#blueprints-grid").innerHTML = items.map((l) => `
      <button class="catalog-card" data-lesson="${escapeHtml(l.id)}" data-library="${escapeHtml(l.category)}">
        <div class="badge-row">
          <span class="pill pill-${l.accent || "sage"}">${l.moduleNum}. ${escapeHtml(l.moduleTitle)}</span>
          ${l.handcrafted ? `<span class="pill pill-peach">Featured</span>` : ""}
        </div>
        <h2>${escapeHtml(l.title)}</h2>
        <p>${escapeHtml(l.hook)}</p>
        <div class="catalog-card-foot">
          <span>${escapeHtml(l.duration)} · ${l.stepCount} steps</span>
          <span>Launch →</span>
        </div>
      </button>
    `).join("");
    $$("#blueprints-grid .catalog-card").forEach((c) => {
      c.addEventListener("click", () => openLesson(c.dataset.lesson, 0, true));
    });
  }

  let cheatsheetsRendered = false;
  function renderCheatsheets() {
    if (cheatsheetsRendered) return;
    cheatsheetsRendered = true;
    const items = DATA.lessons.filter((l) => l.isCheatsheet);
    $("#cheatsheets-count").textContent = `${items.length} cheatsheets`;
    $("#cheatsheets-grid").innerHTML = items.map((l) => `
      <button class="catalog-card" data-lesson="${escapeHtml(l.id)}" data-library="${escapeHtml(l.category)}">
        <div class="badge-row">
          <span class="pill pill-${l.accent || "peach"}">${l.moduleNum}. ${escapeHtml(l.moduleTitle)}</span>
          <span class="pill pill-lavender">Reference</span>
        </div>
        <h2>${escapeHtml(l.title)}</h2>
        <p>${escapeHtml(l.hook)}</p>
        <div class="catalog-card-foot">
          <span>${escapeHtml(l.duration)} · Copyable commands</span>
          <span>Open →</span>
        </div>
      </button>
    `).join("");
    $$("#cheatsheets-grid .catalog-card").forEach((c) => {
      c.addEventListener("click", () => openLesson(c.dataset.lesson, 0, true));
    });
  }

  // =========================================================================
  // Start Here: Recommended Study Path
  // =========================================================================
  const STUDY_STAGES = [
    { label: "1. Core Java & Testing", ids: ["java", "spring-boot", "jpa-hibernate", "maven", "testing", "python"] },
    { label: "2. CS & Databases", ids: ["dbms", "nosql", "os", "cn"] },
    { label: "3. Daily Tools & Process", ids: ["git", "linux", "tomcat", "nginx", "devops-setup", "sdlc", "cicd"] },
    { label: "4. Design & APIs", ids: ["lld", "lld-problems", "api-design", "hld", "microservices", "spring-cloud"] },
    { label: "5. Cloud, Scale & Security", ids: ["docker", "aws", "azure", "redis", "kafka", "rabbitmq", "elasticsearch", "rate-limiting", "security", "kubernetes", "terraform", "ansible"] },
    { label: "6. Observe & Interview", ids: ["logging", "prometheus", "grafana", "interview-prep"] },
    { label: "7. DSA Patterns", ids: ["dsa-roadmap", "dsa-arrays-hashing", "dsa-two-pointers", "dsa-sliding-window", "dsa-prefix-kadane", "dsa-stack", "dsa-binary-search", "dsa-linked-list", "dsa-trees", "dsa-tries", "dsa-heap", "dsa-backtracking", "dsa-graphs", "dsa-advanced-graphs", "dsa-dp-1d", "dsa-dp-2d", "dsa-greedy", "dsa-intervals", "dsa-math-matrix", "dsa-bit-manipulation", "dsa-sorting"] },
    { label: "8. Projects", ids: ["zepto-architecture", "zepto-flows", "zepto-platform", "zepto-devops", "zepto-interview", "devops-projects"] },
    { label: "9. Artificial Intelligence", ids: ["data-foundations", "ai-foundations", "machine-learning", "deep-learning", "generative-ai", "llms", "rag", "agentic-ai", "ollama", "local-models", "ai-projects"] }
  ];

  function renderStartPath() {
    const body = $("#start-path-body");
    if (!body) return;
    const modMap = Object.fromEntries(DATA.modules.map((m) => [m.id, m]));
    let num = 1;
    body.innerHTML = STUDY_STAGES.map((st) => `
      <div class="path-stage">
        <div class="path-stage-label">${escapeHtml(st.label)}</div>
        <div class="path-pills">
          ${st.ids.map((id) => {
            const mod = modMap[id];
            if (!mod) return "";
            const isCur = state.lessonId && (state.lessonId === id || state.lessonId.startsWith(id + "/"));
            const isDone = mod.lessonIds.every((lid) => state.done.has(lid));
            return `<button class="path-pill${isDone ? " is-done" : ""}${isCur ? " is-current" : ""}" data-path-topic="${id}">${isDone ? "✓" : num++ + "."} ${escapeHtml(mod.title)}</button>`;
          }).join("")}
        </div>
      </div>
    `).join("");
    body.querySelectorAll("[data-path-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLesson(btn.dataset.pathTopic, 0, true);
        renderStartPath();
      });
    });
  }

  let pathOpen = false;
  try { pathOpen = localStorage.getItem("se-path-open") === "true"; } catch {}
  const pathCountEl = $("#start-path-count");
  if (pathCountEl) {
    const known = new Set(DATA.modules.map((m) => m.id));
    pathCountEl.textContent = String(STUDY_STAGES.reduce((n, st) => n + st.ids.filter((id) => known.has(id)).length, 0));
  }
  function syncStartPathToggle() {
    const body = $("#start-path-body");
    const btn = $("#start-path-toggle");
    const lbl = $("#start-path-label");
    if (!body || !btn || !lbl) return;
    body.classList.toggle("collapsed", !pathOpen);
    btn.setAttribute("aria-expanded", String(pathOpen));
    lbl.textContent = pathOpen ? "Hide ▲" : "Show path ▼";
  }
  const spToggle = $("#start-path-toggle");
  if (spToggle) {
    $("#studio-path").addEventListener("click", () => {
      if (!pathOpen) spToggle.click();
      spToggle.scrollIntoView({ block: "nearest", behavior: prefersReducedMotion() ? "auto" : "smooth" });
    });
    spToggle.addEventListener("click", () => {
      pathOpen = !pathOpen;
      try { localStorage.setItem("se-path-open", String(pathOpen)); } catch {}
      if (pathOpen) renderStartPath();
      syncStartPathToggle();
    });
    if (pathOpen) renderStartPath();
    syncStartPathToggle();
  }

  // =========================================================================
  // Initial Route Boot
  // =========================================================================
  const ALT_TABS = ["practice", "blueprints", "cheatsheets", "review", "progress"];
  function parseHash() {
    const raw = (location.hash || "").replace(/^#/, "");
    const p = new URLSearchParams(raw);
    const n = parseInt(p.get("step"), 10);
    return {
      tab: !raw || raw === "home" ? "home" : p.get("tab"),
      lesson: p.get("lesson"),
      hasStep: Number.isFinite(n),
      step: Number.isFinite(n) ? Math.max(0, n - 1) : 0
    };
  }

  function rejectUnknownRoute(route) {
    const knownTabs = ["home", "learn", ...ALT_TABS];
    if ((route.lesson !== null && !LESSON_MAP[route.lesson]) ||
        (route.tab !== null && !knownTabs.includes(route.tab))) {
      history.replaceState(null, "", "#home");
      switchTab("home", false);
      toast("Page not found. Choose a course from the library.");
      return true;
    }
    return false;
  }

  function boot() {
    const route = parseHash();
    if (rejectUnknownRoute(route)) return;
    if (route.tab === "home") {
      switchTab("home", false);
    } else if (route.tab === "learn") {
      switchTab("learn", false);
    } else if (route.tab && ALT_TABS.includes(route.tab)) {
      switchTab(route.tab, false);
    } else if (route.lesson && LESSON_MAP[route.lesson]) {
      openLesson(route.lesson, route.step, true, false);
    } else {
      let last = null;
      try { last = localStorage.getItem(KEYS.lastLesson); } catch {}
      const startId = last && LESSON_MAP[last] ? last : DEFAULT_LESSON;
      openLesson(startId, 0, true, false);
    }
  }

  window.addEventListener("hashchange", () => {
    const route = parseHash();
    if (rejectUnknownRoute(route)) return;
    if (route.tab === "home") {
      switchTab("home", false);
    } else if (route.tab === "learn") {
      switchTab("learn", false);
    } else if (route.tab && ALT_TABS.includes(route.tab)) {
      switchTab(route.tab, false);
    } else if (route.lesson && LESSON_MAP[route.lesson]) {
      if (route.lesson !== state.lessonId || !state.lesson) {
        // Links inside notes / flashcards: show the new lesson from its top
        openLesson(route.lesson, route.step, true, false).then(() => window.scrollTo({ top: 0, behavior: "instant" }));
      } else {
        // Same lesson: come back to Learn from another tab and honour an explicit &step=N
        if (state.tab !== "learn") switchTab("learn", false);
        if (route.step !== state.stepIdx) goToStep(route.step, false);
      }
    }
  });

  // Skip link: jump keyboard focus past the header and course tree to the current view
  const skip = $("#skip-link");
  if (skip) skip.addEventListener("click", (e) => {
    e.preventDefault();
    const target = state.tab === "learn" ? $("#lesson-title") : $(`#view-${state.tab} h1`);
    if (!target) return;
    target.setAttribute("tabindex", "-1");
    target.focus();
  });

  window.SEApp = Object.assign(window.SEApp || {}, {
    state, iso, DATA, LESSON_MAP, KEYS, topicOptions,
    goToStep, openLesson, switchTab, readJson, writeJson, escapeHtml, loadScript, toast, copyText,
    refreshStep() { if (state.lesson) applyStepDom(state.stepIdx, false); },
    setPaused(p) { state.paused = !!p; iso.setPaused(state.paused); syncPauseButton(); }
  });
  document.dispatchEvent(new CustomEvent("se:ready"));

  boot();
})();
