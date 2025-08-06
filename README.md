# i18n Layout Template

Базовый шаблон для создания многоязычных веб-приложений с поддержкой тем и адаптивного дизайна.

## 🎯 Назначение

Этот шаблон предоставляет готовую архитектуру для создания веб-приложений с:

- **Интернационализацией (i18n)** - поддержка множественных языков
- **Системой тем** - переключение между светлой и темной темами
- **Адаптивным дизайном** - корректное отображение на всех устройствах
- **Glass morphism** - современный визуальный стиль
- **Модульной архитектурой** - легко расширяемая структура

## 📁 Структура проекта

```
i18n-layout-template/
├── src/
│   ├── assets/               # Шрифты, иконки, изображения
│   ├── i18n/                 # JSON-файлы переводов
│   │   ├── en.json          # Английский
│   │   ├── es.json          # Испанский
│   │   └── ru.json          # Русский
│   ├── script/
│   │   ├── core/            # Повторно используемая логика
│   │   │   ├── i18n.js      # Управление переводами
│   │   │   ├── theme.js     # Переключение тем
│   │   │   ├── responsive.js # Адаптивность
│   │   │   ├── simple-init.js # Базовая инициализация
│   │   │   └── utils.js     # Общие утилиты
│   │   └── template/        # Уникальная логика шаблона
│   │       └── main.js      # Основной скрипт
│   └── style/
│       ├── base/            # Базовые стили
│       │   ├── variables.css # CSS переменные
│       │   ├── reset.css    # Сброс стилей
│       │   ├── base.css     # Основные стили (BEM)
│       │   ├── responsive.css # Адаптивные стили
│       │   └── utilities.css # Утилитарные классы
│       ├── components/      # UI-компоненты
│       │   ├── header.css   # Шапка сайта
│       │   └── footer.css   # Подвал сайта
│       └── themes/          # Темы оформления
│           ├── theme-dark-glass.css
│           └── pastel-breeze.css
├── index.html               # Главная страница
└── README.md               # Этот файл
```

## 🚀 Быстрый старт

### 1. Клонирование

```bash
git clone <repository-url>
cd i18n-layout-template
```

### 2. Запуск

Откройте `index.html` в браузере или используйте локальный сервер:

```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .

# PHP
php -S localhost:8000
```

### 3. Настройка

- Измените переводы в файлах `src/i18n/*.json`
- Настройте темы в `src/style/themes/`
- Добавьте свои компоненты в `src/style/components/`

## 🎨 Особенности

### BEM-нейминг CSS

Все CSS классы используют методологию BEM:

```css
.card {
} /* Блок */
.card__title {
} /* Элемент */
.card--featured {
} /* Модификатор */
```

### Утилитарные классы

Готовые CSS-утилиты для быстрой разработки:

```css
.u-flex-center {
} /* Центрирование */
.u-text-primary {
} /* Цвет текста */
.u-shadow {
} /* Тень */
.u-glass {
} /* Glass эффект */
```

### JavaScript утилиты

Общие функции для повторного использования:

```javascript
// Работа с DOM
DomUtils.createElement('div', { className: 'card' });

// Работа с текстом
TextUtils.countCharacters(text);
TextUtils.countWords(text);

// Работа с localStorage
StorageUtils.saveData('key', data);
```

## 🌐 Интернационализация

### Добавление нового языка

1. Создайте файл `src/i18n/xx.json`:

```json
{
  "page_title": "Заголовок страницы",
  "welcome_message": "Добро пожаловать"
}
```

2. Добавьте язык в `src/script/core/i18n.js`:

```javascript
this.supportedLanguages = ['en', 'es', 'ru', 'xx'];
```

3. Добавьте опцию в HTML:

```html
<option value="xx">Название языка</option>
```

### Использование переводов

В HTML:

```html
<h1 data-i18n="welcome_title">Welcome</h1>
<p data-i18n="welcome_description">Description</p>
```

В JavaScript:

```javascript
const translation = i18nManager.getTranslation('welcome_title');
```

## 🎨 Система тем

### Доступные темы

