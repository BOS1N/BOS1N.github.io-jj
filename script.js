// Переключение вкладок
function switchTab(tabName) {
    // Убираем активный класс со всех кнопок и контента
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Добавляем активный класс к выбранной вкладке
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(tabName).classList.add('active');

    // Закрываем видеоплеер при переключении вкладок
    closePlayer();

    // Показываем предупреждение о VPN при переходе на вкладку "Серии"
    if (tabName === 'episodes') {
        const warningShown = sessionStorage.getItem('vpnWarningShown');
        if (!warningShown) {
            setTimeout(() => {
                showVPNWarning();
                sessionStorage.setItem('vpnWarningShown', 'true');
            }, 500);
        }
    }
}

// Обработчики кликов на кнопки вкладок
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const tabName = this.getAttribute('data-tab');
        switchTab(tabName);
    });
});

// Текущая серия
let currentEpisode = 1;

// Частицы на фоне
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    document.body.appendChild(particlesContainer);

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Эффект печатной машинки для заголовка
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Анимация счетчика
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = `👁 ${Math.floor(start)} просмотров`;
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = `👁 ${target} просмотров`;
        }
    }
    updateCounter();
}

// Эффект волны при клике
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    button.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
}

// Добавляем эффект волны ко всем кнопкам
function addRippleEffect() {
    document.querySelectorAll('.cta-btn, .tab-btn, .nav-btn').forEach(button => {
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.addEventListener('click', createRipple);
    });
}

// Плавная прокрутка с эффектом
function smoothScrollTo(element) {
    const targetPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 1000;
    let start = null;

    function animation(currentTime) {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const run = ease(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function ease(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
}

// Эффект параллакса для карточек серий
function initParallaxCards() {
    document.querySelectorAll('.episode-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}

// Прогресс бар для видео
function updateVideoProgress() {
    // YouTube плеер не требует кастомного прогресс бара
    // YouTube имеет встроенные контролы
}

// Уведомления
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add('show'), 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Конфетти при достижении определенного количества просмотров
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe'];

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 5000);
    }
}

// Отслеживание времени на странице
let timeOnPage = 0;
setInterval(() => {
    timeOnPage++;
    if (timeOnPage === 60) {
        showNotification('Вы на сайте уже минуту! Не забудьте посмотреть все серии 🎬', 'info');
    }
}, 1000);

// Эффект печати для комментариев
function typeComment(element, text, speed = 30) {
    let i = 0;
    element.textContent = '';

    const interval = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(interval);
        }
    }, speed);
}

// Встряска элемента
function shakeElement(element) {
    element.style.animation = 'shake 0.5s';
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
}

// Воспроизведение серии
function playEpisode(episodeNumber) {
    currentEpisode = episodeNumber;

    // YouTube ссылки для каждой серии
    const youtubeLinks = {
        1: 'https://www.youtube.com/shorts/k9xMzjgZbRw',
        2: 'https://www.youtube.com/watch?v=yYH3d8qw93k',
        3: 'https://www.youtube.com/shorts/2CJwwJDpdf0'
    };

    // Увеличиваем счетчик просмотров
    incrementViewCount(episodeNumber);

    // Показываем уведомление
    showNotification(`Открываем серию ${episodeNumber} на YouTube 🎬`, 'success');

    // Открываем видео на YouTube
    window.open(youtubeLinks[episodeNumber], '_blank');
}

// Следующая серия
function nextEpisode() {
    if (currentEpisode < 3) {
        playEpisode(currentEpisode + 1);
    }
}

// Предыдущая серия
function previousEpisode() {
    if (currentEpisode > 1) {
        playEpisode(currentEpisode - 1);
    }
}

// Обновление кнопок навигации
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    prevBtn.disabled = currentEpisode === 1;
    nextBtn.disabled = currentEpisode === 3;
}

// Закрытие плеера
function closePlayer() {
    const videoPlayer = document.getElementById('videoPlayer');
    const youtubePlayer = document.getElementById('youtubePlayer');

    // Останавливаем видео
    youtubePlayer.src = '';

    // Скрываем плеер
    videoPlayer.classList.remove('active');
}

// Счетчик просмотров
function incrementViewCount(episodeNumber) {
    const key = `episode${episodeNumber}_views`;
    let views = parseInt(localStorage.getItem(key) || '0');
    views++;
    localStorage.setItem(key, views);

    const viewElement = document.getElementById(`views-${episodeNumber}`);
    if (viewElement) {
        animateCounter(viewElement, views);
    }

    // Конфетти при достижении 10 просмотров
    if (views === 10) {
        createConfetti();
        showNotification('🎉 Поздравляем! Серия набрала 10 просмотров!', 'success');
    }
}

