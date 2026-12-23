'use strict';

const LOCAL_STORAGE_KEY = 'iot_quiz_state_v1';
const ACTIVE_BANK_STORAGE_KEY = 'iot_quiz_active_bank_v1';
const THEME_STORAGE_KEY = 'iot_quiz_theme_v1';
const VISUAL_LETTERS = ['A', 'B', 'C', 'D', 'E'];

const app = {
  banks: [],
  activeBankId: 'basic',
  loadToken: 0,
  questions: [],
  questionMap: new Map(),
  groups: [],
  groupMap: new Map(),
  state: null,
  filter: 'all', // 'all' | 'unanswered' | 'correct' | 'wrong'
  selectedGroupId: 'all', // 'all' or group.id when viewing Đề ôn theo nhóm
  viewMode: 'single', // 'single' | 'list'
  pinnedQuestionId: null, // keeps a just-answered question visible while filter is 'unanswered'
  saveQueue: Promise.resolve(),
  pendingRenameId: null,
  pendingConfirmAction: null,
};

const dom = {
  sidebar: document.getElementById('sidebar'),
  sidebarBackdrop: document.getElementById('sidebar-backdrop'),
  openSidebarBtn: document.getElementById('open-sidebar-btn'),
  closeSidebarBtn: document.getElementById('close-sidebar-btn'),
  bankCount: document.getElementById('bank-count'),
  bankSwitcher: document.getElementById('bank-switcher'),
  createExamBtn: document.getElementById('create-exam-btn'),
  examList: document.getElementById('exam-list'),
  resetAllExamsBtn: document.getElementById('reset-all-exams-btn'),
  saveStatus: document.getElementById('save-status'),
  activeExamName: document.getElementById('active-exam-name'),
  activeExamBadge: document.getElementById('active-exam-badge'),
  activeExamOptionsBadge: document.getElementById('active-exam-options-badge'),
  activeExamMeta: document.getElementById('active-exam-meta'),
  viewSingleBtn: document.getElementById('view-single-btn'),
  viewListBtn: document.getElementById('view-list-btn'),
  jumpUnansweredBtn: document.getElementById('jump-unanswered-btn'),
  resetExamBtn: document.getElementById('reset-exam-btn'),
  themeLightBtn: document.getElementById('theme-light-btn'),
  themeDarkBtn: document.getElementById('theme-dark-btn'),
  statAnswered: document.getElementById('stat-answered'),
  statCorrect: document.getElementById('stat-correct'),
  statWrong: document.getElementById('stat-wrong'),
  statUnanswered: document.getElementById('stat-unanswered'),
  progressCorrectBar: document.getElementById('progress-correct-bar'),
  progressWrongBar: document.getElementById('progress-wrong-bar'),
  filterButtons: Array.from(document.querySelectorAll('.filter-btn')),
  filterCountAll: document.getElementById('filter-count-all'),
  filterCountUnanswered: document.getElementById('filter-count-unanswered'),
  filterCountCorrect: document.getElementById('filter-count-correct'),
  filterCountWrong: document.getElementById('filter-count-wrong'),
  groupFilterBar: document.getElementById('group-filter-bar'),
  workspaceArea: document.getElementById('workspace-area'),
  createModal: document.getElementById('create-modal'),
  createModalHint: document.querySelector('#create-modal .modal-hint'),
  createExamForm: document.getElementById('create-exam-form'),
  newExamNameInput: document.getElementById('new-exam-name'),
  shuffleOptionsCheckbox: document.getElementById('shuffle-options-checkbox'),
  shuffleOptionsLabel: document.querySelector('#create-exam-form .checkbox-field span'),
  renameModal: document.getElementById('rename-modal'),
  renameExamForm: document.getElementById('rename-exam-form'),
  renameExamInput: document.getElementById('rename-exam-input'),
  confirmModal: document.getElementById('confirm-modal'),
  confirmModalTitle: document.getElementById('confirm-modal-title'),
  confirmModalMessage: document.getElementById('confirm-modal-message'),
  confirmModalSubmit: document.getElementById('confirm-modal-submit'),
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatInlineText(str) {
  const escaped = escapeHtml(str);
  return escaped.replace(/`([^`]+)`/g, '<code>$1</code>');
}

function formatQuestionContent(str) {
  const raw = String(str || '');
  const parts = [];
  const fenceRe = /```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)```/g;
  const imgRe = /^!\[([^\]]*)\]\((\/images\/[a-zA-Z0-9._-]+\.(?:svg|png|jpg|jpeg|webp))\)$/;

  const pushTextChunk = (chunk) => {
    const lines = chunk.split(/\r?\n/);
    for (const rawLine of lines) {
      const trimmed = rawLine.trim();
      if (!trimmed) continue;
      const imgMatch = trimmed.match(imgRe);
      if (imgMatch) {
        const alt = imgMatch[1];
        const src = imgMatch[2];
        parts.push(
          `<figure class="question-figure"><img src="${src}" alt="${escapeHtml(alt)}" loading="lazy" />${
            alt ? `<figcaption>${escapeHtml(alt)}</figcaption>` : ''
          }</figure>`
        );
      } else {
        parts.push(`<p>${formatInlineText(trimmed)}</p>`);
      }
    }
  };

  let lastIndex = 0;
  let match;
  while ((match = fenceRe.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      pushTextChunk(raw.slice(lastIndex, match.index));
    }
    const lang = match[1] ? ` data-lang="${escapeHtml(match[1])}"` : '';
    const code = match[2].replace(/\r?\n$/, '');
    parts.push(`<pre class="question-code"${lang}><code>${escapeHtml(code)}</code></pre>`);
    lastIndex = fenceRe.lastIndex;
  }

  if (lastIndex < raw.length) {
    pushTextChunk(raw.slice(lastIndex));
  }

  return parts.join('');
}

function getMaxOptionCount() {
  let maxCount = 4;
  for (const q of app.questions) {
    if (Array.isArray(q.options) && q.options.length > maxCount) {
      maxCount = q.options.length;
    }
  }
  return maxCount;
}

function shuffleArray(items) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createDefaultExam(questions) {
  const order = questions.map((q) => q.id);
  const now = new Date().toISOString();
  return {
    id: 'default',
    name: 'Đề ôn mặc định',
    isDefault: true,
    shuffleOptions: false,
    createdAt: now,
    updatedAt: now,
    questionOrder: order,
    optionOrders: {},
    answers: {},
    lastQuestionId: order[0] || null,
  };
}

function getGroupedQuestionOrder(questions, groups) {
  if (Array.isArray(groups) && groups.length > 0) {
    return groups.flatMap((g) => g.questionIds);
  }
  return questions.map((q) => q.id);
}

function createGroupedExam(questions, groups) {
  const order = getGroupedQuestionOrder(questions, groups);
  const now = new Date().toISOString();
  return {
    id: 'grouped',
    name: 'Đề ôn theo nhóm',
    isDefault: false,
    isGrouped: true,
    shuffleOptions: false,
    createdAt: now,
    updatedAt: now,
    questionOrder: order,
    optionOrders: {},
    answers: {},
    lastQuestionId: order[0] || null,
  };
}

function createInitialState(questions, groups) {
  const defaultExam = createDefaultExam(questions);
  const groupedExam = createGroupedExam(questions, groups);
  return {
    version: 1,
    nextExamNumber: 1,
    activeExamId: defaultExam.id,
    exams: [defaultExam, groupedExam],
  };
}

function reconcileStateWithQuestions(rawState, questions, groups) {
  const validIds = new Set(questions.map((q) => q.id));
  const orderedIds = questions.map((q) => q.id);
  const groupedOrder = getGroupedQuestionOrder(questions, groups);

  if (!rawState || typeof rawState !== 'object' || !Array.isArray(rawState.exams) || rawState.exams.length === 0) {
    return createInitialState(questions, groups);
  }

  let hasDefault = false;
  let hasGrouped = false;
  const exams = rawState.exams.map((exam) => {
    const isDefault = Boolean(exam.isDefault || exam.id === 'default');
    const isGrouped = Boolean(!isDefault && (exam.isGrouped || exam.id === 'grouped'));
    if (isDefault) hasDefault = true;
    if (isGrouped) hasGrouped = true;

    let questionOrder = Array.isArray(exam.questionOrder)
      ? exam.questionOrder.filter((id) => validIds.has(id))
      : [];

    if (isDefault) {
      questionOrder = orderedIds.slice();
    } else if (isGrouped) {
      questionOrder = groupedOrder.slice();
    } else {
      const existingSet = new Set(questionOrder);
      const missingIds = orderedIds.filter((id) => !existingSet.has(id));
      if (missingIds.length > 0) {
        questionOrder = questionOrder.concat(shuffleArray(missingIds));
      }
    }

    const cleanAnswers = {};
    if (exam.answers && typeof exam.answers === 'object') {
      for (const [k, v] of Object.entries(exam.answers)) {
        const qid = Number(k);
        if (validIds.has(qid) && typeof v === 'string') {
          cleanAnswers[qid] = v;
        }
      }
    }

    const lastQuestionId = validIds.has(exam.lastQuestionId)
      ? exam.lastQuestionId
      : questionOrder[0] || null;

    return {
      id: String(exam.id || `exam-${Date.now()}`),
      name: String(exam.name || (isDefault ? 'Đề ôn mặc định' : isGrouped ? 'Đề ôn theo nhóm' : 'Đề ôn')),
      isDefault,
      isGrouped,
      shuffleOptions: Boolean(exam.shuffleOptions),
      createdAt: exam.createdAt || new Date().toISOString(),
      updatedAt: exam.updatedAt || new Date().toISOString(),
      questionOrder,
      optionOrders: exam.optionOrders && typeof exam.optionOrders === 'object' ? exam.optionOrders : {},
      answers: cleanAnswers,
      lastQuestionId,
    };
  });

  if (!hasDefault) {
    exams.unshift(createDefaultExam(questions));
  }
  if (!hasGrouped) {
    const defaultIdx = exams.findIndex((e) => e.isDefault);
    exams.splice(defaultIdx + 1, 0, createGroupedExam(questions, groups));
  }

  const activeExists = exams.some((e) => e.id === rawState.activeExamId);
  return {
    version: 1,
    nextExamNumber: Number.isInteger(rawState.nextExamNumber) && rawState.nextExamNumber >= 1 ? rawState.nextExamNumber : 1,
    activeExamId: activeExists ? rawState.activeExamId : exams[0].id,
    exams,
  };
}

function getBankLocalStorageKey(bankId) {
  return bankId === 'basic' ? LOCAL_STORAGE_KEY : `${LOCAL_STORAGE_KEY}_${bankId}`;
}

function getActiveBank() {
  return app.banks.find((b) => b.id === app.activeBankId) || null;
}

function persistState() {
  if (!app.state) {
    return;
  }

  const bankId = app.activeBankId || 'basic';
  const snapshot = JSON.stringify(app.state);

  try {
    localStorage.setItem(getBankLocalStorageKey(bankId), snapshot);
  } catch {
    // Ignore localStorage quota issues
  }

  dom.saveStatus.textContent = 'Đang lưu tiến trình...';

  app.saveQueue = app.saveQueue
    .catch(() => {})
    .then(() =>
      fetch(`/api/state?bank=${encodeURIComponent(bankId)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: snapshot,
      })
    )
    .then((res) => {
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      if (app.activeBankId === bankId) {
        const timeLabel = new Date().toLocaleTimeString('vi-VN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        dom.saveStatus.textContent = `Đã lưu tự động (${timeLabel})`;
      }
    })
    .catch(() => {
      if (app.activeBankId === bankId) {
        dom.saveStatus.textContent = 'Đã lưu cục bộ (chưa đồng bộ server)';
      }
    });
}