- **Light** - светлая тема (по умолчанию)
- **Dark** - темная тема
- **System** - автоматическое переключение по системным настройкам

### Добавление новой темы

1. Создайте файл `src/style/themes/new-theme.css`
2. Определите CSS переменные:

```css
[data-theme='new-theme'] {
  --primary-color: #your-color;
  --bg-primary: #your-bg;
  /* ... */
}
```

3. Добавьте тему в `src/script/core/theme.js`:

```javascript
this.availableThemes = ['light', 'dark', 'system', 'new-theme'];
```

## 📱 Адаптивность

### Брейкпоинты

- **375px** - мобильные (iPhone 6-8)
- **414px** - большие мобильные (iPhone X-16)
- **768px** - планшеты (iPad mini)
- **1024px** - десктоп

### Утилитарные классы для адаптивности

```css
.u-md\:hidden {
} /* Скрыть на планшетах */
.u-sm\:flex-column {
} /* Колонка на мобильных */
```

## 🔧 Настройка для дочерних проектов

### Импорт базовой логики

В дочернем проекте создайте файл `src/script/core/base-imports.js`:

```javascript
// Импорт базовых скриптов
import '../../../../i18n-layout-template/src/script/core/utils.js';
import '../../../../i18n-layout-template/src/script/core/i18n.js';
import '../../../../i18n-layout-template/src/script/core/theme.js';
// ... другие импорты
```

### Импорт базовых стилей

Создайте файл `src/style/core/base-imports.css`:

```css
@import url('../../../../i18n-layout-template/src/style/base/variables.css');
@import url('../../../../i18n-layout-template/src/style/base/base.css');
/* ... другие импорты */
```

## 📋 Контрольный список

### Базовая настройка

- [ ] Открыть `index.html` в браузере
- [ ] Проверить переключение языков
- [ ] Проверить переключение тем
- [ ] Проверить адаптивность

### Для разработчиков

- [ ] Изучить структуру файлов
- [ ] Понять BEM-нейминг
- [ ] Изучить утилитарные классы
- [ ] Познакомиться с JavaScript утилитами

### Для интеграции

- [ ] Скопировать нужные файлы в свой проект
- [ ] Настроить импорты
- [ ] Адаптировать под свои нужды
- [ ] Протестировать функциональность

## 🤝 Вклад в проект

1. Форкните репозиторий
2. Создайте ветку для новой функции
3. Внесите изменения
4. Создайте Pull Request

## 📄 Лицензия

MIT License - см. файл LICENSE для деталей.

## 🆘 Поддержка

Если у вас есть вопросы или проблемы:

1. Проверьте раздел "Контрольный список"
2. Изучите структуру файлов
3. Создайте Issue в репозитории

---

**Создано с ❤️ для упрощения разработки многоязычных веб-приложений**

## EN

# i18n Layout Template

A reusable, embeddable HTML/CSS/JS layout template with internationalization (i18n), theming, and responsive design capabilities. This template provides a solid foundation for web projects that need multi-language support and modern UI features.

## ✨ Features

### 🌍 Internationalization (i18n)

- **Three supported languages**: English, Spanish, Russian
- **Automatic language detection**: Detects user's browser language on first load
- **Manual language switching**: Dropdown selector to override language
- **Persistent preferences**: Language choice saved in localStorage
- **JSON-based translations**: All translations stored in `src/i18n/` directory
- **Fallback system**: Works even if JSON files fail to load

### 🌓 Theme System

- **Pastel Breeze Light Theme**: Soft, airy design with pastel colors and gentle gradients
- **Dark Glass Theme**: Enhanced dark theme with glassmorphism effects, neon accents, and atmospheric design
- **System preference detection**: Automatically detects user's system theme preference
- **Manual theme toggle**: Button to switch between themes
- **Persistent theme**: Theme choice saved in localStorage
- **Smooth transitions**: CSS transitions for theme switching
- **Glass morphism effects**: Translucent backgrounds with backdrop blur

### 📱 Responsive Design

