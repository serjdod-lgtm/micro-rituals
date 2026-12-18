// A small standalone data module; classic scripts also work when index.html is opened directly.
window.ritualTemplates = [
  { id: 'creative-start', title: 'Начать творить', category: 'Креаторы', description: 'Мягкий переход от пустого листа к первой идее.', steps: [
    { id: 'breathe', title: 'Освободите пространство', hint: 'Уберите лишнее со стола и сделайте глубокий вдох.', duration: 30, soundType: 'start' },
    { id: 'idea', title: 'Поймайте мысль', hint: 'Запишите первую идею, которая приходит в голову.', duration: 60, soundType: 'step' },
    { id: 'create', title: 'Сделайте первый штрих', hint: 'Начните без оценки результата. Просто попробуйте.', duration: 120, soundType: 'finish' }
  ] },
  { id: 'idea-spark', title: 'Искра идеи', category: 'Креаторы', description: 'Разбудите воображение за несколько спокойных минут.', steps: [
    { id: 'look', title: 'Посмотрите вокруг', hint: 'Найдите три детали, которые обычно не замечаете.', duration: 40, soundType: 'start' },
    { id: 'connect', title: 'Соедините несочетаемое', hint: 'Объедините две случайные идеи в одну.', duration: 60, soundType: 'step' },
    { id: 'note', title: 'Сохраните находку', hint: 'Запишите мысль, к которой захотите вернуться.', duration: 30, soundType: 'finish' }
  ] },
  { id: 'creative-reset', title: 'Творческая перезагрузка', category: 'Креаторы', description: 'Небольшая пауза, чтобы взглянуть на работу свежим взглядом.', steps: [
    { id: 'away', title: 'Отвлекитесь от экрана', hint: 'Посмотрите вдаль и расслабьте глаза.', duration: 30, soundType: 'start' },
    { id: 'move', title: 'Разомнитесь', hint: 'Потянитесь и мягко разомните плечи.', duration: 40, soundType: 'step' },
    { id: 'return', title: 'Вернитесь с вопросом', hint: 'Что можно сделать проще или интереснее?', duration: 60, soundType: 'finish' }
  ] },
  { id: 'study-start', title: 'Настроиться на учёбу', category: 'Учёба', description: 'Соберите внимание и выберите понятную цель занятия.', steps: [
    { id: 'prepare', title: 'Подготовьте место', hint: 'Оставьте под рукой только нужные материалы.', duration: 40, soundType: 'start' },
    { id: 'goal', title: 'Поставьте цель', hint: 'Сформулируйте, что хотите понять или закончить.', duration: 60, soundType: 'step' },
    { id: 'first', title: 'Начните с малого', hint: 'Откройте материал и сделайте первое задание.', duration: 120, soundType: 'finish' }
  ] },
  { id: 'review', title: 'Повторить и запомнить', category: 'Учёба', description: 'Закрепите изученное без бесконечной зубрёжки.', steps: [
    { id: 'recall', title: 'Вспомните главное', hint: 'Не подглядывая, назовите основные идеи.', duration: 60, soundType: 'start' },
    { id: 'check', title: 'Сверьтесь с заметками', hint: 'Найдите то, что упустили, и дополните ответ.', duration: 90, soundType: 'step' },
    { id: 'explain', title: 'Объясните своими словами', hint: 'Представьте, что рассказываете тему другу.', duration: 120, soundType: 'finish' }
  ] },
  { id: 'study-break', title: 'Пауза между занятиями', category: 'Учёба', description: 'Дайте голове отдохнуть и вернитесь к занятиям с силами.', steps: [
    { id: 'eyes', title: 'Отдохните от экрана', hint: 'Посмотрите вдаль и спокойно поморгайте.', duration: 20, soundType: 'start' },
    { id: 'stretch', title: 'Подвигайтесь', hint: 'Встаньте и потянитесь так, как вам приятно.', duration: 60, soundType: 'step' },
    { id: 'water', title: 'Выпейте воды', hint: 'Сделайте пару неторопливых глотков.', duration: 30, soundType: 'finish' }
  ] },
  { id: 'work-plan', title: 'Спокойный старт работы', category: 'Фриланс и работа', description: 'Определите главное прежде, чем открыть почту.', steps: [
    { id: 'clear', title: 'Подготовьте рабочее место', hint: 'Закройте лишние вкладки и уберите отвлекающее.', duration: 60, soundType: 'start' },
    { id: 'priority', title: 'Выберите приоритет', hint: 'Какая одна задача сделает этот день успешным?', duration: 60, soundType: 'step' },
    { id: 'begin', title: 'Начните с первого действия', hint: 'Сделайте самый простой шаг к результату.', duration: 120, soundType: 'finish' }
  ] },
  { id: 'meeting', title: 'Перед встречей', category: 'Фриланс и работа', description: 'Соберитесь с мыслями перед важным разговором.', steps: [
    { id: 'breath', title: 'Сделайте паузу', hint: 'Отложите другие дела и спокойно подышите.', duration: 30, soundType: 'start' },
    { id: 'outcome', title: 'Определите цель', hint: 'Запишите, какой результат встречи вам нужен.', duration: 60, soundType: 'step' },
    { id: 'questions', title: 'Подготовьте вопросы', hint: 'Отметьте то, что важно обсудить.', duration: 90, soundType: 'finish' }
  ] },
  { id: 'work-close', title: 'Закрыть рабочий день', category: 'Фриланс и работа', description: 'Подведите итоги и освободите вечер для себя.', steps: [
    { id: 'wins', title: 'Заметьте сделанное', hint: 'Запишите одну вещь, которая сегодня получилась.', duration: 60, soundType: 'start' },
    { id: 'tomorrow', title: 'Наметьте завтра', hint: 'Оставьте себе короткую заметку о следующем шаге.', duration: 60, soundType: 'step' },
    { id: 'close', title: 'Завершите работу', hint: 'Закройте рабочие вкладки и выдохните.', duration: 30, soundType: 'finish' }
  ] },
  { id: 'morning', title: 'Доброе утро', category: 'Утро и фокус', description: 'Начните день бережно, без спешки и лишнего шума.', steps: [
    { id: 'wake', title: 'Проснитесь не торопясь', hint: 'Потянитесь и обратите внимание на дыхание.', duration: 40, soundType: 'start' },
    { id: 'water', title: 'Выпейте воды', hint: 'Наполните стакан и сделайте несколько глотков.', duration: 40, soundType: 'step' },
    { id: 'intention', title: 'Задайте настроение', hint: 'Подумайте, что хорошего вы хотите подарить себе сегодня.', duration: 60, soundType: 'finish' }
  ] },
  { id: 'focus', title: 'Вернуть фокус', category: 'Утро и фокус', description: 'Когда мыслей слишком много, начните с одной.', steps: [
    { id: 'pause', title: 'Остановитесь', hint: 'Поставьте обе ноги на пол и сделайте спокойный вдох.', duration: 30, soundType: 'start' },
    { id: 'write', title: 'Выгрузите мысли', hint: 'Запишите всё, что отвлекает, не оценивая.', duration: 90, soundType: 'alert' },
    { id: 'choose', title: 'Выберите одно дело', hint: 'Что требует вашего внимания прямо сейчас?', duration: 40, soundType: 'finish' }
  ] },
  { id: 'mindful-pause', title: 'Минута тишины', category: 'Утро и фокус', description: 'Небольшая передышка посреди насыщенного дня.', steps: [
    { id: 'settle', title: 'Устройтесь удобно', hint: 'Расслабьте плечи и почувствуйте опору.', duration: 20, soundType: 'start' },
    { id: 'notice', title: 'Побудьте в моменте', hint: 'Прислушайтесь к звукам вокруг, не оценивая их.', duration: 60, soundType: 'step' },
    { id: 'return', title: 'Мягко вернитесь', hint: 'Сделайте вдох и продолжайте день в своём темпе.', duration: 30, soundType: 'finish' }
  ] }
];

