// =========================================
// Data: Categories and Ideas
// =========================================
const IDEAS = {
    movies: {
        emoji: '🎬',
        label: 'Что посмотреть',
        items: [
            { name: 'Интерстеллар', emoji: '🚀', description: 'Космическая эпопея Кристофера Нолана о любви и времени' },
            { name: 'Начало', emoji: '💭', description: 'Многоуровневые сны и загадочный финал — must see' },
            { name: 'Паразиты', emoji: '🏠', description: 'Корейский шедевр о социальном неравенстве' },
            { name: 'Матрица', emoji: '💊', description: 'Красная или синяя таблетка? Классика киберпанка' },
            { name: 'Побег из Шоушенка', emoji: '🔓', description: 'Самый высокооцененный фильм всех времён' },
            { name: 'Назад в будущее', emoji: '⏰', description: 'Путешествия во времени, которые покорили мир' },
            { name: 'Властелин колец', emoji: '💍', description: 'Эпическое путешествие, чтобы уничтожить кольцо' },
            { name: 'Бойцовский клуб', emoji: '🥊', description: 'Первое правило: не говорить о Бойцовском клубе' },
            { name: 'Форрест Гамп', emoji: '🏃', description: 'Жизнь как коробка шоколадных конфет' },
            { name: 'Тёмный рыцарь', emoji: '🦇', description: 'Лучший фильм о Бэтмене с легендарным Джокером' },
            { name: 'Гладиатор', emoji: '⚔️', description: 'Месть бывшего генерала на арене Колизея' },
            { name: 'Зелёная миля', emoji: '⚡', description: 'Трогательная история о чуде в камере смертников' },
            { name: 'Криминальное чтиво', emoji: '🍔', description: 'Культовый шедевр Тарантино с нелинейным сюжетом' },
            { name: 'Достать ножи', emoji: '🔪', description: 'Стильный детектив с неожиданной развязкой' },
            { name: 'Дюна', emoji: '🏜️', description: 'Грандиозная фантастика на песчаной планете' },
            { name: '1+1', emoji: '🤝', description: 'Трогательная французская комедия о дружбе' },
            { name: 'Джентльмены', emoji: '🎩', description: 'Стильный криминальный фильм Гая Ричи' },
            { name: 'Довод', emoji: '🔄', description: 'Инверсия времени — Нолан снова удивляет' },
        ]
    },
    games: {
        emoji: '🎮',
        label: 'Во что поиграть',
        items: [
            { name: 'The Witcher 3', emoji: '⚔️', description: 'Открытый мир, эпический сюжет и Гвинт!' },
            { name: 'Red Dead Redemption 2', emoji: '🤠', description: 'Дикий Запад, который заставит плакать' },
            { name: 'Elden Ring', emoji: '🗡️', description: 'Тёмное фэнтези от FromSoftware и Миядзаки' },
            { name: 'God of War: Ragnarök', emoji: '🪓', description: 'Скандинавская мифология и отношения отца и сына' },
            { name: 'Hollow Knight', emoji: '🐛', description: 'Атмосферный метроидвания-шедевр' },
            { name: 'Celeste', emoji: '⛰️', description: 'Платформер о преодолении себя, от которого не оторваться' },
            { name: 'Hades', emoji: '🔥', description: 'Рогалик с потрясающим сюжетом и геймплеем' },
            { name: 'Stardew Valley', emoji: '🌾', description: 'Фермерский симулятор для полной релаксации' },
            { name: 'Portal 2', emoji: '🟠', description: 'Головоломки с порталами и гениальный юмор' },
            { name: 'Baldur\'s Gate 3', emoji: '🐉', description: 'DnD в видеоигровом формате — лучшая RPG' },
            { name: 'Undertale', emoji: '💀', description: 'RPG, где необязательно никого убивать' },
            { name: 'Disco Elysium', emoji: '🕵️', description: 'Лучшая текстовая RPG с безумным детективом' },
            { name: 'Minecraft', emoji: '⛏️', description: 'Строй, исследуй, выживай — бесконечные возможности' },
            { name: 'Terraria', emoji: '🌳', description: '2D-песочница с тоннами контента' },
            { name: 'Cyberpunk 2077', emoji: '🌆', description: 'Неоновый мегаполис будущего после всех патчей' },
            { name: 'It Takes Two', emoji: '👫', description: 'Кооперативное приключение для двоих' },
        ]
    },
    food: {
        emoji: '🍳',
        label: 'Что приготовить',
        items: [
            { name: 'Паста Карбонара', emoji: '🍝', description: 'Классика Италии: бекон, яйца, пармезан' },
            { name: 'Домашние бургеры', emoji: '🍔', description: 'Сочные котлеты, свежие овощи, хрустящая булочка' },
            { name: 'Тёплый салат с курицей', emoji: '🥗', description: 'Быстро, вкусно и полезно' },
            { name: 'Блины с начинкой', emoji: '🥞', description: 'Классика русской кухни — сладкие или солёные' },
            { name: 'Лазанья', emoji: '🧀', description: 'Слоёная итальянская запеканка с сыром' },
            { name: 'Том ям', emoji: '🍜', description: 'Острый тайский суп с креветками и кокосом' },
            { name: 'Шакшука', emoji: '🍳', description: 'Яйца в пряном томатном соусе — хит завтрака' },
            { name: 'Плов', emoji: '🍚', description: 'Ароматный рис с мясом и специями' },
            { name: 'Домашняя пицца', emoji: '🍕', description: 'Тесто + любая начинка = идеальный ужин' },
            { name: 'Борщ', emoji: '🥣', description: 'Густой, наваристый, со сметаной — душевно!' },
            { name: 'Стир-фрай с овощами', emoji: '🥘', description: 'Быстрая азиатская обжарка за 15 минут' },
            { name: 'Сырники', emoji: '🧁', description: 'Нежные творожные оладьи с ягодами' },
            { name: 'Буррито', emoji: '🌯', description: 'Мексиканская вкуснота в лепёшке' },
            { name: 'Греческий салат', emoji: '🥒', description: 'Свежие овощи, оливки и фета — легко и быстро' },
            { name: 'Куриные наггетсы', emoji: '🍗', description: 'Хрустящие домашние наггетсы — лучше любого фастфуда' },
        ]
    },
    books: {
        emoji: '📚',
        label: 'Что почитать',
        items: [
            { name: '1984', emoji: '👁️', description: 'Джордж Оруэлл — пугающе актуальная антиутопия' },
            { name: 'Мастер и Маргарита', emoji: '😈', description: 'Булгаков — магический реализм и Воланд в Москве' },
            { name: 'Гарри Поттер', emoji: '⚡', description: 'Волшебный мир Хогвартса — для любого возраста' },
            { name: 'Маленький принц', emoji: '🌹', description: 'Экзюпери — простая, но глубокая философия' },
            { name: 'Сапиенс', emoji: '🧠', description: 'Юваль Харари — история человечества за один вечер' },
            { name: 'Дюна', emoji: '🏜️', description: 'Фрэнк Герберт — эпическая научная фантастика' },
            { name: 'Преступление и наказание', emoji: '⚖️', description: 'Достоевский — мрачный и глубокий роман' },
            { name: 'Атомные привычки', emoji: '⚛️', description: 'Джеймс Клир — как менять привычки по науке' },
            { name: 'Три товарища', emoji: '🚗', description: 'Ремарк — дружба, любовь и потерянное поколение' },
            { name: 'Шантарам', emoji: '🇮🇳', description: 'Грегори Робертс — приключения в Бомбее' },
            { name: 'Марсианин', emoji: '🔴', description: 'Энди Вейер — выживание на Марсе с юмором' },
            { name: 'Цветы для Элджернона', emoji: '🌸', description: 'Дэниел Киз — трогательная история об интеллекте' },
            { name: 'Граф Монте-Кристо', emoji: '💎', description: 'Дюма — величайшая история мести' },
            { name: 'Тонкое искусство пофигизма', emoji: '🤷', description: 'Марк Мэнсон — как перестать переживать' },
        ]
    },
    music: {
        emoji: '🎵',
        label: 'Что послушать',
        items: [
            { name: 'Bohemian Rhapsody', emoji: '👑', description: 'Queen — рок-опера, которая не стареет' },
            { name: 'Lo-fi хип-хоп', emoji: '🎧', description: 'Расслабляющие биты для учёбы и работы' },
            { name: 'Альбом OK Computer', emoji: '🤖', description: 'Radiohead — один из лучших альбомов в истории' },
            { name: 'Discover Weekly в Spotify', emoji: '📻', description: 'Твой персональный плейлист новинок' },
            { name: 'Jazz Classics', emoji: '🎷', description: 'Майлз Дэвис, Колтрейн — классика джаза' },
            { name: 'Синтвейв плейлист', emoji: '🌃', description: 'Ретро-футуристичная электроника 80-х' },
            { name: 'Подкаст по интересам', emoji: '🎙️', description: 'Выбери тему и послушай что-то новое' },
            { name: 'Кино — «Группа крови»', emoji: '🖤', description: 'Легендарный альбом Виктора Цоя' },
            { name: 'Indie Folk плейлист', emoji: '🌿', description: 'Бон Ивер, Iron & Wine — уютная акустика' },
            { name: 'Hans Zimmer — саундтреки', emoji: '🎹', description: 'Эпические саундтреки к великим фильмам' },
            { name: 'Arctic Monkeys', emoji: '🐒', description: 'Британский рок с характером' },
            { name: 'Классическая музыка', emoji: '🎻', description: 'Шопен, Бетховен, Дебюсси — для души' },
            { name: 'Электроника — Aphex Twin', emoji: '🔊', description: 'Экспериментальная электроника для смелых' },
        ]
    },
    activities: {
        emoji: '🏃',
        label: 'Чем заняться',
        items: [
            { name: 'Прогулка в парке', emoji: '🌳', description: 'Свежий воздух и природа — лучший перезаряд' },
            { name: 'Нарисовать что-нибудь', emoji: '🎨', description: 'Даже каракули помогают расслабиться!' },
            { name: 'Выучить новый рецепт', emoji: '👨‍🍳', description: 'Попробуй приготовить что-то необычное' },
            { name: 'Медитация 10 минут', emoji: '🧘', description: 'Всего 10 минут тишины изменят день' },
            { name: 'Настольная игра', emoji: '🎲', description: 'Собери друзей на вечер настолок' },
            { name: 'Разобрать рабочий стол', emoji: '🗂️', description: 'Порядок на столе = порядок в голове' },
            { name: 'Попробовать новый вид спорта', emoji: '🏊', description: 'Бассейн, скалодром, йога — выбери своё' },
            { name: 'Написать письмо другу', emoji: '✉️', description: 'Напиши кому-нибудь тёплое сообщение' },
            { name: 'Фотопрогулка', emoji: '📸', description: 'Возьми телефон и ищи красивые кадры' },
            { name: 'Послушать аудиокнигу', emoji: '🎧', description: 'Лёг, закрыл глаза — путешествие началось' },
            { name: 'Собрать пазл', emoji: '🧩', description: 'Расслабляющее занятие для мозга' },
            { name: 'Начать вести дневник', emoji: '📓', description: 'Записывай мысли — это помогает разобраться' },
            { name: 'Устроить киномарафон', emoji: '🎬', description: 'Плед, попкорн и серия фильмов подряд' },
            { name: 'Позвонить родителям', emoji: '📞', description: 'Они всегда рады тебя слышать!' },
            { name: 'Поиграть с питомцем', emoji: '🐾', description: 'Если есть — порадуй своего пушистого друга' },
        ]
    }
};

