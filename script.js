const notes = [
  {
    id: "n1",
    title: "Quantum Motion",
    updated: "Edited 12 min ago",
    category: "Physics",
    preview: "Map particle behavior into waves, energy states, and plain-language explanations.",
    body: "Quantum motion is easiest to hold when we move from intuition to equation. Start with the particle as a wave packet, then track how the packet spreads over time.\n\nThe wave equation becomes more useful once we annotate each symbol with meaning rather than memorizing it in isolation.\n\nKey idea: every equation line should answer what changes, why it changes, and what stays conserved."
  },
  {
    id: "n2",
    title: "Wave Equation",
    updated: "Edited 48 min ago",
    category: "Formulas",
    preview: "Convert the dense derivation into three steps, one sketch, and a revision prompt.",
    body: "The wave equation connects curvature with acceleration. If the curve bends sharply, the system responds more strongly.\n\nBreak it down into shape, rate, and boundary conditions.\n\nA good study version shows one diagram, one formula, and one sentence of meaning for each stage."
  },
  {
    id: "n3",
    title: "Flashcards for EM",
    updated: "Yesterday",
    category: "Revision",
    preview: "Generate retrieval practice from Maxwell identities, units, and common traps.",
    body: "Flashcards should stay short, concrete, and slightly difficult.\n\nQ: What does Gauss's law measure?\nA: Net electric flux proportional to enclosed charge.\n\nQ: Which mistake loses marks fastest?\nA: Mixing field direction with potential change."
  },
  {
    id: "n4",
    title: "Essay Draft",
    updated: "Yesterday",
    category: "Essays",
    preview: "Tighten thesis, simplify the middle section, and make the ending sound decisive.",
    body: "The essay lands best when the thesis appears in the opening paragraph with one sharp contrast.\n\nEvery body paragraph should carry one claim, one piece of evidence, and one sentence of interpretation."
  },
  {
    id: "n5",
    title: "Exam Plan",
    updated: "2 days ago",
    category: "Planning",
    preview: "Prioritize what still moves the grade and remove low-return review loops.",
    body: "A useful crash plan is strict but calm. Rank each topic by marks, confidence, and time required. Then study the highest-yield items first."
  }
];

const smartFolders = [
  { name: "Physics", count: 18, detail: "Concept maps, derivations, and worked examples." },
  { name: "Formulas", count: 9, detail: "High-signal equations grouped by meaning." },
  { name: "Essays", count: 12, detail: "Drafts, outlines, and argument structures." },
  { name: "Revision", count: 24, detail: "Flashcards, quizzes, and weak-topic lists." }
];

const flashcards = [
  { front: "Wave equation", back: "Curvature drives change. Explain the shape before solving." },
  { front: "Essay body", back: "Claim, evidence, interpretation. Nothing extra." },
  { front: "Crash plan", back: "Marks first, confidence second, perfection last." }
];

const aiActions = [
  { title: "Summarize", detail: "Condense the note into the clearest essential ideas." },
  { title: "Explain", detail: "Turn the dense section into a simpler walkthrough." },
  { title: "Flashcards", detail: "Create short revision prompts from what matters most." },
  { title: "Clean up", detail: "Fix structure, grammar, and duplicated thoughts." }
];

const lessonSlides = [
  {
    kicker: "Slide 1",
    title: "From dense note to quick mental model",
    copy: "Start with the simplest story: when a system bends, it responds. The wave equation tracks that response through space and time without losing the shape underneath.",
    cards: [
      { title: "See it", text: "Shape tells you what the system wants to do next." },
      { title: "Name it", text: "Curvature links directly to change." },
      { title: "Use it", text: "Boundary conditions decide the final behavior." }
    ]
  },
  {
    kicker: "Slide 2",
    title: "Three anchors that make the formula stick",
    copy: "Instead of memorizing symbols alone, pin each term to a role. One term describes shape, one describes motion, and one reflects the medium or constraints.",
    cards: [
      { title: "Shape", text: "What the curve looks like right now." },
      { title: "Motion", text: "How quickly the state changes over time." },
      { title: "Constraint", text: "What the environment allows or blocks." }
    ]
  },
  {
    kicker: "Slide 3",
    title: "Revision in seconds",
    copy: "Ask one active question: if curvature increases, what changes first? That prompt forces understanding instead of passive rereading.",
    cards: [
      { title: "Question", text: "What does a sharper bend imply?" },
      { title: "Trap", text: "Do not separate the equation from its physical meaning." },
      { title: "Exam move", text: "Sketch before deriving when time is tight." }
    ]
  }
];

