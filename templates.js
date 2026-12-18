// Built-in rituals; classic scripts also work when index.html is opened directly.
window.ritualTemplates = [
  { id: "creative-start", title: "Start creating", category: "Creators", description: "A gentle transition from a blank page to your first idea.", steps: [
    { id: "breathe", title: "Clear your space", hint: "Clear your desk and take a deep breath.", duration: 30, soundType: "start" },
    { id: "idea", title: "Catch a thought", hint: "Write down the first idea that comes to mind.", duration: 60, soundType: "step" },
    { id: "create", title: "Make your first mark", hint: "Begin without judging the result. Just try.", duration: 120, soundType: "finish" },
  ] },
  { id: "idea-spark", title: "A spark of inspiration", category: "Creators", description: "Wake up your imagination in a few quiet minutes.", steps: [
    { id: "look", title: "Look around", hint: "Find three details you do not usually notice.", duration: 40, soundType: "start" },
    { id: "connect", title: "Connect the unexpected", hint: "Combine two random ideas into one.", duration: 60, soundType: "step" },
    { id: "note", title: "Save your discovery", hint: "Write down a thought you want to return to.", duration: 30, soundType: "finish" },
  ] },
  { id: "creative-reset", title: "Creative reset", category: "Creators", description: "Take a short break and return with fresh eyes.", steps: [
    { id: "away", title: "Look away from the screen", hint: "Look into the distance and relax your eyes.", duration: 30, soundType: "start" },
    { id: "move", title: "Stretch", hint: "Stretch gently and loosen your shoulders.", duration: 40, soundType: "step" },
    { id: "return", title: "Return with a question", hint: "What could be simpler or more interesting?", duration: 60, soundType: "finish" },
  ] },
  { id: "study-start", title: "Get ready to study", category: "Study", description: "Gather your attention and choose a clear goal for your session.", steps: [
    { id: "prepare", title: "Prepare your space", hint: "Keep only the materials you need close by.", duration: 40, soundType: "start" },
    { id: "goal", title: "Set a goal", hint: "Decide what you want to understand or finish.", duration: 60, soundType: "step" },
    { id: "first", title: "Start small", hint: "Open your materials and begin the first task.", duration: 120, soundType: "finish" },
  ] },
  { id: "review", title: "Review and remember", category: "Study", description: "Reinforce what you learned without endless cramming.", steps: [
    { id: "recall", title: "Recall the essentials", hint: "Name the main ideas without looking at your notes.", duration: 60, soundType: "start" },
    { id: "check", title: "Check your notes", hint: "Find what you missed and fill in the gaps.", duration: 90, soundType: "step" },
    { id: "explain", title: "Explain in your own words", hint: "Imagine explaining the topic to a friend.", duration: 120, soundType: "finish" },
  ] },
  { id: "study-break", title: "A break between study sessions", category: "Study", description: "Give your mind a rest and return refreshed.", steps: [
    { id: "eyes", title: "Rest your eyes", hint: "Look into the distance and blink gently.", duration: 20, soundType: "start" },
    { id: "stretch", title: "Move a little", hint: "Stand up and stretch in a way that feels good.", duration: 60, soundType: "step" },
    { id: "water", title: "Drink some water", hint: "Take a few unhurried sips.", duration: 30, soundType: "finish" },
  ] },
  { id: "work-plan", title: "A calm start to work", category: "Freelance & work", description: "Choose what matters before opening your inbox.", steps: [
    { id: "clear", title: "Prepare your workspace", hint: "Close extra tabs and remove distractions.", duration: 60, soundType: "start" },
    { id: "priority", title: "Choose your priority", hint: "What one task would make today successful?", duration: 60, soundType: "step" },
    { id: "begin", title: "Take the first step", hint: "Do the simplest thing that moves you forward.", duration: 120, soundType: "finish" },
  ] },
  { id: "meeting", title: "Before a meeting", category: "Freelance & work", description: "Gather your thoughts before an important conversation.", steps: [
    { id: "breath", title: "Pause for a moment", hint: "Put other tasks aside and breathe calmly.", duration: 30, soundType: "start" },
    { id: "outcome", title: "Define your goal", hint: "Write down the outcome you want from the meeting.", duration: 60, soundType: "step" },
    { id: "questions", title: "Prepare your questions", hint: "Note what is important to discuss.", duration: 90, soundType: "finish" },
  ] },
  { id: "work-close", title: "Close the workday", category: "Freelance & work", description: "Reflect on the day and make room for your evening.", steps: [
    { id: "wins", title: "Notice what you accomplished", hint: "Write down one thing that went well today.", duration: 60, soundType: "start" },
    { id: "tomorrow", title: "Plan for tomorrow", hint: "Leave yourself a short note about the next step.", duration: 60, soundType: "step" },
    { id: "close", title: "Wrap up work", hint: "Close your work tabs and breathe out.", duration: 30, soundType: "finish" },
  ] },
  { id: "morning", title: "Good morning", category: "Morning & focus", description: "Start the day gently, without rushing or unnecessary noise.", steps: [
    { id: "wake", title: "Wake up slowly", hint: "Stretch and notice your breathing.", duration: 40, soundType: "start" },
    { id: "water", title: "Drink some water", hint: "Fill a glass and take a few sips.", duration: 40, soundType: "step" },
    { id: "intention", title: "Set the tone", hint: "Think of something kind you can do for yourself today.", duration: 60, soundType: "finish" },
  ] },
  { id: "focus", title: "Find your focus", category: "Morning & focus", description: "When thoughts pile up, start with just one.", steps: [
    { id: "pause", title: "Pause", hint: "Place both feet on the floor and take a calm breath.", duration: 30, soundType: "start" },
    { id: "write", title: "Clear your mind", hint: "Write down everything distracting you without judgment.", duration: 90, soundType: "alert" },
    { id: "choose", title: "Choose one thing", hint: "What needs your attention right now?", duration: 40, soundType: "finish" },
  ] },
  { id: "mindful-pause", title: "A moment of quiet", category: "Morning & focus", description: "A small pause in the middle of a busy day.", steps: [
    { id: "settle", title: "Get comfortable", hint: "Relax your shoulders and feel your support.", duration: 20, soundType: "start" },
    { id: "notice", title: "Be in the moment", hint: "Listen to the sounds around you without judgment.", duration: 60, soundType: "step" },
    { id: "return", title: "Return gently", hint: "Take a breath and continue your day at your own pace.", duration: 30, soundType: "finish" },
  ] },
];
