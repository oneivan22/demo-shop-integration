# ДЭ React: интеграция клиента с REST API

Проект разделён на две папки:

- `client` - React-приложение на Vite.
- `server` - REST API на Express, Sequelize и PostgreSQL.

## Запуск сервера

```bash
cd server
npm install
```

Создать базу `de_store` в PostgreSQL, скопировать `.env.example` в `.env` и указать данные подключения.

```bash
npm run seed
npm run dev
```

Сервер работает на `http://localhost:4000`.

## Запуск клиента

```bash
cd client
npm install
npm run dev
```

Клиент работает на `http://localhost:5173`, адрес API задаётся в `client/.env`:

```text
VITE_API_URL=http://localhost:4000/api
```

## Тестовые логины

| Логин | Роль |
| --- | --- |
| `client1` | Клиент |
| `manager1` | Менеджер |
| `admin1` | Администратор |

Пароль не нужен.
