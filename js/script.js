/**
 * Лабораторна робота №4
 * Варіант 5: Освітній портал
 * Інтерактивний компонент: Динамічний пошук по курсах (live search)
 * Події: input
 * Техніка: filter() масиву об'єктів та innerHTML для рендеру результатів
 */

// ========== 1. ДАНІ ПРО КУРСИ (МАСИВ ОБ'ЄКТІВ) ==========
const coursesData = [
    { id: 1, title: "JavaScript для початківців", category: "Web-розробка", level: "Початковий", duration: "8 тижнів", description: "Основи JavaScript, змінні, функції, події, DOM маніпуляції." },
    { id: 2, title: "React - сучасний підхід", category: "Web-розробка", level: "Середній", duration: "10 тижнів", description: "Компоненти, хуки, state management, роутинг." },
    { id: 3, title: "CSS Grid та Flexbox", category: "Web-розробка", level: "Початковий", duration: "4 тижні", description: "Сучасна верстка адаптивних сайтів." },
    { id: 4, title: "TypeScript у проєктах", category: "Web-розробка", level: "Просунутий", duration: "6 тижнів", description: "Типізація, інтерфейси, компіляція." },
    { id: 5, title: "UI/UX дизайн для розробників", category: "Дизайн", level: "Початковий", duration: "6 тижнів", description: "Принципи дизайну, прототипування, Figma." },
    { id: 6, title: "Анімація у веб-інтерфейсах", category: "Дизайн", level: "Середній", duration: "4 тижні", description: "CSS-анімації, transitions, ключові кадри." },
    { id: 7, title: "Python для Data Science", category: "Data Science", level: "Початковий", duration: "12 тижнів", description: "NumPy, Pandas, візуалізація даних." },
    { id: 8, title: "Машинне навчання", category: "Data Science", level: "Просунутий", duration: "14 тижнів", description: "Scikit-learn, нейронні мережі, TensorFlow." },
    { id: 9, title: "SQL для аналітиків", category: "Data Science", level: "Початковий", duration: "5 тижнів", description: "Запити, JOIN, агрегація, оптимізація." },
    { id: 10, title: "Node.js та Express", category: "Web-розробка", level: "Середній", duration: "8 тижнів", description: "Бекенд розробка, REST API, MongoDB." },
    { id: 11, title: "Figma від А до Я", category: "Дизайн", level: "Початковий", duration: "4 тижні", description: "Інтерфейс, компоненти, прототипи, спільна робота." },
    { id: 12, title: "Основи HTML5", category: "Web-розробка", level: "Початковий", duration: "3 тижні", description: "Семантична розмітка, форми, мультимедіа." }
];

// ========== 2. ВИБІРКА ЕЛЕМЕНТІВ DOM ==========
const searchInput = document.getElementById('searchInput');
const searchCounter = document.getElementById('searchCounter');
const searchResults = document.getElementById('searchResults');
const registerBtn = document.getElementById('registerBtn');
const registerMessage = document.getElementById('registerMessage');

// ========== 3. ФУНКЦІЯ ДЛЯ РЕНДЕРУ РЕЗУЛЬТАТІВ ==========
function renderResults(courses) {
    // Оновлюємо лічильник
    searchCounter.textContent = `Знайдено курсів: ${courses.length}`;
    
    // Якщо результатів немає - показуємо повідомлення
    if (courses.length === 0) {
        searchResults.innerHTML = '<div class="no-results">😕 За вашим запитом нічого не знайдено. Спробуйте інші ключові слова.</div>';
        return;
    }
    
    // Генеруємо HTML через innerHTML (згідно з вимогою варіанту)
    let html = '';
    courses.forEach(course => {
        html += `
            <div class="course-card">
                <h3>📚 ${escapeHtml(course.title)}</h3>
                <p>${escapeHtml(course.description)}</p>
                <div class="course-details">
                    <span>📁 ${escapeHtml(course.category)}</span>
                    <span>⭐ ${escapeHtml(course.level)}</span>
                    <span>⏱️ ${escapeHtml(course.duration)}</span>
                </div>
            </div>
        `;
    });
    searchResults.innerHTML = html;
}

// Допоміжна функція для екранування HTML (безпека)
function escapeHtml(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// ========== 4. ФУНКЦІЯ ПОШУКУ (ВИКОРИСТОВУЄ filter()) ==========
function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    
    // Якщо запит порожній - показуємо всі курси
    if (query === '') {
        renderResults(coursesData);
        return;
    }
    
    // Фільтрація масиву об'єктів за допомогою filter()
    const filteredCourses = coursesData.filter(course => {
        // Пошук за назвою, категорією, рівнем або описом
        return course.title.toLowerCase().includes(query) ||
               course.category.toLowerCase().includes(query) ||
               course.level.toLowerCase().includes(query) ||
               course.description.toLowerCase().includes(query);
    });
    
    renderResults(filteredCourses);
}

// ========== 5. ФУНКЦІЯ ДЛЯ КНОПКИ "ЗАРЕЄСТРУВАТИСЯ" ==========
function showRegisterMessage() {
    registerMessage.innerHTML = '<div class="success">✅ Дякуємо за реєстрацію! Найближчим часом ми зв\'яжемося з вами.</div>';
    
    // Автоматично приховуємо повідомлення через 3 секунди
    setTimeout(() => {
        if (registerMessage.firstChild) {
            registerMessage.innerHTML = '';
        }
    }, 3000);
}

// ========== 6. РЕЄСТРАЦІЯ ОБРОБНИКІВ ПОДІЙ ==========
// Використовуємо DOMContentLoaded для гарантії, що DOM повністю завантажений
document.addEventListener('DOMContentLoaded', () => {
    // Початковий рендер всіх курсів
    renderResults(coursesData);
    
    // Обробник події input для live search
    searchInput.addEventListener('input', performSearch);
    
    // Обробник для кнопки реєстрації
    if (registerBtn) {
        registerBtn.addEventListener('click', showRegisterMessage);
    }
});

// ========== 7. ДОДАТКОВА ФУНКЦІЯ ДЛЯ DEVTOOLS КОНСОЛІ ==========
// Для зручності перевірки - виводимо інформацію в консоль
console.log('Lab4: Динамічний пошук по курсах завантажено!');
console.log(`Доступно курсів для пошуку: ${coursesData.length}`);