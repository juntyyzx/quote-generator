# Quote Machine

Генератор случайных цитат на HTML, CSS и JavaScript. Цитаты загружаются из открытого API.

## Возможности

- Случайная цитата и автор при открытии страницы
- Кнопка-кубик загружает новую цитату
- Кнопка Twitter открывает окно с готовым текстом цитаты
- Адаптивная вёрстка: десктопная и мобильная версии

## Технологии

- HTML5
- CSS3 (Flexbox, media queries)
- JavaScript (`fetch`, `async/await`, работа с DOM)
- API: [DummyJSON Quotes](https://dummyjson.com/docs/quotes)

## Запуск

1. Скачайте или клонируйте репозиторий:
   ```bash
   git clone https://github.com/juntyyzx/quote-generator.git
   ```
2. Откройте файл `index.html` в браузере. Для загрузки цитат и шрифта нужен интернет.

## Структура проекта

```
quote-generator/
├── index.html   — разметка страницы
├── style.css    — стили и адаптив
├── script.js    — запрос к API и логика кнопок
├── bg.jpg       — фоновое изображение
└── favicon.ico  — иконка вкладки
```

## Как это работает

1. JS находит на странице элементы цитаты, автора и кнопок.
2. `fetch` отправляет запрос в API, и `await` ждёт ответ.
3. Ответ превращается в объект командой `.json()`.
4. Текст цитаты и автора подставляется в карточку через `textContent`.

## Дизайн

Макет: Quote Machine Generator (Figma Community).
