# Магазин обуви

В папке `client` лежит сайт на React, в папке `server` сервер на Express и PostgreSQL.

## Как запустить

1. Запустить PostgreSQL и создать базу `de_store`.
2. В папке `server` скопировать `.env.example` в `.env` и вписать свои данные подключения.
3. Установить зависимости и запустить сервер:

```bash
cd server
npm install
npm run seed
npm run dev
```

4. В другой папке запустить клиент:

```bash
cd client
npm install
npm run dev
```

Сайт откроется на `http://localhost:5173`, сервер работает на `http://localhost:4000`.

Адрес API указан в `client/.env`:

```text
VITE_API_URL=http://localhost:4000/api
```

## Логины

| Логин | Роль |
| --- | --- |
| `client1` | Клиент |
| `manager1` | Менеджер |
| `admin1` | Администратор |

Пароль не нужен.

## Скриншоты

В папке `screenshots` лежат 3 скриншота: каталог с запросом `/api/products`, экран заказов и ошибка входа.