// =========================================
// State
// =========================================
let currentCategory = 'movies';
let lastResult = null;
let history = [];
let isSpinning = false;

// =========================================
// DOM Elements
// =========================================
const categoriesContainer = document.getElementById('categories');
const resultPlaceholder = document.getElementById('result-placeholder');
const resultContent = document.getElementById('result-content');
const resultEmoji = document.getElementById('result-emoji');
const resultText = document.getElementById('result-text');
const resultDescription = document.getElementById('result-description');
const slotMachine = document.getElementById('slot-machine');
const slotText = document.getElementById('slot-text');
const generateBtn = document.getElementById('generate-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const historySection = document.getElementById('history-section');
const historyToggle = document.getElementById('history-toggle');
const historyList = document.getElementById('history-list');
const historyEmpty = document.getElementById('history-empty');
const historyClear = document.getElementById('history-clear');
const particlesCanvas = document.getElementById('particles-canvas');
const confettiCanvas = document.getElementById('confetti-canvas');

// =========================================
// Category Selection
// =========================================
categoriesContainer.addEventListener('click', (e) => {
    const card = e.target.closest('.category-card');
    if (!card || isSpinning) return;

    document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    currentCategory = card.dataset.category;

    // Subtle scale animation
    card.style.transform = 'translateY(-4px) scale(1.05)';
    setTimeout(() => {
        card.style.transform = '';
    }, 200);
});

// =========================================
// Generate Random Idea
// =========================================
function getRandomItem(category) {
    const items = IDEAS[category].items;
    let item;
    // Avoid same result twice in a row
    do {
        item = items[Math.floor(Math.random() * items.length)];
    } while (item === lastResult && items.length > 1);
    return item;
}

function showResult(item) {
    resultPlaceholder.classList.add('hidden');
    resultContent.classList.remove('hidden');
    resultContent.classList.remove('show');

    // Force reflow for animation
    void resultContent.offsetWidth;

    resultEmoji.textContent = item.emoji;
    resultText.textContent = item.name;
    resultDescription.textContent = item.description;

    resultContent.classList.add('show');
    shuffleBtn.classList.add('visible');
}

async function spinAndReveal() {
    if (isSpinning) return;
    isSpinning = true;

    generateBtn.classList.add('spinning');
    resultPlaceholder.classList.add('hidden');
    resultContent.classList.add('hidden');
    slotMachine.classList.remove('hidden');

    const items = IDEAS[currentCategory].items;
    const duration = 1200; // ms
    const startTime = Date.now();

    // Fast cycling through items
    const spinInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const randomItem = items[Math.floor(Math.random() * items.length)];
        slotText.textContent = `${randomItem.emoji} ${randomItem.name}`;

        // Slow down towards end
        if (elapsed > duration * 0.7) {
            clearInterval(spinInterval);
            slowFinish(items, duration - elapsed);
        }
    }, 60);

    function slowFinish(items, remaining) {
        let delay = 100;
        const finalItem = getRandomItem(currentCategory);
        let steps = 5;

        function step() {
            if (steps <= 0) {
                // Final reveal
                slotMachine.classList.add('hidden');
                showResult(finalItem);
                lastResult = finalItem;
                addToHistory(finalItem);
                launchConfetti();
                generateBtn.classList.remove('spinning');
                isSpinning = false;
                return;
            }

            const randomItem = items[Math.floor(Math.random() * items.length)];
            slotText.textContent = `${randomItem.emoji} ${randomItem.name}`;
            steps--;
            delay += 50;
            setTimeout(step, delay);
        }
        setTimeout(step, 80);
    }
}