function getActiveExam() {
  return app.state.exams.find((e) => e.id === app.state.activeExamId) || app.state.exams[0];
}

function getQuestionStatus(exam, qid) {
  const chosen = exam.answers[qid];
  if (!chosen) {
    return 'unanswered';
  }
  const q = app.questionMap.get(qid);
  if (!q) {
    return 'unanswered';
  }
  return q.correctLabels.includes(chosen) ? 'correct' : 'wrong';
}

function computeExamStats(exam) {
  const total = exam.questionOrder.length;
  let correct = 0;
  let wrong = 0;

  for (const qid of exam.questionOrder) {
    const status = getQuestionStatus(exam, qid);
    if (status === 'correct') {
      correct += 1;
    } else if (status === 'wrong') {
      wrong += 1;
    }
  }

  const answered = correct + wrong;
  const unanswered = total - answered;
  const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;

  return { total, answered, correct, wrong, unanswered, accuracy };
}

function getExamDisplayStatus(stats) {
  if (stats.answered === 0) {
    return { label: 'Chưa làm', cls: '' };
  }
  if (stats.answered >= stats.total) {
    return { label: 'Hoàn thành', cls: 'done' };
  }
  return { label: 'Đang làm', cls: 'in-progress' };
}

function getOrderedOptions(exam, question) {
  const customOrder = exam.optionOrders && exam.optionOrders[question.id];
  if (!Array.isArray(customOrder) || customOrder.length !== question.options.length) {
    return question.options;
  }
  const byLabel = new Map(question.options.map((opt) => [opt.label, opt]));
  const ordered = customOrder.map((lbl) => byLabel.get(lbl)).filter(Boolean);
  return ordered.length === question.options.length ? ordered : question.options;
}

