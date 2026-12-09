# Библиотека блоков (Blocks Library)

Используйте эти блоки для быстрого создания новых страниц решений. Все блоки находятся в `src/components/blocks/` (кроме формы обратной связи).

Для просмотра всех блоков на одной странице перейдите на [UI Kit Showcase](/ui-kit).

---

## 1. Hero Section
**Файл**: `src/components/blocks/Hero.astro`  
**Описание**: Главный баннер страницы с фоновым изображением, заголовком и кнопкой.

**Параметры (Props):**
- `title` (string): Заголовок (поддерживает HTML, например `<br />`).
- `subtitle` (string): Подзаголовок.
- `backgroundImage` (string): Путь к картинке (например, `/images/hero.png`).
- `ctaText` (string, default: "Подключитьcя"): Текст кнопки.
- `ctaLink` (string, default: "#contact"): Ссылка кнопки.

---

## 2. Features Grid
**Файл**: `src/components/blocks/FeaturesGrid.astro`  
**Описание**: Сетка из 3-х карточек с иконками и описанием преимуществ.

**Параметры (Props):**
- `title` (string): Заголовок секции.
- `features` (array): Массив объектов `{ title, description, icon }`.
  - Доступные иконки (`icon`): `map`, `users`, `shield`.

---

## 3. Stats Counter
**Файл**: `src/components/blocks/Stats.astro`  
**Описание**: Блок с ключевыми показателями и цифрами.

**Параметры (Props):**
- `title` (string): Заголовок блока.
- `subtitle` (string): Подзаголовок.
- `stats` (array): Массив объектов `{ label, value, icon }`.
  - Доступные иконки (`icon`): `users`, `truck`, `globe`.

---

## 4. Green CTA Banner
**Файл**: `src/components/blocks/CTABanner.astro`  
**Описание**: Акцентный зеленый баннер для призыва к действию.

**Параметры (Props):**
- `text` (string): Текст баннера (поддерживает HTML).
- `buttonText` (string): Текст кнопки.
- `buttonLink` (string): Ссылка.

---

## 5. FAQ Section
**Файл**: `src/components/blocks/FAQ.astro`  
**Описание**: Аккордеон с часто задаваемыми вопросами.

**Параметры (Props):**
- `title` (string): Заголовок секции (например, "Часто задаваемые вопросы").
- `items` (array): Массив объектов `{ question, answer }`.

---

## 6. Solution Comparison
**Файл**: `src/components/blocks/SolutionComparison.astro`  
**Описание**: Блок сравнения двух решений (например, Трекер vs Приложение).

**Параметры (Props):**
- `title` (string): Общий заголовок секции.
- `options` (array): Массив из 2-х объектов `{ title, description, pointsTitle, points, buttonText, buttonLink, isPrimary }`.

---

## 7. Choose Solution
**Файл**: `src/components/blocks/ChooseSolution.astro`  
**Описание**: Блок выбора между двумя решениями (Трекер vs Мобильное приложение) с нумерованными списками.

**Параметры (Props):**
- `title` (string): Общий заголовок секции.
- `options` (array): Массив из 2-х объектов `{ title, description, benefitsTitle, benefits, buttonText, buttonLink, primary }`.

---

## 8. Icon Features (3 or 4 Ideas)
**Файл**: `src/components/blocks/IconFeatures.astro`  
**Описание**: Секция с большими круглыми зелеными иконками. Автоматически переключается между 3 и 4 колонками.

**Параметры (Props):**
- `title` (string): Заголовок секции.
- `subtitle` (string, optional): Подзаголовок.
- `features` (array): Массив объектов `{ title, description, icon }`.
  - Доступные иконки (`icon`): `truck`, `shield`, `path`, `analytics`, `reports`, `filters`, `integration`.

---

## 9. Feature Combo
**Файл**: `src/components/blocks/FeatureCombo.astro`  
**Описание**: Секции "текст + картинка" в шахматном порядке. Поддерживает буллиты и инверсию сторон.

**Параметры (Props):**
- `items` (array): Массив объектов:
  - `title` (string): Заголовок.
  - `description` (string): Текст (поддерживает HTML).
  - `image` (string): Путь к картинке.
  - `imageAlt` (string): Alt текст.
  - `points` (array, optional): Список буллитов.
  - `reverse` (boolean, optional): Если `true`, картинка будет слева.

---

## 10. Tabbed Features (3 Layer)
**Файл**: `src/components/blocks/TabbedFeatures.astro`  
**Описание**: Интерактивные вкладки для переключения между описаниями функций с изображениями.

**Параметры (Props):**
- `mainTitle` (string): Общий заголовок.
- `tabs` (array): Массив объектов:
  - `id` (string): Уникальный ID.
  - `label` (string): Текст на вкладке.
  - `title` (string): Заголовок внутри вкладки.
  - `description` (string): Описание.
  - `image` (string): Картинка.
  - `imageAlt` (string): Alt текст.

---

## 11. Feature Icons (8 Ideas)
**Файл**: `src/components/blocks/FeatureIcons.astro`  
**Описание**: Простая сетка из иконок и подписей (без описаний).

**Параметры (Props):**
- `title` (string, optional): Заголовок секции.
- `features` (array): Массив `{ label, icon }`.
  - Доступные иконки: `history`, `fuel`, `map`, `sensors`, `driver`, `tasks`, `safety`, `maintenance`.

---

## 12. Product Cards (4 Trackers)
**Файл**: `src/components/blocks/ProductCards.astro`  
**Описание**: Сетка из 4-х карточек товаров со спецификациями и ценами.

**Параметры (Props):**
- `products` (array): Массив объектов `Product`.

---

## 13. Smart Equipment Tabs
**Файл**: `src/components/blocks/SmartEquipmentTabs.astro`  
**Описание**: Вкладки с выбором оборудования. Текст слева, несколько изображений справа.

**Параметры (Props):**
- `title` (string): Заголовок.
- `subtitle` (string, optional): Подзаголовок (HTML).
- `tabs` (array): Массив вкладок с `images`.

---

## 14. Recent Posts
**Файл**: `src/components/blocks/RecentPosts.astro`  
**Описание**: Сетка последних новостей или постов из блога.

**Параметры (Props):**
- `title` (string): Заголовок (например, "Недавние посты").
- `posts` (array): Массив объектов `{ title, date, image, link }`.
- `blogLink` (string, default: "/blog"): Ссылка на весь блог.

---

## 6. Feedback Form
**Файл**: `src/components/ContactForm.astro`  
**Описание**: Двухколоночный блок с контактами и формой заявки. 

**Использование**: Не требует пропсов, просто вставьте компонент.

---

## Пример использования в коде:

```astro
---
import Hero from '../components/blocks/Hero.astro';
import FeaturesGrid from '../components/blocks/FeaturesGrid.astro';
import ContactForm from '../components/ContactForm.astro';

const myFeatures = [
  { title: "Тест", description: "Описание", icon: "map" },
  // ...
];
---

<Hero 
  title="Мой заголовок" 
  subtitle="Описание" 
  backgroundImage="/images/bg.png" 
/>

<FeaturesGrid title="Наши преимущества" features={myFeatures} />

<ContactForm />
```
