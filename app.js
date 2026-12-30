/* San Marcos Med Master — Lógica principal 100% offline (localStorage) */
(function () {
  "use strict";

  const STORAGE_KEY = "sm_med_master_v1";
  const BLOCKS = [
    "Habilidades",
    "Ciencias Naturales",
    "Matemática",
    "Comunicación y Humanidades",
    "Ciencias Sociales"
  ];
  const LETTERS = ["A", "B", "C", "D", "E"];
  const VIEW_TITLES = {
    dashboard: "Dashboard de Progreso",
    checklist: "Checklist de Temas y Minirresúmenes",
    sheets: "Biblioteca de Fichas Rápidas",
    quiz: "Simulacro y Banqueo DECO",
    errors: "Cuaderno de Errores y Repetición Espaciada",
    export: "Exportación a Anki y Obsidian"
  };

  // Combinar banco inicial de preguntas desde los 5 archivos JS de la raíz
  const BUILTIN_TOPICS = Array.isArray(window.UNMSM_TOPICS) ? window.UNMSM_TOPICS : [];
  const BUILTIN_SHEETS = Array.isArray(window.UNMSM_SHEETS) ? window.UNMSM_SHEETS : [];
  const BUILTIN_QUESTIONS = [].concat(
    Array.isArray(window.UNMSM_Q_HABILIDADES) ? window.UNMSM_Q_HABILIDADES : [],
    Array.isArray(window.UNMSM_Q_CIENCIAS) ? window.UNMSM_Q_CIENCIAS : [],
    Array.isArray(window.UNMSM_Q_MATE) ? window.UNMSM_Q_MATE : [],
    Array.isArray(window.UNMSM_Q_LETRAS) ? window.UNMSM_Q_LETRAS : [],
    Array.isArray(window.UNMSM_Q_SOCIALES) ? window.UNMSM_Q_SOCIALES : []
  );

  // ---------- Helpers ----------
  const $ = (id) => document.getElementById(id);

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function addDaysISO(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function formatDateDisplay(iso) {
    if (!iso) return "Sin repasar";
    const parts = iso.split("-");
    if (parts.length !== 3) return iso;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function toast(msg, isError) {
    const box = $("toastContainer");
    const el = document.createElement("div");
    el.className = "toast" + (isError ? " error" : "");
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function csvCell(v) {
    const s = String(v == null ? "" : v).replace(/\r?\n/g, " | ");
    return `"${s.replace(/"/g, '""')}"`;
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(url);
      a.remove();
    }, 200);
  }

  function copyToClipboard(text, okMsg) {
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand("copy");
        toast(okMsg || "Copiado al portapapeles");
      } catch (e) {
        toast("No se pudo copiar automáticamente; usa la vista previa.", true);
      }
      ta.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => toast(okMsg || "Copiado al portapapeles"),
        fallback
      );
    } else {
      fallback();
    }
  }

  function parseCSV(text) {
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;
    const clean = text.replace(/^\uFEFF/, "");
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      const next = clean[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') {
          field += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === ",") {
          row.push(field.trim());
          field = "";
        } else if (ch === "\n") {
          row.push(field.trim());
          if (row.some((c) => c !== "")) rows.push(row);
          row = [];
          field = "";
        } else if (ch !== "\r") {
          field += ch;
        }
      }
    }
    if (field !== "" || row.length > 0) {
      row.push(field.trim());
      if (row.some((c) => c !== "")) rows.push(row);
    }
    return rows;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ---------- Estado persistente ----------
  function defaultState() {
    const blockStats = {};
    BLOCKS.forEach((b) => {
      blockStats[b] = { correct: 0, wrong: 0, blank: 0, timeSec: 0 };
    });
    return {
      theme: "light",
      examDate: addDaysISO(75),
      streakDays: 0,
      lastStudyDate: "",
      topics: {}, // { [id]: { status, note, lastReview } }
      customQuestions: [],
      blockStats,
      sessions: [],
      totalCorrect: 0,
      totalWrong: 0,
      totalBlank: 0,
      errors: {} // { [qId]: { qId, status: 'pending'|'mastered', streak, wrongCount, difficult, lastFailed, lastReviewed } }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const merged = Object.assign({}, base, parsed);
      merged.blockStats = Object.assign({}, base.blockStats, parsed.blockStats || {});
      BLOCKS.forEach((b) => {
        if (!merged.blockStats[b]) {
          merged.blockStats[b] = { correct: 0, wrong: 0, blank: 0, timeSec: 0 };
        }
      });
      merged.topics = parsed.topics || {};
      merged.customQuestions = Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [];
      merged.sessions = Array.isArray(parsed.sessions) ? parsed.sessions : [];
      merged.errors = parsed.errors || {};
      return merged;
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      toast("No se pudo guardar en localStorage (espacio lleno o bloqueado).", true);
    }
  }

  function recordActivityToday() {
    const today = todayISO();
    if (state.lastStudyDate === today) return;
    if (state.lastStudyDate === addDaysISO(-1)) {
      state.streakDays = (state.streakDays || 0) + 1;
    } else {
      state.streakDays = 1;
    }
    state.lastStudyDate = today;
  }

  function getAllQuestions() {
    return BUILTIN_QUESTIONS.concat(state.customQuestions || []);
  }

  function getQuestionById(id) {
    return getAllQuestions().find((q) => q.id === id) || null;
  }

  function getTopicState(id) {
    const t = state.topics[id];
    return {
      status: t && t.status ? t.status : "Sin iniciar",
      note: t && typeof t.note === "string" ? t.note : "",
      lastReview: t && t.lastReview ? t.lastReview : ""
    };
  }

  function calcOfficialScore(correct, wrong) {
    return correct * 20 - wrong * 1.125;
  }

  function formatPts(val) {
    const r = Math.round(val * 1000) / 1000;
    return Number.isInteger(r) ? String(r) : r.toFixed(3).replace(/\.?0+$/, "");
  }

  // ---------- Tema claro/oscuro ----------
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    $("themeIcon").textContent = state.theme === "dark" ? "☀️" : "🌙";
    $("themeLabel").textContent = state.theme === "dark" ? "Claro" : "Oscuro";
  }

  // ---------- Navegación ----------
  let activeView = "dashboard";

  function switchView(view) {
    activeView = view;
    document.querySelectorAll(".view-panel").forEach((el) => el.classList.remove("active"));
    const target = $("view-" + view);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === view);
    });
    $("pageTitle").textContent = VIEW_TITLES[view] || "San Marcos Med Master";
    $("sidebar").classList.remove("open");
    $("sidebarOverlay").classList.remove("open");

    if (view === "dashboard") renderDashboard();
    if (view === "checklist") renderTopics();
    if (view === "sheets") renderSheets();
    if (view === "quiz") {
      if (!quizSession) {
        showQuizSubView("setup");
        updateQuizSetupStats();
      }
    }
    if (view === "errors") renderErrors();
    if (view === "export") updateExportFilters();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateSidebarBadges() {
    const totalTopics = BUILTIN_TOPICS.length;
    const mastered = BUILTIN_TOPICS.filter((t) => getTopicState(t.id).status === "Dominado").length;
    const pct = totalTopics ? Math.round((mastered / totalTopics) * 100) : 0;
    const pendingErrors = Object.values(state.errors).filter(
      (e) => e.status === "pending" && getQuestionById(e.qId)
    ).length;

    $("navBadgeTopics").textContent = `${mastered}/${totalTopics}`;
    $("navBadgeQuestions").textContent = String(getAllQuestions().length);
    $("navBadgeErrors").textContent = String(pendingErrors);
    $("navBadgeErrors").style.display = pendingErrors > 0 ? "inline-flex" : "none";
    $("sidebarPct").textContent = `${pct}%`;
    $("sidebarMiniFill").style.width = `${pct}%`;
  }

  // ---------- MÓDULO 1: DASHBOARD ----------
  function computeBlockMetrics() {
    return BLOCKS.map((block) => {
      const bTopics = BUILTIN_TOPICS.filter((t) => t.block === block);
      const mastered = bTopics.filter((t) => getTopicState(t.id).status === "Dominado").length;
      const review = bTopics.filter((t) => getTopicState(t.id).status === "En repaso").length;
      const topicPct = bTopics.length ? Math.round((mastered / bTopics.length) * 100) : 0;
      const st = state.blockStats[block] || { correct: 0, wrong: 0, blank: 0, timeSec: 0 };
      const answered = st.correct + st.wrong;
      const accPct = answered > 0 ? Math.round((st.correct / answered) * 100) : null;
      return { block, totalTopics: bTopics.length, mastered, review, topicPct, st, answered, accPct };
    });
  }

  let recommendedBlock = "Ciencias Naturales";

  function renderDashboard() {
    updateSidebarBadges();
    const totalTopics = BUILTIN_TOPICS.length;
    const mastered = BUILTIN_TOPICS.filter((t) => getTopicState(t.id).status === "Dominado").length;
    const inReview = BUILTIN_TOPICS.filter((t) => getTopicState(t.id).status === "En repaso").length;
    const topicPct = totalTopics ? Math.round((mastered / totalTopics) * 100) : 0;

    $("statTopicsMastered").textContent = `${mastered} / ${totalTopics}`;
    $("barTopicsMastered").style.width = `${topicPct}%`;
    $("statTopicsMeta").textContent = `${topicPct}% dominado • ${inReview} en repaso`;

    const totalAnswered = state.totalCorrect + state.totalWrong;
    const totalAttempted = totalAnswered + state.totalBlank;
    const globalAcc = totalAnswered > 0 ? Math.round((state.totalCorrect / totalAnswered) * 100) : 0;

    $("statQuestionsTotal").textContent = String(totalAttempted);
    $("statAccuracyText").textContent = `Acierto: ${globalAcc}% (${state.totalCorrect}✓ · ${state.totalWrong}✗ · ${state.totalBlank}○)`;

    const rawScore = calcOfficialScore(state.totalCorrect, state.totalWrong);
    const projected = totalAttempted > 0 ? (rawScore / (totalAttempted * 20)) * 2000 : 0;
    const clampedBar = Math.max(0, Math.min(100, (projected / 2000) * 100));

    $("statProjectedScore").textContent = `${formatPts(projected)} pts`;
    $("barScoreRef").style.width = `${clampedBar}%`;
    $("barScoreRef").className = "progress-fill " + (projected >= 1470 ? "success" : projected >= 1000 ? "" : "warning");

    const gap = Math.round(1470 - projected);
    if (projected >= 1470 && totalAttempted > 0) {
      $("scoreGapBadge").textContent = `¡Sobre la meta (+${Math.round(projected - 1470)} pts)!`;
      $("scoreGapBadge").className = "badge badge-done";
    } else {
      $("scoreGapBadge").textContent = `Faltan ${Math.max(0, gap)} pts`;
      $("scoreGapBadge").className = "badge badge-high";
    }

    $("scoreBreakdownText").innerHTML =
      totalAttempted > 0
        ? `Cálculo oficial sobre tus <strong>${totalAttempted}</strong> preguntas registradas: <strong>${state.totalCorrect}×20</strong> − <strong>${state.totalWrong}×1.125</strong> = <strong>${formatPts(rawScore)} pts</strong> (de ${totalAttempted * 20} posibles) → proyección equivalente <strong>${formatPts(projected)} / 2000 pts</strong>.`
        : `Aún no tienes preguntas resueltas. Inicia un simulacro o banqueo DECO para calcular tu puntaje proyectado sobre 2000 puntos.`;

    // Racha
    $("statStreak").textContent = `${state.streakDays || 0} ${state.streakDays === 1 ? "día" : "días"}`;
    $("statStreakMeta").textContent =
      state.lastStudyDate === todayISO()
        ? "¡Ya sumaste actividad hoy! Sigue así."
        : "Resuelve una pregunta o actualiza un tema hoy.";

    // Countdown
    if (state.examDate) {
      $("examDateInput").value = state.examDate;
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      const exam = new Date(state.examDate + "T00:00:00");
      const diff = Math.ceil((exam - now) / (1000 * 60 * 60 * 24));
      $("countdownDays").textContent = diff >= 0 ? String(diff) : "0";
      $("countdownLabel").textContent =
        diff > 0 ? "días restantes para tu examen" : diff === 0 ? "¡Hoy es el gran día!" : "fecha ya pasada (actualízala)";
      $("topbarCountdown").textContent = diff > 0 ? `Faltan ${diff} días • Meta: 1470+ pts` : "Meta Medicina: ~1470+ pts";
    }

    // Gráfico comparativo por bloque (SVG inline + barras de apoyo)
    const metrics = computeBlockMetrics();
    renderBlockChart(metrics);

    // Recomendación automática del día
    const withScores = metrics.filter((m) => m.accPct !== null);
    let weakest;
    if (withScores.length > 0) {
      weakest = withScores.slice().sort((a, b) => a.accPct - b.accPct)[0];
      recommendedBlock = weakest.block;
      $("recTitle").textContent = `Hoy te conviene repasar: ${weakest.block} (${weakest.accPct}% de acierto)`;
      $("recDesc").textContent = `Es tu bloque con menor rendimiento en banqueo (${weakest.st.correct}✓ / ${weakest.st.wrong}✗). Tienes ${weakest.totalTopics - weakest.mastered} temas aún sin dominar en este bloque.`;
    } else {
      weakest = metrics.slice().sort((a, b) => {
        if (a.topicPct !== b.topicPct) return a.topicPct - b.topicPct;
        return a.block === "Ciencias Naturales" ? -1 : 1;
      })[0];
      // Priorizar Ciencias Naturales si todos están en 0%
      if (metrics.every((m) => m.topicPct === 0)) {
        weakest = metrics.find((m) => m.block === "Ciencias Naturales") || metrics[0];
      }
      recommendedBlock = weakest.block;
      $("recTitle").textContent = `Hoy te conviene repasar: ${weakest.block}`;
      $("recDesc").textContent =
        weakest.block === "Ciencias Naturales"
          ? `Es el bloque de mayor peso para Medicina Humana en Área A (${weakest.totalTopics} temas clave). Haz un banqueo diagnóstico de 10 preguntas.`
          : `Tienes ${weakest.topicPct}% de dominio en ${weakest.block}. Empieza con sus temas de prioridad «Muy alta».`;
    }
    $("weakestBlockBadge").textContent = `Foco prioritario: ${recommendedBlock}`;
  }

  function renderBlockChart(metrics) {
    const container = $("blockChartContainer");
    const width = 760;
    const height = 250;
    const padL = 48;
    const padR = 20;
    const padT = 26;
    const padB = 56;
    const chartW = width - padL - padR;
    const chartH = height - padT - padB;
    const groupW = chartW / metrics.length;
    const barW = Math.min(34, groupW * 0.28);

    const shortLabel = {
      "Habilidades": "Habilidades",
      "Ciencias Naturales": "Ciencias Nat.",
      "Matemática": "Matemática",
      "Comunicación y Humanidades": "Com. y Hum.",
      "Ciencias Sociales": "C. Sociales"
    };

    let svg = `<svg viewBox="0 0 ${width} ${height}" style="width:100%;max-width:860px;display:block;margin:0 auto 14px;" role="img" aria-label="Gráfico comparativo de rendimiento por bloque">`;

    // Líneas guía horizontales
    [0, 25, 50, 75, 100].forEach((val) => {
      const y = padT + chartH - (val / 100) * chartH;
      svg += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="var(--border)" stroke-dasharray="${val === 0 ? "" : "4 4"}" />`;
      svg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="var(--text-soft)">${val}%</text>`;
    });

    // Barras por bloque
    metrics.forEach((m, i) => {
      const cx = padL + i * groupW + groupW / 2;
      const accVal = m.accPct === null ? 0 : m.accPct;
      const accH = (accVal / 100) * chartH;
      const topH = (m.topicPct / 100) * chartH;
      const accY = padT + chartH - accH;
      const topY = padT + chartH - topH;

      const accColor = m.accPct === null ? "var(--border-strong)" : m.accPct >= 75 ? "#16a34a" : m.accPct >= 50 ? "#0d9488" : "#dc2626";

      svg += `<rect x="${cx - barW - 3}" y="${accY}" width="${barW}" height="${Math.max(accH, 2)}" rx="4" fill="${accColor}" />`;
      svg += `<text x="${cx - barW / 2 - 3}" y="${accY - 5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">${m.accPct === null ? "—" : m.accPct + "%"}</text>`;

      svg += `<rect x="${cx + 3}" y="${topY}" width="${barW}" height="${Math.max(topH, 2)}" rx="4" fill="#3b82f6" />`;
      svg += `<text x="${cx + barW / 2 + 3}" y="${topY - 5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">${m.topicPct}%</text>`;

      svg += `<text x="${cx}" y="${height - 26}" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text)">${esc(shortLabel[m.block] || m.block)}</text>`;
      svg += `<text x="${cx}" y="${height - 10}" text-anchor="middle" font-size="10" fill="var(--text-soft)">${m.mastered}/${m.totalTopics} temas</text>`;
    });

    // Leyenda superior
    svg += `<rect x="${padL}" y="4" width="12" height="10" rx="2" fill="#0d9488" />`;
    svg += `<text x="${padL + 17}" y="13" font-size="11" fill="var(--text-muted)">% Acierto (banqueo)</text>`;
    svg += `<rect x="${padL + 145}" y="4" width="12" height="10" rx="2" fill="#3b82f6" />`;
    svg += `<text x="${padL + 162}" y="13" font-size="11" fill="var(--text-muted)">% Temas dominados</text>`;
    svg += `</svg>`;

    // Resumen textual compacto
    let rows = `<div class="block-bars">`;
    metrics.forEach((m) => {
      const accTxt = m.accPct === null ? "Sin banqueo aún" : `${m.accPct}% acierto (${m.st.correct}✓/${m.st.wrong}✗)`;
      rows += `
        <div class="block-bar-row">
          <div class="block-bar-head">
            <span>${esc(m.block)}</span>
            <span style="color:var(--text-muted);font-weight:500;">${accTxt} · ${m.mastered}/${m.totalTopics} dominados</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${m.accPct !== null && m.accPct < 50 ? "warning" : "success"}" style="width:${m.accPct === null ? m.topicPct : m.accPct}%"></div>
          </div>
        </div>`;
    });
    rows += `</div>`;

    container.innerHTML = svg + rows;
  }

  // ---------- MÓDULO 2: CHECKLIST ----------
  function populateFilterDropdowns() {
    const tBlock = $("topicBlockFilter");
    const qBlock = $("quizBlockFilter");
    tBlock.innerHTML = `<option value="">Todos los bloques</option>` + BLOCKS.map((b) => `<option value="${esc(b)}">${esc(b)}</option>`).join("");
    qBlock.innerHTML = `<option value="">Todos los bloques</option>` + BLOCKS.map((b) => `<option value="${esc(b)}">${esc(b)}</option>`).join("");
    updateTopicCourseOptions();
    updateQuizCourseOptions();
  }

  function updateTopicCourseOptions() {
    const selBlock = $("topicBlockFilter").value;
    const prev = $("topicCourseFilter").value;
    const courses = [...new Set(BUILTIN_TOPICS.filter((t) => !selBlock || t.block === selBlock).map((t) => t.course))];
    $("topicCourseFilter").innerHTML =
      `<option value="">Todos los cursos</option>` + courses.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    if (courses.includes(prev)) $("topicCourseFilter").value = prev;
  }

  function getFilteredTopics() {
    const q = normalizeText($("topicSearch").value.trim());
    const block = $("topicBlockFilter").value;
    const course = $("topicCourseFilter").value;
    const prio = $("topicPriorityFilter").value;
    const stFilter = $("topicStatusFilter").value;

    return BUILTIN_TOPICS.filter((t) => {
      if (block && t.block !== block) return false;
      if (course && t.course !== course) return false;
      if (prio && t.priority !== prio) return false;
      const ts = getTopicState(t.id);
      if (stFilter && ts.status !== stFilter) return false;
      if (q) {
        const hay = normalizeText(t.title + " " + t.course + " " + t.block + " " + t.summary + " " + ts.note);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderTopics() {
    const list = getFilteredTopics();
    $("topicsCountLabel").textContent = `Mostrando ${list.length} de ${BUILTIN_TOPICS.length} temas`;
    const container = $("topicsList");

    if (list.length === 0) {
      container.innerHTML = `<div class="empty-state">No hay temas que coincidan con tus filtros actuales.</div>`;
      return;
    }

    container.innerHTML = list
      .map((t) => {
        const ts = getTopicState(t.id);
        const stClass = ts.status === "Dominado" ? "status-dominado" : ts.status === "En repaso" ? "status-repaso" : "status-sin-iniciar";
        const prioBadge = t.priority === "Muy alta" ? "badge-high" : t.priority === "Alta" ? "badge-med" : "badge-low";
        const hasNote = ts.note.trim().length > 0;
        return `
          <article class="topic-card ${stClass}" data-topic-id="${esc(t.id)}">
            <div class="topic-top">
              <div style="flex:1;min-width:220px;">
                <div class="topic-badges">
                  <span class="badge badge-block">${esc(t.block)}</span>
                  <span class="badge badge-course">${esc(t.course)}</span>
                  <span class="badge ${prioBadge}">Prioridad: ${esc(t.priority)}</span>
                </div>
                <h3 class="topic-title">${esc(t.title)}</h3>
              </div>
              <div class="topic-controls">
                <select class="status-select" data-action="topic-status" data-id="${esc(t.id)}" aria-label="Estado del tema">
                  <option value="Sin iniciar" ${ts.status === "Sin iniciar" ? "selected" : ""}>Sin iniciar</option>
                  <option value="En repaso" ${ts.status === "En repaso" ? "selected" : ""}>En repaso</option>
                  <option value="Dominado" ${ts.status === "Dominado" ? "selected" : ""}>Dominado</option>
                </select>
                <button class="btn btn-sm" type="button" data-action="topic-copy-md" data-id="${esc(t.id)}" title="Copiar en Markdown para Obsidian">📋 MD</button>
              </div>
            </div>
            <div class="topic-summary">${esc(t.summary)}</div>
            <div class="topic-notes-toggle">
              <span>Último repaso: <strong>${esc(formatDateDisplay(ts.lastReview))}</strong></span>
              <button class="btn btn-sm" type="button" data-action="topic-toggle-note" data-id="${esc(t.id)}">
                ${hasNote ? "✏️ Editar mis apuntes" : "+ Mis apuntes / Dato clave"}
              </button>
            </div>
            <div class="topic-notes-area ${hasNote ? "open" : ""}" id="note-area-${esc(t.id)}">
              <textarea class="textarea" data-action="topic-note" data-id="${esc(t.id)}" placeholder="Escribe tu mnemotecnia, fórmula olvidada o dato fijo de San Marcos...">${esc(ts.note)}</textarea>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function topicToMarkdown(t) {
    const ts = getTopicState(t.id);
    let md = `### ${t.title}\n- **Bloque:** ${t.block} | **Curso:** ${t.course} | **Prioridad:** ${t.priority} | **Estado:** ${ts.status}\n\n${t.summary}\n`;
    if (ts.note.trim()) md += `\n> **Mis apuntes:** ${ts.note.trim()}\n`;
    return md + "\n";
  }

  // ---------- MÓDULO 3: FICHAS RÁPIDAS ----------
  let activeSheetCategory = "";

  function initSheetChips() {
    const cats = [...new Set(BUILTIN_SHEETS.map((s) => s.category))];
    $("sheetFilterChips").innerHTML =
      `<button class="chip active" data-cat="" type="button">Todas (${BUILTIN_SHEETS.length})</button>` +
      cats
        .map((c) => {
          const n = BUILTIN_SHEETS.filter((s) => s.category === c).length;
          return `<button class="chip" data-cat="${esc(c)}" type="button">${esc(c)} (${n})</button>`;
        })
        .join("");
  }

  function sheetToMarkdown(s) {
    let md = `## ${s.title}\n*${s.subtitle}* — **${s.category}**\n\n`;
    if (s.type === "table") {
      md += `| ${s.headers.join(" | ")} |\n`;
      md += `| ${s.headers.map(() => "---").join(" | ")} |\n`;
      s.rows.forEach((r) => {
        md += `| ${r.join(" | ")} |\n`;
      });
    } else if (s.type === "timeline") {
      s.items.forEach((it) => {
        md += `- **${it.date}:** ${it.text}\n`;
      });
    }
    return md + "\n";
  }

  function renderSheets() {
    const q = normalizeText($("sheetSearch").value.trim());
    const filtered = BUILTIN_SHEETS.filter((s) => {
      if (activeSheetCategory && s.category !== activeSheetCategory) return false;
      if (q) {
        const blob =
          s.title +
          " " +
          s.subtitle +
          " " +
          s.category +
          " " +
          (s.rows ? s.rows.flat().join(" ") : "") +
          " " +
          (s.items ? s.items.map((i) => i.date + " " + i.text).join(" ") : "");
        if (!normalizeText(blob).includes(q)) return false;
      }
      return true;
    });

    const container = $("sheetsList");
    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state">No se encontraron fichas con ese filtro.</div>`;
      return;
    }

    container.innerHTML = filtered
      .map((s, idx) => {
        let body = "";
        if (s.type === "table") {
          body = `
            <div class="sheet-table-wrap">
              <table class="data-table">
                <thead><tr>${s.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                <tbody>${s.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
              </table>
            </div>`;
        } else {
          body = `<div class="timeline-list">${s.items
            .map((it) => `<div class="timeline-item"><span class="timeline-date">${esc(it.date)}</span>${esc(it.text)}</div>`)
            .join("")}</div>`;
        }
        return `
          <div class="sheet-card ${idx < 2 ? "open" : ""}" data-sheet-id="${esc(s.id)}">
            <button type="button" class="sheet-header" data-action="toggle-sheet" data-id="${esc(s.id)}">
              <div>
                <div class="topic-badges" style="margin-bottom:4px;">
                  <span class="badge badge-course">${esc(s.category)}</span>
                </div>
                <strong style="font-size:0.99rem;">${esc(s.title)}</strong>
                <div class="card-sub">${esc(s.subtitle)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                <span class="btn btn-sm" data-action="copy-sheet-md" data-id="${esc(s.id)}" role="button" tabindex="0">📋 Copiar MD</span>
                <span style="font-size:1.1rem;color:var(--text-muted);">▾</span>
              </div>
            </button>
            <div class="sheet-body">${body}</div>
          </div>`;
      })
      .join("");
  }

  // ---------- MÓDULO 4: SIMULACRO Y BANQUEO DECO ----------
  let quizMode = "estudio"; // 'estudio' | 'simulacro'
  let quizSession = null;
  let quizTimerHandle = null;
  let lastFinishedSession = null;
  let reviewFilterWrongOnly = false;

  function updateQuizCourseOptions() {
    const selBlock = $("quizBlockFilter").value;
    const prev = $("quizCourseFilter").value;
    const courses = [...new Set(getAllQuestions().filter((q) => !selBlock || q.block === selBlock).map((q) => q.course))];
    $("quizCourseFilter").innerHTML =
      `<option value="">Todos los cursos</option>` + courses.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    if (courses.includes(prev)) $("quizCourseFilter").value = prev;
  }

  function getFilteredQuizPool() {
    const block = $("quizBlockFilter").value;
    const course = $("quizCourseFilter").value;
    const sub = normalizeText($("quizSubtopicInput").value.trim());
    return getAllQuestions().filter((q) => {
      if (block && q.block !== block) return false;
      if (course && q.course !== course) return false;
      if (sub) {
        const hay = normalizeText((q.topic || "") + " " + (q.question || "") + " " + (q.course || ""));
        if (!hay.includes(sub)) return false;
      }
      return true;
    });
  }

  function updateQuizSetupStats() {
    const all = getAllQuestions();
    $("bankSummaryLabel").textContent = `Banco cargado: ${all.length} preguntas tipo DECO (5 alternativas A–E)${state.customQuestions.length ? ` — incluye ${state.customQuestions.length} propias` : ""}`;
    const pool = getFilteredQuizPool();
    const qty = parseInt($("quizQtySelect").value, 10);
    $("quizMatchCount").textContent =
      pool.length < qty
        ? `${pool.length} preguntas coinciden (se usarán todas)`
        : `${pool.length} preguntas coinciden`;

    const breakdown = BLOCKS.map((b) => {
      const n = all.filter((q) => q.block === b).length;
      return `<div class="stat-card" style="padding:12px 14px;">
        <span class="stat-label">${esc(b)}</span>
        <div class="stat-value" style="font-size:1.35rem;">${n}</div>
      </div>`;
    }).join("");
    $("bankBreakdownGrid").innerHTML = breakdown;
  }

  function showQuizSubView(which) {
    $("quizSetupView").classList.toggle("hidden", which !== "setup");
    $("quizActiveView").classList.toggle("hidden", which !== "active");
    $("quizResultsView").classList.toggle("hidden", which !== "results");
  }

  function stopQuizTimer() {
    if (quizTimerHandle) {
      clearInterval(quizTimerHandle);
      quizTimerHandle = null;
    }
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function startQuizWithQuestions(questions, mode, labelOverride) {
    if (!questions || questions.length === 0) {
      toast("No hay preguntas disponibles para ese filtro.", true);
      return;
    }
    stopQuizTimer();
    const totalSeconds = Math.round(questions.length * 1.8 * 60);
    quizSession = {
      mode,
      label: labelOverride || (mode === "simulacro" ? "Simulacro UNMSM" : "Modo Estudio"),
      isErrorReview: Boolean(labelOverride && labelOverride.includes("Errores")),
      questions,
      answers: new Array(questions.length).fill(null),
      timePerQ: new Array(questions.length).fill(0),
      current: 0,
      remainingSec: totalSeconds,
      elapsedSec: 0,
      totalSeconds,
      qEnterTime: Date.now()
    };
    showQuizSubView("active");
    renderActiveQuestion();

    if (mode === "simulacro") {
      $("quizTimer").classList.remove("hidden");
      $("quizTimer").textContent = formatMMSS(quizSession.remainingSec);
      quizTimerHandle = setInterval(() => {
        if (!quizSession) return stopQuizTimer();
        quizSession.remainingSec--;
        quizSession.elapsedSec++;
        $("quizTimer").textContent = formatMMSS(quizSession.remainingSec);
        $("quizTimer").classList.toggle("urgent", quizSession.remainingSec <= 120);
        if (quizSession.remainingSec <= 0) {
          stopQuizTimer();
          toast("Tiempo finalizado. Calificando simulacro...", false);
          finishQuiz();
        }
      }, 1000);
    } else {
      $("quizTimer").classList.remove("hidden", "urgent");
      $("quizTimer").textContent = formatMMSS(0);
      quizTimerHandle = setInterval(() => {
        if (!quizSession) return stopQuizTimer();
        quizSession.elapsedSec++;
        $("quizTimer").textContent = formatMMSS(quizSession.elapsedSec);
      }, 1000);
    }
  }

  function accumulateCurrentQTime() {
    if (!quizSession) return;
    const delta = (Date.now() - quizSession.qEnterTime) / 1000;
    quizSession.timePerQ[quizSession.current] += Math.max(0, delta);
    quizSession.qEnterTime = Date.now();
  }

  function renderActiveQuestion() {
    if (!quizSession) return;
    const idx = quizSession.current;
    const q = quizSession.questions[idx];
    const sel = quizSession.answers[idx];
    const isStudy = quizSession.mode === "estudio";
    const answered = sel !== null;

    $("quizModeBadge").textContent = quizSession.label;
    $("quizProgressText").textContent = `Pregunta ${idx + 1} de ${quizSession.questions.length}`;
    $("qBlockBadge").textContent = q.block;
    $("qCourseBadge").textContent = q.course;
    $("qTopicBadge").textContent = q.topic || "General";
    $("qStem").textContent = q.question;

    const errEntry = state.errors[q.id];
    const isDiff = errEntry && errEntry.difficult;
    $("btnToggleDifficult").textContent = isDiff ? "★ Marcada como Difícil" : "☆ Marcar como Difícil";
    $("btnToggleDifficult").classList.toggle("btn-accent", Boolean(isDiff));

    $("qOptions").innerHTML = q.options
      .map((opt, i) => {
        let cls = "option-btn";
        if (isStudy && answered) {
          if (i === q.answer) cls += " correct";
          else if (i === sel && sel !== q.answer) cls += " wrong";
        } else if (i === sel) {
          cls += " selected";
        }
        return `
          <button type="button" class="${cls}" data-action="select-option" data-opt="${i}" ${isStudy && answered ? "disabled" : ""}>
            <span class="option-letter">${LETTERS[i]}</span>
            <span>${esc(opt)}</span>
          </button>`;
      })
      .join("");

    // Explicación en Modo Estudio
    const expBox = $("qExplanationContainer");
    if (isStudy && answered) {
      const ok = sel === q.answer;
      expBox.innerHTML = `
        <div class="explanation-box ${ok ? "is-correct" : "is-wrong"}">
          <p><strong>${ok ? "✓ ¡Correcta!" : `✗ Incorrecta. Respuesta correcta: ${LETTERS[q.answer]}`}</strong></p>
          ${q.rule ? `<p><strong>Regla / fórmula:</strong> ${esc(q.rule)}</p>` : ""}
          <p><strong>Resolución paso a paso:</strong> ${esc(q.explanation)}</p>
          ${q.distractors ? `<p><strong>Por qué se descartan los distractores:</strong> ${esc(q.distractors)}</p>` : ""}
        </div>`;
    } else {
      expBox.innerHTML = "";
    }

    $("btnPrevQ").disabled = idx === 0;
    $("btnNextQ").textContent = idx === quizSession.questions.length - 1 ? "Finalizar y calificar" : "Siguiente →";
    $("btnClearAnswer").style.display = isStudy && answered ? "none" : "inline-flex";

    // Puntos de navegación rápida
    $("qNavDots").innerHTML = quizSession.questions
      .map((qq, i) => {
        const a = quizSession.answers[i];
        let cls = "q-dot";
        if (i === idx) cls += " current";
        if (a !== null) {
          if (isStudy) cls += a === qq.answer ? " correct" : " wrong";
          else cls += " answered";
        }
        return `<button type="button" class="${cls}" data-action="jump-q" data-idx="${i}">${i + 1}</button>`;
      })
      .join("");
  }

  function registerErrorOutcome(qId, isCorrect) {
    const today = todayISO();
    const existing = state.errors[qId];
    if (!isCorrect) {
      state.errors[qId] = {
        qId,
        status: "pending",
        streak: 0,
        wrongCount: (existing ? existing.wrongCount : 0) + 1,
        difficult: existing ? Boolean(existing.difficult) : false,
        lastFailed: today,
        lastReviewed: today
      };
    } else if (existing && existing.status === "pending") {
      existing.streak = (existing.streak || 0) + 1;
      existing.lastReviewed = today;
      if (existing.streak >= 2) {
        existing.status = "mastered";
        toast("¡Excelente! Pregunta superada (2 aciertos seguidos).");
      }
    }
  }

  function finishQuiz() {
    if (!quizSession) return;
    accumulateCurrentQTime();
    stopQuizTimer();
    recordActivityToday();

    const sess = quizSession;
    let correct = 0;
    let wrong = 0;
    let blank = 0;
    const perBlock = {};
    BLOCKS.forEach((b) => {
      perBlock[b] = { correct: 0, wrong: 0, blank: 0, timeSec: 0, count: 0 };
    });

    sess.questions.forEach((q, i) => {
      const a = sess.answers[i];
      const t = sess.timePerQ[i] || 0;
      if (!perBlock[q.block]) perBlock[q.block] = { correct: 0, wrong: 0, blank: 0, timeSec: 0, count: 0 };
      perBlock[q.block].count++;
      perBlock[q.block].timeSec += t;
      state.blockStats[q.block].timeSec += t;

      if (a === null) {
        blank++;
        perBlock[q.block].blank++;
        state.blockStats[q.block].blank++;
        state.totalBlank++;
      } else if (a === q.answer) {
        correct++;
        perBlock[q.block].correct++;
        state.blockStats[q.block].correct++;
        state.totalCorrect++;
        // En modo simulacro actualizar repetición espaciada aquí (en estudio ya se actualizó al marcar)
        if (sess.mode === "simulacro") registerErrorOutcome(q.id, true);
      } else {
        wrong++;
        perBlock[q.block].wrong++;
        state.blockStats[q.block].wrong++;
        state.totalWrong++;
        if (sess.mode === "simulacro") registerErrorOutcome(q.id, false);
      }
    });

    const raw = calcOfficialScore(correct, wrong);
    const maxRaw = sess.questions.length * 20;
    const score2000 = maxRaw > 0 ? (raw / maxRaw) * 2000 : 0;

    state.sessions.push({
      date: todayISO(),
      mode: sess.mode,
      count: sess.questions.length,
      correct,
      wrong,
      blank,
      score2000
    });
    saveState();
    updateSidebarBadges();

    lastFinishedSession = {
      questions: sess.questions,
      answers: sess.answers,
      perBlock,
      correct,
      wrong,
      blank,
      raw,
      maxRaw,
      score2000,
      elapsedSec: sess.elapsedSec
    };
    quizSession = null;
    reviewFilterWrongOnly = false;
    renderQuizResults();
    showQuizSubView("results");
  }

  function renderQuizResults() {
    const r = lastFinishedSession;
    if (!r) return;
    $("resScore2000").textContent = `${formatPts(r.score2000)} pts`;
    $("resScoreRaw").textContent = `Directo: ${formatPts(r.raw)} / ${r.maxRaw}`;
    $("resCorrect").textContent = String(r.correct);
    $("resCorrectPts").textContent = `+${r.correct * 20} pts`;
    $("resWrong").textContent = String(r.wrong);
    $("resWrongPts").textContent = `−${formatPts(r.wrong * 1.125)} pts`;
    $("resBlank").textContent = String(r.blank);
    $("resTotalTime").textContent = `Tiempo: ${formatMMSS(r.elapsedSec)}`;

    const rowsHtml = BLOCKS.filter((b) => r.perBlock[b] && r.perBlock[b].count > 0)
      .map((b) => {
        const pb = r.perBlock[b];
        const denom = pb.correct + pb.wrong;
        const pct = denom > 0 ? Math.round((pb.correct / denom) * 100) + "%" : "—";
        const avgT = Math.round(pb.timeSec / pb.count);
        return `<tr>
          <td><strong>${esc(b)}</strong></td>
          <td style="color:var(--success);font-weight:700;">${pb.correct}</td>
          <td style="color:var(--danger);font-weight:700;">${pb.wrong}</td>
          <td>${pb.blank}</td>
          <td>${pct}</td>
          <td>${avgT} s</td>
        </tr>`;
      })
      .join("");
    $("resBlockTableBody").innerHTML = rowsHtml;

    $("btnRevAll").classList.toggle("btn-primary", !reviewFilterWrongOnly);
    $("btnRevWrong").classList.toggle("btn-primary", reviewFilterWrongOnly);

    const items = r.questions
      .map((q, i) => ({ q, i, a: r.answers[i] }))
      .filter((x) => !reviewFilterWrongOnly || x.a !== x.q.answer);

    if (items.length === 0) {
      $("resultsReviewList").innerHTML = `<div class="empty-state">¡Perfecto! No fallaste ni dejaste ninguna pregunta en blanco en esta sesión.</div>`;
      return;
    }

    $("resultsReviewList").innerHTML = items
      .map(({ q, i, a }) => {
        const status =
          a === null
            ? `<span class="badge badge-todo">En blanco</span>`
            : a === q.answer
            ? `<span class="badge badge-done">✓ Correcta (${LETTERS[a]})</span>`
            : `<span class="badge badge-high">✗ Marcaste ${LETTERS[a]} · Correcta: ${LETTERS[q.answer]}</span>`;
        return `
          <div class="topic-card ${a === q.answer ? "status-dominado" : "status-repaso"}">
            <div class="topic-badges">
              <span class="badge badge-block">#${i + 1} · ${esc(q.course)}</span>
              ${status}
            </div>
            <p style="font-weight:600;margin-bottom:8px;white-space:pre-line;">${esc(q.question)}</p>
            <div class="topic-summary">
              <strong>Respuesta correcta: ${LETTERS[q.answer]}) ${esc(q.options[q.answer])}</strong>
              ${q.rule ? `\n• Regla/fórmula: ${q.rule}` : ""}
              \n• Resolución: ${q.explanation}
              ${q.distractors ? `\n• Distractores: ${q.distractors}` : ""}
            </div>
          </div>`;
      })
      .join("");
  }

  // ---------- MÓDULO 5: CUADERNO DE ERRORES ----------
  let errorFilter = "pending";

  function renderErrors() {
    updateSidebarBadges();
    const entries = Object.values(state.errors)
      .map((e) => ({ entry: e, q: getQuestionById(e.qId) }))
      .filter((x) => x.q !== null);

    const pendingCount = entries.filter((x) => x.entry.status === "pending").length;
    const masteredCount = entries.filter((x) => x.entry.status === "mastered").length;
    const diffCount = entries.filter((x) => x.entry.difficult).length;

    $("errCountPending").textContent = String(pendingCount);
    $("errCountMastered").textContent = String(masteredCount);
    $("errCountDifficult").textContent = String(diffCount);

    const visible = entries.filter((x) => {
      if (errorFilter === "pending") return x.entry.status === "pending";
      if (errorFilter === "mastered") return x.entry.status === "mastered";
      return true;
    });

    const container = $("errorsList");
    if (visible.length === 0) {
      container.innerHTML = `<div class="empty-state">${
        errorFilter === "pending"
          ? "No tienes errores pendientes por repasar. ¡Sigue practicando simulacros!"
          : "Aún no hay preguntas en esta categoría."
      }</div>`;
      return;
    }

    container.innerHTML = visible
      .map(({ entry, q }) => {
        const s = Math.min(2, entry.streak || 0);
        return `
          <div class="error-card ${entry.status === "mastered" ? "mastered" : ""}">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
              <div class="topic-badges">
                <span class="badge badge-block">${esc(q.block)}</span>
                <span class="badge badge-course">${esc(q.course)}</span>
                <span class="badge ${entry.status === "mastered" ? "badge-done" : "badge-high"}">
                  ${entry.status === "mastered" ? "✓ Superada" : "Pendiente"}
                </span>
                ${entry.difficult ? `<span class="badge badge-med">★ Difícil</span>` : ""}
              </div>
              <div style="display:flex;align-items:center;gap:10px;font-size:0.8rem;color:var(--text-muted);">
                <span>Racha:</span>
                <span class="streak-dots" title="${s} de 2 aciertos seguidos para superar">
                  <span class="streak-dot ${s >= 1 ? "filled" : ""}"></span>
                  <span class="streak-dot ${s >= 2 ? "filled" : ""}"></span>
                </span>
                <span>(${s}/2)</span>
              </div>
            </div>
            <p style="font-weight:600;margin-bottom:8px;white-space:pre-line;">${esc(q.question)}</p>
            <div class="topic-summary">
              <strong>Respuesta correcta: ${LETTERS[q.answer]}) ${esc(q.options[q.answer])}</strong>
              \n${q.explanation}
            </div>
            <div class="topic-notes-toggle" style="margin-top:10px;">
              <span>Fallos acumulados: <strong>${entry.wrongCount || 0}</strong> · Último fallo: <strong>${esc(formatDateDisplay(entry.lastFailed))}</strong></span>
              <div class="btn-group">
                <button class="btn btn-sm btn-primary" type="button" data-action="practice-one-error" data-id="${esc(q.id)}">Repasar</button>
                <button class="btn btn-sm" type="button" data-action="reset-error" data-id="${esc(q.id)}">
                  ${entry.status === "mastered" ? "Volver a pendiente" : "Quitar del cuaderno"}
                </button>
              </div>
            </div>
          </div>`;
      })
      .join("");
  }

  // ---------- MÓDULO 6: EXPORTACIÓN ANKI Y OBSIDIAN ----------
  function updateExportFilters() {
    const courses = [...new Set(BUILTIN_TOPICS.map((t) => t.course).concat(getAllQuestions().map((q) => q.course)))];
    const prev = $("ankiCourseFilter").value;
    $("ankiCourseFilter").innerHTML =
      `<option value="">Todos los cursos</option>` + courses.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    if (courses.includes(prev)) $("ankiCourseFilter").value = prev;
  }

  function exportQuestionsToAnkiCSV(questions, filename) {
    if (!questions.length) {
      toast("No hay preguntas para exportar.", true);
      return;
    }
    const lines = [["Pregunta/Frente", "Respuesta + explicación breve", "Etiqueta del curso"].map(csvCell).join(",")];
    questions.forEach((q) => {
      const front = `${q.question}\nA) ${q.options[0]}\nB) ${q.options[1]}\nC) ${q.options[2]}\nD) ${q.options[3]}\nE) ${q.options[4]}`;
      const back = `Correcta: ${LETTERS[q.answer]}) ${q.options[q.answer]}\n${q.rule ? "Regla: " + q.rule + "\n" : ""}${q.explanation}`;
      const tag = `UNMSM_${q.course.replace(/\s+/g, "_")}`;
      lines.push([front, back, tag].map(csvCell).join(","));
    });
    downloadFile(filename, "\uFEFF" + lines.join("\r\n"), "text/csv;charset=utf-8");
    toast(`Exportadas ${questions.length} tarjetas a ${filename}`);
  }

  function exportTopicsToAnkiCSV(topics, filename) {
    if (!topics.length) {
      toast("No hay temas para exportar.", true);
      return;
    }
    const lines = [["Pregunta/Frente", "Respuesta + explicación breve", "Etiqueta del curso"].map(csvCell).join(",")];
    topics.forEach((t) => {
      const ts = getTopicState(t.id);
      const front = `[${t.course}] ¿Cuáles son las fórmulas, reglas o datos clave de: ${t.title}?`;
      const back = t.summary + (ts.note.trim() ? `\nApunte personal: ${ts.note.trim()}` : "");
      const tag = `UNMSM_${t.course.replace(/\s+/g, "_")}`;
      lines.push([front, back, tag].map(csvCell).join(","));
    });
    downloadFile(filename, "\uFEFF" + lines.join("\r\n"), "text/csv;charset=utf-8");
    toast(`Exportados ${topics.length} minirresúmenes a ${filename}`);
  }

  function buildObsidianMarkdown(scope) {
    let md = `# San Marcos Med Master — UNMSM Área A\n*Exportado el ${formatDateDisplay(todayISO())}*\n\n`;
    if (scope === "all-topics" || scope === "weak-topics") {
      const list =
        scope === "weak-topics"
          ? BUILTIN_TOPICS.filter((t) => getTopicState(t.id).status !== "Dominado")
          : BUILTIN_TOPICS;
      BLOCKS.forEach((b) => {
        const bt = list.filter((t) => t.block === b);
        if (!bt.length) return;
        md += `## ${b}\n\n`;
        bt.forEach((t) => {
          md += topicToMarkdown(t);
        });
      });
    } else if (scope === "all-sheets") {
      BUILTIN_SHEETS.forEach((s) => {
        md += sheetToMarkdown(s);
      });
    } else if (scope === "pending-errors") {
      const pend = Object.values(state.errors)
        .filter((e) => e.status === "pending")
        .map((e) => getQuestionById(e.qId))
        .filter(Boolean);
      if (!pend.length) return md + "No hay errores pendientes registrados.\n";
      md += `## Errores pendientes (${pend.length})\n\n`;
      pend.forEach((q, i) => {
        md += `### ${i + 1}. ${q.course} — ${q.topic || "General"}\n${q.question}\n\n`;
        md += `- **Respuesta correcta:** ${LETTERS[q.answer]}) ${q.options[q.answer]}\n`;
        if (q.rule) md += `- **Regla / fórmula:** ${q.rule}\n`;
        md += `- **Resolución:** ${q.explanation}\n\n`;
      });
    }
    return md;
  }

  // ---------- Event Listeners ----------
  function bindEvents() {
    // Sidebar & theme
    $("sidebarNav").addEventListener("click", (e) => {
      const btn = e.target.closest(".nav-item");
      if (btn && btn.dataset.view) switchView(btn.dataset.view);
    });
    $("menuBtn").addEventListener("click", () => {
      $("sidebar").classList.toggle("open");
      $("sidebarOverlay").classList.toggle("open");
    });
    $("sidebarOverlay").addEventListener("click", () => {
      $("sidebar").classList.remove("open");
      $("sidebarOverlay").classList.remove("open");
    });
    $("themeToggle").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
      saveState();
    });

    // Dashboard actions
    $("examDateInput").addEventListener("change", (e) => {
      state.examDate = e.target.value;
      saveState();
      renderDashboard();
      toast("Fecha del examen actualizada");
    });
    $("recPracticeBtn").addEventListener("click", () => {
      $("quizBlockFilter").value = recommendedBlock;
      updateQuizCourseOptions();
      switchView("quiz");
      updateQuizSetupStats();
    });
    $("recTopicsBtn").addEventListener("click", () => {
      $("topicBlockFilter").value = recommendedBlock;
      updateTopicCourseOptions();
      switchView("checklist");
    });

    $("btnExportBackup").addEventListener("click", () => {
      downloadFile(
        `san-marcos-med-backup-${todayISO()}.json`,
        JSON.stringify(state, null, 2),
        "application/json"
      );
      toast("Copia de seguridad JSON descargada");
    });
    $("btnImportBackup").addEventListener("click", () => $("importBackupInput").click());
    $("importBackupInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || typeof parsed !== "object") throw new Error("JSON inválido");
          state = Object.assign(defaultState(), parsed);
          applyTheme(state.theme);
          saveState();
          renderDashboard();
          toast("Progreso importado correctamente");
        } catch (err) {
          toast("Archivo de respaldo JSON inválido.", true);
        }
      };
      reader.readAsText(file, "utf-8");
      e.target.value = "";
    });
    $("btnResetProgress").addEventListener("click", () => {
      if (!confirm("¿Seguro que deseas reiniciar todo tu progreso (estados, puntajes, errores y preguntas propias)? Esta acción no se puede deshacer.")) {
        return;
      }
      state = defaultState();
      applyTheme(state.theme);
      saveState();
      renderDashboard();
      toast("Progreso reiniciado desde cero");
    });

    // Checklist filters & delegation
    $("topicSearch").addEventListener("input", renderTopics);
    $("topicBlockFilter").addEventListener("change", () => {
      updateTopicCourseOptions();
      renderTopics();
    });
    $("topicCourseFilter").addEventListener("change", renderTopics);
    $("topicPriorityFilter").addEventListener("change", renderTopics);
    $("topicStatusFilter").addEventListener("change", renderTopics);
    $("btnClearTopicFilters").addEventListener("click", () => {
      $("topicSearch").value = "";
      $("topicBlockFilter").value = "";
      updateTopicCourseOptions();
      $("topicCourseFilter").value = "";
      $("topicPriorityFilter").value = "";
      $("topicStatusFilter").value = "";
      renderTopics();
    });
    $("btnTopicsExportAnki").addEventListener("click", () => {
      exportTopicsToAnkiCSV(getFilteredTopics(), `anki-temas-unmsm-${todayISO()}.csv`);
    });
    $("btnTopicsCopyMd").addEventListener("click", () => {
      const list = getFilteredTopics();
      const md = `# Minirresúmenes filtrados (${list.length} temas)\n\n` + list.map(topicToMarkdown).join("");
      copyToClipboard(md, `${list.length} temas copiados en Markdown para Obsidian`);
    });

    $("topicsList").addEventListener("change", (e) => {
      const t = e.target;
      if (t.dataset.action === "topic-status") {
        const id = t.dataset.id;
        if (!state.topics[id]) state.topics[id] = { status: "Sin iniciar", note: "", lastReview: "" };
        state.topics[id].status = t.value;
        state.topics[id].lastReview = todayISO();
        recordActivityToday();
        saveState();
        updateSidebarBadges();
        renderTopics();
      }
    });
    $("topicsList").addEventListener("input", (e) => {
      const t = e.target;
      if (t.dataset.action === "topic-note") {
        const id = t.dataset.id;
        if (!state.topics[id]) state.topics[id] = { status: "Sin iniciar", note: "", lastReview: "" };
        state.topics[id].note = t.value;
        saveState();
      }
    });
    $("topicsList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;
      if (action === "topic-toggle-note") {
        const area = $("note-area-" + id);
        if (area) area.classList.toggle("open");
      } else if (action === "topic-copy-md") {
        const topic = BUILTIN_TOPICS.find((x) => x.id === id);
        if (topic) copyToClipboard(topicToMarkdown(topic), "Minirresumen copiado para Obsidian");
      }
    });

    // Sheets
    $("sheetFilterChips").addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      document.querySelectorAll("#sheetFilterChips .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeSheetCategory = chip.dataset.cat;
      renderSheets();
    });
    $("sheetSearch").addEventListener("input", renderSheets);
    $("btnExpandAllSheets").addEventListener("click", () => {
      document.querySelectorAll(".sheet-card").forEach((c) => c.classList.add("open"));
    });
    $("btnCollapseAllSheets").addEventListener("click", () => {
      document.querySelectorAll(".sheet-card").forEach((c) => c.classList.remove("open"));
    });
    $("sheetsList").addEventListener("click", (e) => {
      const copyBtn = e.target.closest("[data-action='copy-sheet-md']");
      if (copyBtn) {
        e.stopPropagation();
        const s = BUILTIN_SHEETS.find((x) => x.id === copyBtn.dataset.id);
        if (s) copyToClipboard(sheetToMarkdown(s), `Ficha «${s.title}» copiada en Markdown`);
        return;
      }
      const head = e.target.closest("[data-action='toggle-sheet']");
      if (head) {
        head.closest(".sheet-card").classList.toggle("open");
      }
    });

    // Quiz setup
    $("quizModeToggle").addEventListener("click", (e) => {
      const opt = e.target.closest(".mode-option");
      if (!opt) return;
      quizMode = opt.dataset.mode;
      document.querySelectorAll("#quizModeToggle .mode-option").forEach((b) => b.classList.toggle("active", b === opt));
    });
    $("quizBlockFilter").addEventListener("change", () => {
      updateQuizCourseOptions();
      updateQuizSetupStats();
    });
    $("quizCourseFilter").addEventListener("change", updateQuizSetupStats);
    $("quizSubtopicInput").addEventListener("input", updateQuizSetupStats);
    $("quizQtySelect").addEventListener("change", updateQuizSetupStats);
    $("btnStartQuiz").addEventListener("click", () => {
      let pool = getFilteredQuizPool();
      if (!pool.length) {
        toast("No hay preguntas con esos filtros.", true);
        return;
      }
      if ($("quizShuffleCheck").checked) pool = shuffle(pool);
      const qty = parseInt($("quizQtySelect").value, 10);
      if (pool.length < qty && qty === 100) {
        toast(`Se cargaron las ${pool.length} preguntas disponibles del banco actual (la nota se proyecta sobre 2000).`);
      }
      const selected = pool.slice(0, qty);
      startQuizWithQuestions(selected, quizMode);
    });

    // Active quiz controls
    $("qOptions").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action='select-option']");
      if (!btn || !quizSession) return;
      const opt = parseInt(btn.dataset.opt, 10);
      const idx = quizSession.current;
      const q = quizSession.questions[idx];
      if (quizSession.mode === "estudio" && quizSession.answers[idx] !== null) return;
      quizSession.answers[idx] = opt;
      if (quizSession.mode === "estudio") {
        registerErrorOutcome(q.id, opt === q.answer);
        saveState();
        updateSidebarBadges();
      }
      renderActiveQuestion();
    });
    $("btnClearAnswer").addEventListener("click", () => {
      if (!quizSession) return;
      quizSession.answers[quizSession.current] = null;
      renderActiveQuestion();
    });
    $("btnToggleDifficult").addEventListener("click", () => {
      if (!quizSession) return;
      const q = quizSession.questions[quizSession.current];
      const existing = state.errors[q.id];
      if (existing && existing.difficult) {
        existing.difficult = false;
        toast("Marca de «Difícil» quitada");
      } else {
        state.errors[q.id] = {
          qId: q.id,
          status: existing ? existing.status : "pending",
          streak: existing ? existing.streak : 0,
          wrongCount: existing ? existing.wrongCount : 0,
          difficult: true,
          lastFailed: existing ? existing.lastFailed : todayISO(),
          lastReviewed: todayISO()
        };
        toast("Guardada como «Difícil» en tu Cuaderno de Errores");
      }
      saveState();
      updateSidebarBadges();
      renderActiveQuestion();
    });
    $("btnPrevQ").addEventListener("click", () => {
      if (!quizSession || quizSession.current <= 0) return;
      accumulateCurrentQTime();
      quizSession.current--;
      renderActiveQuestion();
    });
    $("btnNextQ").addEventListener("click", () => {
      if (!quizSession) return;
      if (quizSession.current >= quizSession.questions.length - 1) {
        finishQuiz();
        return;
      }
      accumulateCurrentQTime();
      quizSession.current++;
      renderActiveQuestion();
    });
    $("qNavDots").addEventListener("click", (e) => {
      const dot = e.target.closest("[data-action='jump-q']");
      if (!dot || !quizSession) return;
      accumulateCurrentQTime();
      quizSession.current = parseInt(dot.dataset.idx, 10);
      renderActiveQuestion();
    });
    $("btnFinishQuiz").addEventListener("click", finishQuiz);
    $("btnCancelQuiz").addEventListener("click", () => {
      if (confirm("¿Salir de la sesión actual sin calificar el resto?")) {
        stopQuizTimer();
        quizSession = null;
        showQuizSubView("setup");
        updateQuizSetupStats();
      }
    });

    // Results
    $("btnNewQuizSession").addEventListener("click", () => {
      showQuizSubView("setup");
      updateQuizSetupStats();
    });
    $("btnRevAll").addEventListener("click", () => {
      reviewFilterWrongOnly = false;
      renderQuizResults();
    });
    $("btnRevWrong").addEventListener("click", () => {
      reviewFilterWrongOnly = true;
      renderQuizResults();
    });
    $("btnExportSessionErrorsCsv").addEventListener("click", () => {
      if (!lastFinishedSession) return;
      const wrongQs = lastFinishedSession.questions.filter((q, i) => lastFinishedSession.answers[i] !== q.answer);
      exportQuestionsToAnkiCSV(wrongQs, `anki-errores-sesion-${todayISO()}.csv`);
    });

    // Bank modal: Nueva pregunta
    const closeNewQ = () => $("newQModal").classList.remove("open");
    $("btnOpenNewQModal").addEventListener("click", () => $("newQModal").classList.add("open"));
    $("btnCloseNewQModal").addEventListener("click", closeNewQ);
    $("btnCancelNewQ").addEventListener("click", closeNewQ);
    $("newQForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const q = {
        id: "cust-" + Date.now(),
        block: $("nqBlock").value,
        course: $("nqCourse").value.trim(),
        topic: $("nqTopic").value.trim(),
        question: $("nqStem").value.trim(),
        options: [
          $("nqOptA").value.trim(),
          $("nqOptB").value.trim(),
          $("nqOptC").value.trim(),
          $("nqOptD").value.trim(),
          $("nqOptE").value.trim()
        ],
        answer: parseInt($("nqCorrect").value, 10),
        rule: $("nqRule").value.trim(),
        explanation: $("nqExplanation").value.trim(),
        distractors: $("nqDistractors").value.trim()
      };
      state.customQuestions.push(q);
      saveState();
      updateSidebarBadges();
      updateQuizCourseOptions();
      updateQuizSetupStats();
      $("newQForm").reset();
      closeNewQ();
      toast("Nueva pregunta agregada a tu banco local");
    });

    // Bank modal: Importar JSON/CSV
    const closeImpQ = () => $("importQModal").classList.remove("open");
    $("btnOpenImportQModal").addEventListener("click", () => $("importQModal").classList.add("open"));
    $("btnCloseImportQModal").addEventListener("click", closeImpQ);
    $("btnDoneImportQ").addEventListener("click", closeImpQ);
    $("importQFileInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const text = String(reader.result);
          let added = 0;
          const letterToIdx = (v) => {
            const s = String(v).trim().toUpperCase();
            if (["A", "B", "C", "D", "E"].includes(s)) return LETTERS.indexOf(s);
            const n = parseInt(s, 10);
            return n >= 0 && n <= 4 ? n : 0;
          };
          if (file.name.toLowerCase().endsWith(".json")) {
            const arr = JSON.parse(text);
            if (!Array.isArray(arr)) throw new Error("El JSON debe ser un arreglo de preguntas.");
            arr.forEach((item, idx) => {
              const opts = Array.isArray(item.options) && item.options.length === 5
                ? item.options
                : [item.optA, item.optB, item.optC, item.optD, item.optE];
              if (!item.question || opts.some((o) => !o)) return;
              state.customQuestions.push({
                id: item.id || `imp-${Date.now()}-${idx}`,
                block: BLOCKS.includes(item.block) ? item.block : "Ciencias Naturales",
                course: item.course || "General",
                topic: item.topic || "General",
                question: String(item.question),
                options: opts.map(String),
                answer: letterToIdx(item.answer),
                rule: String(item.rule || ""),
                explanation: String(item.explanation || ""),
                distractors: String(item.distractors || "")
              });
              added++;
            });
          } else {
            const rows = parseCSV(text);
            if (rows.length < 2) throw new Error("El CSV no contiene filas de datos.");
            const header = rows[0].map((h) => h.toLowerCase());
            const col = (name) => header.indexOf(name);
            for (let i = 1; i < rows.length; i++) {
              const r = rows[i];
              const get = (k, fallbackIdx) => (col(k) >= 0 ? r[col(k)] : r[fallbackIdx]) || "";
              const opts = [get("opta", 4), get("optb", 5), get("optc", 6), get("optd", 7), get("opte", 8)];
              const stem = get("question", 3);
              if (!stem || opts.some((o) => !o)) continue;
              const blk = get("block", 0);
              state.customQuestions.push({
                id: `csv-${Date.now()}-${i}`,
                block: BLOCKS.includes(blk) ? blk : "Ciencias Naturales",
                course: get("course", 1) || "General",
                topic: get("topic", 2) || "General",
                question: stem,
                options: opts,
                answer: letterToIdx(get("answer", 9)),
                explanation: get("explanation", 10),
                rule: get("rule", 11),
                distractors: get("distractors", 12)
              });
              added++;
            }
          }
          saveState();
          updateSidebarBadges();
          updateQuizCourseOptions();
          updateQuizSetupStats();
          $("importQStatus").textContent = `✓ Se importaron ${added} preguntas correctamente.`;
          toast(`${added} preguntas importadas al banco`);
        } catch (err) {
          $("importQStatus").textContent = `Error: ${err.message}`;
          toast("No se pudo importar el archivo", true);
        }
      };
      reader.readAsText(file, "utf-8");
      e.target.value = "";
    });

    $("btnDownloadBankJson").addEventListener("click", () => {
      downloadFile(
        `banco-deco-unmsm-${todayISO()}.json`,
        JSON.stringify(getAllQuestions(), null, 2),
        "application/json"
      );
      toast("Banco completo descargado en JSON");
    });

    // Errors notebook
    document.querySelectorAll("[data-errfilter]").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("[data-errfilter]").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        errorFilter = chip.dataset.errfilter;
        renderErrors();
      });
    });
    $("btnReviewPendingErrors").addEventListener("click", () => {
      const qs = Object.values(state.errors)
        .filter((e) => e.status === "pending")
        .map((e) => getQuestionById(e.qId))
        .filter(Boolean);
      if (!qs.length) {
        toast("No hay errores pendientes para repasar.", false);
        return;
      }
      switchView("quiz");
      startQuizWithQuestions(shuffle(qs), "estudio", "Repaso de Errores");
    });
    $("btnExportErrorsCsvTop").addEventListener("click", () => {
      const qs = Object.values(state.errors)
        .filter((e) => e.status === "pending")
        .map((e) => getQuestionById(e.qId))
        .filter(Boolean);
      exportQuestionsToAnkiCSV(qs, `anki-errores-pendientes-${todayISO()}.csv`);
    });
    $("errorsList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const id = btn.dataset.id;
      if (btn.dataset.action === "practice-one-error") {
        const q = getQuestionById(id);
        if (q) {
          switchView("quiz");
          startQuizWithQuestions([q], "estudio", "Repaso de Errores");
        }
      } else if (btn.dataset.action === "reset-error") {
        const entry = state.errors[id];
        if (!entry) return;
        if (entry.status === "mastered") {
          entry.status = "pending";
          entry.streak = 0;
          toast("Pregunta devuelta a pendientes");
        } else {
          delete state.errors[id];
          toast("Pregunta removida del cuaderno");
        }
        saveState();
        renderErrors();
      }
    });

    // Export module
    $("btnAnkiExportErrors").addEventListener("click", () => {
      const cf = $("ankiCourseFilter").value;
      const qs = Object.values(state.errors)
        .filter((e) => e.status === "pending")
        .map((e) => getQuestionById(e.qId))
        .filter((q) => q && (!cf || q.course === cf));
      exportQuestionsToAnkiCSV(qs, `anki-errores-pendientes-${todayISO()}.csv`);
    });
    $("btnAnkiExportAllErrors").addEventListener("click", () => {
      const cf = $("ankiCourseFilter").value;
      const qs = Object.values(state.errors)
        .map((e) => getQuestionById(e.qId))
        .filter((q) => q && (!cf || q.course === cf));
      exportQuestionsToAnkiCSV(qs, `anki-todos-errores-${todayISO()}.csv`);
    });
    $("btnAnkiExportTopics").addEventListener("click", () => {
      const cf = $("ankiCourseFilter").value;
      const ts = BUILTIN_TOPICS.filter((t) => !cf || t.course === cf);
      exportTopicsToAnkiCSV(ts, `anki-temario-unmsm-${todayISO()}.csv`);
    });
    $("btnAnkiExportQuestions").addEventListener("click", () => {
      const cf = $("ankiCourseFilter").value;
      const qs = getAllQuestions().filter((q) => !cf || q.course === cf);
      exportQuestionsToAnkiCSV(qs, `anki-banco-deco-${todayISO()}.csv`);
    });
    $("btnCopyObsidianMd").addEventListener("click", () => {
      const md = buildObsidianMarkdown($("mdScopeSelect").value);
      $("mdPreviewArea").value = md;
      copyToClipboard(md, "Markdown copiado listo para pegar en Obsidian");
    });
    $("btnDownloadObsidianMd").addEventListener("click", () => {
      const scope = $("mdScopeSelect").value;
      const md = buildObsidianMarkdown(scope);
      $("mdPreviewArea").value = md;
      downloadFile(`san-marcos-${scope}-${todayISO()}.md`, md, "text/markdown;charset=utf-8");
      toast("Archivo Markdown descargado");
    });
  }

  // ---------- Inicialización ----------
  function init() {
    applyTheme(state.theme);
    populateFilterDropdowns();
    initSheetChips();
    bindEvents();
    renderDashboard();
    updateSidebarBadges();
    updateQuizSetupStats();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