function getFilteredQuestionItems(exam, includePinned = false) {
  const items = [];
  exam.questionOrder.forEach((qid, idx) => {
    const question = app.questionMap.get(qid);
    if (!question) return;

    const status = getQuestionStatus(exam, qid);
    const matchesStatus = app.filter === 'all' || status === app.filter;
    const matchesGroup =
      !exam.isGrouped || app.selectedGroupId === 'all' || question.groupId === app.selectedGroupId;
    const isPinned = includePinned && app.pinnedQuestionId === qid;

    if ((matchesStatus && matchesGroup) || isPinned) {
      items.push({
        qid,
        position: idx + 1,
        status,
        question,
      });
    }
  });
  return items;
}

function computeGroupStats(exam, group) {
  let answered = 0;
  let correct = 0;
  let wrong = 0;
  for (const qid of group.questionIds) {
    const status = getQuestionStatus(exam, qid);
    if (status === 'correct') {
      answered += 1;
      correct += 1;
    } else if (status === 'wrong') {
      answered += 1;
      wrong += 1;
    }
  }
  return { total: group.questionIds.length, answered, correct, wrong };
}

function renderSidebar() {
  const activeId = app.state.activeExamId;
  dom.examList.innerHTML = '';

  for (const exam of app.state.exams) {
    const stats = computeExamStats(exam);
    const displayStatus = getExamDisplayStatus(stats);
    const correctPct = stats.total ? (stats.correct / stats.total) * 100 : 0;
    const wrongPct = stats.total ? (stats.wrong / stats.total) * 100 : 0;
    const canDelete = !exam.isDefault && !exam.isGrouped;

    const card = document.createElement('div');
    card.className = `exam-card${exam.id === activeId ? ' active' : ''}`;
    card.setAttribute('role', 'listitem');
    card.dataset.examId = exam.id;

    card.innerHTML = `
      <div class="exam-card-top">
        <span class="exam-card-title">${escapeHtml(exam.name)}</span>
        <span class="exam-status-pill ${displayStatus.cls}">${displayStatus.label}</span>
      </div>
      <div class="exam-card-stats">
        <span>${stats.answered}/${stats.total} câu</span>
        <span>Đúng ${stats.correct} · Sai ${stats.wrong}</span>
      </div>
      <div class="exam-mini-progress" aria-hidden="true">
        <div class="progress-segment progress-correct" style="width: ${correctPct}%"></div>
        <div class="progress-segment progress-wrong" style="width: ${wrongPct}%"></div>
      </div>
      <div class="exam-card-actions">
        <button class="mini-action-btn" data-action="rename" data-exam-id="${escapeHtml(exam.id)}" type="button">Đổi tên</button>
        <button class="mini-action-btn" data-action="reset" data-exam-id="${escapeHtml(exam.id)}" type="button">Làm lại</button>
        ${
          canDelete
            ? `<button class="mini-action-btn danger" data-action="delete" data-exam-id="${escapeHtml(exam.id)}" type="button">Xóa</button>`
            : ''
        }
      </div>
    `;

    dom.examList.appendChild(card);
  }
}

function renderGroupFilterBar(exam, stats) {
  if (!exam.isGrouped || app.groups.length === 0) {
    dom.groupFilterBar.classList.add('hidden');
    dom.groupFilterBar.innerHTML = '';
    return;
  }

  dom.groupFilterBar.classList.remove('hidden');

  const allActiveCls = app.selectedGroupId === 'all' ? ' active' : '';
  const chipsHtml = [
    `<button class="group-chip-btn${allActiveCls}" data-group-id="all" type="button">
      <span>Tất cả nhóm</span>
      <span class="group-chip-count">${stats.answered}/${stats.total}</span>
    </button>`,
  ];

  for (const group of app.groups) {
    const gStats = computeGroupStats(exam, group);
    const activeCls = app.selectedGroupId === group.id ? ' active' : '';
    const doneCls = gStats.answered === gStats.total && gStats.total > 0 ? ' completed' : '';
    chipsHtml.push(
      `<button class="group-chip-btn${activeCls}${doneCls}" data-group-id="${escapeHtml(group.id)}" title="${escapeHtml(group.name)}" type="button">
        <span>${escapeHtml(group.shortName)}</span>
        <span class="group-chip-count">${gStats.answered}/${gStats.total}</span>
      </button>`
    );
  }

  dom.groupFilterBar.innerHTML = chipsHtml.join('');
}

function findFirstUnanswered(exam) {
  if (exam.isGrouped && app.selectedGroupId !== 'all') {
    for (let i = 0; i < exam.questionOrder.length; i += 1) {
      const qid = exam.questionOrder[i];
      const q = app.questionMap.get(qid);
      if (q && q.groupId === app.selectedGroupId && !exam.answers[qid]) {
        return { qid, position: i + 1, needsClearGroup: false };
      }
    }
  }

  for (let i = 0; i < exam.questionOrder.length; i += 1) {
    const qid = exam.questionOrder[i];
    if (!exam.answers[qid]) {
      return {
        qid,
        position: i + 1,
        needsClearGroup: Boolean(exam.isGrouped && app.selectedGroupId !== 'all'),
      };
    }
  }
  return null;
}

