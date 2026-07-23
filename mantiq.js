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
  { id: "10", title: "Wild Survival", genre: "10. Survival (Omon qolish)", icon: "🏕" }
];

// O'yinlar va Qidiruv ekranga chiqarish
function renderGames() {
  const container = document.getElementById('games-container');
  if (!container) return;

  const selectVal = document.getElementById('genre-select') ? document.getElementById('genre-select').value : 'all';
  const searchVal = document.getElementById('search-input') ? document.getElementById('search-input').value.toLowerCase().trim() : '';

  container.innerHTML = '';

  const filtered = gamesData.filter(game => {
    const matchGenre = (selectVal === 'all')  (game.id === selectVal);
    const matchSearch = game.title.toLowerCase().includes(searchVal);
    return matchGenre && matchSearch;
  });

  if (filtered.length === 0) {
    const currentLang = localStorage.getItem('selectedLang')  'uz';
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
    container.appendChild(card);
  });
}

function filterGames() {
  renderGames();
}

// Tun va Kun rejimi
function toggleTheme() {
  const isDark = document.body.classList.toggle('dark-theme');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  updateThemeButton();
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
    profAge: "Age (2026)",
    profGames: "Added games"
  }
};

function changeLanguage(lang) {
  localStorage.setItem('selectedLang', lang);
  const t = translations[lang]  translations['uz'];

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
  if (document.getElementById('prof-age')) document.getElementById('prof-age').innerText = t.profAge;
  if (document.getElementById('prof-games')) document.getElementById('prof-games').innerText = t.profGames;

  renderGames();
}

// Boshlang'ich yuklash
window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  
  const currentLang = localStorage.getItem('selectedLang')  'uz';
  const langSelect = document.getElementById('lang-select');
  if (langSelect) {
    langSelect.value = currentLang;
  }
  changeLanguage(currentLang);
});