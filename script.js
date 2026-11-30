
// =====================================
// ВОЛШЕБНЫЙ ДЕКАБРЬ
// Логика нашего календаря
// =====================================

// 31 праздничное задание

const surprises = [
    "Самое время нарядить ёлку!",
    "Устрой вечер любимых фильмов и горячего чая!",
    "Пора испечь ароматное имбирное печенье!",
    "Напиши письмо Деду Морозу и загадай желание!",
    "Устрой новогоднюю фотосессию!",
    "Выбери подарки для самых близких!",
    "Завари какао и наслаждайся уютным вечером!",
    "Отправляйся любоваться праздничными огнями!",
    "Слепи снеговика или поиграй в снежки!",
    "Включи новогоднюю музыку и танцуй!",
    "Купи мандарины — пора создавать настроение!",
    "Приготовь что-нибудь с ароматом корицы!",
    "Отправь близким тёплые поздравления!",
    "Порадуй себя маленьким подарком!",
    "Отправляйся на зимнюю прогулку с фотоаппаратом!",
    "Устрой вечер настольных игр!",
    "Пересмотри самые тёплые фотографии года!",
    "Пора упаковать новогодние подарки!",
    "Проведи вечер в компании любимых людей!",
    "Зажги гирлянды и создай дома сказку!",
    "Составь список желаний на новый год!",
    "Приготовь своё любимое праздничное блюдо!",
    "Выбери наряд для новогодней ночи!",
    "Посмотри любимый рождественский фильм!",
    "Устрой день отдыха и маленьких радостей!",
    "Выбери лучшие фотографии уходящего года!",
    "Заверши последние приготовления к празднику!",
    "Устрой день сладостей и любимых десертов!",
    "Вспомни всё хорошее, что подарил этот год!",
    "Пора готовить праздничный стол!",
    "Загадай желание и встречай Новый год!"
];

// =====================================
// ПРЕДВАРИТЕЛЬНАЯ ЗАГРУЗКА ФОТОГРАФИЙ
// =====================================

const preloadedImages = [];

function preloadCalendarImages() {
    for (let day = 1; day <= 31; day++) {
        const img = new Image();

        img.src = `images/corgi-${day}.png`;

        preloadedImages[day] = img;
    }
}

preloadCalendarImages();


// =====================================
// НАХОДИМ ЭЛЕМЕНТЫ СТРАНИЦЫ
// =====================================

const calendar = document.getElementById("calendar");
const modal = document.getElementById("dayModal");

const modalNumber = document.getElementById("modalNumber");
const modalWish = document.getElementById("modalWish");
const modalDog = document.getElementById("modalDog");
const countdownDays = document.getElementById("countdownDays");

const closeModal = document.getElementById("closeModal");

let currentDay = 1;

// =====================================
// СОЗДАЁМ КАЛЕНДАРЬ
// =====================================

const weekdays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

calendar.innerHTML = "";

// Названия дней недели

weekdays.forEach(function (name) {
    const heading = document.createElement("div");
    heading.className = "weekday";
    heading.textContent = name;
    calendar.appendChild(heading);
});

// 1 декабря 2026 года — вторник

const firstDayOffset = 1;

for (let i = 0; i < firstDayOffset; i++) {
    const empty = document.createElement("div");
    empty.className = "empty-day";
    calendar.appendChild(empty);
}

// Создаём 31 день

for (let day = 1; day <= 31; day++) {

    const card = document.createElement("button");

    card.className = "day-card";

    if (day === 25) {
        card.classList.add("christmas-day");
    }

    if (day === 31) {
        card.classList.add("new-year-day");
    }

    card.innerHTML = `
        <span class="day-number">${day}</span>
    `;

    // Украшения Рождества

    if (day === 25) {
        card.insertAdjacentHTML("beforeend", `
            <span class="holiday-bauble bauble-red"></span>
            <span class="holiday-bauble bauble-gold"></span>
        `);
    }

    // Украшения Нового года

    if (day === 31) {
        card.insertAdjacentHTML("beforeend", `
            <span class="holiday-bauble bauble-green"></span>
            <span class="holiday-bauble bauble-gold"></span>
        `);
    }

    card.addEventListener("click", function () {
        openDay(day);
    });

    calendar.appendChild(card);
}

// Добавляем пустые ячейки в конце

const totalCells = 35;
const usedCells = firstDayOffset + 31;

for (let i = usedCells; i < totalCells; i++) {
    const empty = document.createElement("div");
    empty.className = "empty-day";
    calendar.appendChild(empty);
}

// =====================================
// СЧЁТЧИК ДО НОВОГО ГОДА
// =====================================