function renderHeaderAndStats(exam, stats) {
  dom.activeExamName.textContent = exam.name;
  dom.activeExamBadge.textContent = exam.isDefault
    ? 'Thứ tự gốc'
    : exam.isGrouped
      ? `${app.groups.length} nhóm kiến thức`
      : 'Ngẫu nhiên';
  dom.activeExamOptionsBadge.textContent = getMaxOptionCount() > 4 ? 'Trộn A-E' : 'Trộn A-D';
  dom.activeExamOptionsBadge.classList.toggle('hidden', !exam.shuffleOptions);

  const statusInfo = getExamDisplayStatus(stats);
  dom.activeExamMeta.textContent = `${statusInfo.label} · ${stats.total} câu hỏi`;

  dom.statAnswered.textContent = `${stats.answered} / ${stats.total}`;
  dom.statCorrect.textContent = `${stats.correct} (${stats.accuracy}%)`;
  dom.statWrong.textContent = String(stats.wrong);
  dom.statUnanswered.textContent = String(stats.unanswered);

  const correctPct = stats.total ? (stats.correct / stats.total) * 100 : 0;
  const wrongPct = stats.total ? (stats.wrong / stats.total) * 100 : 0;
  dom.progressCorrectBar.style.width = `${correctPct}%`;
  dom.progressWrongBar.style.width = `${wrongPct}%`;

  dom.filterCountAll.textContent = String(stats.total);
  dom.filterCountUnanswered.textContent = String(stats.unanswered);
  dom.filterCountCorrect.textContent = String(stats.correct);
  dom.filterCountWrong.textContent = String(stats.wrong);

  for (const btn of dom.filterButtons) {
    btn.classList.toggle('active', btn.dataset.filter === app.filter);
  }

  dom.viewSingleBtn.classList.toggle('active', app.viewMode === 'single');
  dom.viewListBtn.classList.toggle('active', app.viewMode === 'list');

  const nextUnanswered = findFirstUnanswered(exam);
  if (nextUnanswered) {
    dom.jumpUnansweredBtn.disabled = false;
    dom.jumpUnansweredBtn.textContent = `↳ Câu chưa làm (#${nextUnanswered.position})`;
  } else {
    dom.jumpUnansweredBtn.disabled = true;
    dom.jumpUnansweredBtn.textContent = '✓ Đã hoàn thành';
  }

  renderGroupFilterBar(exam, stats);
}

function buildExplanationHtml(orderedOptions, question, chosenLabel) {
  const hasOptionExplanations = orderedOptions.some((opt) => Boolean(opt.explanation));
  if (!question.explanation && !hasOptionExplanations) {
    return '';
  }

  const itemsHtml = orderedOptions
    .map((opt, idx) => {
      if (!opt.explanation) {
        return '';
      }
      const visualLetter = VISUAL_LETTERS[idx] || opt.label;
      let itemClass = 'is-wrong-other';
      let badgeText = 'Sai';

      if (opt.isCorrect) {
        itemClass = 'is-correct';
        badgeText = chosenLabel === opt.label ? '✓ Bạn chọn đúng' : '✓ Đáp án đúng';
      } else if (chosenLabel === opt.label) {
        itemClass = 'is-wrong-chosen';
        badgeText = '✗ Bạn chọn (Sai)';
      }

      return `
        <li class="explanation-item ${itemClass}">
          <div class="explanation-item-head">
            <span class="explanation-letter">${visualLetter}</span>
            <span class="explanation-badge">${badgeText}</span>
          </div>
          <p class="explanation-item-text">${formatInlineText(opt.explanation)}</p>
        </li>
      `;
    })
    .join('');

  return `
    <details class="explanation-box" open>
      <summary class="explanation-summary">
        <span class="explanation-summary-title">Giải thích chi tiết</span>
        <span class="explanation-toggle-hint">Thu gọn / Mở rộng</span>
      </summary>
      <div class="explanation-body">
        ${question.explanation ? `<p class="explanation-overview">${formatInlineText(question.explanation)}</p>` : ''}
        ${itemsHtml ? `<ul class="explanation-list">${itemsHtml}</ul>` : ''}
      </div>
    </details>
  `;
}

function buildQuestionCardHtml(exam, item) {
  const { qid, position, question } = item;
  const total = exam.questionOrder.length;
  const chosenLabel = exam.answers[qid] || null;
  const isAnswered = Boolean(chosenLabel);
  const orderedOptions = getOrderedOptions(exam, question);

  let correctVisualLetter = null;
  const optionsHtml = orderedOptions
    .map((opt, idx) => {
      const visualLetter = VISUAL_LETTERS[idx] || opt.label;
      if (opt.isCorrect) {
        correctVisualLetter = visualLetter;
      }

      let stateClass = '';
      let tagText = '';

      if (isAnswered) {
        if (opt.isCorrect) {
          stateClass = ' is-correct';
          tagText = chosenLabel === opt.label ? '✓ Bạn chọn đúng' : '✓ Đáp án đúng';
        } else if (chosenLabel === opt.label) {
          stateClass = ' is-wrong';
          tagText = '✗ Bạn chọn sai';
        }
      }

      return `
        <button
          class="option-btn${stateClass}"
          type="button"
          data-qid="${qid}"
          data-option-label="${opt.label}"
          ${isAnswered ? 'disabled' : ''}
        >
          <span class="option-main">
            <span class="option-letter">${visualLetter}</span>
            <span>${formatInlineText(opt.text)}</span>
          </span>
          ${tagText ? `<span class="option-tag">${tagText}</span>` : ''}
        </button>
      `;
    })
    .join('');

  let feedbackHtml = '';
  let explanationHtml = '';
  if (isAnswered) {
    const isCorrect = question.correctLabels.includes(chosenLabel);
    feedbackHtml = isCorrect
      ? `<div class="feedback-banner correct">Chính xác! Đáp án đúng là ${correctVisualLetter}.</div>`
      : `<div class="feedback-banner wrong">Chưa chính xác. Đáp án đúng là ${correctVisualLetter}.</div>`;
    explanationHtml = buildExplanationHtml(orderedOptions, question, chosenLabel);
  }

  const groupBannerHtml =
    exam.isGrouped && question.groupName
      ? `<div class="question-group-banner">${escapeHtml(question.groupName)}</div>`
      : '';

  return `
    <article class="question-card" data-qid="${qid}">
      ${groupBannerHtml}
      <div class="question-header">
        <span class="question-index">Câu ${position} / ${total}</span>
        <span class="question-origin">Gốc: Câu ${qid}</span>
      </div>
      <div class="question-text">${formatQuestionContent(question.question)}</div>
      <div class="options-list">
        ${optionsHtml}
      </div>
      ${feedbackHtml}
      ${explanationHtml}
    </article>
  `;
}

