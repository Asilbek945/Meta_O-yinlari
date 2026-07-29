// Konsol xabari
console.log("O'quvchi: Asilbek , Familyasi: Abdug'ulomov , Yoshi:16da(2026-yil malumoti) , O'yinlarni qo'shdi: Backend№12 guruhi ");

// O'yinlar bazasi
const gamesData = [
  { id: "1", title: "Empire Clash", genre: "1. Strategik", icon: "🏰" },
  { id: "2", title: "Duo Quest", genre: "2. Sarguzasht (2 kishilik)", icon: "⚔️" },
  { id: "3", title: "Mind Maze", genre: "3. Mantiqiy o'yinlar", icon: "🧩" },
  { id: "4", title: "Brain Sharper", genre: "4. Aqlni charxlaydigan", icon: "💡" },
  { id: "5", title: "Chess Master", genre: "5. Doska o'yinlari", icon: "♟" },
  { id: "6", title: "Mini Football 3D", genre: "6. Sport (Mini Football)", icon: "⚽️" },
  { id: "7", title: "Speed Racer", genre: "7. Poyga", icon: "🏎" },
  { id: "8", title: "Magic Puzzle", genre: "8. Pazllar", icon: "🧩" },
  { id: "9", title: "Shadow House", genre: "9. Qo'rqinchli (Horror)", icon: "👻" },
  { id: "10", title: "Wild Survival", genre: "10. Survival (Omon qolish)", icon: "🏕" },
  { id: "11", title: "Versus Arena", genre: "11. Ikki kishilik", icon: "🥊" },
  { id: "12", title: "Toy World", genre: "12. Bolalar uchun", icon: "🧸" }
];