const appState = {
  themeMode: "auto",
  simulatedOffline: false,
  activeNoteId: "n2",
  lessonIndex: 0,
  studentMode: true
};

const elements = {
  recentNotes: document.getElementById("recentNotes"),
  smartFolders: document.getElementById("smartFolders"),
  flashcards: document.getElementById("flashcards"),
  progressBar: document.getElementById("progressBar"),
  progressLabel: document.getElementById("progressLabel"),
  noteTitle: document.getElementById("noteTitle"),
  noteBody: document.getElementById("noteBody"),
  searchInput: document.getElementById("searchInput"),
  aiSheet: document.getElementById("aiSheet"),
  aiStatus: document.getElementById("aiStatus"),
  aiActions: document.getElementById("aiActions"),
  themeModeButton: document.getElementById("themeModeButton"),
  themePreferenceButton: document.getElementById("themePreferenceButton"),
  offlineToggle: document.getElementById("offlineToggle"),
  editorStatus: document.getElementById("editorStatus"),
  lessonModal: document.getElementById("lessonModal"),
  lessonSlide: document.getElementById("lessonSlide"),
  lessonTitle: document.getElementById("lessonTitle"),
  panicModal: document.getElementById("panicModal"),
  panicPlan: document.getElementById("panicPlan"),
  countdownLabel: document.getElementById("countdownLabel"),
  examTimeInput: document.getElementById("examTimeInput"),
  panicTopicsInput: document.getElementById("panicTopicsInput"),
  toastStack: document.getElementById("toastStack"),
  settingsPanel: document.getElementById("settingsPanel"),
  apiKeyField: document.getElementById("apiKeyField"),
  byokToggle: document.getElementById("byokToggle"),
  studentModeToggle: document.getElementById("studentModeToggle"),
  syncStatus: document.getElementById("syncStatus"),
  graphSurface: document.getElementById("graphSurface")
};

function detectAutoTheme() {
  const hour = new Date().getHours();
  return hour >= 7 && hour < 19 ? "light" : "dark";
}

