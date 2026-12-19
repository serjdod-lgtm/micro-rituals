(() => {
  'use strict';

  const templates = window.ritualTemplates;
  const categories = ["All", "Creators", "Study", "Freelance & work", "Morning & focus", "Personal"];
  const soundTypes = ['start', 'step', 'alert', 'finish'];
  const storageKey = 'quiet-hour-custom-rituals';
  const completedKey = 'quiet-hour-completed-count';
  // Keep old saved rituals, exports, and shared links compatible.
  const legacyCategories = new Map([
    ['\u041a\u0440\u0435\u0430\u0442\u043e\u0440\u044b', 'Creators'],
    ['\u0423\u0447\u0451\u0431\u0430', 'Study'],
    ['\u0424\u0440\u0438\u043b\u0430\u043d\u0441 \u0438 \u0440\u0430\u0431\u043e\u0442\u0430', 'Freelance & work'],
    ['\u0423\u0442\u0440\u043e \u0438 \u0444\u043e\u043a\u0443\u0441', 'Morning & focus'],
    ['\u0421\u0432\u043e\u0451', 'Personal']
  ]);
  function t(key, values = {}) {
    return key.replace(/\{(\w+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match);
  }
  const categoryStyles = {
    "Creators": { color: '#b48065', background: '#fbf0e9', icon: '✳', number: '01' },
    "Study": { color: '#8b81aa', background: '#f1eff9', icon: '✦', number: '02' },
    "Freelance & work": { color: '#bc9871', background: '#faf2e5', icon: '✧', number: '03' },
    "Morning & focus": { color: '#7d9d7c', background: '#edf5e9', icon: '☼', number: '04' },
    "Personal": { color: '#71978b', background: '#eaf5f1', icon: '✳', number: '05' }
  };
  const $ = (id) => document.getElementById(id);
  const elements = Object.fromEntries([
    'gallery', 'player', 'filters', 'search', 'cards', 'empty', 'result-count', 'total-count',
    'player-category', 'player-title', 'player-description', 'step-label', 'step-title', 'step-hint',
    'timer', 'timer-status', 'progress', 'progress-text', 'progress-fill', 'toggle', 'next', 'reset',
    'sound', 'steps', 'steps-count', 'back', 'home-link', 'create', 'edit', 'share',
    'save-shared', 'delete-ritual', 'share-note', 'editor', 'editor-back', 'editor-heading', 'editor-form',
    'editor-title', 'editor-category', 'editor-description', 'editor-steps', 'add-step', 'editor-error', 'notice',
    'theme-toggle', 'print-toggle', 'print-options', 'paper-size', 'print', 'print-sheet', 'page-size',
    'completed-count', 'active-step', 'completion', 'completion-summary', 'copy-report', 'duplicate', 'export', 'import', 'import-file'
  ].map((id) => [id, $(id)]));

  let category = "All";
  let ritual = null;
  let current = 0;
  let completed = [];
  let remaining = 0;
  let running = false;
  let deadline = 0;
  let animation = 0;
  let soundEnabled = true;
  let audioContext = null;
  let audioCompressor = null;
  let audioError = false;
  let customRituals = [];
  let storageAvailable = true;
  let sharedRitual = false;
  let editingId = null;
  let editorReturn = 'gallery';
  let draftSteps = [];
  let noticeTimer;
  let wakeLock = null;
  let wakeGeneration = 0;
  let wakePending = false;
  let startedAt = null;
  let finishedAt = null;
  let runCounted = false;
  let completedCount = null;

  function persistPreference(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      notify("Could not save the preference in this browser.", true);
    }
  }

  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    elements['theme-toggle'].textContent = t(dark ? "🌙 Dark" : "☀️ Light");
    elements['theme-toggle'].setAttribute('aria-pressed', String(dark));
  }

  function notify(message, persistent = false, values = {}) {
    clearTimeout(noticeTimer);
    elements.notice.textContent = t(message, values);
    elements.notice.hidden = false;
    if (!persistent) noticeTimer = setTimeout(() => { elements.notice.hidden = true; }, 5000);
  }

  function readCompletedCount() {
    const saved = localStorage.getItem(completedKey);
    if (saved === null) return 0;
    if (!/^(0|[1-9]\d*)$/.test(saved) || !Number.isSafeInteger(Number(saved))) {
      throw new Error('Invalid completed count');
    }
    return Number(saved);
  }

  function renderCompletedCount() {
    elements['completed-count'].textContent = t("Completed: {count}", { count: completedCount === null ? '—' : completedCount });
  }

  function loadCompletedCount() {
    try {
      completedCount = readCompletedCount();
    } catch (error) {
      completedCount = null;
      notify("Could not read the completed rituals counter.", true);
    }
    renderCompletedCount();
  }

  function recordCompletion() {
    if (runCounted) return;
    runCounted = true;
    try {
      const count = readCompletedCount();
      if (count === Number.MAX_SAFE_INTEGER) throw new Error('Completed count overflow');
      localStorage.setItem(completedKey, String(count + 1));
      completedCount = count + 1;
    } catch (error) {
      completedCount = null;
      notify("Could not save the completed rituals counter.", true);
    }
    renderCompletedCount();
  }

  function validRitual(item) {
    const text = (value) => typeof value === 'string' && value.trim().length > 0;
    return item && typeof item === 'object' && text(item.id) && text(item.title) &&
      categories.slice(1).includes(item.category) && text(item.description) &&
      Array.isArray(item.steps) && item.steps.length > 0 && item.steps.every((step) =>
        step && text(step.id) && text(step.title) && text(step.hint) &&
        Number.isSafeInteger(step.duration) && step.duration >= 1 && step.duration <= 86400 &&
        soundTypes.includes(step.soundType));
  }

  function normalizeRitual(item) {
    if (!item || typeof item !== 'object' || !legacyCategories.has(item.category)) return item;
    return { ...item, category: legacyCategories.get(item.category) };
  }

  function loadCustomRituals() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (!saved) {
        customRituals = [];
        storageAvailable = true;
        return;
      }
      let parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) parsed = parsed.map(normalizeRitual);
      if (!Array.isArray(parsed) || !parsed.every(validRitual) ||
          new Set(parsed.map((item) => item.id)).size !== parsed.length ||
          parsed.some((item) => templates.some((template) => template.id === item.id))) {
        throw new Error('Invalid saved rituals');
      }
      customRituals = parsed;
      storageAvailable = true;
    } catch (error) {
      storageAvailable = false;
      notify("Could not read saved rituals. Check browser storage access.", true);
    }
  }

  function saveCustomRituals(items) {
    if (!storageAvailable) {
      notify("Saving is unavailable because browser storage could not be read.", true);
      return false;
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
      customRituals = items;
      renderCards();
      return true;
    } catch (error) {
      notify("Could not save the ritual. Check browser storage access and available space.", true);
      return false;
    }
  }

  function newId() {
    let id;
    do {
      id = `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    } while ([...templates, ...customRituals].some((item) => item.id === id));
    return id;
  }

  function copyRitual(item, id = newId()) {
    return {
      id, title: item.title, category: item.category, description: item.description,
      steps: item.steps.map((step) => ({
        id: step.id, title: step.title, hint: step.hint, duration: step.duration, soundType: step.soundType
      }))
    };
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
  }

  function duration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const rest = seconds % 60;
    return [minutes ? `${minutes} ${t("min")}` : '', rest ? `${rest} ${t("sec")}` : ''].filter(Boolean).join(' ');
  }

  function clock(seconds) {
    const value = Math.max(0, Math.ceil(seconds));
    return `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;
  }

  function stepCount(count) {
    return `${count} ${count === 1 ? 'step' : 'steps'}`;
  }

  function completedSteps(count) {
    return stepCount(count).replace(/^\d+/, `${count}/${count}`);
  }

  function renderFilters() {
    elements.filters.innerHTML = categories.map((item) => `
      <button type="button" class="filter rounded-full border border-[#e4eae1] bg-white px-4 py-2.5 text-xs font-bold text-[#879586] dark:border-[#3a4b3b] dark:bg-[#222e25] dark:text-[#b7c8b5] ${item === category ? 'active' : ''}"
        data-category="${escapeHtml(item)}" aria-pressed="${item === category}">${escapeHtml(t(item))}</button>
    `).join('');
  }

  function renderCards() {
    const query = elements.search.value.trim().toLocaleLowerCase('en');
    const visible = [...templates, ...customRituals].filter((item) =>
      (category === "All" || item.category === category) && item.title.toLocaleLowerCase('en').includes(query)
    );
    elements['result-count'].textContent = t("Rituals: {count}", { count: visible.length });
    elements['total-count'].textContent = templates.length + customRituals.length;
    elements.empty.hidden = visible.length > 0;
    elements.cards.innerHTML = visible.map((item) => {
      const style = categoryStyles[item.category];
      const total = item.steps.reduce((sum, step) => sum + step.duration, 0);
      const isCustom = customRituals.some((saved) => saved.id === item.id);
      const display = item;
      return `
        <button type="button" data-id="${escapeHtml(item.id)}" class="card group flex min-h-[245px] w-full flex-col rounded-[20px] border border-[#e9ede6] bg-white p-5 text-left dark:border-[#3a4b3b] dark:bg-[#222e25] sm:p-6">
          <div class="flex w-full items-start justify-between">
            <span class="flex h-11 w-11 items-center justify-center rounded-[14px] text-xl" style="background:${style.background};color:${style.color}" aria-hidden="true">${style.icon}</span>
            ${isCustom ? `<span class="rounded-full bg-[#edf5e9] px-2.5 py-1 text-[10px] font-bold text-[#72916f]">${t("Mine")}</span>` : `<span class="text-[10px] font-bold tracking-wider text-[#d0d8cd]">${style.number} / 04</span>`}
          </div>
          <span class="card-category mt-5 text-[10px] font-extrabold uppercase tracking-[.13em]" style="color:${style.color}">${escapeHtml(t(item.category))}</span>
          <span class="mt-2 text-[18px] font-extrabold leading-tight tracking-[-.04em] text-[#2c382d]">${escapeHtml(display.title)}</span>
          <span class="mt-2 flex-1 text-[13px] leading-5 text-[#95a093]">${escapeHtml(display.description)}</span>
          <span class="mt-5 flex w-full items-center gap-4 border-t border-[#f1f3ef] pt-4 text-[11px] font-bold text-[#9ba99a]">
            <span class="flex items-center gap-1"><svg class="h-4 w-4"><use href="#icon-list"></use></svg>${stepCount(item.steps.length)}</span>
            <span class="flex items-center gap-1"><svg class="h-4 w-4"><use href="#icon-clock"></use></svg>${duration(total)}</span>
            <svg class="ml-auto h-5 w-5 text-[#acc0a9] transition-transform group-hover:translate-x-1"><use href="#icon-arrow"></use></svg>
          </span>
        </button>`;
    }).join('');
  }

  function playSound(type, preview = false) {
    if ((!soundEnabled && !preview) || (audioError && !preview)) return;
    if (preview) audioError = false;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) {
      audioError = true;
      renderSound();
      if (preview) notify("Sound is unavailable in this browser.");
      return;
    }
    try {
      audioContext = audioContext || new Audio();
      if (!audioCompressor) {
        audioCompressor = audioContext.createDynamicsCompressor();
        audioCompressor.threshold.value = -12;
        audioCompressor.knee.value = 0;
        audioCompressor.ratio.value = 20;
        audioCompressor.attack.value = 0;
        audioCompressor.release.value = 0.15;
        audioCompressor.connect(audioContext.destination);
      }
      if (audioContext.state === 'suspended') {
        audioContext.resume().catch(() => {
          audioError = true;
          renderSound();
          if (preview) notify("Could not play the sound.");
        });
      }
      const notes = type === 'complete' ? [523.25, 659.25, 783.99] :
        [({ start: 523.25, step: 587.33, alert: 659.25, finish: 698.46 })[type]];
      const now = audioContext.currentTime;
      notes.forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const start = now + index * 0.1;
        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.27, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
        oscillator.connect(gain);
        gain.connect(audioCompressor);
        oscillator.start(start);
        oscillator.stop(start + 0.46);
      });
    } catch (error) {
      audioError = true;
      renderSound();
      if (preview) notify("Could not play the sound.");
    }
  }

  function renderSound() {
    elements.sound.textContent = t(audioError ? "♫  Sound unavailable" : soundEnabled ? "♫  Sound: On" : "♫  Sound: Off");
    elements.sound.setAttribute('aria-pressed', String(soundEnabled && !audioError));
    elements.sound.title = audioError ? t("Could not play sound in this browser.") : '';
  }

  async function requestWakeLock() {
    if (!running || document.visibilityState !== 'visible' || !navigator.wakeLock || wakeLock || wakePending) return;
    const generation = wakeGeneration;
    let discarded = false;
    wakePending = true;
    try {
      const lock = await navigator.wakeLock.request('screen');
      if (!running || generation !== wakeGeneration || document.visibilityState !== 'visible') {
        discarded = true;
        await lock.release();
      } else {
        wakeLock = lock;
        lock.addEventListener('release', () => { if (wakeLock === lock) wakeLock = null; });
      }
    } catch (error) {
      if (running && generation === wakeGeneration) notify("Could not keep the screen awake.");
    } finally {
      wakePending = false;
      if (running && (generation !== wakeGeneration || discarded)) requestWakeLock();
    }
  }

  function stopTimer() {
    running = false;
    cancelAnimationFrame(animation);
    wakeGeneration += 1;
    if (wakeLock) {
      const lock = wakeLock;
      wakeLock = null;
      lock.release().catch(() => notify("Could not release the screen wake lock."));
    }
  }

  function nextIncomplete(from) {
    for (let offset = 1; offset <= completed.length; offset += 1) {
      const index = (from + offset) % completed.length;
      if (!completed[index]) return index;
    }
    return -1;
  }

  function startRun() {
    if (startedAt === null) startedAt = Date.now();
  }

  function finishRun(time = Date.now()) {
    if (startedAt === null) startedAt = time;
    finishedAt = time;
    remaining = 0;
    stopTimer();
    recordCompletion();
    playSound('complete');
  }

  function advance(finishTime) {
    completed[current] = true;
    const next = nextIncomplete(current);
    if (next === -1) {
      finishRun(finishTime);
    } else {
      current = next;
      remaining = ritual.steps[current].duration;
      playSound(ritual.steps[current].soundType);
    }
  }

  function tick() {
    if (!running) return;
    let now = Date.now();
    let changedStep = false;
    while (running && now >= deadline) {
      const previousDeadline = deadline;
      advance(previousDeadline);
      changedStep = true;
      if (running) deadline = previousDeadline + remaining * 1000;
      now = Date.now();
    }
    if (running) remaining = Math.max(0, (deadline - now) / 1000);
    if (changedStep) renderPlayer();
    else renderTiming();
    if (running) animation = requestAnimationFrame(tick);
  }

  function renderTiming() {
    const finished = completed.every(Boolean);
    elements.timer.textContent = clock(remaining);
    elements['timer-status'].textContent = t(finished ? "Until next time" : running ? "Take your time, you are doing great" : "Ready whenever you are");
    const total = ritual.steps.reduce((sum, item) => sum + item.duration, 0);
    const elapsed = ritual.steps.reduce((sum, item, index) => sum + (completed[index] ? item.duration : index === current ? item.duration - remaining : 0), 0);
    const percent = Math.min(100, Math.max(0, Math.floor(elapsed / total * 100)));
    elements['progress-text'].textContent = `${percent}%`;
    elements['progress-fill'].style.width = `${percent}%`;
    elements.progress.setAttribute('aria-valuenow', String(percent));
  }

  function renderPlayer() {
    const finished = completed.every(Boolean);
    const display = ritual;
    const step = display.steps[current];
    elements['step-label'].textContent = finished ? t("Ritual complete") : t("Step {current} of {total}", { current: current + 1, total: ritual.steps.length });
    elements['active-step'].hidden = finished;
    elements.completion.hidden = !finished;
    elements['step-title'].textContent = step.title;
    elements['step-hint'].textContent = step.hint;
    if (finished && finishedAt !== null) {
      elements['completion-summary'].textContent = t("{steps} • Time: {time}", {
        steps: completedSteps(ritual.steps.length),
        time: clock(Math.max(0, Math.floor((finishedAt - startedAt) / 1000)))
      });
    }
    renderTiming();
    elements.toggle.textContent = t(running ? "Ⅱ  Pause" : "▶  Start");
    elements.toggle.disabled = finished;
    elements.next.disabled = finished;
    elements.toggle.classList.toggle('opacity-50', finished);
    elements.next.classList.toggle('opacity-50', finished);
    elements['steps-count'].textContent = t("{done} of {total} completed", { done: completed.filter(Boolean).length, total: ritual.steps.length });
    elements.steps.innerHTML = display.steps.map((item, index) => `
      <div class="step-row flex items-center gap-3 rounded-2xl border border-[#e9eee6] bg-white px-4 py-4 dark:border-[#3a4b3b] dark:bg-[#222e25] sm:px-5 ${index === current && !finished ? 'active' : ''}">
        <input type="checkbox" class="step-check h-5 w-5 shrink-0 cursor-pointer" data-check="${index}" aria-label="${escapeHtml(t("Mark step “{title}” complete", { title: item.title }))}" ${completed[index] ? 'checked' : ''}>
        <button type="button" data-step="${index}" class="min-w-0 flex-1 text-left" ${index === current && !finished ? 'aria-current="step"' : ''}>
          <span class="block text-sm font-bold ${completed[index] ? 'text-[#a5b1a2] line-through' : 'text-[#425743]'}">${escapeHtml(item.title)}</span>
          <span class="mt-1 block text-xs leading-5 text-[#a2aea0]">${escapeHtml(item.hint)}</span>
        </button>
        <span class="shrink-0 text-xs font-semibold text-[#a7b3a4]">${duration(item.duration)}</span>
      </div>`).join('');
  }

  function openRitual(item, fromShare = false) {
    stopTimer();
    ritual = item;
    sharedRitual = fromShare;
    startedAt = null;
    finishedAt = null;
    runCounted = false;
    current = 0;
    completed = item.steps.map(() => false);
    remaining = item.steps[0].duration;
    const display = item;
    elements['player-category'].textContent = t(item.category);
    elements['player-title'].textContent = display.title;
    elements['player-description'].textContent = display.description;
    elements.gallery.hidden = true;
    elements.editor.hidden = true;
    elements.player.hidden = false;
    elements['save-shared'].hidden = !sharedRitual;
    elements['delete-ritual'].hidden = sharedRitual || !customRituals.some((saved) => saved.id === item.id);
    elements['share-note'].hidden = window.location.protocol !== 'file:';
    elements['print-options'].hidden = true;
    elements['print-toggle'].setAttribute('aria-expanded', 'false');
    renderSound();
    renderPlayer();
    window.scrollTo(0, 0);
  }

  function clearShareUrl() {
    const url = new URL(window.location.href);
    if (url.searchParams.has('ritual') || url.searchParams.has('template')) {
      url.searchParams.delete('ritual');
      url.searchParams.delete('template');
      try {
        history.replaceState(null, '', url.href);
      } catch (error) {
        notify("Could not clear the link from the address bar.");
      }
    }
  }

  function showGallery() {
    stopTimer();
    elements.player.hidden = true;
    elements.editor.hidden = true;
    elements.gallery.hidden = false;
    renderCards();
    clearShareUrl();
    window.scrollTo(0, 0);
  }

  function readDraftSteps() {
    return Array.from(elements['editor-steps'].querySelectorAll('[data-editor-step]')).map((row, index) => ({
      id: draftSteps[index].id,
      title: row.querySelector('[data-field="title"]').value,
      hint: row.querySelector('[data-field="hint"]').value,
      duration: row.querySelector('[data-field="duration"]').value,
      soundType: row.querySelector('[data-field="soundType"]').value
    }));
  }

  function renderEditorSteps() {
    const inputClass = 'mt-2 block w-full rounded-xl border border-[#e2e8de] bg-white px-3 py-2.5 text-sm text-[#304b38] dark:border-[#3a4b3b] dark:bg-[#19241c] dark:text-[#e4eee2]';
    elements['editor-steps'].innerHTML = draftSteps.map((step, index) => `
      <div data-editor-step class="rounded-[20px] border border-[#e0e9dd] bg-white p-5 dark:border-[#3a4b3b] dark:bg-[#222e25] sm:p-6">
        <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-extrabold text-[#526b54]">${t("Step {number}", { number: index + 1 })}</h3>
          <div class="flex gap-1">
            <button type="button" data-action="up" data-index="${index}" aria-label="${t("Move step {number} up", { number: index + 1 })}" ${index === 0 ? 'disabled' : ''} class="rounded-lg border border-[#e2e8de] px-3 py-1.5 text-sm disabled:opacity-30">↑</button>
            <button type="button" data-action="down" data-index="${index}" aria-label="${t("Move step {number} down", { number: index + 1 })}" ${index === draftSteps.length - 1 ? 'disabled' : ''} class="rounded-lg border border-[#e2e8de] px-3 py-1.5 text-sm disabled:opacity-30">↓</button>
            <button type="button" data-action="remove" data-index="${index}" class="rounded-lg px-3 py-1.5 text-xs font-bold text-[#a87f70]">${t("Remove")}</button>
          </div>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <label class="block text-xs font-bold text-[#718570]">${t("Step title")}<input data-field="title" required maxlength="120" class="${inputClass}" value="${escapeHtml(step.title)}" placeholder="${t("What needs to be done?")}"></label>
          <label class="block text-xs font-bold text-[#718570]">${t("Hint")}<input data-field="hint" required maxlength="300" class="${inputClass}" value="${escapeHtml(step.hint)}" placeholder="${t("A little reminder")}"></label>
          <label class="block text-xs font-bold text-[#718570]">${t("Duration, seconds")}<input data-field="duration" type="number" inputmode="numeric" min="1" max="86400" step="1" required class="${inputClass}" value="${escapeHtml(step.duration)}"></label>
          <div><label class="block text-xs font-bold text-[#718570]">${t("Sound cue")}
            <select data-field="soundType" class="${inputClass}">${soundTypes.map((type) => `<option value="${type}" ${type === step.soundType ? 'selected' : ''}>${type}</option>`).join('')}</select>
          </label><button type="button" data-action="test" data-index="${index}" class="mt-2 text-xs font-bold text-[#71916f]">${t("🔊 Test")}</button></div>
        </div>
      </div>`).join('');
  }

  function openEditor(item = null) {
    editorReturn = item ? 'player' : 'gallery';
    if (running) remaining = Math.max(0, (deadline - Date.now()) / 1000);
    stopTimer();
    editingId = item && !sharedRitual && customRituals.some((saved) => saved.id === item.id) ? item.id : null;
    const display = item ? item : null;
    elements['editor-heading'].textContent = t(item ? "Edit ritual" : "New ritual");
    elements['editor-title'].value = item ? display.title : '';
    elements['editor-category'].value = item ? item.category : "Personal";
    elements['editor-description'].value = item ? display.description : '';
    draftSteps = item ? copyRitual(display).steps : [{ id: newId(), title: '', hint: '', duration: 60, soundType: 'start' }];
    elements['editor-error'].hidden = true;
    renderEditorSteps();
    elements.gallery.hidden = true;
    elements.player.hidden = true;
    elements.editor.hidden = false;
    window.scrollTo(0, 0);
  }

  function encodeRitual(item) {
    const bytes = new TextEncoder().encode(JSON.stringify(copyRitual(item, item.id)));
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeRitual(value) {
    if (!/^[A-Za-z0-9_-]+$/.test(value)) throw new Error('Invalid encoding');
    const binary = atob(value.replace(/-/g, '+').replace(/_/g, '/'));
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    const item = normalizeRitual(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)));
    if (!validRitual(item)) throw new Error('Invalid ritual');
    return copyRitual(item, newId());
  }

  async function copyText(text, successMessage, fallbackMessage) {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
      notify(successMessage);
    } catch (error) {
      window.prompt(t(fallbackMessage), text);
    }
  }

  function shareRitual() {
    const url = new URL(window.location.href);
    url.searchParams.delete('template');
    url.searchParams.set('ritual', encodeRitual(ritual));
    copyText(url.href, "Link copied!", "Could not copy the link automatically. Copy it manually:");
  }

  function copyReport() {
    if (finishedAt === null) return;
    const count = ritual.steps.length;
    const steps = completedSteps(count);
    const elapsed = clock(Math.max(0, Math.floor((finishedAt - startedAt) / 1000)));
    const date = new Intl.DateTimeFormat('en-US', {
      day: '2-digit', month: '2-digit', year: 'numeric'
    }).format(new Date(finishedAt));
    const text = `✅ ${ritual.title} — ${steps} (${elapsed}) • ${date}`;
    copyText(text, "Report copied!", "Could not copy the report automatically. Copy it manually:");
  }

  function exportRituals() {
    loadCustomRituals();
    if (!storageAvailable) return;
    renderCards();
    try {
      const data = JSON.stringify({ format: 'quiet-hour-rituals', version: 1, rituals: customRituals }, null, 2);
      const url = URL.createObjectURL(new Blob([data], { type: 'application/json;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'micro-rituals.json';
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      notify("Could not export rituals.", true);
    }
  }

  async function importRituals(file) {
    let text;
    try {
      text = await file.text();
    } catch (error) {
      notify("Could not read the import file.", true);
      return;
    }
    let items;
    try {
      const data = JSON.parse(text);
      items = Array.isArray(data) ? data :
        data && data.format === 'quiet-hour-rituals' && data.version === 1 ? data.rituals : null;
      if (Array.isArray(items)) items = items.map(normalizeRitual);
      if (!Array.isArray(items) || !items.every(validRitual)) throw new Error('Invalid ritual package');
    } catch (error) {
      notify("Invalid file format: no rituals were imported.", true);
      return;
    }
    loadCustomRituals();
    if (!storageAvailable) return;
    const ids = new Set([...templates, ...customRituals].map((item) => item.id));
    const additions = [];
    for (const item of items) {
      if (ids.has(item.id)) continue;
      ids.add(item.id);
      additions.push(copyRitual(item, item.id));
    }
    if (additions.length && !saveCustomRituals([...customRituals, ...additions])) return;
    renderCards();
    notify("Imported: {added}, duplicates skipped: {skipped}.", false, {
      added: additions.length, skipped: items.length - additions.length
    });
  }

  function printRitual() {
    const display = ritual;
    const total = display.steps.reduce((sum, step) => sum + step.duration, 0);
    const size = elements['paper-size'].value === 'letter' ? 'letter' : 'A4';
    elements['page-size'].textContent = `@page { size: ${size}; margin: 18mm; }`;
    elements['print-sheet'].innerHTML = `
      <h1>${escapeHtml(display.title)}</h1>
      <div class="print-meta">${escapeHtml(t("Total duration: {duration}", { duration: duration(total) }))}<br>${t("Date: ____________________")}</div>
      ${display.steps.map((step) => `<div class="print-row"><span class="print-box"></span><div class="print-content"><strong>${escapeHtml(step.title)}</strong><div class="print-hint">${escapeHtml(step.hint)}</div></div><span class="print-duration">${duration(step.duration)}</span></div>`).join('')}`;
    window.print();
  }

  elements['theme-toggle'].addEventListener('click', () => {
    const dark = !document.documentElement.classList.contains('dark');
    applyTheme(dark);
    persistPreference('quiet-hour-theme', dark ? 'dark' : 'light');
  });
  elements['print-toggle'].addEventListener('click', () => {
    elements['print-options'].hidden = !elements['print-options'].hidden;
    elements['print-toggle'].setAttribute('aria-expanded', String(!elements['print-options'].hidden));
  });
  elements.print.addEventListener('click', printRitual);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && running) requestWakeLock();
  });

  elements.filters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    category = button.dataset.category;
    renderFilters();
    renderCards();
  });
  elements.search.addEventListener('input', renderCards);
  elements.cards.addEventListener('click', (event) => {
    const button = event.target.closest('[data-id]');
    if (button) openRitual([...templates, ...customRituals].find((item) => item.id === button.dataset.id));
  });
  elements.create.addEventListener('click', () => openEditor());
  elements.edit.addEventListener('click', () => openEditor(ritual));
  elements.share.addEventListener('click', shareRitual);
  elements['copy-report'].addEventListener('click', copyReport);
  elements.duplicate.addEventListener('click', () => {
    loadCustomRituals();
    if (!storageAvailable) return;
    const item = copyRitual(ritual);
    if (saveCustomRituals([...customRituals, item])) notify("Ritual copied to your list.");
  });
  elements.export.addEventListener('click', exportRituals);
  elements.import.addEventListener('click', () => elements['import-file'].click());
  elements['import-file'].addEventListener('change', (event) => {
    const file = event.target.files[0];
    event.target.value = '';
    if (file) importRituals(file);
  });
  elements['editor-back'].addEventListener('click', () => {
    if (editorReturn === 'gallery') {
      showGallery();
    } else {
      elements.editor.hidden = true;
      elements.player.hidden = false;
      renderPlayer();
      window.scrollTo(0, 0);
    }
  });
  elements['add-step'].addEventListener('click', () => {
    draftSteps = readDraftSteps();
    draftSteps.push({ id: newId(), title: '', hint: '', duration: 60, soundType: 'step' });
    elements['editor-error'].hidden = true;
    renderEditorSteps();
  });
  elements['editor-steps'].addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const index = Number(button.dataset.index);
    if (button.dataset.action === 'test') {
      const type = button.closest('[data-editor-step]').querySelector('[data-field="soundType"]').value;
      playSound(type, true);
      return;
    }
    draftSteps = readDraftSteps();
    if (button.dataset.action === 'remove') {
      draftSteps.splice(index, 1);
    } else {
      const destination = index + (button.dataset.action === 'up' ? -1 : 1);
      [draftSteps[index], draftSteps[destination]] = [draftSteps[destination], draftSteps[index]];
    }
    renderEditorSteps();
  });
  elements['editor-form'].addEventListener('submit', (event) => {
    event.preventDefault();
    draftSteps = readDraftSteps();
    const item = {
      id: editingId || newId(),
      title: elements['editor-title'].value.trim(),
      category: elements['editor-category'].value,
      description: elements['editor-description'].value.trim(),
      steps: draftSteps.map((step) => ({
        ...step, title: step.title.trim(), hint: step.hint.trim(), duration: Number(step.duration)
      }))
    };
    if (!validRitual(item)) {
      elements['editor-error'].textContent = t("Complete all fields and add at least one step. Step duration must be between 1 and 86400 seconds.");
      elements['editor-error'].hidden = false;
      return;
    }
    const items = editingId ? customRituals.map((saved) => saved.id === editingId ? item : saved) : [...customRituals, item];
    if (!saveCustomRituals(items)) return;
    clearShareUrl();
    openRitual(item);
    notify("Ritual saved!");
  });
  elements['save-shared'].addEventListener('click', () => {
    const item = copyRitual(ritual);
    if (!saveCustomRituals([...customRituals, item])) return;
    clearShareUrl();
    ritual = item;
    sharedRitual = false;
    elements['save-shared'].hidden = true;
    elements['delete-ritual'].hidden = false;
    notify("Ritual saved to your list!");
  });
  elements['delete-ritual'].addEventListener('click', () => {
    if (!window.confirm(t("Delete ritual “{title}”?", { title: ritual.title }))) return;
    if (!saveCustomRituals(customRituals.filter((item) => item.id !== ritual.id))) return;
    showGallery();
    notify("Ritual deleted.");
  });
  elements.back.addEventListener('click', showGallery);
  elements['home-link'].addEventListener('click', (event) => {
    event.preventDefault();
    showGallery();
  });
  elements.toggle.addEventListener('click', () => {
    if (running) {
      remaining = Math.max(0, (deadline - Date.now()) / 1000);
      stopTimer();
      renderPlayer();
    } else {
      startRun();
      running = true;
      deadline = Date.now() + remaining * 1000;
      requestWakeLock();
      playSound(ritual.steps[current].soundType);
      renderPlayer();
      tick();
    }
  });
  elements.next.addEventListener('click', () => {
    startRun();
    advance();
    if (running) deadline = Date.now() + remaining * 1000;
    renderPlayer();
  });
  elements.reset.addEventListener('click', () => {
    stopTimer();
    current = 0;
    completed = ritual.steps.map(() => false);
    remaining = ritual.steps[0].duration;
    startedAt = null;
    finishedAt = null;
    runCounted = false;
    renderPlayer();
  });
  elements.sound.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
      audioError = false;
      playSound('start');
    }
    renderSound();
  });
  elements.steps.addEventListener('change', (event) => {
    const checkbox = event.target.closest('[data-check]');
    if (!checkbox) return;
    const index = Number(checkbox.dataset.check);
    if (checkbox.checked) startRun();
    else finishedAt = null;
    if (index === current && checkbox.checked && !completed[index]) {
      advance();
      if (running) deadline = Date.now() + remaining * 1000;
    } else {
      completed[index] = checkbox.checked;
      if (completed.every(Boolean)) {
        finishRun();
      } else if (!checkbox.checked && completed[current]) {
        current = index;
        remaining = ritual.steps[current].duration;
      }
    }
    renderPlayer();
  });
  elements.steps.addEventListener('click', (event) => {
    const button = event.target.closest('[data-step]');
    if (!button) return;
    const index = Number(button.dataset.step);
    if (index === current && !completed[index]) return;
    if (completed.every(Boolean)) finishedAt = null;
    current = index;
    completed[index] = false;
    remaining = ritual.steps[index].duration;
    if (running) deadline = Date.now() + remaining * 1000;
    playSound(ritual.steps[index].soundType);
    renderPlayer();
  });

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('quiet-hour-theme');
  } catch (error) {
    notify("Could not save the preference in this browser.", true);
  }
  applyTheme(savedTheme === 'dark' || (savedTheme !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches));
  loadCustomRituals();
  loadCompletedCount();
  renderFilters();
  renderCards();
  const params = new URL(window.location.href).searchParams;
  const sharedValue = params.get('ritual');
  if (sharedValue !== null) {
    try {
      openRitual(decodeRitual(sharedValue), true);
    } catch (error) {
      notify("Could not open the ritual: the link is damaged or contains invalid data.", true);
    }
  } else if (params.has('template')) {
    const template = templates.find((item) => item.id === params.get('template'));
    if (template) openRitual(template);
    else notify("Could not open the ritual: the template was not found.", true);
  }
})();