generateBtn.addEventListener('click', spinAndReveal);
shuffleBtn.addEventListener('click', spinAndReveal);

// Keyboard shortcut: Space or Enter
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
        if (e.target.tagName !== 'BUTTON') {
            e.preventDefault();
            spinAndReveal();
        }
    }
});

// =========================================
// History
// =========================================
function addToHistory(item) {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    const categoryLabel = IDEAS[currentCategory].label;

    history.unshift({
        name: item.name,
        emoji: item.emoji,
        category: categoryLabel,
        time: timeStr
    });

    // Keep max 20 items
    if (history.length > 20) history.pop();

    renderHistory();
}

function renderHistory() {
    if (history.length === 0) {
        historyEmpty.classList.remove('hidden');
        historyClear.classList.add('hidden');
        historyList.innerHTML = '';
        historyList.appendChild(historyEmpty);
        return;
    }

    historyEmpty.classList.add('hidden');
    historyClear.classList.remove('hidden');

    historyList.innerHTML = history.map((item, i) => `
        <div class="history__item" style="animation-delay: ${i * 0.05}s">
            <span class="history__item-emoji">${item.emoji}</span>
            <div class="history__item-info">
                <div class="history__item-name">${item.name}</div>
                <div class="history__item-category">${item.category}</div>
            </div>
            <span class="history__item-time">${item.time}</span>
        </div>
    `).join('');
}