function getEmptyFilterMessage() {
  if (app.filter === 'wrong') return 'Chưa có câu sai nào trong đề ôn này.';
  if (app.filter === 'correct') return 'Chưa có câu đúng nào trong đề ôn này.';
  if (app.filter === 'unanswered') return 'Bạn đã hoàn thành tất cả câu hỏi trong đề ôn này!';
  return 'Không có câu hỏi nào để hiển thị.';
}

function groupFilteredItems(items) {
  const sections = [];
  const byGroup = new Map();

  for (const it of items) {
    const gid = it.question.groupId || 'group-other';
    if (!byGroup.has(gid)) {
      const grp = app.groupMap.get(gid) || {
        id: gid,
        name: it.question.groupName || 'Nhóm câu hỏi',
        description: '',
        questionIds: [],
      };
      const section = { group: grp, items: [] };
      byGroup.set(gid, section);
      sections.push(section);
    }
    byGroup.get(gid).items.push(it);
  }
  return sections;
}

function renderSingleMode(exam) {
  const items = getFilteredQuestionItems(exam, true);
  if (items.length === 0) {
    dom.workspaceArea.innerHTML = `<div class="empty-state">${getEmptyFilterMessage()}</div>`;
    return;
  }

  let currentIdx = items.findIndex((it) => it.qid === exam.lastQuestionId);
  if (currentIdx === -1) {
    currentIdx = 0;
    exam.lastQuestionId = items[0].qid;
  }

  const currentItem = items[currentIdx];
  const prevItem = currentIdx > 0 ? items[currentIdx - 1] : null;
  const nextItem = currentIdx < items.length - 1 ? items[currentIdx + 1] : null;

  const renderGridButtons = (list) =>
    list
      .map((it) => {
        const statusCls = it.status === 'correct' ? ' correct' : it.status === 'wrong' ? ' wrong' : '';
        const currentCls = it.qid === currentItem.qid ? ' current' : '';
        return `<button class="grid-num-btn${statusCls}${currentCls}" type="button" data-jump-qid="${it.qid}" title="Câu ${it.position} (Gốc: Câu ${it.qid})">${it.position}</button>`;
      })
      .join('');

  const navigatorBodyHtml = exam.isGrouped
    ? groupFilteredItems(items)
        .map(
          (sec) => `
          <div class="navigator-group-section">
            <h4 class="navigator-group-title">${escapeHtml(sec.group.name)} (${sec.items.length} câu)</h4>
            <div class="question-grid">${renderGridButtons(sec.items)}</div>
          </div>
        `
        )
        .join('')
    : `<div class="question-grid">${renderGridButtons(items)}</div>`;

  const hasFiveOptions = currentItem.question.options.length > 4;
  const shortcutHint = hasFiveOptions
    ? 'Phím tắt: A–E / 1–5 để chọn · ← / → để chuyển câu'
    : 'Phím tắt: A–D / 1–4 để chọn · ← / → để chuyển câu';

  dom.workspaceArea.innerHTML = `
    ${buildQuestionCardHtml(exam, currentItem)}
    <div class="single-nav">
      <button id="prev-question-btn" class="btn btn-secondary" type="button" ${prevItem ? '' : 'disabled'}>
        ← Câu trước
      </button>
      <span class="keyboard-hint">${shortcutHint}</span>
      <button id="next-question-btn" class="btn btn-primary" type="button" ${nextItem ? '' : 'disabled'}>
        Câu tiếp theo →
      </button>
    </div>
    <section class="navigator-card" aria-label="Bảng chọn nhanh câu hỏi">
      <div class="navigator-header">
        <h3 class="navigator-title">Bảng câu hỏi (${items.length} câu đang hiển thị)</h3>
        <div class="legend">
          <span class="legend-item"><span class="legend-dot current"></span>Đang xem</span>
          <span class="legend-item"><span class="legend-dot correct"></span>Đúng</span>
          <span class="legend-item"><span class="legend-dot wrong"></span>Sai</span>
          <span class="legend-item"><span class="legend-dot"></span>Chưa làm</span>
        </div>
      </div>
      ${navigatorBodyHtml}
    </section>
  `;
}

function renderListMode(exam) {
  const items = getFilteredQuestionItems(exam, false);
  if (items.length === 0) {
    dom.workspaceArea.innerHTML = `<div class="empty-state">${getEmptyFilterMessage()}</div>`;
    return;
  }

  if (!exam.isGrouped) {
    dom.workspaceArea.innerHTML = items.map((item) => buildQuestionCardHtml(exam, item)).join('');
    return;
  }

  const sections = groupFilteredItems(items);
  dom.workspaceArea.innerHTML = sections
    .map((sec) => {
      const gStats = computeGroupStats(exam, sec.group);
      const headerHtml = `
        <div class="list-group-header">
          <div class="list-group-title-row">
            <h3 class="list-group-title">${escapeHtml(sec.group.name)}</h3>
            <span class="list-group-stats">Đã làm ${gStats.answered}/${gStats.total} · Đúng ${gStats.correct} · Sai ${gStats.wrong}</span>
          </div>
          ${sec.group.description ? `<p class="list-group-desc">${escapeHtml(sec.group.description)}</p>` : ''}
        </div>
      `;
      return headerHtml + sec.items.map((item) => buildQuestionCardHtml(exam, item)).join('');
    })
    .join('');
}

function renderAll() {
  if (!app.state) {
    return;
  }
  const exam = getActiveExam();
  const stats = computeExamStats(exam);
  renderSidebar();
  renderHeaderAndStats(exam, stats);

  if (app.viewMode === 'single') {
    renderSingleMode(exam);
  } else {
    renderListMode(exam);
  }
}

function handleAnswerSelect(qid, optionLabel) {
  const exam = getActiveExam();
  if (exam.answers[qid]) {
    return;
  }

  exam.answers[qid] = optionLabel;
  exam.lastQuestionId = qid;
  exam.updatedAt = new Date().toISOString();

  if (app.viewMode === 'single' && app.filter === 'unanswered') {
    app.pinnedQuestionId = qid;
  }

  persistState();
  renderAll();
}

