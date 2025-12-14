# Landing One — премиальный лендинг с админкой

Стек: Next.js (App Router), TypeScript, Tailwind v4, Framer Motion.

## Запуск
```bash
npm install
npm run dev
# прод: npm run build && npm start
```
Открыть http://localhost:3000

## Что есть на сайте
- Hero с по-буквенной анимацией текста.
- Блоки преимуществ, функционала, галерея с фильтрами по категориям.
- Статистика (анимированные счётчики), спец‑оффер с таймером, отзывы (слайдер).
- Кастомный курсор (отключён на мобилках), плавные появления секций на скролле.
- Кнопки с лёгким hover/scale, стеклянные панели (glassmorphism), smooth-scroll и кнопка “Наверх”.
- SEO: title/description/keywords, OG, schema.org Product + breadcrumbs.

## Админ-панель
- Адрес: `/admin`.
- Можно править: Hero (заголовок/подзаголовок/CTA/картинка), stats (label/value/suffix), спец‑оффер (title/description/deadline), отзывы (имя/роль/текст/аватар), преимущества, функционал, галерею (путь + категория), контакты (заголовок/описание/email).
- Сохранение: по кнопке “Сохранить” отправляется POST на `/api/update`, данные пишутся в `data/site.json`.
- Загрузка текущих данных идёт GET `/api/update`.

## Кнопки и взаимодействия
- CTA/кнопки: лёгкий scale и тень на hover/press, без «улетания».
- Таймер: фиксированная ширина, моноширинные цифры, не дёргается при смене времени.
- Фильтры галереи: категории из `data.site.json.gallery[*].category`.

## Темы
- Работает только тёмная тема (светлая отключена).

## Оптимизации
- Lazy-load изображений в галерее и в списках.
- Анимации упрощаются на мобильных (отключён курсор, снижены blur-эффекты).

## Структура данных (`data/site.json`)
- `hero`, `stats[]`, `offer`, `testimonials[]`, `benefits[]`, `features[]`, `gallery[]` (src, category), `contact`.

## Сервисы / API
- `/api/update` — GET/POST JSON в `data/site.json`.

## Билд
```bash
npm run build
npm start
```
