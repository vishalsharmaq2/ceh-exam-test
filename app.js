/* ==========================================================================
   CEH CyberArena — Application Logic
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'ceh_cyberarena_progress_v1';
  const THEME_KEY = 'ceh_cyberarena_theme';

  const MODULE_META = {
    'm03-scanning': { icon: '🛰️', order: 1, short: 'Module 03' },
    'types-of-scans': { icon: '📡', order: 2, short: 'Port & Ping Scans' },
    'm04-enumeration': { icon: '🗂️', order: 3, short: 'Module 04' },
    'm05-vulnerability': { icon: '🔎', order: 4, short: 'Module 05' },
    'm06-system-hacking': { icon: '💻', order: 5, short: 'Module 06' },
    'm07-malware': { icon: '🦠', order: 6, short: 'Module 07' },
    'm08-sniffing': { icon: '🦈', order: 7, short: 'Module 08' },
    'm09-social-eng': { icon: '🎭', order: 8, short: 'Module 09' },
    'm10-dos-ddos': { icon: '⚡', order: 9, short: 'Module 10' },
    'm11-session-hijacking': { icon: '🔑', order: 10, short: 'Module 11' },
    'm13-web-server': { icon: '🖥️', order: 11, short: 'Module 13' },
    'm14-web-app': { icon: '🌐', order: 12, short: 'Module 14' },
    'm15-sql-injection': { icon: '💉', order: 13, short: 'Module 15' },
    'm16-wireless': { icon: '📶', order: 14, short: 'Module 16' },
    'm18-iot': { icon: '🤖', order: 15, short: 'Module 18' },
    'm19-cloud': { icon: '☁️', order: 16, short: 'Module 19' },
    'm20-cryptography': { icon: '🔐', order: 17, short: 'Module 20' },
    'ids-firewalls': { icon: '🛡️', order: 18, short: 'IDS & Firewalls' }
  };

  const LETTERS = ['A', 'B', 'C', 'D'];

  const QUESTIONS = Array.isArray(window.CEH_QUESTIONS) ? window.CEH_QUESTIONS : [];

  // Derive unique modules in logical order
  const MODULES = buildModuleList(QUESTIONS);

  // Persistent user state
  let progress = loadProgress();
  let currentTheme = localStorage.getItem(THEME_KEY) || 'dark';

  // Active quiz session state
  let session = null;
  let timerInterval = null;

  // Library view state ("bank" | "mistakes" | "bookmarks")
  let libraryMode = 'bank';

  // Custom builder selected modules
  let selectedBuilderModules = new Set(MODULES.map((m) => m.id));

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildModuleList(questions) {
    const map = new Map();
    for (const q of questions) {
      if (!map.has(q.moduleId)) {
        const meta = MODULE_META[q.moduleId] || { icon: '📘', order: 99, short: 'CEH' };
        map.set(q.moduleId, {
          id: q.moduleId,
          name: q.moduleName,
          sourceFile: q.sourceFile,
          icon: meta.icon,
          order: meta.order,
          short: meta.short,
          questions: []
        });
      }
      map.get(q.moduleId).questions.push(q);
    }
    return Array.from(map.values()).sort((a, b) => a.order - b.order);
  }

  function defaultProgress() {
    return {
      answered: {}, // { [questionId]: { selectedIndex, isCorrect, updatedAt } }
      bookmarks: [],
      mistakes: [],
      currentStreak: 0,
      bestStreak: 0
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultProgress();
      const parsed = JSON.parse(raw);
      return {
        answered: parsed.answered && typeof parsed.answered === 'object' ? parsed.answered : {},
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
        currentStreak: Number(parsed.currentStreak) || 0,
        bestStreak: Number(parsed.bestStreak) || 0
      };
    } catch {
      return defaultProgress();
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }

  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem(THEME_KEY, currentTheme);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatDuration(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  // ========================================================================
  // Navigation & Views
  // ========================================================================
  function showView(viewId) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = $(`view-${viewId}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-pill').forEach((btn) => {
      const navView = btn.getAttribute('data-view');
      const active =
        (viewId === 'dashboard' && navView === 'dashboard') ||
        (viewId === 'library' && navView === libraryMode);
      btn.classList.toggle('active', active);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ========================================================================
  // Dashboard Rendering
  // ========================================================================
  function updateHudAndStats() {
    const entries = Object.values(progress.answered);
    const attempted = entries.length;
    const correct = entries.filter((e) => e.isCorrect).length;
    const wrong = attempted - correct;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    $('heroTotalQuestions').textContent = QUESTIONS.length;
    $('statAttempted').textContent = attempted;
    $('statCorrect').textContent = correct;
    $('statWrong').textContent = wrong;
    $('statBestStreak').textContent = progress.bestStreak;
    $('hudStreak').textContent = progress.currentStreak;
    $('overallAccuracyPct').textContent = `${accuracy}%`;

    const circumference = 2 * Math.PI * 52; // 326.7
    const offset = circumference - (accuracy / 100) * circumference;
    $('overallAccuracyRing').style.strokeDashoffset = String(offset);

    $('mistakesCountBadge').textContent = progress.mistakes.length;
    $('bookmarksCountBadge').textContent = progress.bookmarks.length;
  }

  function renderModulesGrid() {
    const filter = ($('moduleSearchInput').value || '').trim().toLowerCase();
    const grid = $('modulesGrid');

    const filtered = MODULES.filter((m) =>
      m.name.toLowerCase().includes(filter) ||
      m.sourceFile.toLowerCase().includes(filter) ||
      m.short.toLowerCase().includes(filter)
    );

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">No Ethical Hacking modules match "${escapeHtml(filter)}".</div>`;
      return;
    }

    grid.innerHTML = filtered.map((mod) => {
      const total = mod.questions.length;
      let modAttempted = 0;
      let modCorrect = 0;
      for (const q of mod.questions) {
        const record = progress.answered[q.id];
        if (record) {
          modAttempted++;
          if (record.isCorrect) modCorrect++;
        }
      }
      const pct = total > 0 ? Math.round((modAttempted / total) * 100) : 0;
      const acc = modAttempted > 0 ? Math.round((modCorrect / modAttempted) * 100) : 0;

      return `
        <article class="module-card">
          <div>
            <div class="module-card-top">
              <div class="module-icon-badge" aria-hidden="true">${mod.icon}</div>
              <span class="module-q-count">${total} MCQs</span>
            </div>
            <h3 class="module-title" style="margin-top: 12px;">${escapeHtml(mod.name)}</h3>
            <div class="module-pdf">${escapeHtml(mod.sourceFile)}</div>
          </div>

          <div class="module-progress-wrap">
            <div class="module-progress-labels">
              <span>Progress: ${modAttempted}/${total}</span>
              <span>${modAttempted > 0 ? `${acc}% accuracy` : 'Not started'}</span>
            </div>
            <div class="mini-bar-track">
              <div class="mini-bar-fill" style="width: ${pct}%;"></div>
            </div>
          </div>

          <div class="module-card-actions">
            <button class="btn btn-primary btn-sm" data-start-module="${escapeHtml(mod.id)}" type="button">Practice Now</button>
            <button class="btn btn-secondary btn-sm" data-browse-module="${escapeHtml(mod.id)}" type="button">Browse</button>
          </div>
        </article>
      `;
    }).join('');
  }

  // ========================================================================
  // Custom Quiz Builder
  // ========================================================================
  function renderBuilderChips() {
    const wrap = $('builderModuleChips');
    wrap.innerHTML = MODULES.map((m) => {
      const selected = selectedBuilderModules.has(m.id);
      return `<button type="button" class="mod-chip ${selected ? 'selected' : ''}" data-chip-mod="${escapeHtml(m.id)}">${m.icon} ${escapeHtml(m.name)} (${m.questions.length})</button>`;
    }).join('');
    updateBuilderMatchCount();
  }

  function getBuilderMatchingQuestions() {
    const diff = $('builderDifficulty').value;
    return QUESTIONS.filter((q) => {
      if (!selectedBuilderModules.has(q.moduleId)) return false;
      if (diff !== 'ALL' && q.difficulty !== diff) return false;
      return true;
    });
  }

  function updateBuilderMatchCount() {
    $('selectedModulesCount').textContent = selectedBuilderModules.size;
    const matches = getBuilderMatchingQuestions();
    $('builderMatchCount').textContent = `${matches.length} matching questions available`;
    $('startCustomQuizBtn').disabled = matches.length === 0;
  }

  // ========================================================================
  // Quiz Session Engine
  // ========================================================================
  function startQuizSession({ title, questions, mode = 'instant', shuffle = true, timeLimitSeconds = 0 }) {
    if (!questions || questions.length === 0) return;

    stopTimer();
    const list = shuffle ? shuffleArray(questions) : questions.slice();

    session = {
      title,
      mode, // 'instant' | 'exam'
      questions: list,
      currentIndex: 0,
      answers: {}, // { [qIndex]: selectedOptionIndex }
      startedAt: Date.now(),
      elapsedSeconds: 0,
      timeLimitSeconds,
      finished: false
    };

    $('quizSessionTitle').textContent = title;
    $('quizModeBadge').textContent = mode === 'instant' ? 'Instant Feedback (Sahi / Galat)' : 'Timed Exam Mode';
    $('liveScorePill').classList.toggle('hidden', mode !== 'instant');

    if (mode === 'exam' && timeLimitSeconds > 0) {
      $('quizTimerPill').classList.remove('hidden');
      $('quizTimerText').textContent = formatDuration(timeLimitSeconds);
    } else if (mode === 'instant') {
      $('quizTimerPill').classList.remove('hidden');
      $('quizTimerText').textContent = '00:00';
    } else {
      $('quizTimerPill').classList.add('hidden');
    }

    startTimer();
    showView('quiz');
    renderCurrentQuestion();
  }

  function startTimer() {
    stopTimer();
    timerInterval = setInterval(() => {
      if (!session || session.finished) return;
      session.elapsedSeconds = Math.floor((Date.now() - session.startedAt) / 1000);
      if (session.mode === 'exam' && session.timeLimitSeconds > 0) {
        const remaining = Math.max(0, session.timeLimitSeconds - session.elapsedSeconds);
        $('quizTimerText').textContent = formatDuration(remaining);
        if (remaining === 0) {
          finishQuizSession();
        }
      } else {
        $('quizTimerText').textContent = formatDuration(session.elapsedSeconds);
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function renderCurrentQuestion() {
    if (!session) return;

    const idx = session.currentIndex;
    const total = session.questions.length;
    const q = session.questions[idx];
    const selectedIdx = session.answers[idx];
    const hasAnswered = selectedIdx !== undefined;

    $('qCurrentNum').textContent = idx + 1;
    $('qTotalNum').textContent = total;
    const pct = Math.round(((idx + 1) / total) * 100);
    $('qProgressPct').textContent = `${pct}%`;
    $('quizProgressBar').style.width = `${pct}%`;

    $('qModuleTag').textContent = q.moduleName;
    $('qTopicTag').textContent = q.topic;
    const diffEl = $('qDifficultyTag');
    diffEl.textContent = q.difficulty;
    diffEl.className = `tag tag-diff tag-diff-${q.difficulty}`;

    $('qText').textContent = q.question;
    $('qSourceRef').textContent = `Source PDF: ${q.sourceFile}`;

    // Bookmark state
    const isBookmarked = progress.bookmarks.includes(q.id);
    $('qBookmarkBtn').classList.toggle('active', isBookmarked);

    // Options
    const optionsEl = $('optionsList');
    optionsEl.innerHTML = q.options.map((optText, optIdx) => {
      let cls = 'option-btn';
      let icon = '';
      const disabled = session.mode === 'instant' && hasAnswered;

      if (hasAnswered) {
        if (session.mode === 'instant') {
          if (optIdx === q.correctIndex) {
            cls += ' is-correct';
            icon = '✓';
          } else if (optIdx === selectedIdx) {
            cls += ' is-wrong';
            icon = '✕';
          } else {
            cls += ' is-dimmed';
          }
        } else if (optIdx === selectedIdx) {
          cls += ' selected-neutral';
        }
      }

      return `
        <button type="button" class="${cls}" data-opt-idx="${optIdx}" ${disabled ? 'disabled' : ''}>
          <span class="option-letter">${LETTERS[optIdx]}</span>
          <span class="option-text">${escapeHtml(optText)}</span>
          <span class="option-status-icon">${icon}</span>
        </button>
      `;
    }).join('');

    // Feedback banner (Instant mode only)
    const fb = $('feedbackBanner');
    if (session.mode === 'instant' && hasAnswered) {
      const isRight = selectedIdx === q.correctIndex;
      fb.classList.remove('hidden', 'correct', 'wrong');
      fb.classList.add(isRight ? 'correct' : 'wrong');
      $('feedbackBadge').textContent = isRight ? '✓ Sahi Jawab' : '✕ Galat Jawab';
      $('feedbackVerdict').textContent = isRight
        ? 'Correct Answer! Great job.'
        : `Incorrect — Correct option is ${LETTERS[q.correctIndex]} (${q.options[q.correctIndex]})`;
      $('feedbackExplanation').innerHTML = `<strong>Explanation:</strong> ${escapeHtml(q.explanation)}`;
    } else {
      fb.classList.add('hidden');
    }

    // Update live score pill
    let sCorrect = 0;
    let sWrong = 0;
    for (const [qIdxStr, ansIdx] of Object.entries(session.answers)) {
      const item = session.questions[Number(qIdxStr)];
      if (!item) continue;
      if (ansIdx === item.correctIndex) sCorrect++;
      else sWrong++;
    }
    $('sessionCorrectCount').textContent = sCorrect;
    $('sessionWrongCount').textContent = sWrong;

    // Navigation buttons
    $('prevQuestionBtn').disabled = idx === 0;
    const isLast = idx === total - 1;
    $('nextQuestionBtn').classList.toggle('hidden', isLast);
    $('finishQuizBtn').classList.toggle('hidden', !isLast && session.mode === 'instant');

    renderQuestionPalette();
  }

  function renderQuestionPalette() {
    if (!session) return;
    const palette = $('questionPalette');
    palette.innerHTML = session.questions.map((q, i) => {
      const ans = session.answers[i];
      let cls = 'palette-num';
      if (i === session.currentIndex) cls += ' current';
      if (ans !== undefined) {
        if (session.mode === 'instant') {
          cls += ans === q.correctIndex ? ' correct' : ' wrong';
        } else {
          cls += ' answered';
        }
      }
      return `<button type="button" class="${cls}" data-jump-idx="${i}">${i + 1}</button>`;
    }).join('');
  }

  function selectOption(optIdx) {
    if (!session || session.finished) return;
    const idx = session.currentIndex;
    if (session.mode === 'instant' && session.answers[idx] !== undefined) return;

    const q = session.questions[idx];
    const isCorrect = optIdx === q.correctIndex;
    session.answers[idx] = optIdx;

    // Record to persistent progress immediately in instant mode (or on submit in exam mode)
    if (session.mode === 'instant') {
      recordAnswerProgress(q.id, optIdx, isCorrect);
    }

    renderCurrentQuestion();
  }

  function recordAnswerProgress(questionId, selectedIndex, isCorrect) {
    progress.answered[questionId] = {
      selectedIndex,
      isCorrect,
      updatedAt: Date.now()
    };

    if (isCorrect) {
      progress.currentStreak += 1;
      if (progress.currentStreak > progress.bestStreak) {
        progress.bestStreak = progress.currentStreak;
      }
      progress.mistakes = progress.mistakes.filter((id) => id !== questionId);
    } else {
      progress.currentStreak = 0;
      if (!progress.mistakes.includes(questionId)) {
        progress.mistakes.push(questionId);
      }
    }

    saveProgress();
    updateHudAndStats();
  }

  function finishQuizSession() {
    if (!session) return;
    stopTimer();
    session.finished = true;
    session.elapsedSeconds = Math.floor((Date.now() - session.startedAt) / 1000);

    // If exam mode, persist all answered questions now
    if (session.mode === 'exam') {
      session.questions.forEach((q, idx) => {
        const sel = session.answers[idx];
        if (sel !== undefined) {
          recordAnswerProgress(q.id, sel, sel === q.correctIndex);
        }
      });
    }

    renderResultsView();
    showView('results');
  }

  // ========================================================================
  // Results View
  // ========================================================================
  function renderResultsView(filter = 'all') {
    if (!session) return;

    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    session.questions.forEach((q, idx) => {
      const sel = session.answers[idx];
      if (sel === undefined) skipped++;
      else if (sel === q.correctIndex) correct++;
      else wrong++;
    });

    const total = session.questions.length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    $('resultsPct').textContent = `${pct}%`;
    const circumference = 2 * Math.PI * 60; // 377
    $('resultsScoreRing').style.strokeDashoffset = String(circumference - (pct / 100) * circumference);

    let grade = 'Keep Practicing';
    let headline = 'Good Effort — Review Your Mistakes!';
    if (pct >= 85) {
      grade = 'CEH Master';
      headline = 'Outstanding Ethical Hacking Mastery!';
    } else if (pct >= 70) {
      grade = 'Exam Ready (Pass)';
      headline = 'Strong Performance — You Passed!';
    } else if (pct >= 50) {
      grade = 'Building Momentum';
      headline = 'Solid Start — Focus on Weak Modules!';
    }

    $('resultsGradeBadge').textContent = grade;
    $('resultsHeadline').textContent = headline;
    $('resultsSubtext').textContent = `${session.title} • ${correct} out of ${total} questions answered correctly.`;
    $('resCorrect').textContent = correct;
    $('resWrong').textContent = wrong;
    $('resSkipped').textContent = skipped;
    $('resTime').textContent = formatDuration(session.elapsedSeconds);
    $('retryWrongBtn').classList.toggle('hidden', wrong === 0);

    document.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.getAttribute('data-review-filter') === filter);
    });

    const listEl = $('resultsReviewList');
    const items = session.questions
      .map((q, idx) => ({ q, idx, sel: session.answers[idx] }))
      .filter((item) => {
        if (filter === 'correct') return item.sel === item.q.correctIndex;
        if (filter === 'wrong') return item.sel !== undefined && item.sel !== item.q.correctIndex;
        return true;
      });

    if (items.length === 0) {
      listEl.innerHTML = `<div class="empty-state">No questions match this filter.</div>`;
      return;
    }

    listEl.innerHTML = items.map(({ q, idx, sel }) => {
      const isSkipped = sel === undefined;
      const isRight = sel === q.correctIndex;
      const statusClass = isSkipped ? '' : isRight ? 'is-correct' : 'is-wrong';
      const statusLabel = isSkipped
        ? '<span class="tag">Unanswered</span>'
        : isRight
          ? '<span class="tag tag-diff-Easy">✓ Sahi (Correct)</span>'
          : '<span class="tag tag-diff-Hard">✕ Galat (Wrong)</span>';

      return `
        <article class="review-card ${statusClass}">
          <div class="review-card-top">
            <div class="q-tags">
              <span class="tag tag-module">Q${idx + 1}</span>
              <span class="tag tag-topic">${escapeHtml(q.moduleName)}</span>
              ${statusLabel}
            </div>
            <span class="module-pdf">${escapeHtml(q.sourceFile)}</span>
          </div>
          <div class="review-q-title">${escapeHtml(q.question)}</div>
          <div class="review-answers">
            <div><strong>Your Answer:</strong> ${isSkipped ? '<span style="color:var(--text-dim)">Not answered</span>' : `<span class="${isRight ? 'text-emerald' : 'text-rose'}">${LETTERS[sel]}. ${escapeHtml(q.options[sel])}</span>`}</div>
            <div><strong>Correct Answer:</strong> <span class="text-emerald">${LETTERS[q.correctIndex]}. ${escapeHtml(q.options[q.correctIndex])}</span></div>
          </div>
          <div class="review-explanation"><strong>Explanation:</strong> ${escapeHtml(q.explanation)}</div>
        </article>
      `;
    }).join('');
  }

  // ========================================================================
  // Library View (Question Bank / Mistakes / Bookmarks)
  // ========================================================================
  function populateLibraryModuleFilter() {
    const sel = $('libraryModuleFilter');
    sel.innerHTML = '<option value="ALL">All Ethical Hacking Modules</option>' +
      MODULES.map((m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.name)} (${m.questions.length})</option>`).join('');
  }

  function openLibrary(mode, moduleFilter = 'ALL') {
    libraryMode = mode;
    if (moduleFilter) $('libraryModuleFilter').value = moduleFilter;

    if (mode === 'bank') {
      $('libraryTitle').textContent = 'Ethical Hacking Question Bank';
      $('librarySubtitle').textContent = `Search and test yourself on all ${QUESTIONS.length} MCQs from your 18 CEH PDFs`;
    } else if (mode === 'mistakes') {
      $('libraryTitle').textContent = 'Mistakes Review Queue';
      $('librarySubtitle').textContent = 'Questions you answered incorrectly — practice them until you get them right!';
    } else {
      $('libraryTitle').textContent = 'Saved & Bookmarked Questions';
      $('librarySubtitle').textContent = 'Your bookmarked high-yield Ethical Hacking questions for revision';
    }

    renderLibraryList();
    showView('library');
  }

  function getFilteredLibraryQuestions() {
    const query = ($('librarySearchInput').value || '').trim().toLowerCase();
    const modFilter = $('libraryModuleFilter').value;
    const diffFilter = $('libraryDiffFilter').value;

    let pool = QUESTIONS;
    if (libraryMode === 'mistakes') {
      const mistakeSet = new Set(progress.mistakes);
      pool = QUESTIONS.filter((q) => mistakeSet.has(q.id));
    } else if (libraryMode === 'bookmarks') {
      const bmSet = new Set(progress.bookmarks);
      pool = QUESTIONS.filter((q) => bmSet.has(q.id));
    }

    return pool.filter((q) => {
      if (modFilter !== 'ALL' && q.moduleId !== modFilter) return false;
      if (diffFilter !== 'ALL' && q.difficulty !== diffFilter) return false;
      if (query) {
        const hay = `${q.question} ${q.explanation} ${q.topic} ${q.moduleName} ${q.options.join(' ')}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }

  function renderLibraryList() {
    const matches = getFilteredLibraryQuestions();
    $('libraryCountBar').textContent = `Showing ${matches.length} question${matches.length === 1 ? '' : 's'}`;
    $('practiceLibrarySetBtn').classList.toggle('hidden', matches.length === 0);

    const listEl = $('libraryList');
    if (matches.length === 0) {
      const msg = libraryMode === 'mistakes'
        ? 'No mistakes recorded yet! Wrong answers during practice will automatically appear here.'
        : libraryMode === 'bookmarks'
          ? 'No bookmarked questions yet! Click the bookmark icon during any quiz to save tricky questions.'
          : 'No questions match your current search or filter.';
      listEl.innerHTML = `<div class="empty-state">${msg}</div>`;
      return;
    }

    // Render up to 120 items initially for instant performance, with "Show All" button if more
    const displayLimit = 120;
    const visible = matches.slice(0, displayLimit);

    listEl.innerHTML = visible.map((q) => {
      const isBm = progress.bookmarks.includes(q.id);
      return `
        <article class="bank-card" data-bank-qid="${q.id}">
          <div class="review-card-top">
            <div class="q-tags">
              <span class="tag tag-module">${escapeHtml(q.moduleName)}</span>
              <span class="tag tag-topic">${escapeHtml(q.topic)}</span>
              <span class="tag tag-diff tag-diff-${q.difficulty}">${q.difficulty}</span>
            </div>
            <button type="button" class="bookmark-btn ${isBm ? 'active' : ''}" data-bank-bm="${q.id}" title="Bookmark Question">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>
            </button>
          </div>
          <div class="review-q-title">${escapeHtml(q.question)}</div>
          <div class="bank-options">
            ${q.options.map((opt, idx) => `
              <button type="button" class="bank-opt" data-bank-qid="${q.id}" data-bank-opt="${idx}">
                <strong>${LETTERS[idx]}.</strong> ${escapeHtml(opt)}
              </button>
            `).join('')}
          </div>
          <div class="bank-answer-box hidden" id="bank-ans-${q.id}"></div>
        </article>
      `;
    }).join('') + (matches.length > displayLimit
      ? `<div class="empty-state">Showing first ${displayLimit} of ${matches.length} questions. Use search or module filter to narrow down, or click <strong>Practice This Set</strong> above!</div>`
      : '');
  }

  function toggleBookmark(qid) {
    if (progress.bookmarks.includes(qid)) {
      progress.bookmarks = progress.bookmarks.filter((id) => id !== qid);
    } else {
      progress.bookmarks.push(qid);
    }
    saveProgress();
    updateHudAndStats();
  }

  // ========================================================================
  // Event Wiring
  // ========================================================================
  function bindEvents() {
    $('themeToggleBtn').addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });

    $('navHomeBtn').addEventListener('click', () => {
      stopTimer();
      renderModulesGrid();
      updateHudAndStats();
      showView('dashboard');
    });

    document.querySelectorAll('.nav-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopTimer();
        const view = btn.getAttribute('data-view');
        if (view === 'dashboard') {
          renderModulesGrid();
          updateHudAndStats();
          showView('dashboard');
        } else {
          openLibrary(view);
        }
      });
    });

    $('quickStartAllBtn').addEventListener('click', () => {
      const qs = shuffleArray(QUESTIONS).slice(0, Math.min(25, QUESTIONS.length));
      startQuizSession({
        title: 'Quick Practice (All Modules)',
        questions: qs,
        mode: 'instant',
        shuffle: false
      });
    });

    $('startFullExamBtn').addEventListener('click', () => {
      const count = Math.min(50, QUESTIONS.length);
      const qs = shuffleArray(QUESTIONS).slice(0, count);
      startQuizSession({
        title: 'CEH Timed Mock Exam',
        questions: qs,
        mode: 'exam',
        shuffle: false,
        timeLimitSeconds: count * 60
      });
    });

    $('openCustomBuilderBtn').addEventListener('click', () => {
      $('customBuilderPanel').classList.toggle('hidden');
    });
    $('closeCustomBuilderBtn').addEventListener('click', () => {
      $('customBuilderPanel').classList.add('hidden');
    });

    $('selectAllModulesBtn').addEventListener('click', () => {
      selectedBuilderModules = new Set(MODULES.map((m) => m.id));
      renderBuilderChips();
    });
    $('clearModulesBtn').addEventListener('click', () => {
      selectedBuilderModules.clear();
      renderBuilderChips();
    });

    $('builderModuleChips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-chip-mod]');
      if (!chip) return;
      const modId = chip.getAttribute('data-chip-mod');
      if (selectedBuilderModules.has(modId)) selectedBuilderModules.delete(modId);
      else selectedBuilderModules.add(modId);
      renderBuilderChips();
    });

    $('builderDifficulty').addEventListener('change', updateBuilderMatchCount);

    $('startCustomQuizBtn').addEventListener('click', () => {
      const matches = getBuilderMatchingQuestions();
      if (matches.length === 0) return;
      const order = $('builderOrder').value;
      const mode = $('builderMode').value;
      const countRaw = $('builderCount').value;
      let pool = order === 'shuffled' ? shuffleArray(matches) : matches.slice();
      if (countRaw !== 'ALL') {
        pool = pool.slice(0, Math.min(Number(countRaw), pool.length));
      }
      startQuizSession({
        title: 'Custom Ethical Hacking Quiz',
        questions: pool,
        mode,
        shuffle: false,
        timeLimitSeconds: mode === 'exam' ? pool.length * 60 : 0
      });
    });

    $('moduleSearchInput').addEventListener('input', renderModulesGrid);

    $('modulesGrid').addEventListener('click', (e) => {
      const startBtn = e.target.closest('[data-start-module]');
      if (startBtn) {
        const modId = startBtn.getAttribute('data-start-module');
        const mod = MODULES.find((m) => m.id === modId);
        if (mod) {
          startQuizSession({
            title: mod.name,
            questions: mod.questions,
            mode: 'instant',
            shuffle: true
          });
        }
        return;
      }
      const browseBtn = e.target.closest('[data-browse-module]');
      if (browseBtn) {
        const modId = browseBtn.getAttribute('data-browse-module');
        openLibrary('bank', modId);
      }
    });

    $('resetProgressBtn').addEventListener('click', () => {
      if (!confirm('Reset all quiz progress, streaks, and saved mistakes?')) return;
      progress = defaultProgress();
      saveProgress();
      updateHudAndStats();
      renderModulesGrid();
    });

    // Quiz Arena events
    $('exitQuizBtn').addEventListener('click', () => {
      stopTimer();
      renderModulesGrid();
      updateHudAndStats();
      showView('dashboard');
    });

    $('optionsList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-opt-idx]');
      if (!btn || btn.disabled) return;
      selectOption(Number(btn.getAttribute('data-opt-idx')));
    });

    $('qBookmarkBtn').addEventListener('click', () => {
      if (!session) return;
      const q = session.questions[session.currentIndex];
      toggleBookmark(q.id);
      $('qBookmarkBtn').classList.toggle('active', progress.bookmarks.includes(q.id));
    });

    $('prevQuestionBtn').addEventListener('click', () => {
      if (!session || session.currentIndex === 0) return;
      session.currentIndex--;
      renderCurrentQuestion();
    });

    $('nextQuestionBtn').addEventListener('click', () => {
      if (!session) return;
      if (session.currentIndex < session.questions.length - 1) {
        session.currentIndex++;
        renderCurrentQuestion();
      }
    });

    $('finishQuizBtn').addEventListener('click', finishQuizSession);

    $('questionPalette').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-jump-idx]');
      if (!btn || !session) return;
      session.currentIndex = Number(btn.getAttribute('data-jump-idx'));
      renderCurrentQuestion();
    });

    // Results events
    document.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        renderResultsView(tab.getAttribute('data-review-filter'));
      });
    });

    $('retryWrongBtn').addEventListener('click', () => {
      if (!session) return;
      const wrongQs = session.questions.filter((q, idx) => {
        const sel = session.answers[idx];
        return sel !== undefined && sel !== q.correctIndex;
      });
      if (wrongQs.length > 0) {
        startQuizSession({
          title: 'Retry Wrong Answers',
          questions: wrongQs,
          mode: 'instant',
          shuffle: true
        });
      }
    });

    $('retakeQuizBtn').addEventListener('click', () => {
      if (!session) return;
      startQuizSession({
        title: session.title,
        questions: session.questions,
        mode: session.mode,
        shuffle: true,
        timeLimitSeconds: session.timeLimitSeconds
      });
    });

    $('resultsHomeBtn').addEventListener('click', () => {
      renderModulesGrid();
      updateHudAndStats();
      showView('dashboard');
    });

    // Library events
    $('librarySearchInput').addEventListener('input', renderLibraryList);
    $('libraryModuleFilter').addEventListener('change', renderLibraryList);
    $('libraryDiffFilter').addEventListener('change', renderLibraryList);

    $('practiceLibrarySetBtn').addEventListener('click', () => {
      const matches = getFilteredLibraryQuestions();
      if (matches.length === 0) return;
      startQuizSession({
        title: libraryMode === 'mistakes' ? 'Mistakes Practice' : libraryMode === 'bookmarks' ? 'Bookmarked Questions' : 'Filtered Question Bank',
        questions: matches,
        mode: 'instant',
        shuffle: true
      });
    });

    $('libraryList').addEventListener('click', (e) => {
      const bmBtn = e.target.closest('[data-bank-bm]');
      if (bmBtn) {
        const qid = Number(bmBtn.getAttribute('data-bank-bm'));
        toggleBookmark(qid);
        bmBtn.classList.toggle('active', progress.bookmarks.includes(qid));
        return;
      }

      const optBtn = e.target.closest('[data-bank-opt]');
      if (optBtn) {
        const qid = Number(optBtn.getAttribute('data-bank-qid'));
        const selIdx = Number(optBtn.getAttribute('data-bank-opt'));
        const q = QUESTIONS.find((item) => item.id === qid);
        if (!q) return;

        const card = optBtn.closest('.bank-card');
        const allOpts = card.querySelectorAll('.bank-opt');
        allOpts.forEach((b, i) => {
          b.disabled = true;
          b.classList.remove('correct', 'wrong');
          if (i === q.correctIndex) b.classList.add('correct');
          else if (i === selIdx) b.classList.add('wrong');
        });

        const isRight = selIdx === q.correctIndex;
        recordAnswerProgress(q.id, selIdx, isRight);

        const ansBox = $(`bank-ans-${q.id}`);
        ansBox.classList.remove('hidden');
        ansBox.innerHTML = `
          <div style="margin-bottom:4px; font-weight:700;" class="${isRight ? 'text-emerald' : 'text-rose'}">
            ${isRight ? '✓ Sahi Jawab! (Correct)' : `✕ Galat Jawab! Correct answer is ${LETTERS[q.correctIndex]}`}
          </div>
          <div>${escapeHtml(q.explanation)}</div>
        `;
      }
    });

    // Keyboard shortcuts in Quiz view
    document.addEventListener('keydown', (e) => {
      if (!$('view-quiz').classList.contains('active') || !session) return;
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;

      const key = e.key.toLowerCase();
      if (['1', '2', '3', '4'].includes(key)) {
        selectOption(Number(key) - 1);
      } else if (['a', 'b', 'c', 'd'].includes(key) && !e.ctrlKey && !e.metaKey) {
        if (key === 'b' && e.shiftKey) {
          $('qBookmarkBtn').click();
        } else if (key === 'b' && session.mode === 'instant' && session.answers[session.currentIndex] !== undefined) {
          $('qBookmarkBtn').click();
        } else {
          selectOption(LETTERS.indexOf(key.toUpperCase()));
        }
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        if (session.currentIndex < session.questions.length - 1) {
          $('nextQuestionBtn').click();
        } else if (!$('finishQuizBtn').classList.contains('hidden')) {
          $('finishQuizBtn').click();
        }
      } else if (e.key === 'ArrowLeft') {
        $('prevQuestionBtn').click();
      }
    });
  }

  // Initialize
  function init() {
    applyTheme(currentTheme);
    populateLibraryModuleFilter();
    renderBuilderChips();
    updateHudAndStats();
    renderModulesGrid();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