- **Mobile-first approach**: Optimized for all screen sizes
- **Specific breakpoints**:
  - Mobile Small: iPhone 6-8 (375px)
  - Mobile Large: iPhone X-16 (414px)
  - Tablet: iPad mini (768px)
  - Desktop: 1024px and above
- **Touch-friendly**: Optimized for touch devices
- **Accessibility**: WCAG compliant with keyboard navigation

### 🎨 Modern Design

- **Glass morphism effects**: Translucent backgrounds with backdrop blur
- **CSS custom properties**: Easy theming and customization
- **Semantic HTML5**: Proper structure with header, main, footer
- **Clean typography**: System font stack for optimal performance

## 📁 Project Structure

```
i18n-layout-template/
├── index.html                          # Main template file
├── README.md                           # This documentation
├── src/
│   ├── style/
│   │   └── template/
│   │       ├── variables.css           # CSS custom properties
│   │       ├── reset.css               # CSS reset and normalize
│   │       ├── base.css                # Base styles and utilities
│   │       ├── header.css              # Header component styles
│   │       ├── footer.css              # Footer component styles
│   │       ├── responsive.css          # Responsive design rules
│   │       ├── pastel-breeze.css       # Pastel Breeze theme styles
│   │       └── theme-dark-glass.css    # Dark Glass theme styles
│   ├── script/
│   │   └── template/
│   │       ├── i18n.js                 # Internationalization system
│   │       ├── theme.js                # Theme management
│   │       ├── responsive.js           # Responsive utilities
│   │       └── main.js                 # Main application logic
│   ├── i18n/
│   │   ├── en.json                     # English translations
│   │   ├── es.json                     # Spanish translations
│   │   └── ru.json                     # Russian translations
│   └── img/                            # Images directory
```

## 🎨 Color Palette

### Pastel Breeze Light Theme

- **Primary**: `#4A90E2` - Soft blue
- **Secondary**: `#8E8E93` - Neutral gray
- **Accent**: `#64D2FF` - Bright blue accent
- **Background**: `#FBFBFB` - Almost white
- **Text**: `#333333` - Soft black
- **Borders**: `#E0E0E0` - Light gray
- **Gradients**: Soft blue-to-peach gradients

### Dark Glass Theme

- **Primary**: `#8AB4F8` - Soft blue neon
- **Secondary**: `#A48AFF` - Soft purple neon
- **Accent**: `#64D2FF` - Bright cyan accent
- **Background**: `#0e0e10` - Deep dark background
- **Text**: `#EDEDED` - Soft white
- **Borders**: `rgba(255, 255, 255, 0.15)` - Subtle white borders
- **Glass Effects**: `rgba(255, 255, 255, 0.05)` - Very subtle white
- **Glow Effects**: Blue and purple neon glows
- **Gradients**: Multi-layered radial gradients for depth

#### Dark Glass Theme Features

- **Enhanced Glassmorphism**: Advanced backdrop blur effects (14px) with subtle transparency
- **Neon Accent Colors**: Soft blue, purple, and cyan neon accents for interactive elements
- **Multi-layered Backgrounds**: Complex radial gradients creating atmospheric depth
- **Glow Effects**: Subtle inner and outer shadows with colored glows
- **Atmospheric Design**: Elegant, futuristic appearance with smooth transitions
- **Enhanced Interactivity**: Hover effects with brightness increase and glow expansion
- **Cross-browser Support**: Fallback styles for browsers without backdrop-filter support

## 🚀 Quick Start

### Option 1: Direct Use

1. Download or clone this repository
2. Open `index.html` in a web browser
3. The template will automatically detect your language and theme preferences

### Option 2: Integration into Existing Project

1. Copy the `src/` directory to your project
2. Include the CSS files in your HTML:

```html
<link rel="stylesheet" href="src/style/base/variables.css" />
<link rel="stylesheet" href="src/style/base/reset.css" />
<link rel="stylesheet" href="src/style/base/base.css" />
<link rel="stylesheet" href="src/style/components/header.css" />
<link rel="stylesheet" href="src/style/components/footer.css" />
<link rel="stylesheet" href="src/style/base/responsive.css" />
<link rel="stylesheet" href="src/style/themes/pastel-breeze.css" />
<link rel="stylesheet" href="src/style/themes/theme-dark-glass.css" />
```