function applyTheme() {
  const theme = appState.themeMode === "auto" ? detectAutoTheme() : appState.themeMode;
  document.body.dataset.theme = theme;
  elements.themeModeButton.textContent = `Theme: ${capitalize(appState.themeMode)}`;
  elements.themePreferenceButton.textContent = capitalize(appState.themeMode);
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function getOnlineState() {
  return navigator.onLine && !appState.simulatedOffline;
}

function renderNotes(filter = "") {
  const term = filter.trim().toLowerCase();
  const visibleNotes = notes.filter((note) => {
    const haystack = `${note.title} ${note.preview} ${note.body} ${note.category}`.toLowerCase();
    return haystack.includes(term);
  });

  elements.recentNotes.innerHTML = "";

  if (!visibleNotes.length) {
    elements.recentNotes.innerHTML = `<article class="note-card"><div><p class="eyebrow">No matches</p><h4>Nothing feels lost</h4></div><p>Try a broader term or open a fresh note. Monarch Mind keeps every idea one step away.</p><time>Search stays instant</time></article>`;
    return;
  }

  visibleNotes.forEach((note) => {
    const button = document.createElement("button");
    button.className = "note-card";
    button.type = "button";
    button.dataset.noteId = note.id;
    button.innerHTML = `
      <div>
        <p class="eyebrow">${note.category}</p>
        <h4>${note.title}</h4>
      </div>
      <p>${note.preview}</p>
      <time>${note.updated}</time>
    `;
    button.addEventListener("click", () => openNote(note.id));
    elements.recentNotes.appendChild(button);
  });
}

function renderSmartFolders() {
  elements.smartFolders.innerHTML = smartFolders.map((folder) => `
    <button class="folder-card" type="button">
      <p class="eyebrow">${folder.count} notes</p>
      <h4>${folder.name}</h4>
      <p class="folder-meta">${folder.detail}</p>
    </button>
  `).join("");
}

function renderFlashcards() {
  elements.flashcards.innerHTML = flashcards.map((card) => `
    <article class="flashcard">
      <p class="eyebrow">Flashcard</p>
      <strong>${card.front}</strong>
      <p>${card.back}</p>
    </article>
  `).join("");
}

function renderAiActions() {
  elements.aiActions.innerHTML = aiActions.map((action) => `
    <button class="ai-action" type="button" data-toast="${action.title}">
      <strong>${action.title}</strong>
      <p>${action.detail}</p>
    </button>
  `).join("");

  elements.aiActions.querySelectorAll(".ai-action").forEach((button) => {
    button.addEventListener("click", () => {
      if (!getOnlineState()) {
        showToast("AI is paused until you reconnect.");
        return;
      }

      showToast(`${button.dataset.toast} is ready for this note.`);
    });
  });
}

function refreshAiStatus() {
  if (getOnlineState()) {
    elements.aiStatus.textContent = "Connected. Choose one focused action, and Monarch Mind stays out of the way.";
    elements.editorStatus.textContent = "Autosaving locally. AI connected and ready.";
    elements.syncStatus.textContent = "Local first. Cloud and AI are available right now.";
  } else {
    elements.aiStatus.textContent = "You are offline. Writing and local study tools still work. AI actions return the moment you reconnect.";
    elements.editorStatus.textContent = "Autosaving locally. AI features return when connected.";
    elements.syncStatus.textContent = "Local only for now. Your notes stay available without network access.";
  }

  elements.offlineToggle.textContent = getOnlineState() ? "Online" : "Offline";
}

function openNote(noteId) {
  const note = notes.find((item) => item.id === noteId);
  if (!note) return;

  appState.activeNoteId = noteId;
  elements.noteTitle.value = note.title;
  elements.noteBody.value = note.body;

  elements.recentNotes.querySelectorAll(".note-card").forEach((card) => {
    const active = card.dataset.noteId === noteId;
    card.style.borderColor = active ? "var(--accent)" : "";
    card.style.background = active ? "color-mix(in srgb, var(--accent-soft) 58%, var(--surface))" : "";
  });

  elements.graphSurface.querySelectorAll(".graph-node").forEach((node) => {
    node.classList.toggle("graph-node-focus", node.dataset.noteId === noteId);
  });
}

function cycleThemeMode() {
  const modes = ["auto", "light", "dark"];
  const nextIndex = (modes.indexOf(appState.themeMode) + 1) % modes.length;
  appState.themeMode = modes[nextIndex];
  applyTheme();
  showToast(`Theme set to ${capitalize(appState.themeMode)}.`);
}

function toggleOffline() {
  appState.simulatedOffline = !appState.simulatedOffline;
  refreshAiStatus();
  showToast(appState.simulatedOffline ? "Offline mode enabled." : "Back online.");
}

function toggleAiSheet(forceOpen) {
  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : elements.aiSheet.classList.contains("hidden");
  elements.aiSheet.classList.toggle("hidden", !shouldOpen);
}

function renderLessonSlide() {
  const slide = lessonSlides[appState.lessonIndex];
  elements.lessonTitle.textContent = notes.find((note) => note.id === appState.activeNoteId)?.title || "Visual lesson";
  elements.lessonSlide.innerHTML = `
    <span class="lesson-kicker">${slide.kicker}</span>
    <h4>${slide.title}</h4>
    <p>${slide.copy}</p>
    <div class="lesson-grid">
      ${slide.cards.map((card) => `
        <article class="mini-card">
          <strong>${card.title}</strong>
          <p>${card.text}</p>
        </article>
      `).join("")}
    </div>
  `;
}

function changeLesson(direction) {
  appState.lessonIndex = (appState.lessonIndex + direction + lessonSlides.length) % lessonSlides.length;
  renderLessonSlide();
}

function toggleStudentMode() {
  appState.studentMode = elements.studentModeToggle.checked;
  const panels = document.querySelectorAll(".student-panel .flashcard, .student-panel .progress-card");
  panels.forEach((panel) => panel.classList.toggle("dimmed", !appState.studentMode));
  showToast(appState.studentMode ? "Student mode on." : "Student mode paused.");
}

function buildCrashPlan() {
  const topics = elements.panicTopicsInput.value
    .split(/\n+/)
    .map((item) => item.trim())
    .filter(Boolean);

  const totalMinutes = getMinutesUntilExam(elements.examTimeInput.value);
  const segments = Math.max(topics.length, 1);
  const blockMinutes = Math.max(20, Math.floor(totalMinutes / (segments + 1)));

  elements.countdownLabel.textContent = formatMinutes(totalMinutes);
  elements.panicPlan.innerHTML = topics.map((topic, index) => `
    <article class="plan-step">
      <p class="eyebrow">Priority ${index + 1}</p>
      <strong>${topic}</strong>
      <p>${blockMinutes} min focus block. Aim for one core idea, one worked example, one active recall pass.</p>
    </article>
  `).join("");

  if (!topics.length) {
    elements.panicPlan.innerHTML = `
      <article class="plan-step">
        <p class="eyebrow">Reset</p>
        <strong>Start with one topic</strong>
        <p>List the highest-mark topic first, then rebuild the crash plan from there.</p>
      </article>
    `;
  }
}

function getMinutesUntilExam(timeValue) {
  const now = new Date();
  const [hours, minutes] = timeValue.split(":").map(Number);
  const exam = new Date(now);
  exam.setHours(hours, minutes, 0, 0);

  if (exam <= now) {
    exam.setDate(exam.getDate() + 1);
  }

  return Math.round((exam - now) / 60000);
}

function formatMinutes(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes}m`;
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  elements.toastStack.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2600);
}

function createNewNote() {
  appState.activeNoteId = "";
  elements.noteTitle.value = "";
  elements.noteBody.value = "";
  elements.noteTitle.focus();
  elements.recentNotes.querySelectorAll(".note-card").forEach((card) => {
    card.style.borderColor = "";
    card.style.background = "";
  });
  showToast("Fresh note ready.");
}

function toggleSettingsPanel() {
  elements.settingsPanel.classList.toggle("hidden");
}

function attachEvents() {
  document.getElementById("themeModeButton").addEventListener("click", cycleThemeMode);
  document.getElementById("themePreferenceButton").addEventListener("click", cycleThemeMode);
  document.getElementById("offlineToggle").addEventListener("click", toggleOffline);
  document.getElementById("aiToggle").addEventListener("click", () => toggleAiSheet(true));
  document.getElementById("closeAiSheet").addEventListener("click", () => toggleAiSheet(false));
  document.getElementById("visualLessonToggle").addEventListener("click", () => {
    renderLessonSlide();
    elements.lessonModal.classList.remove("hidden");
  });
  document.getElementById("closeLessonModal").addEventListener("click", () => {
    elements.lessonModal.classList.add("hidden");
  });
  document.getElementById("lessonPrev").addEventListener("click", () => changeLesson(-1));
  document.getElementById("lessonNext").addEventListener("click", () => changeLesson(1));
  document.getElementById("panicModeToggle").addEventListener("click", () => {
    buildCrashPlan();
    elements.panicModal.classList.remove("hidden");
  });
  document.getElementById("closePanicModal").addEventListener("click", () => {
    elements.panicModal.classList.add("hidden");
  });
  document.getElementById("generatePlanButton").addEventListener("click", () => {
    buildCrashPlan();
    showToast("Crash plan refreshed.");
  });
  document.getElementById("newNoteButton").addEventListener("click", createNewNote);
  document.getElementById("settingsToggle").addEventListener("click", toggleSettingsPanel);
  document.getElementById("byokToggle").addEventListener("change", (event) => {
    elements.apiKeyField.classList.toggle("hidden", !event.target.checked);
  });
  document.getElementById("studentModeToggle").addEventListener("change", toggleStudentMode);
  document.getElementById("focusGraphButton").addEventListener("click", () => {
    showToast("Showing the strongest knowledge links.");
  });
  document.getElementById("viewAllButton").addEventListener("click", () => {
    showToast("All notes stay one search away.");
  });
  elements.searchInput.addEventListener("input", (event) => {
    const term = event.target.value.trim().toLowerCase();
    renderNotes(term);
    const first = notes.find((note) => {
      const haystack = `${note.title} ${note.preview} ${note.body} ${note.category}`.toLowerCase();
      return haystack.includes(term);
    });
    if (first) {
      openNote(first.id);
    }
  });
  window.addEventListener("online", refreshAiStatus);
  window.addEventListener("offline", refreshAiStatus);
  document.querySelectorAll(".graph-node").forEach((node) => {
    node.addEventListener("click", () => openNote(node.dataset.noteId));
  });
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) {
    return;
  }

  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('./sw.js');
    } catch (error) {
      console.warn('Service worker registration skipped:', error);
    }
  });
}

function initialize() {
  renderNotes();
  renderSmartFolders();
  renderFlashcards();
  renderAiActions();
  applyTheme();
  refreshAiStatus();
  openNote(appState.activeNoteId);
  buildCrashPlan();
  attachEvents();
  registerServiceWorker();
}

initialize();