function updateViewDisplay(episodeNumber, views) {
    const viewElement = document.getElementById(`views-${episodeNumber}`);
    if (viewElement) {
        viewElement.textContent = `👁 ${views} просмотров`;
    }
}

function loadViewCounts() {
    for (let i = 1; i <= 3; i++) {
        const key = `episode${i}_views`;
        const views = parseInt(localStorage.getItem(key) || '0');
        updateViewDisplay(i, views);
    }
}

// Система комментариев
function addComment() {
    const nameInput = document.getElementById('commentName');
    const textInput = document.getElementById('commentText');

    const name = nameInput.value.trim();
    const text = textInput.value.trim();

    if (!name || !text) {
        shakeElement(document.querySelector('.comment-form'));
        showNotification('Пожалуйста, заполните все поля!', 'error');
        return;
    }

    const comment = {
        name: name,
        text: text,
        date: new Date().toLocaleString('ru-RU')
    };

    // Сохраняем в localStorage
    let comments = JSON.parse(localStorage.getItem('comments') || '[]');
    comments.unshift(comment);
    localStorage.setItem('comments', JSON.stringify(comments));

    // Очищаем форму
    nameInput.value = '';
    textInput.value = '';

    // Обновляем список
    loadComments();

    // Показываем уведомление
    showNotification('Спасибо за отзыв! ❤️', 'success');
}

function loadComments() {
    const commentsList = document.getElementById('commentsList');
    const comments = JSON.parse(localStorage.getItem('comments') || '[]');

    if (comments.length === 0) {
        commentsList.innerHTML = '<p style="color: #666; text-align: center; padding: 2rem;">Пока нет отзывов. Будьте первым!</p>';
        return;
    }

    commentsList.innerHTML = comments.map(comment => `
        <div class="comment-item">
            <div class="comment-header">
                <span class="comment-author">${escapeHtml(comment.name)}</span>
                <span class="comment-date">${comment.date}</span>
            </div>
            <p class="comment-text">${escapeHtml(comment.text)}</p>
        </div>
    `).join('');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Функции шеринга в соцсети
function shareVK() {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent('Джей-Джей - Любительский сериал');
    window.open(`https://vk.com/share.php?url=${url}&title=${title}`, '_blank', 'width=600,height=400');
}

function shareTelegram() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('Смотрите сериал "Джей-Джей"!');
    window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank');
}

function shareWhatsApp() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('Смотрите сериал "Джей-Джей"! ' + window.location.href);
    window.open(`https://wa.me/?text=${text}`, '_blank');
}

function shareTwitter() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('Смотрите сериал "Джей-Джей"!');
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank', 'width=600,height=400');
}

// Добавляем эффект параллакса для обложки
document.addEventListener('mousemove', (e) => {
    const cover = document.querySelector('.cover');
    if (cover) {
        const x = (window.innerWidth - e.pageX * 2) / 100;
        const y = (window.innerHeight - e.pageY * 2) / 100;
        cover.style.transform = `translateX(${x}px) translateY(${y}px)`;
    }
});

// Анимация появления карточек серий
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, observerOptions);

// Применяем анимацию к карточкам
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.episode-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.5s ease';

        // Анимация появления
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Загружаем счетчики просмотров
    loadViewCounts();

    // Загружаем комментарии
    loadComments();

    // Создаем частицы
    createParticles();

    // Добавляем эффект волны к кнопкам
    addRippleEffect();

    // Инициализируем параллакс для карточек
    setTimeout(() => {
        initParallaxCards();
    }, 1000);

    // Добавляем прогресс бар для видео
    updateVideoProgress();

    // Эффект печатной машинки для заголовка
    const logo = document.querySelector('.logo');
    if (logo) {
        const originalText = logo.textContent;
        typeWriter(logo, originalText, 150);
    }

    // Добавляем эффект наведения на карточки серий
    document.querySelectorAll('.episode-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });

    // Показываем подсказку о горячих клавишах
    setTimeout(() => {
        showNotification('💡 Подсказка: нажмите Escape для закрытия плеера', 'info');
    }, 5000);
});

// Предупреждение о VPN
function showVPNWarning() {
    const warning = document.createElement('div');
    warning.className = 'vpn-warning';
    warning.innerHTML = `
        <div class="vpn-warning-content">
            <div class="vpn-icon">🔒</div>
            <h3>Важное уведомление</h3>
            <p>Для просмотра сериала может потребоваться VPN, так как видео размещены на YouTube.</p>
            <button class="vpn-btn" onclick="closeVPNWarning()">Понятно</button>
        </div>
    `;
    document.body.appendChild(warning);

    setTimeout(() => {
        warning.classList.add('show');
    }, 100);
}

function closeVPNWarning() {
    const warning = document.querySelector('.vpn-warning');
    if (warning) {
        warning.classList.remove('show');
        setTimeout(() => warning.remove(), 300);
    }
}
