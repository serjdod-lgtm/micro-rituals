(() => {
  'use strict';

  const templates = window.ritualTemplates;
  const categories = ['Все', 'Креаторы', 'Учёба', 'Фриланс и работа', 'Утро и фокус', 'Своё'];
  const soundTypes = ['start', 'step', 'alert', 'finish'];
  const storageKey = 'quiet-hour-custom-rituals';
  const completedKey = 'quiet-hour-completed-count';
  const english = {
    'Micro Rituals': 'Micro Rituals', 'Micro Rituals — к шаблонам': 'Micro Rituals — back to rituals',
    'Micro Rituals — чек-листы с таймером и ритуалы для фокуса': 'Micro Rituals — Timed Checklists & Focus Routines',
    'МАЛЕНЬКИЕ ШАГИ. БОЛЬШИЕ ПЕРЕМЕНЫ.': 'SMALL STEPS. BIG CHANGES.',
    'Немного времени для важного': 'A little time for what matters',
    'Микро-ритуалы': 'Micro Rituals', 'для фокуса каждый день.': 'for everyday focus.',
    'Пошаговые чек-листы с таймером и звуковыми сигналами, мгновенным обменом по ссылке и экспортом PDF в форматах A4 / US Letter.': 'Timed step-by-step checklists with audio cues, instant link sharing, and A4 / US Letter PDF export.',
    '+ Создать свой ритуал': '+ Create your own ritual', 'Найдите свой момент': 'Find your moment',
    'Библиотека ритуалов': 'Ritual library', 'Поиск по названию': 'Search by title',
    'Найти ритуал...': 'Find a ritual...', 'Категории ритуалов': 'Ritual categories',
    'Выберите то, что нужно сейчас': 'Choose what you need right now',
    'Ничего не найдено. Попробуйте другой запрос или категорию.': 'Nothing found. Try another search or category.',
    'Назад к шаблонам': 'Back to rituals', '✏️ Редактировать': '✏️ Edit',
    '🔗 Поделиться': '🔗 Share', 'Сохранить к себе': 'Save to my rituals',
    'Удалить ритуал': 'Delete ritual', '🖨️ Печать / PDF': '🖨️ Print / PDF',
    'Формат страницы': 'Paper size', 'Распечатать / Сохранить PDF': 'Print / Save PDF',
    'Локальная ссылка работает только там, где доступен этот файл. Для обмена между устройствами разместите приложение на сайте.': 'A local link works only where this file is available. To share across devices, host the app on a website.',
    'ВАШ МОМЕНТ': 'YOUR MOMENT', 'Оставшееся время': 'Time remaining',
    'Всё готово, когда готовы вы': 'Ready whenever you are', 'Общий прогресс': 'Overall progress',
    'Следующий шаг →': 'Next step →', 'Сбросить': 'Reset', 'Шаг за шагом': 'Step by step',
    'Ваш ритуал': 'Your ritual', 'Отметьте выполненный шаг или выберите любой из списка.': 'Check off a completed step or select any step in the list.',
    '← Отменить и вернуться': '← Cancel and go back', 'Ваше время, ваши правила': 'Your time, your rules',
    'Новый ритуал': 'New ritual', 'Редактировать ритуал': 'Edit ritual',
    'Соберите небольшие шаги в ритуал, который подходит именно вам.': 'Bring small steps together into a ritual that works for you.',
    'Название ритуала': 'Ritual title', 'Например, спокойное утро': 'For example, a calm morning',
    'Категория': 'Category', 'Короткое описание': 'Short description', 'Для чего этот ритуал?': 'What is this ritual for?',
    'Шаги ритуала': 'Ritual steps', '+ Добавить шаг': '+ Add a step', 'Сохранить ритуал': 'Save ritual',
    'Создано для маленьких пауз и больших идей.': 'Made for small pauses and big ideas.',
    'Все': 'All', ...window.ritualCategoryTranslations,
    'Мой': 'Mine', 'Ритуалов: {count}': 'Rituals: {count}',
    'мин': 'min', 'сек': 'sec', 'шаг': 'step', 'шага': 'steps', 'шагов': 'steps',
    'Звук недоступен в этом браузере.': 'Sound is unavailable in this browser.',
    'Не удалось воспроизвести звук.': 'Could not play the sound.',
    '♫  Звук недоступен': '♫  Sound unavailable', '♫  Звук: Вкл': '♫  Sound: On', '♫  Звук: Выкл': '♫  Sound: Off',
    'Не удалось воспроизвести звук в этом браузере.': 'Could not play sound in this browser.',
    'До следующей встречи': 'Until next time', 'Не торопитесь, вы на верном пути': 'Take your time, you are doing great',
    'Ритуал завершён': 'Ritual complete', 'Шаг {current} из {total}': 'Step {current} of {total}',
    'Вы справились ✳': 'You did it ✳', 'Спасибо, что нашли время для себя. Возьмите это спокойствие с собой.': 'Thank you for making time for yourself. Carry this calm with you.',
    'Ⅱ  Пауза': 'Ⅱ  Pause', '▶  Запустить': '▶  Start', '{done} из {total} выполнено': '{done} of {total} completed',
    'Отметить шаг «{title}» выполненным': 'Mark step “{title}” complete',
    'Шаг {number}': 'Step {number}', 'Переместить шаг {number} вверх': 'Move step {number} up',
    'Переместить шаг {number} вниз': 'Move step {number} down', 'Удалить': 'Remove',
    'Название шага': 'Step title', 'Что нужно сделать?': 'What needs to be done?',
    'Подсказка': 'Hint', 'Небольшое напоминание': 'A little reminder',
    'Длительность, секунд': 'Duration, seconds', 'Звуковая метка': 'Sound cue', '🔊 Тест': '🔊 Test',
    'Не удалось прочитать сохранённые ритуалы. Проверьте доступ к хранилищу браузера.': 'Could not read saved rituals. Check browser storage access.',
    'Сохранение недоступно: не удалось прочитать хранилище браузера.': 'Saving is unavailable because browser storage could not be read.',
    'Не удалось сохранить ритуал. Проверьте доступ и свободное место в хранилище.': 'Could not save the ritual. Check browser storage access and available space.',
    'Не удалось очистить ссылку из адресной строки.': 'Could not clear the link from the address bar.',
    'Ссылка скопирована!': 'Link copied!', 'Не удалось скопировать ссылку автоматически. Скопируйте её вручную:': 'Could not copy the link automatically. Copy it manually:',
    'Заполните все поля и добавьте хотя бы один шаг. Длительность шага — от 1 до 86400 секунд.': 'Complete all fields and add at least one step. Step duration must be between 1 and 86400 seconds.',
    'Ритуал сохранён!': 'Ritual saved!', 'Ритуал сохранён к вам!': 'Ritual saved to your list!',
    'Удалить ритуал «{title}»?': 'Delete ritual “{title}”?', 'Ритуал удалён.': 'Ritual deleted.',
    'Не удалось открыть ритуал: ссылка повреждена или содержит неверные данные.': 'Could not open the ritual: the link is damaged or contains invalid data.',
    '☀️ Светлая': '☀️ Light', '🌙 Тёмная': '🌙 Dark', 'Язык': 'Language',
    'Дата: ____________________': 'Date: ____________________', 'Общая длительность: {duration}': 'Total duration: {duration}',
    'Не удалось сохранить настройку в браузере.': 'Could not save the preference in this browser.',
    'Не удалось предотвратить засыпание экрана.': 'Could not keep the screen awake.',
    'Не удалось освободить блокировку экрана.': 'Could not release the screen wake lock.',
    'Пройдено: {count}': 'Completed: {count}', '⧉ Дублировать': '⧉ Duplicate',
    'Экспорт (.json)': 'Export (.json)', 'Импорт (.json)': 'Import (.json)',
    'Время от запуска или первого выполненного шага, включая паузы.': 'Time from starting or completing the first step, including pauses.',
    '📋 Скопировать отчёт': '📋 Copy report', 'Отчёт скопирован!': 'Report copied!',
    'Не удалось скопировать отчёт автоматически. Скопируйте его вручную:': 'Could not copy the report automatically. Copy it manually:',
    '{steps} • Время: {time}': '{steps} • Time: {time}',
    'Не удалось прочитать счётчик завершённых ритуалов.': 'Could not read the completed rituals counter.',
    'Не удалось сохранить счётчик завершённых ритуалов.': 'Could not save the completed rituals counter.',
    'Ритуал скопирован в «Мои ритуалы».': 'Ritual copied to your list.',
    'Не удалось экспортировать ритуалы.': 'Could not export rituals.',
    'Не удалось прочитать файл импорта.': 'Could not read the import file.',
    'Неверный формат файла: ритуалы не импортированы.': 'Invalid file format: no rituals were imported.',
    'Импортировано: {added}, пропущено дубликатов: {skipped}.': 'Imported: {added}, duplicates skipped: {skipped}.'
  };
  const translations = {
    ru: Object.fromEntries(Object.keys(english).map((key) => [key, key])),
    en: english
  };
  let language = 'en';
  function t(key, values = {}) {
    return (translations[language][key] || key).replace(/\{(\w+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match);
  }
  const categoryStyles = {
    'Креаторы': { color: '#b48065', background: '#fbf0e9', icon: '✳', number: '01' },
    'Учёба': { color: '#8b81aa', background: '#f1eff9', icon: '✦', number: '02' },
    'Фриланс и работа': { color: '#bc9871', background: '#faf2e5', icon: '✧', number: '03' },
    'Утро и фокус': { color: '#7d9d7c', background: '#edf5e9', icon: '☼', number: '04' },
    'Своё': { color: '#71978b', background: '#eaf5f1', icon: '✳', number: '05' }
  };
  const $ = (id) => document.getElementById(id);
  const elements = Object.fromEntries([
    'gallery', 'player', 'filters', 'search', 'cards', 'empty', 'result-count', 'total-count',
    'player-category', 'player-title', 'player-description', 'step-label', 'step-title', 'step-hint',
    'timer', 'timer-status', 'progress', 'progress-text', 'progress-fill', 'toggle', 'next', 'reset',
    'sound', 'steps', 'steps-count', 'back', 'home-link', 'create', 'edit', 'share',
    'save-shared', 'delete-ritual', 'share-note', 'editor', 'editor-back', 'editor-heading', 'editor-form',
    'editor-title', 'editor-category', 'editor-description', 'editor-steps', 'add-step', 'editor-error', 'notice',
    'theme-toggle', 'lang-en', 'lang-ru', 'print-toggle', 'print-options', 'paper-size', 'print', 'print-sheet', 'page-size',
    'completed-count', 'active-step', 'completion', 'completion-summary', 'copy-report', 'duplicate', 'export', 'import', 'import-file'
  ].map((id) => [id, $(id)]));

  let category = 'Все';
  let ritual = null;
  let current = 0;
  let completed = [];
  let remaining = 0;
  let running = false;
  let deadline = 0;
  let animation = 0;
  let soundEnabled = true;
  let audioContext = null;
  let audioError = false;
  let customRituals = [];
  let storageAvailable = true;
  let sharedRitual = false;
  let editingId = null;
  let editorReturn = 'gallery';
  let draftSteps = [];
  let noticeTimer;
  let noticeKey = '';
  let wakeLock = null;
  let wakeGeneration = 0;
  let wakePending = false;
  let startedAt = null;
  let finishedAt = null;
  let runCounted = false;
  let completedCount = null;
  let noticeValues = {};

  const staticTexts = [];
  const staticAttributes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const key = node.nodeValue.trim();
    if (!node.parentElement.closest('[data-i18n]') && Object.prototype.hasOwnProperty.call(english, key)) staticTexts.push({ node, key });
  }
  document.querySelectorAll('[placeholder], [aria-label]').forEach((element) => {
    ['placeholder', 'aria-label'].forEach((attribute) => {
      const key = element.getAttribute(attribute);
      if (key && Object.prototype.hasOwnProperty.call(english, key)) staticAttributes.push({ element, attribute, key });
    });
  });
  elements['editor-category'].querySelectorAll('option').forEach((option) => { option.value = option.textContent; });

  function localizedRitual(item) {
    const translation = language === 'en' && templates.includes(item) && window.ritualTemplateTranslations[item.id];
    if (!translation) return item;
    return { ...item, title: translation.title, description: translation.description,
      steps: item.steps.map((step, index) => ({ ...step, title: translation.steps[index][0], hint: translation.steps[index][1] })) };
  }

  function persistPreference(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      notify('Не удалось сохранить настройку в браузере.', true);
    }
  }

  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    elements['theme-toggle'].textContent = t(dark ? '🌙 Тёмная' : '☀️ Светлая');
    elements['theme-toggle'].setAttribute('aria-pressed', String(dark));
  }

  function applyLanguage() {
    document.documentElement.lang = language;
    document.title = t('Micro Rituals — чек-листы с таймером и ритуалы для фокуса');
    staticTexts.forEach(({ node, key }) => { node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), t(key)); });
    staticAttributes.forEach(({ element, attribute, key }) => element.setAttribute(attribute, t(key)));
    document.querySelectorAll('[data-i18n]').forEach((element) => { element.textContent = t(element.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => { element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel)); });
    elements['lang-en'].setAttribute('aria-pressed', String(language === 'en'));
    elements['lang-ru'].setAttribute('aria-pressed', String(language === 'ru'));
    elements['lang-en'].classList.toggle('bg-[#e8f1e4]', language === 'en');
    elements['lang-ru'].classList.toggle('bg-[#e8f1e4]', language === 'ru');
    applyTheme(document.documentElement.classList.contains('dark'));
    if (!elements.notice.hidden && noticeKey) elements.notice.textContent = t(noticeKey, noticeValues);
    renderCompletedCount();
    renderFilters();
    renderCards();
    if (ritual) {
      const display = localizedRitual(ritual);
      elements['player-category'].textContent = t(display.category);
      elements['player-title'].textContent = display.title;
      elements['player-description'].textContent = display.description;
      renderSound();
      renderPlayer();
    }
    if (!elements.editor.hidden) {
      draftSteps = readDraftSteps();
      elements['editor-heading'].textContent = t(editorReturn === 'player' ? 'Редактировать ритуал' : 'Новый ритуал');
      renderEditorSteps();
      if (!elements['editor-error'].hidden) elements['editor-error'].textContent = t('Заполните все поля и добавьте хотя бы один шаг. Длительность шага — от 1 до 86400 секунд.');
    }
  }

  function notify(message, persistent = false, values = {}) {
    clearTimeout(noticeTimer);
    noticeKey = message;
    noticeValues = values;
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
    elements['completed-count'].textContent = t('Пройдено: {count}', { count: completedCount === null ? '—' : completedCount });
  }

  function loadCompletedCount() {
    try {
      completedCount = readCompletedCount();
    } catch (error) {
      completedCount = null;
      notify('Не удалось прочитать счётчик завершённых ритуалов.', true);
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
      notify('Не удалось сохранить счётчик завершённых ритуалов.', true);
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

  function loadCustomRituals() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (!saved) {
        customRituals = [];
        storageAvailable = true;
        return;
      }
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed) || !parsed.every(validRitual) ||
          new Set(parsed.map((item) => item.id)).size !== parsed.length ||
          parsed.some((item) => templates.some((template) => template.id === item.id))) {
        throw new Error('Invalid saved rituals');
      }
      customRituals = parsed;
      storageAvailable = true;
    } catch (error) {
      storageAvailable = false;
      notify('Не удалось прочитать сохранённые ритуалы. Проверьте доступ к хранилищу браузера.', true);
    }
  }

  function saveCustomRituals(items) {
    if (!storageAvailable) {
      notify('Сохранение недоступно: не удалось прочитать хранилище браузера.', true);
      return false;
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
      customRituals = items;
      renderCards();
      return true;
    } catch (error) {
      notify('Не удалось сохранить ритуал. Проверьте доступ и свободное место в хранилище.', true);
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
    return [minutes ? `${minutes} ${t('мин')}` : '', rest ? `${rest} ${t('сек')}` : ''].filter(Boolean).join(' ');
  }

  function clock(seconds) {
    const value = Math.max(0, Math.ceil(seconds));
    return `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;
  }

  function stepCount(count) {
    if (language === 'en') return `${count} ${count === 1 ? 'step' : 'steps'}`;
    const lastTwo = count % 100;
    const last = count % 10;
    return `${count} ${t(lastTwo >= 11 && lastTwo <= 14 ? 'шагов' : last === 1 ? 'шаг' : last >= 2 && last <= 4 ? 'шага' : 'шагов')}`;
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
    const query = elements.search.value.trim().toLocaleLowerCase(language);
    const visible = [...templates, ...customRituals].filter((item) =>
      (category === 'Все' || item.category === category) && localizedRitual(item).title.toLocaleLowerCase(language).includes(query)
    );
    elements['result-count'].textContent = t('Ритуалов: {count}', { count: visible.length });
    elements['total-count'].textContent = templates.length + customRituals.length;
    elements.empty.hidden = visible.length > 0;
    elements.cards.innerHTML = visible.map((item) => {
      const style = categoryStyles[item.category];
      const total = item.steps.reduce((sum, step) => sum + step.duration, 0);
      const isCustom = customRituals.some((saved) => saved.id === item.id);
      const display = localizedRitual(item);
      return `
        <button type="button" data-id="${escapeHtml(item.id)}" class="card group flex min-h-[245px] w-full flex-col rounded-[20px] border border-[#e9ede6] bg-white p-5 text-left dark:border-[#3a4b3b] dark:bg-[#222e25] sm:p-6">
          <div class="flex w-full items-start justify-between">
            <span class="flex h-11 w-11 items-center justify-center rounded-[14px] text-xl" style="background:${style.background};color:${style.color}" aria-hidden="true">${style.icon}</span>
            ${isCustom ? `<span class="rounded-full bg-[#edf5e9] px-2.5 py-1 text-[10px] font-bold text-[#72916f]">${t('Мой')}</span>` : `<span class="text-[10px] font-bold tracking-wider text-[#d0d8cd]">${style.number} / 04</span>`}
          </div>
          <span class="mt-5 text-[10px] font-extrabold uppercase tracking-[.13em]" style="color:${style.color}">${escapeHtml(t(item.category))}</span>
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
      if (preview) notify('Звук недоступен в этом браузере.');
      return;
    }
    try {
      audioContext = audioContext || new Audio();
      if (audioContext.state === 'suspended') {
        audioContext.resume().catch(() => {
          audioError = true;
          renderSound();
          if (preview) notify('Не удалось воспроизвести звук.');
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
        gain.gain.exponentialRampToValueAtTime(0.09, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start(start);
        oscillator.stop(start + 0.46);
      });
    } catch (error) {
      audioError = true;
      renderSound();
      if (preview) notify('Не удалось воспроизвести звук.');
    }
  }

  function renderSound() {
    elements.sound.textContent = t(audioError ? '♫  Звук недоступен' : soundEnabled ? '♫  Звук: Вкл' : '♫  Звук: Выкл');
    elements.sound.setAttribute('aria-pressed', String(soundEnabled && !audioError));
    elements.sound.title = audioError ? t('Не удалось воспроизвести звук в этом браузере.') : '';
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
      if (running && generation === wakeGeneration) notify('Не удалось предотвратить засыпание экрана.');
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
      lock.release().catch(() => notify('Не удалось освободить блокировку экрана.'));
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
    elements['timer-status'].textContent = t(finished ? 'До следующей встречи' : running ? 'Не торопитесь, вы на верном пути' : 'Всё готово, когда готовы вы');
    const total = ritual.steps.reduce((sum, item) => sum + item.duration, 0);
    const elapsed = ritual.steps.reduce((sum, item, index) => sum + (completed[index] ? item.duration : index === current ? item.duration - remaining : 0), 0);
    const percent = Math.min(100, Math.max(0, Math.floor(elapsed / total * 100)));
    elements['progress-text'].textContent = `${percent}%`;
    elements['progress-fill'].style.width = `${percent}%`;
    elements.progress.setAttribute('aria-valuenow', String(percent));
  }

  function renderPlayer() {
    const finished = completed.every(Boolean);
    const display = localizedRitual(ritual);
    const step = display.steps[current];
    elements['step-label'].textContent = finished ? t('Ритуал завершён') : t('Шаг {current} из {total}', { current: current + 1, total: ritual.steps.length });
    elements['active-step'].hidden = finished;
    elements.completion.hidden = !finished;
    elements['step-title'].textContent = step.title;
    elements['step-hint'].textContent = step.hint;
    if (finished && finishedAt !== null) {
      elements['completion-summary'].textContent = t('{steps} • Время: {time}', {
        steps: completedSteps(ritual.steps.length),
        time: clock(Math.max(0, Math.floor((finishedAt - startedAt) / 1000)))
      });
    }
    renderTiming();
    elements.toggle.textContent = t(running ? 'Ⅱ  Пауза' : '▶  Запустить');
    elements.toggle.disabled = finished;
    elements.next.disabled = finished;
    elements.toggle.classList.toggle('opacity-50', finished);
    elements.next.classList.toggle('opacity-50', finished);
    elements['steps-count'].textContent = t('{done} из {total} выполнено', { done: completed.filter(Boolean).length, total: ritual.steps.length });
    elements.steps.innerHTML = display.steps.map((item, index) => `
      <div class="step-row flex items-center gap-3 rounded-2xl border border-[#e9eee6] bg-white px-4 py-4 dark:border-[#3a4b3b] dark:bg-[#222e25] sm:px-5 ${index === current && !finished ? 'active' : ''}">
        <input type="checkbox" class="step-check h-5 w-5 shrink-0 cursor-pointer" data-check="${index}" aria-label="${escapeHtml(t('Отметить шаг «{title}» выполненным', { title: item.title }))}" ${completed[index] ? 'checked' : ''}>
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
    const display = localizedRitual(item);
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
    if (url.searchParams.has('ritual')) {
      url.searchParams.delete('ritual');
      try {
        history.replaceState(null, '', url.href);
      } catch (error) {
        notify('Не удалось очистить ссылку из адресной строки.');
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
          <h3 class="text-sm font-extrabold text-[#526b54]">${t('Шаг {number}', { number: index + 1 })}</h3>
          <div class="flex gap-1">
            <button type="button" data-action="up" data-index="${index}" aria-label="${t('Переместить шаг {number} вверх', { number: index + 1 })}" ${index === 0 ? 'disabled' : ''} class="rounded-lg border border-[#e2e8de] px-3 py-1.5 text-sm disabled:opacity-30">↑</button>
            <button type="button" data-action="down" data-index="${index}" aria-label="${t('Переместить шаг {number} вниз', { number: index + 1 })}" ${index === draftSteps.length - 1 ? 'disabled' : ''} class="rounded-lg border border-[#e2e8de] px-3 py-1.5 text-sm disabled:opacity-30">↓</button>
            <button type="button" data-action="remove" data-index="${index}" class="rounded-lg px-3 py-1.5 text-xs font-bold text-[#a87f70]">${t('Удалить')}</button>
          </div>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <label class="block text-xs font-bold text-[#718570]">${t('Название шага')}<input data-field="title" required maxlength="120" class="${inputClass}" value="${escapeHtml(step.title)}" placeholder="${t('Что нужно сделать?')}"></label>
          <label class="block text-xs font-bold text-[#718570]">${t('Подсказка')}<input data-field="hint" required maxlength="300" class="${inputClass}" value="${escapeHtml(step.hint)}" placeholder="${t('Небольшое напоминание')}"></label>
          <label class="block text-xs font-bold text-[#718570]">${t('Длительность, секунд')}<input data-field="duration" type="number" inputmode="numeric" min="1" max="86400" step="1" required class="${inputClass}" value="${escapeHtml(step.duration)}"></label>
          <div><label class="block text-xs font-bold text-[#718570]">${t('Звуковая метка')}
            <select data-field="soundType" class="${inputClass}">${soundTypes.map((type) => `<option value="${type}" ${type === step.soundType ? 'selected' : ''}>${type}</option>`).join('')}</select>
          </label><button type="button" data-action="test" data-index="${index}" class="mt-2 text-xs font-bold text-[#71916f]">${t('🔊 Тест')}</button></div>
        </div>
      </div>`).join('');
  }

  function openEditor(item = null) {
    editorReturn = item ? 'player' : 'gallery';
    if (running) remaining = Math.max(0, (deadline - Date.now()) / 1000);
    stopTimer();
    editingId = item && !sharedRitual && customRituals.some((saved) => saved.id === item.id) ? item.id : null;
    const display = item ? localizedRitual(item) : null;
    elements['editor-heading'].textContent = t(item ? 'Редактировать ритуал' : 'Новый ритуал');
    elements['editor-title'].value = item ? display.title : '';
    elements['editor-category'].value = item ? item.category : 'Своё';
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
    const bytes = new TextEncoder().encode(JSON.stringify(copyRitual(localizedRitual(item), item.id)));
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeRitual(value) {
    if (!/^[A-Za-z0-9_-]+$/.test(value)) throw new Error('Invalid encoding');
    const binary = atob(value.replace(/-/g, '+').replace(/_/g, '/'));
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    const item = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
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
    url.searchParams.set('ritual', encodeRitual(ritual));
    copyText(url.href, 'Ссылка скопирована!', 'Не удалось скопировать ссылку автоматически. Скопируйте её вручную:');
  }

  function copyReport() {
    if (finishedAt === null) return;
    const count = ritual.steps.length;
    const steps = completedSteps(count);
    const elapsed = clock(Math.max(0, Math.floor((finishedAt - startedAt) / 1000)));
    const date = new Intl.DateTimeFormat(language === 'ru' ? 'ru-RU' : 'en-US', {
      day: '2-digit', month: '2-digit', year: 'numeric'
    }).format(new Date(finishedAt));
    const text = `✅ ${localizedRitual(ritual).title} — ${steps} (${elapsed}) • ${date}`;
    copyText(text, 'Отчёт скопирован!', 'Не удалось скопировать отчёт автоматически. Скопируйте его вручную:');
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
      notify('Не удалось экспортировать ритуалы.', true);
    }
  }

  async function importRituals(file) {
    let text;
    try {
      text = await file.text();
    } catch (error) {
      notify('Не удалось прочитать файл импорта.', true);
      return;
    }
    let items;
    try {
      const data = JSON.parse(text);
      items = Array.isArray(data) ? data :
        data && data.format === 'quiet-hour-rituals' && data.version === 1 ? data.rituals : null;
      if (!Array.isArray(items) || !items.every(validRitual)) throw new Error('Invalid ritual package');
    } catch (error) {
      notify('Неверный формат файла: ритуалы не импортированы.', true);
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
    notify('Импортировано: {added}, пропущено дубликатов: {skipped}.', false, {
      added: additions.length, skipped: items.length - additions.length
    });
  }

  function printRitual() {
    const display = localizedRitual(ritual);
    const total = display.steps.reduce((sum, step) => sum + step.duration, 0);
    const size = elements['paper-size'].value === 'letter' ? 'letter' : 'A4';
    elements['page-size'].textContent = `@page { size: ${size}; margin: 18mm; }`;
    elements['print-sheet'].innerHTML = `
      <h1>${escapeHtml(display.title)}</h1>
      <div class="print-meta">${escapeHtml(t('Общая длительность: {duration}', { duration: duration(total) }))}<br>${t('Дата: ____________________')}</div>
      ${display.steps.map((step) => `<div class="print-row"><span class="print-box"></span><div class="print-content"><strong>${escapeHtml(step.title)}</strong><div class="print-hint">${escapeHtml(step.hint)}</div></div><span class="print-duration">${duration(step.duration)}</span></div>`).join('')}`;
    window.print();
  }

  elements['theme-toggle'].addEventListener('click', () => {
    const dark = !document.documentElement.classList.contains('dark');
    applyTheme(dark);
    persistPreference('quiet-hour-theme', dark ? 'dark' : 'light');
  });
  ['en', 'ru'].forEach((value) => elements[`lang-${value}`].addEventListener('click', () => {
    if (language === value) return;
    language = value;
    applyLanguage();
    persistPreference('quiet-hour-language', value);
  }));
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
    const item = copyRitual(localizedRitual(ritual));
    if (saveCustomRituals([...customRituals, item])) notify('Ритуал скопирован в «Мои ритуалы».');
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
      elements['editor-error'].textContent = t('Заполните все поля и добавьте хотя бы один шаг. Длительность шага — от 1 до 86400 секунд.');
      elements['editor-error'].hidden = false;
      return;
    }
    const items = editingId ? customRituals.map((saved) => saved.id === editingId ? item : saved) : [...customRituals, item];
    if (!saveCustomRituals(items)) return;
    clearShareUrl();
    openRitual(item);
    notify('Ритуал сохранён!');
  });
  elements['save-shared'].addEventListener('click', () => {
    const item = copyRitual(ritual);
    if (!saveCustomRituals([...customRituals, item])) return;
    clearShareUrl();
    ritual = item;
    sharedRitual = false;
    elements['save-shared'].hidden = true;
    elements['delete-ritual'].hidden = false;
    notify('Ритуал сохранён к вам!');
  });
  elements['delete-ritual'].addEventListener('click', () => {
    if (!window.confirm(t('Удалить ритуал «{title}»?', { title: ritual.title }))) return;
    if (!saveCustomRituals(customRituals.filter((item) => item.id !== ritual.id))) return;
    showGallery();
    notify('Ритуал удалён.');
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
    const savedLanguage = localStorage.getItem('quiet-hour-language');
    if (savedLanguage === 'en' || savedLanguage === 'ru') language = savedLanguage;
    savedTheme = localStorage.getItem('quiet-hour-theme');
  } catch (error) {
    notify('Не удалось сохранить настройку в браузере.', true);
  }
  applyTheme(savedTheme === 'dark' || (savedTheme !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches));
  loadCustomRituals();
  loadCompletedCount();
  applyLanguage();
  const sharedValue = new URL(window.location.href).searchParams.get('ritual');
  if (sharedValue !== null) {
    try {
      openRitual(decodeRitual(sharedValue), true);
    } catch (error) {
      notify('Не удалось открыть ритуал: ссылка повреждена или содержит неверные данные.', true);
    }
  }
})();