3. Include the JavaScript files:

```html
<script src="src/script/core/i18n.js"></script>
<script src="src/script/core/theme.js"></script>
<script src="src/script/core/responsive.js"></script>
<script src="src/script/template/main.js"></script>
```

4. Copy the HTML structure from `index.html` and customize as needed

## 🛠️ Customization

### Adding New Languages

1. Create a new JSON file in `src/i18n/` (e.g., `fr.json`)
2. Add all translation keys with French translations
3. Update the supported languages in `src/script/core/i18n.js`:

```javascript
this.supportedLanguages = ['en', 'es', 'ru', 'fr'];
```

4. Add the language option to the HTML select:

```html
<option value="fr">Français</option>
```

### Customizing Themes

Edit CSS custom properties in `src/style/base/variables.css`:

```css
:root {
  --primary-color: #your-color;
  --glass-bg: rgba(255, 255, 255, 0.25);
  /* ... other variables */
}
```

### Modifying Content

Replace the demo content in `index.html` with your own:

- Update the logo/site title
- Replace the main content section
- Customize footer information
- Add your own navigation items

### Responsive Breakpoints

Modify breakpoints in `src/script/core/responsive.js`:

```javascript
this.breakpoints = {
  'mobile-small': 375,
  'mobile-large': 414,
  tablet: 768,
  desktop: 1024,
  // Add your custom breakpoints
};
```

## 🎯 Usage Examples

### Accessing the Template API

```javascript
// Wait for template to initialize
document.addEventListener('templateInitialized', e => {
  const template = e.detail;

  // Change language
  template.i18nManager.setLanguage('es');

  // TogT
  template.themeManager.toggleTheme();

  // Get current breakpoint
  console.log(template.responsiveManager.getCurrentBreakpoint());
});

// Or use the global instance
window.layoutTemplate.setLanguage('ru');
window.layoutTemplate.setTheme('dark');
```

### Listening to Events

```javascript
// Language changes
document.addEventListener('languageChanged', e => {
  console.log('Language changed to:', e.detail.language);
});

// Theme changes
document.addEventListener('themeChanged', e => {
  console.log('Theme changed to:', e.detail.theme);
});

// Breakpoint changes
document.addEventListener('breakpointChanged', e => {
  console.log('Breakpoint changed to:', e.detail.breakpoint);
});
```

## 🌐 Browser Compatibility

- **Modern browsers**: Chrome 60+, Firefox 55+, Safari 12+, Edge 79+
- **CSS Features**: CSS Grid, Custom Properties, Backdrop Filter
- **JavaScript Features**: ES6+, Fetch API, localStorage
- **Accessibility**: WCAG 2.1 AA compliant

## 📱 Mobile Support

- **Touch-optimized**: 44px minimum touch targets
- **Responsive images**: Automatic scaling
- **Viewport meta tag**: Proper mobile rendering
- **Orientation support**: Handles device rotation
- **Performance**: Optimized for mobile networks

## ♿ Accessibility Features

- **Semantic HTML**: Proper heading hierarchy and landmarks
- **Keyboard navigation**: Full keyboard support with visible focus
- **Screen reader support**: ARIA labels and descriptions
- **High contrast mode**: Respects user preferences
- **Reduced motion**: Respects prefers-reduced-motion
- **Color contrast**: WCAG AA compliant color ratios

## 🔧 Development

### Local Development

1. Clone the repository
2. Open `index.html` in a web browser
3. Make changes to CSS/JS files
4. Refresh browser to see changes

### Building for Production

The template is ready for production as-is. For optimization:

1. Minify CSS and JavaScript files
2. Optimize images
3. Enable gzip compression on your server
4. Set appropriate cache headers

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues, feature requests, or pull requests.

## 📞 Support

- **Email**: admin@d9911.org
- **Issues**: Create an issue on the project repository
- **Documentation**: This README and inline code comments

## 🔄 Version History

- **v1.0.0**: Initial release with i18n, theming, and responsive design

---

**Built with ❤️ by Kilo Code**