historyToggle.addEventListener('click', () => {
    historySection.classList.toggle('open');
});

historyClear.addEventListener('click', () => {
    history = [];
    renderHistory();
    historySection.classList.remove('open');
});

// =========================================
// Confetti Effect
// =========================================
function launchConfetti() {
    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const confettiPieces = [];
    const colors = ['#a855f7', '#ec4899', '#3b82f6', '#06b6d4', '#10b981', '#f97316', '#eab308', '#ffffff'];
    const totalPieces = 80;

    for (let i = 0; i < totalPieces; i++) {
        confettiPieces.push({
            x: Math.random() * confettiCanvas.width,
            y: -20 - Math.random() * 100,
            w: 6 + Math.random() * 8,
            h: 4 + Math.random() * 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            vx: (Math.random() - 0.5) * 6,
            vy: 2 + Math.random() * 4,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.2,
            opacity: 1
        });
    }

    let frame = 0;
    const maxFrames = 120;

    function animate() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

        confettiPieces.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // gravity
            p.rotation += p.rotationSpeed;
            p.opacity = Math.max(0, 1 - frame / maxFrames);

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.globalAlpha = p.opacity;
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        });

        frame++;
        if (frame < maxFrames) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        }
    }

    animate();
}

// =========================================
// Background Particles
// =========================================
function initParticles() {
    const ctx = particlesCanvas.getContext('2d');
    let width, height;

    function resize() {
        width = particlesCanvas.width = window.innerWidth;
        height = particlesCanvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const particles = [];
    const particleCount = Math.min(60, Math.floor(window.innerWidth / 20));

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: 1 + Math.random() * 2,
            speedX: (Math.random() - 0.5) * 0.3,
            speedY: (Math.random() - 0.5) * 0.3,
            opacity: 0.1 + Math.random() * 0.3,
            hue: 260 + Math.random() * 60 // purple-pink range
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach((p, i) => {
            p.x += p.speedX;
            p.y += p.speedY;

            // Wrap around
            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;

            // Draw particle
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.opacity})`;
            ctx.fill();

            // Draw connections
            particles.forEach((p2, j) => {
                if (j <= i) return;
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `hsla(270, 60%, 60%, ${0.08 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animate);
    }

    animate();
}

// =========================================
// Initialize
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    renderHistory();
});