function jumpToQuestion(qid) {
  const exam = getActiveExam();
  app.pinnedQuestionId = null;
  exam.lastQuestionId = qid;
  persistState();
  renderAll();
}

function jumpToFirstUnanswered() {
  const exam = getActiveExam();
  const target = findFirstUnanswered(exam);
  if (!target) return;

  if (target.needsClearGroup) {
    app.selectedGroupId = 'all';
  }
  if (app.filter === 'correct' || app.filter === 'wrong') {
    app.filter = 'all';
  }

  app.pinnedQuestionId = null;
  exam.lastQuestionId = target.qid;
  persistState();
  renderAll();

  const card = dom.workspaceArea.querySelector(`.question-card[data-qid="${target.qid}"]`);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.remove('just-focused');
    void card.offsetWidth;
    card.classList.add('just-focused');
    setTimeout(() => card.classList.remove('just-focused'), 1400);
  }
}

function moveQuestion(delta) {
  const exam = getActiveExam();
  const items = getFilteredQuestionItems(exam, true);
  if (items.length === 0) {
    return;
  }
  const currentIdx = Math.max(
    0,
    items.findIndex((it) => it.qid === exam.lastQuestionId)
  );
  const nextIdx = currentIdx + delta;
  if (nextIdx >= 0 && nextIdx < items.length) {
    app.pinnedQuestionId = null;
    exam.lastQuestionId = items[nextIdx].qid;
    persistState();
    renderAll();
  }
}

function selectExam(examId) {
  if (app.state.activeExamId === examId) {
    closeMobileSidebar();
    return;
  }
  app.state.activeExamId = examId;
  app.selectedGroupId = 'all';
  app.pinnedQuestionId = null;
  persistState();
  renderAll();
  closeMobileSidebar();
}

