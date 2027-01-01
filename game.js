"use strict";

const translations = {
  en: {
    brand: "Bright Buddies", welcomeEyebrow: "YOUR LITTLE BIG ADVENTURE", welcomeTitle: "Ready to learn<br>and shine?",
    welcomeBody: "Explore a happy world of brain-boosting games, clever questions, and brilliant rewards!",
    startAdventure: "Start my adventure", safeNote: "A safe, happy place to learn and play",
    artCaption: "Big ideas start with a little curiosity!", stepOne: "STEP 1 · MEET YOUR BUDDY",
    profileTitle: "Who’s joining the fun?", profileBody: "Pick a buddy and tell us your age so we can make your games just right.",
    nameLabel: "Your first name (optional)", namePlaceholder: "What should we call you?", ageLabel: "How old are you?",
    buddyLabel: "Choose your buddy", foxBuddy: "Finn the Fox", girlBuddy: "Zara the Explorer",
    boyBuddy: "Sami the Inventor", catBuddy: "Luna the Cat",
    curious: "curious", creative: "creative", clever: "clever", brave: "brave", meetBuddy: "Let’s play!", stepTwo: "STEP 2 · PICK A PATH",
    hello: "Hello", mapBody: "Choose a world and collect stars as you go.", yourStars: "Your stars",
    mathTitle: "Number Nook", mathDetail: "Count, add & subtract", wordsTitle: "Word Garden",
    wordsDetail: "Grow your word power", natureTitle: "Wonder Woods", natureDetail: "Discover our amazing world",
    shapesTitle: "Color Cove", shapesDetail: "Colors, shapes & patterns", mapTip: "Every try makes your brain stronger!",
    quickChallenge: "QUICK CHALLENGE", checkAnswer: "Choose an answer", submitAnswer: "Check my answer",
    nextQuestion: "Next question", seeReward: "See my reward", correct: "Brilliant! That’s right! 🌟",
    tryAgain: "Good try! The right answer is", backToWorlds: "Back to worlds", roundComplete: "ADVENTURE COMPLETE",
    amazingWork: "Amazing work!", pointsEarned: "points earned", badgeEarned: "You earned a Brainy Buddy badge!",
    playAgain: "Play another world", newPlayer: "Welcome screen", footer: "Made for curious minds, big and small.",
    questionOf: "Question", outOf: "of", rounds: "adventures", rewardLine: "You got {correct} out of {total} right. Keep that curious mind shining!",
    quizMath: "Number Nook", quizWords: "Word Garden", quizNature: "Wonder Woods", quizShapes: "Color Cove",
    mathPromptAdd: "What is {a} + {b}?", mathPromptSubtract: "What is {a} − {b}?",
    words: [
      { q: "Which word means the opposite of “hot”?", a: ["Cold", "Fast", "Bright", "Tall"], correct: 0 },
      { q: "Which one is a fruit?", a: ["Carrot", "Apple", "Bread", "Cheese"], correct: 1 },
      { q: "What do we call a baby dog?", a: ["Kitten", "Calf", "Puppy", "Chick"], correct: 2 },
      { q: "Which word rhymes with “cake”?", a: ["Book", "Lake", "Cup", "Fish"], correct: 1 },
      { q: "Which word is an action?", a: ["Happy", "Blue", "Jump", "Soft"], correct: 2 }
    ],
    nature: [
      { q: "Which planet do we live on?", a: ["Mars", "Earth", "Jupiter", "Venus"], correct: 1 },
      { q: "What do plants need to grow?", a: ["Sunlight", "Shoes", "Music", "Sandwiches"], correct: 0 },
      { q: "Which animal is the biggest?", a: ["Mouse", "Elephant", "Rabbit", "Fox"], correct: 1 },
      { q: "What do bees make?", a: ["Jam", "Honey", "Juice", "Bread"], correct: 1 },
      { q: "Which part of a plant is usually underground?", a: ["Flower", "Leaf", "Root", "Fruit"], correct: 2 }
    ],
    shapes: [
      { q: "How many sides does a triangle have?", a: ["2", "3", "4", "5"], correct: 1 },
      { q: "What color do red and yellow make?", a: ["Green", "Purple", "Orange", "Blue"], correct: 2 },
      { q: "Which shape has no corners?", a: ["Circle", "Square", "Triangle", "Rectangle"], correct: 0 },
      { q: "What comes next: 🔴 🔵 🔴 🔵 ...?", a: ["🔴", "🟡", "🟢", "🟣"], correct: 0 },
      { q: "How many sides does a square have?", a: ["3", "4", "5", "6"], correct: 1 }
    ]
  },
  ar: {
    brand: "أصدقاء النور", welcomeEyebrow: "مغامرتك الصغيرة الكبيرة", welcomeTitle: "هل أنت مستعد<br>للتعلّم والتألّق؟",
    welcomeBody: "اكتشف عالماً ممتعاً مليئاً بالألعاب والأسئلة الذكية والجوائز الرائعة!",
    startAdventure: "ابدأ مغامرتي", safeNote: "مكان آمن وممتع للتعلّم واللعب",
    artCaption: "الأفكار الكبيرة تبدأ بفضول صغير!", stepOne: "الخطوة ١ · تعرّف إلى صديقك",
    profileTitle: "من سينضم إلى المرح؟", profileBody: "اختر صديقاً وأخبرنا بعمرك لنجهّز لك ألعاباً مناسبة.",
    nameLabel: "اسمك الأول (اختياري)", namePlaceholder: "بماذا نناديك؟", ageLabel: "كم عمرك؟",
    buddyLabel: "اختر صديقك", foxBuddy: "فِنّ الثعلب", girlBuddy: "زارا المستكشفة",
    boyBuddy: "سامي المخترع", catBuddy: "لونا القطة",
    curious: "فضولي", creative: "مبدعة", clever: "ذكي", brave: "شجاع", meetBuddy: "هيا نلعب!", stepTwo: "الخطوة ٢ · اختر طريقاً",
    hello: "مرحباً", mapBody: "اختر عالماً واجمع النجوم في طريقك.", yourStars: "نجومك",
    mathTitle: "ركن الأرقام", mathDetail: "العدّ والجمع والطرح", wordsTitle: "حديقة الكلمات",
    wordsDetail: "نمِّ مهاراتك اللغوية", natureTitle: "غابة العجائب", natureDetail: "اكتشف عالمنا المدهش",
    shapesTitle: "خليج الألوان", shapesDetail: "الألوان والأشكال والأنماط", mapTip: "كل محاولة تجعل عقلك أقوى!",
    quickChallenge: "تحدٍّ سريع", checkAnswer: "اختر إجابة", submitAnswer: "تحقّق من إجابتي",
    nextQuestion: "السؤال التالي", seeReward: "شاهد جائزتي", correct: "رائع! إجابة صحيحة! 🌟",
    tryAgain: "محاولة جميلة! الإجابة الصحيحة هي", backToWorlds: "العودة إلى العوالم", roundComplete: "اكتملت المغامرة",
    amazingWork: "أحسنت!", pointsEarned: "نقطة حصلت عليها", badgeEarned: "لقد ربحت شارة الصديق الذكي!",
    playAgain: "العب في عالم آخر", newPlayer: "الشاشة الترحيبية", footer: "صُنع للعقول الفضولية، الصغيرة والكبيرة.",
    questionOf: "السؤال", outOf: "من", rounds: "مغامرات", rewardLine: "أجبت عن {correct} من أصل {total} إجابات بشكل صحيح. واصل التألق والفضول!",
    quizMath: "ركن الأرقام", quizWords: "حديقة الكلمات", quizNature: "غابة العجائب", quizShapes: "خليج الألوان",
    mathPromptAdd: "ما ناتج {a} + {b}؟", mathPromptSubtract: "ما ناتج {a} − {b}؟",
    words: [
      { q: "ما عكس كلمة «حار»؟", a: ["بارد", "سريع", "مضيء", "طويل"], correct: 0 },
      { q: "أيّ مما يلي فاكهة؟", a: ["جزر", "تفاح", "خبز", "جبن"], correct: 1 },
      { q: "ماذا نسمّي صغير الكلب؟", a: ["هريرة", "عجل", "جرو", "كتكوت"], correct: 2 },
      { q: "أيّ كلمة تشبه «باب» في القافية؟", a: ["كتاب", "قلم", "بيت", "شمس"], correct: 0 },
      { q: "أيّ كلمة تعبّر عن فعل؟", a: ["سعيد", "أزرق", "اقفز", "ناعم"], correct: 2 }
    ],
    nature: [
      { q: "ما الكوكب الذي نعيش عليه؟", a: ["المريخ", "الأرض", "المشتري", "الزهرة"], correct: 1 },
      { q: "ماذا تحتاج النباتات لتنمو؟", a: ["ضوء الشمس", "حذاء", "موسيقى", "شطيرة"], correct: 0 },
      { q: "أيّ الحيوانات أكبر حجماً؟", a: ["فأر", "فيل", "أرنب", "ثعلب"], correct: 1 },
      { q: "ماذا يصنع النحل؟", a: ["مربى", "عسل", "عصير", "خبز"], correct: 1 },
      { q: "أيّ جزء من النبات يكون غالباً تحت الأرض؟", a: ["زهرة", "ورقة", "جذر", "ثمرة"], correct: 2 }
    ],
    shapes: [
      { q: "كم ضلعاً للمثلث؟", a: ["٢", "٣", "٤", "٥"], correct: 1 },
      { q: "ما اللون الناتج عن مزج الأحمر والأصفر؟", a: ["أخضر", "بنفسجي", "برتقالي", "أزرق"], correct: 2 },
      { q: "أيّ شكل ليس له زوايا؟", a: ["دائرة", "مربع", "مثلث", "مستطيل"], correct: 0 },
      { q: "ما الشكل التالي: 🔴 🔵 🔴 🔵 ...؟", a: ["🔴", "🟡", "🟢", "🟣"], correct: 0 },
      { q: "كم ضلعاً للمربع؟", a: ["٣", "٤", "٥", "٦"], correct: 1 }
    ]
  }
};