function updateCountdown(day) {

    const countdownText = document.querySelector(".new-year-countdown");

    if (day === 31) {
        countdownText.textContent = "Жди боя курантов!";
        countdownText.style.display = "block";
        return;
    }

    const daysLeft = 31 - day;

    let phrase;

    if (daysLeft === 1) {
        phrase = "До Нового года остался 1 день";
    } else if (
        daysLeft % 10 >= 2 &&
        daysLeft % 10 <= 4 &&
        (daysLeft % 100 < 12 || daysLeft % 100 > 14)
    ) {
        phrase = `До Нового года осталось ${daysLeft} дня`;
    } else {
        phrase = `До Нового года осталось ${daysLeft} дней`;
    }

    countdownText.textContent = phrase;
}


// =====================================
// ОТКРЫВАЕМ ВЫБРАННЫЙ ДЕНЬ
// =====================================

// =====================================
// ОТКРЫВАЕМ ВЫБРАННЫЙ ДЕНЬ
// =====================================


function openDay(day) {

    currentDay = day;

    modal.classList.toggle("long-wish", day === 9 || day === 16);

    // Номер даты
    modalNumber.textContent = day + " декабря";

    // Пожелание
    modalWish.textContent = surprises[day - 1];

    // Показываем фотографию из предварительно загруженных
    const img = preloadedImages[day];

    if (img && img.complete && img.naturalWidth > 0) {
        modalDog.src = img.src;
        modalDog.style.visibility = "visible";
    } else {
        modalDog.style.visibility = "hidden";

        if (img) {
            img.onload = function () {
                if (currentDay === day) {
                    modalDog.src = img.src;
                    modalDog.style.visibility = "visible";
                }
            };
        }
    }

    // Обновляем счётчик
    updateCountdown(day);

    // Открываем окошко
    modal.classList.add("show");
}

// =====================================
// ЗАКРЫВАЕМ ОКОШКО
// =====================================

function closeDay() {
    modal.classList.remove("show");
}

closeModal.addEventListener("click", closeDay);

// Закрытие нажатием на тёмный фон

modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        closeDay();
    }
});

// Закрытие клавишей Escape

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeDay();
    }
});

// =====================================
// ПАДАЮЩИЙ СНЕГ
// =====================================

const snow = document.getElementById("snow");

for (let i = 0; i < 65; i++) {

    const flake = document.createElement("div");

    flake.className = "snowflake";
    flake.textContent = "❄";

    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = (8 + Math.random() * 13) + "px";
    flake.style.animationDuration = (6 + Math.random() * 10) + "s";
    flake.style.animationDelay = (Math.random() * 10) + "s";

    snow.appendChild(flake);
}

// =====================================
/// =====================================
// МУЗЫКА
// =====================================

// =====================================
// МУЗЫКА И ГРОМКОСТЬ
// =====================================

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const volumeSlider = document.getElementById("volumeSlider");

// Начальная громкость — 35%
backgroundMusic.volume = 0.35;

// Управление громкостью
volumeSlider.addEventListener("input", function () {
    const volume = Number(volumeSlider.value) / 100;
    backgroundMusic.volume = volume;

    console.log("Громкость:", backgroundMusic.volume);
});

// Пробуем запустить музыку
async function startMusic() {
    try {
        await backgroundMusic.play();
        musicButton.textContent = "♫ Выключить музыку";
    } catch (error) {
        musicButton.textContent = "♫ Включить музыку";
        console.log("Автозапуск заблокирован браузером");
    }
}

// Автозапуск
startMusic();

// Кнопка управления музыкой
musicButton.addEventListener("click", async function () {
    if (backgroundMusic.paused) {
        await startMusic();
    } else {
        backgroundMusic.pause();
        musicButton.textContent = "♫ Включить музыку";
    }
});

console.log("Волшебный декабрь готов!");

console.log("Волшебный декабрь готов!");

// =====================================
// =====================================
// АВТОМАТИЧЕСКОЕ МАСШТАБИРОВАНИЕ
// =====================================

(function () {

    const design = document.getElementById("pageDesign");

    if (!design) return;

    function scalePageDesign() {

        const screenWidth = document.documentElement.clientWidth;
        const screenHeight = document.documentElement.clientHeight;

        // На планшетах и телефонах масштабирование отключено
        if (screenWidth <= 1200) {
            design.style.removeProperty("--page-scale");
            return;
        }

        // Масштабирование только для компьютеров
        const scaleX = screenWidth / 1920;
        const scaleY = screenHeight / 1080;

        const scale = Math.min(scaleX, scaleY);

        design.style.setProperty("--page-scale", scale);
    }

    window.addEventListener("resize", scalePageDesign);

    scalePageDesign();

})();