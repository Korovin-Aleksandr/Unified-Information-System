# Unified Information System — Единая информационная система

## Стек

- **React 19** + **TypeScript 6**
- **Vite 8** — сборка и dev-сервер
- **MobX-State-Tree** — управление состоянием
- **CSS Modules** — стилизация

## Структура проекта

```
src/
├── app/                        # Точка входа, провайдер стора
│   ├── App.tsx
│   ├── StoreContext.tsx
│   └── index.css
├── pages/
│   └── waterMeters/            # Страница счётчиков воды
│       ├── model/              # MobX-State-Tree стор (Meter, Area), типы
│       └── ui/                 # Компоненты страницы
│           ├── water-meters-page/
│           ├── counters-table/
│           ├── counter-row/
│           └── counter-type-cell/
└── shared/
    ├── api/                    # REST-клиент
    ├── lib/                    # Утилиты (formatDate, getPageNumbers)
    └── ui/                     # Pagination, иконки
```

## Запуск

```bash
npm install
npm run dev
```

## API

Приложение работает с REST API (`/api/v4/test/`):

- `GET /meters/` — список счётчиков (пагинация через `limit` и `offset`)
- `GET /areas/?id__in=...` — информация о помещениях (адрес, номер квартиры)
- `DELETE /meters/:id/` — удаление счётчика