const buddyDetails = {
  fox: { emoji: "🦊", nameKey: "foxBuddy" },
  girl: { emoji: "👧🏽", nameKey: "girlBuddy" },
  boy: { emoji: "👦🏽", nameKey: "boyBuddy" },
  cat: { emoji: "🐱", nameKey: "catBuddy" }
};

const subjects = {
  math: { icon: "🔢", titleKey: "quizMath" },
  words: { icon: "📚", titleKey: "quizWords" },
  nature: { icon: "🌿", titleKey: "quizNature" },
  shapes: { icon: "🎨", titleKey: "quizShapes" }
};

const STORAGE_KEY = "bright-buddies-progress-v1";
const defaultProgress = { stars: 0, rounds: 0, badges: 0, name: "", age: 8, avatar: "fox", language: "en" };
let progress = loadProgress();
let activeSubject = "math";
let questions = [];
let currentQuestion = 0;
let correctAnswers = 0;
let answered = false;
let selectedAnswer = null;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function loadProgress() {
  try {
    return { ...defaultProgress, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
  } catch {
    return { ...defaultProgress };
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function text(key) {
  return translations[progress.language][key];
}

function applyLanguage() {
  const language = progress.language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach((element) => {
    const translated = text(element.dataset.i18n);
    if (translated !== undefined) element.innerHTML = translated;
  });
  $$("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = text(element.dataset.i18nPlaceholder);
  });
  $$("[data-language]").forEach((button) => {
    const selected = button.dataset.language === language;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  $("#player-name").value = progress.name;
  $("#player-age").value = String(progress.age);
  $$(".buddy-card").forEach((card) => {
    const selected = card.dataset.avatar === progress.avatar;
    card.classList.toggle("is-selected", selected);
    card.setAttribute("aria-pressed", String(selected));
  });
  updateStarTotals();
  updateGreeting();
}

function showScreen(name) {
  $$(".screen").forEach((screen) => {
    const visible = screen.id === `${name}-screen`;
    screen.hidden = !visible;
    screen.classList.toggle("is-visible", visible);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateStarTotals() {
  $("#star-total").textContent = progress.stars;
  $("#map-stars").textContent = progress.stars;
}

function updateGreeting() {
  const nickname = progress.name.trim();
  $("#player-greeting").textContent = nickname || (progress.language === "ar" ? "صديقي" : "friend");
  $("#greeting-avatar").textContent = buddyDetails[progress.avatar].emoji;
  $("#reward-avatar").textContent = buddyDetails[progress.avatar].emoji;
}

function makeMathQuestions() {
  const age = Number(progress.age);
  const maxNumber = age < 7 ? 5 : age < 9 ? 10 : age < 11 ? 20 : 50;
  const list = [];
  for (let index = 0; index < 5; index += 1) {
    const subtract = index % 2 === 1;
    const first = randomInt(1, maxNumber);
    const second = subtract ? randomInt(1, first) : randomInt(1, maxNumber);
    const answer = subtract ? first - second : first + second;
    const choices = new Set([answer]);
    while (choices.size < 4) {
      choices.add(Math.max(0, answer + randomInt(-4, 4)));
    }
    const shuffled = shuffle([...choices]);
    list.push({
      q: (subtract ? text("mathPromptSubtract") : text("mathPromptAdd")).replace("{a}", first).replace("{b}", second),
      a: shuffled.map(String),
      correct: shuffled.indexOf(answer),
      first,
      second,
      subtract
    });
  }
  return list;
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(items) {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const swap = randomInt(0, index);
    [items[index], items[swap]] = [items[swap], items[index]];
  }
  return items;
}

function startQuiz(subject) {
  activeSubject = subject;
  currentQuestion = 0;
  correctAnswers = 0;
  selectedAnswer = null;
  questions = subject === "math" ? makeMathQuestions() : [...translations[progress.language][subject]];
  $("#quiz-world-icon").textContent = subjects[subject].icon;
  $("#quiz-world-title").textContent = text(subjects[subject].titleKey);
  $("#quiz-score").textContent = "0";
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion(preserveAnswer = false) {
  if (!preserveAnswer) {
    answered = false;
    selectedAnswer = null;
  }
  const question = questions[currentQuestion];
  $("#quiz-title").textContent = question.q;
  $("#question-count").textContent = `${text("questionOf")} ${currentQuestion + 1} ${text("outOf")} ${questions.length}`;
  $("#progress-fill").style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  $(".progress-track").setAttribute("aria-valuenow", String(currentQuestion + 1));
  $("#answer-feedback").textContent = "";
  $("#answer-feedback").classList.remove("is-wrong");
  $("#next-question").disabled = true;
  $("#next-question span:first-child").textContent = text("checkAnswer");
  const answerList = $("#answer-list");
  answerList.replaceChildren();
  question.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    button.textContent = answer;
    button.addEventListener("click", () => selectAnswer(index));
    answerList.append(button);
  });
  if (selectedAnswer !== null) showAnswer(selectedAnswer);
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;
  selectedAnswer = selectedIndex;
  if (selectedIndex === questions[currentQuestion].correct) {
    correctAnswers += 1;
    $("#quiz-score").textContent = String(correctAnswers);
  }
  showAnswer(selectedIndex);
}

function showAnswer(selectedIndex) {
  const question = questions[currentQuestion];
  const options = $$(".answer-option");
  options.forEach((option, index) => {
    option.disabled = true;
    if (index === question.correct) option.classList.add("is-correct");
    else if (index === selectedIndex) option.classList.add("is-wrong");
  });
  const isCorrect = selectedIndex === question.correct;
  if (isCorrect) {
    $("#answer-feedback").textContent = text("correct");
  } else {
    $("#answer-feedback").classList.add("is-wrong");
    $("#answer-feedback").textContent = `${text("tryAgain")} ${question.a[question.correct]}`;
  }
  $("#next-question").disabled = false;
  $("#next-question span:first-child").textContent = currentQuestion === questions.length - 1 ? text("seeReward") : text("nextQuestion");
}

function finishQuiz() {
  const earnedStars = correctAnswers >= 4 ? 3 : correctAnswers >= 2 ? 2 : 1;
  const points = correctAnswers * 10;
  progress.stars += earnedStars;
  progress.rounds += 1;
  progress.badges += 1;
  saveProgress();
  updateStarTotals();
  $("#round-stars").textContent = `${"⭐ ".repeat(earnedStars).trim()}${" ☆".repeat(3 - earnedStars)}`;
  $("#round-points").textContent = String(points);
  $("#reward-message").textContent = text("rewardLine").replace("{correct}", correctAnswers).replace("{total}", questions.length);
  $("#badge-message").hidden = progress.rounds % 3 !== 0 && correctAnswers < 4;
  updateGreeting();
  showScreen("reward");
}

$$("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    const quizIsVisible = $("#quiz-screen").classList.contains("is-visible");
    progress.language = button.dataset.language;
    saveProgress();
    applyLanguage();
    if (quizIsVisible) {
      if (activeSubject === "math") {
        questions = questions.map((question) => ({
          ...question,
          q: (question.subtract ? text("mathPromptSubtract") : text("mathPromptAdd"))
            .replace("{a}", question.first)
            .replace("{b}", question.second)
        }));
      } else {
        questions = [...translations[progress.language][activeSubject]];
      }
      renderQuestion(true);
    }
  });
});

$$("[data-go]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.go === "map") {
      progress.name = $("#player-name").value.trim().slice(0, 16);
      progress.age = Number($("#player-age").value);
      saveProgress();
      updateGreeting();
    }
    showScreen(button.dataset.go);
  });
});

$$("[data-avatar]").forEach((button) => {
  button.addEventListener("click", () => {
    progress.avatar = button.dataset.avatar;
    $$(".buddy-card").forEach((card) => {
      const selected = card === button;
      card.classList.toggle("is-selected", selected);
      card.setAttribute("aria-pressed", String(selected));
    });
  });
});

$$("[data-subject]").forEach((button) => {
  button.addEventListener("click", () => startQuiz(button.dataset.subject));
});

$("#next-question").addEventListener("click", () => {
  if (!answered) return;
  currentQuestion += 1;
  if (currentQuestion === questions.length) finishQuiz();
  else renderQuestion();
});

$("#play-again").addEventListener("click", () => showScreen("map"));
$$("[data-home]").forEach((link) => link.addEventListener("click", (event) => {
  event.preventDefault();
  showScreen("welcome");
}));

applyLanguage();