window.ritualCategoryTranslations = {
  'Креаторы': 'Creators',
  'Учёба': 'Study',
  'Фриланс и работа': 'Freelance & work',
  'Утро и фокус': 'Morning & focus',
  'Своё': 'Personal'
};

// Translations are keyed by template ID; user-created and shared content stays as written.
window.ritualTemplateTranslations = {
  'creative-start': {
    title: 'Start creating', description: 'A gentle transition from a blank page to your first idea.',
    steps: [['Clear your space', 'Clear your desk and take a deep breath.'], ['Catch a thought', 'Write down the first idea that comes to mind.'], ['Make your first mark', 'Begin without judging the result. Just try.']]
  },
  'idea-spark': {
    title: 'A spark of inspiration', description: 'Wake up your imagination in a few quiet minutes.',
    steps: [['Look around', 'Find three details you do not usually notice.'], ['Connect the unexpected', 'Combine two random ideas into one.'], ['Save your discovery', 'Write down a thought you want to return to.']]
  },
  'creative-reset': {
    title: 'Creative reset', description: 'Take a short break and return with fresh eyes.',
    steps: [['Look away from the screen', 'Look into the distance and relax your eyes.'], ['Stretch', 'Stretch gently and loosen your shoulders.'], ['Return with a question', 'What could be simpler or more interesting?']]
  },
  'study-start': {
    title: 'Get ready to study', description: 'Gather your attention and choose a clear goal for your session.',
    steps: [['Prepare your space', 'Keep only the materials you need close by.'], ['Set a goal', 'Decide what you want to understand or finish.'], ['Start small', 'Open your materials and begin the first task.']]
  },
  'review': {
    title: 'Review and remember', description: 'Reinforce what you learned without endless cramming.',
    steps: [['Recall the essentials', 'Name the main ideas without looking at your notes.'], ['Check your notes', 'Find what you missed and fill in the gaps.'], ['Explain in your own words', 'Imagine explaining the topic to a friend.']]
  },
  'study-break': {
    title: 'A break between study sessions', description: 'Give your mind a rest and return refreshed.',
    steps: [['Rest your eyes', 'Look into the distance and blink gently.'], ['Move a little', 'Stand up and stretch in a way that feels good.'], ['Drink some water', 'Take a few unhurried sips.']]
  },
  'work-plan': {
    title: 'A calm start to work', description: 'Choose what matters before opening your inbox.',
    steps: [['Prepare your workspace', 'Close extra tabs and remove distractions.'], ['Choose your priority', 'What one task would make today successful?'], ['Take the first step', 'Do the simplest thing that moves you forward.']]
  },
  'meeting': {
    title: 'Before a meeting', description: 'Gather your thoughts before an important conversation.',
    steps: [['Pause for a moment', 'Put other tasks aside and breathe calmly.'], ['Define your goal', 'Write down the outcome you want from the meeting.'], ['Prepare your questions', 'Note what is important to discuss.']]
  },
  'work-close': {
    title: 'Close the workday', description: 'Reflect on the day and make room for your evening.',
    steps: [['Notice what you accomplished', 'Write down one thing that went well today.'], ['Plan for tomorrow', 'Leave yourself a short note about the next step.'], ['Wrap up work', 'Close your work tabs and breathe out.']]
  },
  'morning': {
    title: 'Good morning', description: 'Start the day gently, without rushing or unnecessary noise.',
    steps: [['Wake up slowly', 'Stretch and notice your breathing.'], ['Drink some water', 'Fill a glass and take a few sips.'], ['Set the tone', 'Think of something kind you can do for yourself today.']]
  },
  'focus': {
    title: 'Find your focus', description: 'When thoughts pile up, start with just one.',
    steps: [['Pause', 'Place both feet on the floor and take a calm breath.'], ['Clear your mind', 'Write down everything distracting you without judgment.'], ['Choose one thing', 'What needs your attention right now?']]
  },
  'mindful-pause': {
    title: 'A moment of quiet', description: 'A small pause in the middle of a busy day.',
    steps: [['Get comfortable', 'Relax your shoulders and feel your support.'], ['Be in the moment', 'Listen to the sounds around you without judgment.'], ['Return gently', 'Take a breath and continue your day at your own pace.']]
  }
};
