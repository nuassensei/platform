# BI Education Demo Platform

Учебный full-stack pet-project под стажировку в EdTech: небольшой MVP образовательной платформы для школьников.

## Что внутри

- `frontend/` — React + Vite интерфейс личного кабинета ученика
- `backend/` — Django API с курсами, уроками, заданиями и формой регистрации
- адаптивная верстка для мобильных устройств
- чистая структура проекта, понятная для доработки

## Функции

- просмотр курсов и прогресса
- список ближайших уроков
- блок с заданиями
- форма регистрации ученика
- JSON API для frontend/backend интеграции

## Стек

- React
- Vite
- Python
- Django
- SQLite
- CSS

## Быстрый старт

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Сервер поднимется на `http://127.0.0.1:8000/`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Клиент поднимется на `http://127.0.0.1:5173/`

## API

- `GET /api/overview/`
- `POST /api/applications/`

## Почему этот проект подходит под вакансию

Проект показывает навыки, которые прямо совпадают с вакансией:

- доработка frontend на React
- работа с backend на Django
- понимание API и связки frontend/backend
- внимание к интерфейсам и мобильной адаптивности
- работа с учебными сущностями: кабинет, уроки, задания, регистрация

## Что можно улучшить дальше

- добавить авторизацию
- вынести API на Django REST Framework
- подключить PostgreSQL
- написать тесты
- добавить роли ученик / преподаватель / админ