function createNewExam(name, shuffleOptions) {
  const num = app.state.nextExamNumber;
  const trimmedName = name.trim() || `Đề ôn ${num}`;
  const shuffledOrder = shuffleArray(app.questions.map((q) => q.id));
  const optionOrders = {};

  if (shuffleOptions) {
    for (const q of app.questions) {
      optionOrders[q.id] = shuffleArray(q.options.map((o) => o.label));
    }
  }

  const now = new Date().toISOString();
  const newExam = {
    id: `exam-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: trimmedName,
    isDefault: false,
    isGrouped: false,
    shuffleOptions: Boolean(shuffleOptions),
    createdAt: now,
    updatedAt: now,
    questionOrder: shuffledOrder,
    optionOrders,
    answers: {},
    lastQuestionId: shuffledOrder[0] || null,
  };

  app.state.exams.push(newExam);
  app.state.nextExamNumber = num + 1;
  app.state.activeExamId = newExam.id;
  app.filter = 'all';
  app.pinnedQuestionId = null;

  persistState();
  renderAll();
  closeMobileSidebar();
}

function resetExam(examId) {
  const exam = app.state.exams.find((e) => e.id === examId);
  if (!exam) return;
  exam.answers = {};
  exam.lastQuestionId = exam.questionOrder[0] || null;
  exam.updatedAt = new Date().toISOString();
  app.pinnedQuestionId = null;
  persistState();
  renderAll();
}

function resetAllExams() {
  const now = new Date().toISOString();
  for (const exam of app.state.exams) {
    exam.answers = {};
    exam.lastQuestionId = exam.questionOrder[0] || null;
    exam.updatedAt = now;
  }
  app.filter = 'all';
  app.selectedGroupId = 'all';
  app.pinnedQuestionId = null;
  persistState();
  renderAll();
  closeMobileSidebar();
}

function deleteExam(examId) {
  const target = app.state.exams.find((e) => e.id === examId);
  if (!target || target.isDefault || target.isGrouped) return;

  app.state.exams = app.state.exams.filter((e) => e.id !== examId);
  if (app.state.activeExamId === examId) {
    app.state.activeExamId = app.state.exams[0].id;
  }
  app.pinnedQuestionId = null;
  persistState();
  renderAll();
}

function openModal(modalEl) {
  modalEl.classList.remove('hidden');
}

function closeModal(modalEl) {
  modalEl.classList.add('hidden');
}

function isAnyModalOpen() {
  return (
    !dom.createModal.classList.contains('hidden') ||
    !dom.renameModal.classList.contains('hidden') ||
    !dom.confirmModal.classList.contains('hidden')
  );
}

function openCreateModal() {
  dom.newExamNameInput.value = `Đề ôn ${app.state.nextExamNumber}`;
  dom.shuffleOptionsCheckbox.checked = false;
  openModal(dom.createModal);
  dom.newExamNameInput.focus();
  dom.newExamNameInput.select();
}

function openRenameModal(examId) {
  const exam = app.state.exams.find((e) => e.id === examId);
  if (!exam) return;
  app.pendingRenameId = examId;
  dom.renameExamInput.value = exam.name;
  openModal(dom.renameModal);
  dom.renameExamInput.focus();
  dom.renameExamInput.select();
}

function openConfirmModal(title, message, submitLabel, onConfirm) {
  dom.confirmModalTitle.textContent = title;
  dom.confirmModalMessage.textContent = message;
  dom.confirmModalSubmit.textContent = submitLabel;
  app.pendingConfirmAction = onConfirm;
  openModal(dom.confirmModal);
}

function openMobileSidebar() {
  dom.sidebar.classList.add('open');
  dom.sidebarBackdrop.classList.remove('hidden');
}

function closeMobileSidebar() {
  dom.sidebar.classList.remove('open');
  dom.sidebarBackdrop.classList.add('hidden');
}

function applyTheme(theme) {
  const resolved = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', resolved);
  if (dom.themeLightBtn) {
    const isLight = resolved === 'light';
    dom.themeLightBtn.classList.toggle('active', isLight);
    dom.themeLightBtn.setAttribute('aria-pressed', String(isLight));
  }
  if (dom.themeDarkBtn) {
    const isDark = resolved === 'dark';
    dom.themeDarkBtn.classList.toggle('active', isDark);
    dom.themeDarkBtn.setAttribute('aria-pressed', String(isDark));
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, resolved);
  } catch {
    // Ignore
  }
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    saved = null;
  }
  const fallback = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(saved === 'dark' || saved === 'light' ? saved : fallback);
}

function bindEvents() {
  dom.openSidebarBtn.addEventListener('click', openMobileSidebar);
  dom.closeSidebarBtn.addEventListener('click', closeMobileSidebar);
  dom.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

  dom.createExamBtn.addEventListener('click', openCreateModal);

  dom.createExamForm.addEventListener('submit', (e) => {
    e.preventDefault();
    createNewExam(dom.newExamNameInput.value, dom.shuffleOptionsCheckbox.checked);
    closeModal(dom.createModal);
  });

  dom.renameExamForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const exam = app.state.exams.find((item) => item.id === app.pendingRenameId);
    const nextName = dom.renameExamInput.value.trim();
    if (exam && nextName) {
      exam.name = nextName;
      exam.updatedAt = new Date().toISOString();
      persistState();
      renderAll();
    }
    closeModal(dom.renameModal);
  });

  dom.confirmModalSubmit.addEventListener('click', () => {
    const fn = app.pendingConfirmAction;
    app.pendingConfirmAction = null;
    closeModal(dom.confirmModal);
    if (typeof fn === 'function') {
      fn();
    }
  });

  document.addEventListener('click', (e) => {
    const closeTarget = e.target.closest('[data-close-modal]');
    if (closeTarget) {
      const modal = document.getElementById(closeTarget.dataset.closeModal);
      if (modal) closeModal(modal);
    }
  });

  dom.examList.addEventListener('click', (e) => {
    const actionBtn = e.target.closest('[data-action]');
    if (actionBtn) {
      e.stopPropagation();
      const { action, examId } = actionBtn.dataset;
      const exam = app.state.exams.find((item) => item.id === examId);
      if (!exam) return;

      if (action === 'rename') {
        openRenameModal(examId);
      } else if (action === 'reset') {
        openConfirmModal(
          'Làm lại đề ôn',
          `Bạn có chắc muốn xóa toàn bộ câu trả lời hiện tại của "${exam.name}" để làm lại từ đầu?`,
          'Làm lại',
          () => resetExam(examId)
        );
      } else if (action === 'delete') {
        openConfirmModal(
          'Xóa đề ôn',
          `Bạn có chắc muốn xóa "${exam.name}"? Tiến trình của đề này sẽ bị xóa vĩnh viễn.`,
          'Xóa đề',
          () => deleteExam(examId)
        );
      }
      return;
    }

    const card = e.target.closest('.exam-card');
    if (card && card.dataset.examId) {
      selectExam(card.dataset.examId);
    }
  });

  dom.resetExamBtn.addEventListener('click', () => {
    const exam = getActiveExam();
    openConfirmModal(
      'Làm lại đề ôn',
      `Bạn có chắc muốn xóa toàn bộ câu trả lời hiện tại của "${exam.name}" để làm lại từ đầu?`,
      'Làm lại',
      () => resetExam(exam.id)
    );
  });

  dom.jumpUnansweredBtn.addEventListener('click', jumpToFirstUnanswered);

  dom.resetAllExamsBtn.addEventListener('click', () => {
    const activeBank = getActiveBank();
    const bankLabel = activeBank ? activeBank.name : 'bộ đề hiện tại';
    openConfirmModal(
      'Xóa dữ liệu làm bài ở mọi đề ôn',
      `Bạn có chắc muốn xóa toàn bộ câu trả lời đã làm ở tất cả các đề thuộc "${bankLabel}"? Danh sách đề ôn và dữ liệu bộ đề khác vẫn được giữ nguyên.`,
      'Xóa toàn bộ',
      resetAllExams
    );
  });

  if (dom.bankSwitcher) {
    dom.bankSwitcher.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('[data-bank-id]');
      if (!tabBtn || tabBtn.disabled) return;
      switchBank(tabBtn.dataset.bankId);
    });
  }

  dom.viewSingleBtn.addEventListener('click', () => {
    app.viewMode = 'single';
    renderAll();
  });

  dom.viewListBtn.addEventListener('click', () => {
    app.viewMode = 'list';
    app.pinnedQuestionId = null;
    renderAll();
  });

  for (const btn of dom.filterButtons) {
    btn.addEventListener('click', () => {
      app.filter = btn.dataset.filter;
      app.pinnedQuestionId = null;
      renderAll();
    });
  }

  dom.groupFilterBar.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-group-id]');
    if (!chip) return;
    app.selectedGroupId = chip.dataset.groupId;
    app.pinnedQuestionId = null;
    renderAll();
  });

  dom.workspaceArea.addEventListener('click', (e) => {
    const optBtn = e.target.closest('.option-btn');
    if (optBtn && !optBtn.disabled) {
      handleAnswerSelect(Number(optBtn.dataset.qid), optBtn.dataset.optionLabel);
      return;
    }

    const jumpBtn = e.target.closest('[data-jump-qid]');
    if (jumpBtn) {
      jumpToQuestion(Number(jumpBtn.dataset.jumpQid));
      return;
    }

    if (e.target.closest('#prev-question-btn')) {
      moveQuestion(-1);
      return;
    }

    if (e.target.closest('#next-question-btn')) {
      moveQuestion(1);
    }
  });

  dom.themeLightBtn.addEventListener('click', () => applyTheme('light'));
  dom.themeDarkBtn.addEventListener('click', () => applyTheme('dark'));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isAnyModalOpen()) {
      closeModal(dom.createModal);
      closeModal(dom.renameModal);
      closeModal(dom.confirmModal);
      return;
    }

    if (isAnyModalOpen()) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (app.viewMode !== 'single') return;

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      moveQuestion(-1);
      return;
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      moveQuestion(1);
      return;
    }

    const keyUpper = e.key.toUpperCase();
    const indexMap = { '1': 0, '2': 1, '3': 2, '4': 3, '5': 4, A: 0, B: 1, C: 2, D: 3, E: 4 };
    if (Object.prototype.hasOwnProperty.call(indexMap, keyUpper)) {
      const optIdx = indexMap[keyUpper];
      const exam = getActiveExam();
      const q = app.questionMap.get(exam.lastQuestionId);
      if (!q || exam.answers[q.id]) return;
      const orderedOptions = getOrderedOptions(exam, q);
      if (orderedOptions[optIdx]) {
        handleAnswerSelect(q.id, orderedOptions[optIdx].label);
      }
    }
  });
}

function renderBankSwitcher() {
  if (!dom.bankSwitcher) return;
  if (!Array.isArray(app.banks) || app.banks.length === 0) {
    dom.bankSwitcher.innerHTML = '';
    return;
  }

  dom.bankSwitcher.innerHTML = app.banks
    .map((bank) => {
      const isActive = bank.id === app.activeBankId;
      const countLabel = bank.available ? `${bank.total} câu` : 'Chưa có file';
      return `
        <button
          class="bank-tab-btn${isActive ? ' active' : ''}"
          type="button"
          role="tab"
          aria-selected="${isActive ? 'true' : 'false'}"
          data-bank-id="${escapeHtml(bank.id)}"
          title="${escapeHtml(bank.description || bank.name)}"
          ${bank.available ? '' : 'disabled'}
        >
          <span class="bank-tab-title">${escapeHtml(bank.name)}</span>
          <span class="bank-tab-count">${escapeHtml(countLabel)}</span>
        </button>
      `;
    })
    .join('');
}

async function loadBank(bankId) {
  const token = ++app.loadToken;
  try {
    await app.saveQueue.catch(() => {});
  } catch {
    // Ignore pending save errors before switching
  }
  if (token !== app.loadToken) return;

  dom.workspaceArea.innerHTML = '<div class="empty-state">Đang tải dữ liệu bộ đề...</div>';

  const bankQuery = `bank=${encodeURIComponent(bankId)}`;
  const [qRes, sRes] = await Promise.all([
    fetch(`/api/questions?${bankQuery}`, { cache: 'no-store' }),
    fetch(`/api/state?${bankQuery}`, { cache: 'no-store' }),
  ]);

  if (!qRes.ok) {
    throw new Error(`Không thể tải danh sách câu hỏi (HTTP ${qRes.status})`);
  }

  const qData = await qRes.json();
  if (token !== app.loadToken) return;

  app.activeBankId = qData.bankId || bankId;
  app.questions = qData.questions || [];
  app.questionMap = new Map(app.questions.map((q) => [q.id, q]));
  app.groups = qData.groups || [];
  app.groupMap = new Map(app.groups.map((g) => [g.id, g]));
  app.filter = 'all';
  app.selectedGroupId = 'all';
  app.pinnedQuestionId = null;

  try {
    localStorage.setItem(ACTIVE_BANK_STORAGE_KEY, app.activeBankId);
  } catch {
    // Ignore
  }

  dom.bankCount.textContent = `${app.questions.length} câu hỏi · ${qData.sourceFile}`;
  if (dom.createModalHint) {
    dom.createModalHint.innerHTML = `Đề ôn mới sẽ bao gồm <strong>toàn bộ ${app.questions.length} câu hỏi</strong> trong bộ đề hiện tại với thứ tự câu hỏi được xáo trộn ngẫu nhiên.`;
  }
  if (dom.shuffleOptionsLabel) {
    dom.shuffleOptionsLabel.textContent =
      getMaxOptionCount() > 4
        ? 'Trộn luôn thứ tự đáp án A / B / C / D / E'
        : 'Trộn luôn thứ tự đáp án A / B / C / D';
  }

  let serverState = null;
  if (sRes.ok) {
    const sData = await sRes.json();
    serverState = sData.state;
  }

  let localBackup = null;
  try {
    const rawLocal = localStorage.getItem(getBankLocalStorageKey(app.activeBankId));
    if (rawLocal) localBackup = JSON.parse(rawLocal);
  } catch {
    localBackup = null;
  }

  const chosenRaw = serverState || localBackup;
  const hadGroupedBefore = Boolean(
    serverState && Array.isArray(serverState.exams) && serverState.exams.some((e) => e.isGrouped || e.id === 'grouped')
  );
  app.state = reconcileStateWithQuestions(chosenRaw, app.questions, app.groups);

  if (!serverState || !hadGroupedBefore) {
    persistState();
  } else {
    try {
      localStorage.setItem(getBankLocalStorageKey(app.activeBankId), JSON.stringify(app.state));
    } catch {
      // Ignore
    }
    dom.saveStatus.textContent = 'Đã đồng bộ dữ liệu';
  }

  renderBankSwitcher();
  renderAll();
}

async function switchBank(bankId) {
  if (!bankId || bankId === app.activeBankId) {
    closeMobileSidebar();
    return;
  }
  const target = app.banks.find((b) => b.id === bankId);
  if (target && !target.available) {
    return;
  }
  try {
    await loadBank(bankId);
  } catch (err) {
    dom.workspaceArea.innerHTML = `<div class="empty-state">Lỗi chuyển bộ đề: ${escapeHtml(err.message)}</div>`;
  }
  closeMobileSidebar();
}

async function init() {
  initTheme();
  bindEvents();

  try {
    let defaultBankId = 'basic';
    let banksList = [];
    try {
      const bRes = await fetch('/api/banks', { cache: 'no-store' });
      if (bRes.ok) {
        const bData = await bRes.json();
        defaultBankId = bData.defaultBankId || 'basic';
        banksList = Array.isArray(bData.banks) ? bData.banks : [];
      }
    } catch {
      banksList = [];
    }

    if (banksList.length === 0) {
      banksList = [
        {
          id: 'basic',
          name: 'Ôn tập Cơ bản',
          description: 'Ngân hàng câu hỏi IoT cơ bản',
          total: 0,
          available: true,
        },
      ];
    }

    app.banks = banksList;

    const urlBank = new URLSearchParams(window.location.search).get('bank');
    let savedBank = null;
    try {
      savedBank = localStorage.getItem(ACTIVE_BANK_STORAGE_KEY);
    } catch {
      savedBank = null;
    }

    const candidateId = urlBank || savedBank || defaultBankId;
    const validTarget = app.banks.find((b) => b.id === candidateId && b.available);
    const initialBankId = validTarget
      ? validTarget.id
      : (app.banks.find((b) => b.available) || app.banks[0]).id;

    renderBankSwitcher();
    await loadBank(initialBankId);
  } catch (err) {
    dom.workspaceArea.innerHTML = `<div class="empty-state">Lỗi tải dữ liệu: ${escapeHtml(err.message)}</div>`;
  }
}

init();