// O'yinlar va Qidiruv ekranga chiqarish
function renderGames() {
  const container = document.getElementById('games-container');
  if (!container) return;

  const selectVal = document.getElementById('genre-select') ? document.getElementById('genre-select').value : 'all';
  const searchVal = document.getElementById('search-input') ? document.getElementById('search-input').value.toLowerCase().trim() : '';

  container.innerHTML = '';

  const filtered = gamesData.filter(game => {
    const matchGenre = (selectVal === 'all') || (game.id === selectVal);
    const matchSearch = game.title.toLowerCase().includes(searchVal);
    return matchGenre && matchSearch;
  });

  if (filtered.length === 0) {
    const currentLang = localStorage.getItem('selectedLang') || 'uz';
    const noResultMsg = {
      uz: "Kechirasiz, siz qidirgan o'yin topilmadi 😕",
      ru: "К сожалению, запрашиваемая игра не найдена 😕",
      en: "Sorry, the game you searched for was not found 😕"
    };

    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; background: var(--card-bg); border-radius: 12px;">
        <h3 style="color: #64748b; font-weight: 500;">${noResultMsg[currentLang]}</h3>
      </div>
    `;
    return;
  }

  filtered.forEach(game => {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.innerHTML = `
      <div class="game-img">${game.icon}</div>
      <div class="game-info">
        <span class="game-tag">${game.genre}</span>
        <h3>${game.title}</h3>
      </div>
    `;
    card.addEventListener('click', () => {
      window.location.href = './Games/O' + game.id + '.html';
    });
    container.appendChild(card);
  });
}

function filterGames() {
  renderGames();
}

// Janr tanlanganda tegishli o'yin sahifasiga o'tish
function goToGenre(selectEl) {
  const selectedOption = selectEl.options[selectEl.selectedIndex];
  const href = selectedOption.getAttribute('data-href');
  if (href) {
    window.location.href = href;
  }
}

// Tun va Kun rejimi
function toggleTheme() {
  const isDark = document.body.classList.toggle('dark-theme');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  updateThemeButton();
  playClickSound();
}

function updateThemeButton() {
  const themeBtn = document.getElementById('theme-btn');
  if (!themeBtn) return;

  const isDark = document.body.classList.contains('dark-theme');
  themeBtn.innerText = isDark ? "Kun" : "Tun";
}

// Saqlangan rejimni tiklash
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
  } else {
    document.body.classList.remove('dark-theme');
  }
  updateThemeButton();
}

// ===== Ovoz effektlari =====
function playClickSound() {
  const enabled = localStorage.getItem('soundEnabled') !== 'false';
  if (!enabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.value = 700;
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch (e) {
    // Brauzer AudioContext'ni qo'llab-quvvatlamasa, jim o'tkazamiz
  }
}

function toggleSound() {
  const enabled = localStorage.getItem('soundEnabled') !== 'false';
  const newVal = !enabled;
  localStorage.setItem('soundEnabled', newVal);
  updateSoundButton();
  if (newVal) playClickSound();
}

function updateSoundButton() {
  const btn = document.getElementById('sound-btn');
  if (!btn) return;
  const enabled = localStorage.getItem('soundEnabled') !== 'false';
  btn.innerText = enabled ? "Yoqilgan" : "O'chirilgan";
}

// ===== Shrift o'lchami =====
function changeFontSize(size) {
  localStorage.setItem('fontSize', size);
  applyFontSize(size);
}

function applyFontSize(size) {
  document.documentElement.classList.remove('font-small', 'font-large');
  if (size === 'small') document.documentElement.classList.add('font-small');
  if (size === 'large') document.documentElement.classList.add('font-large');

  const fsSelect = document.getElementById('fontsize-select');
  if (fsSelect) fsSelect.value = size;
}

function initFontSize() {
  const size = localStorage.getItem('fontSize') || 'medium';
  applyFontSize(size);
}

// ===== Animatsiyalarni yoqish/o'chirish =====
function toggleAnimations() {
  const enabled = localStorage.getItem('animationsEnabled') !== 'false';
  const newVal = !enabled;
  localStorage.setItem('animationsEnabled', newVal);
  applyAnimations(newVal);
  updateAnimButton();
  playClickSound();
}

function applyAnimations(enabled) {
  document.body.classList.toggle('no-animations', !enabled);
}

function updateAnimButton() {
  const btn = document.getElementById('anim-btn');
  if (!btn) return;
  const enabled = localStorage.getItem('animationsEnabled') !== 'false';
  btn.innerText = enabled ? "Yoqilgan" : "O'chirilgan";
}

function initAnimations() {
  const enabled = localStorage.getItem('animationsEnabled') !== 'false';
  applyAnimations(enabled);
  updateAnimButton();
}

// ===== Sozlamalarni asl holatga qaytarish =====
function resetSettings() {
  const ok = confirm("Barcha sozlamalar (til, rejim, shrift, ovoz, animatsiya) asl holatiga qaytariladi. Davom etasizmi?");
  if (!ok) return;

  localStorage.removeItem('theme');
  localStorage.removeItem('selectedLang');
  localStorage.removeItem('fontSize');
  localStorage.removeItem('soundEnabled');
  localStorage.removeItem('animationsEnabled');

  location.reload();
}

// Lug'at va Tillarni almashtirish
const translations = {
  uz: {
    subtitle: "Meta IT school o'quvchilari tomonidan yasaldi",
    home: "Bosh sahifa",
    games: "O'yinlar",
    settings: "Sozlamalar",
    profile: "Profil",
    homeTitle: "Meta IT School Dasturlash Maktabi",
    homeDesc: "Meta IT School — zamonaviy axborot texnologiyalari va dasturlash sohasida yuqori malakali mutaxassislarni tayyorlaydigan innovatsion ta'lim markazi. Bu yerda o'quvchilar Backend, Frontend va boshqa yo'nalishlarda amaliy loyihalar ustida ishlaydilar.",
    filterLbl: "Janrni tanlang:",
    searchPlaceholder: "O'yin nomini qidiring...",
    settTitle: "Sozlamalar",
    settLang: "Tilni o'zgartirish:",
    settTheme: "Rejim:",
    settFontsize: "Shrift o'lchami:",
    settSound: "Ovoz effektlari:",
    settAnim: "Animatsiyalar:",
    settReset: "Sozlamalarni asl holatga qaytarish:",
    profAge: "Yoshi (2026)",
    profGames: "Qo'shgan o'yinlari"
  },
  ru: {
    subtitle: "Создано учениками школы Meta IT",
    home: "Главная",
    games: "Игры",
    settings: "Настройки",
    profile: "Профиль",
    homeTitle: "Школа программирования Meta IT",
    homeDesc: "Meta IT School — это инновационный учебный центр, готовящий квалифицированных специалистов в области IT. Студенты работают над реальными проектами в сферах Backend, Frontend и др.",
    filterLbl: "Выберите жанр:",
    searchPlaceholder: "Поиск игры...",
    settTitle: "Настройки",
    settLang: "Изменить язык:",
    settTheme: "Режим:",
    settFontsize: "Размер шрифта:",
    settSound: "Звуковые эффекты:",
    settAnim: "Анимации:",
    settReset: "Сбросить настройки:",
    profAge: "Возраст (2026)",
    profGames: "Добавленные игры"
  },
  en: {
    subtitle: "Created by Meta IT school students",
    home: "Home",
    games: "Games",
    settings: "Settings",
    profile: "Profile",
    homeTitle: "Meta IT School Programming Academy",
    homeDesc: "Meta IT School is an innovative educational center training highly skilled specialists in IT and programming. Students work on practical projects in Backend, Frontend, and other tracks.",
    filterLbl: "Select genre:",
    searchPlaceholder: "Search game...",
    settTitle: "Settings",
    settLang: "Change language:",
    settTheme: "Mode:",
    settFontsize: "Font size:",
    settSound: "Sound effects:",
    settAnim: "Animations:",
    settReset: "Reset settings:",
    profAge: "Age (2026)",
    profGames: "Added games"
  }
};

function changeLanguage(lang) {
  localStorage.setItem('selectedLang', lang);
  const t = translations[lang] || translations['uz'];

  if (document.getElementById('txt-subtitle')) document.getElementById('txt-subtitle').innerText = t.subtitle;
  if (document.getElementById('nav-home')) document.getElementById('nav-home').innerText = t.home;
  if (document.getElementById('nav-games')) document.getElementById('nav-games').innerText = t.games;
  if (document.getElementById('nav-settings')) document.getElementById('nav-settings').innerText = t.settings;
  if (document.getElementById('nav-profile')) document.getElementById('nav-profile').innerText = t.profile;
  if (document.getElementById('home-title')) document.getElementById('home-title').innerText = t.homeTitle;
  if (document.getElementById('home-desc')) document.getElementById('home-desc').innerText = t.homeDesc;
  if (document.getElementById('lbl-filter')) document.getElementById('lbl-filter').innerText = t.filterLbl;
  if (document.getElementById('search-input')) document.getElementById('search-input').placeholder = t.searchPlaceholder;
  if (document.getElementById('sett-title')) document.getElementById('sett-title').innerText = t.settTitle;
  if (document.getElementById('sett-lang')) document.getElementById('sett-lang').innerText = t.settLang;
  if (document.getElementById('sett-theme')) document.getElementById('sett-theme').innerText = t.settTheme;
  if (document.getElementById('sett-fontsize')) document.getElementById('sett-fontsize').innerText = t.settFontsize;
  if (document.getElementById('sett-sound')) document.getElementById('sett-sound').innerText = t.settSound;
  if (document.getElementById('sett-anim')) document.getElementById('sett-anim').innerText = t.settAnim;
  if (document.getElementById('sett-reset')) document.getElementById('sett-reset').innerText = t.settReset;
  if (document.getElementById('prof-age')) document.getElementById('prof-age').innerText = t.profAge;
  if (document.getElementById('prof-games')) document.getElementById('prof-games').innerText = t.profGames;

  renderGames();
}

// ===== O'yin sahifalari uchun umumiy mini-o'yin dvigateli (Games/O*.html) =====
// Har bir o'yin sahifasi shu bitta funksiyani chaqiradi, faqat ikonka va rang beriladi.
let _gameTickInterval = null;
let _gameSpawnInterval = null;

function startClickGame(icon, colorFrom, colorTo) {
  const arena = document.getElementById('arena');
  const timerEl = document.getElementById('timer');
  const scoreEl = document.getElementById('score');
  if (!arena || !timerEl || !scoreEl) return;

  clearInterval(_gameTickInterval);
  clearInterval(_gameSpawnInterval);

  let timeLeft = 20;
  let score = 0;
  timerEl.innerText = timeLeft;
  scoreEl.innerText = score;
  arena.innerHTML = '';
  arena.style.background = `linear-gradient(135deg, ${colorFrom}22, ${colorTo}22)`;

  function spawnTarget() {
    const old = arena.querySelector('.game-target');
    if (old) old.remove();
    const target = document.createElement('div');
    target.className = 'game-target';
    target.innerText = icon;
    target.style.left = 'calc(' + (Math.random() * 82) + '% )';
    target.style.top = 'calc(' + (Math.random() * 72) + '% )';
    target.style.background = `linear-gradient(135deg, ${colorFrom}, ${colorTo})`;
    target.addEventListener('click', () => {
      score++;
      scoreEl.innerText = score;
      playClickSound();
      spawnTarget();
    });
    arena.appendChild(target);
  }

  spawnTarget();
  _gameSpawnInterval = setInterval(spawnTarget, 1400);

  _gameTickInterval = setInterval(() => {
    timeLeft--;
    timerEl.innerText = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(_gameTickInterval);
      clearInterval(_gameSpawnInterval);
      const currentLang = localStorage.getItem('selectedLang') || 'uz';
      const resultText = {
        uz: { title: "🏁 O'yin tugadi!", score: "Sizning natijangiz:", ta: "ta", retry: "🔄 Qayta urinish" },
        ru: { title: "🏁 Игра окончена!", score: "Ваш результат:", ta: "", retry: "🔄 Попробовать снова" },
        en: { title: "🏁 Game over!", score: "Your score:", ta: "", retry: "🔄 Try again" }
      };
      const t = resultText[currentLang] || resultText.uz;
      arena.innerHTML = `
        <div class="game-over">
          <h3>${t.title}</h3>
          <p>${t.score} <strong>${score}</strong> ${t.ta}</p>
          <button class="start-btn" onclick="startClickGame('${icon}','${colorFrom}','${colorTo}')">${t.retry}</button>
        </div>`;
    }
  }, 1000);
}

// Boshlang'ich yuklash
window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initFontSize();
  initAnimations();
  updateSoundButton();
  
  const currentLang = localStorage.getItem('selectedLang') || 'uz';
  const langSelect = document.getElementById('lang-select');
  if (langSelect) {
    langSelect.value = currentLang;
  }
  changeLanguage(currentLang);
});