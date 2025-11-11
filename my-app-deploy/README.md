

## Используемые технологии

### Frontend
- React 18
- Axios для HTTP запросов
- Environment variables для конфигурации

### Backend
- Express.js
- CORS для кросс-доменных запросов
- Environment variables

## Платформы для деплоя

### Frontend: Vercel
- Автоматический деплой из GitHub
- Бесплатный хостинг
- Настройка redirects для SPA

### Backend: Railway
- Простой деплой Node.js приложений
- Автоматическое обновление при пуше в GitHub
- Бесплатный тариф

## Процесс деплоя

1. **Подготовка бэкенда**
   - Настройка production переменных окружения
   - Конфигурация CORS
   - Подготовка package.json скриптов

2. **Подготовка фронтенда**
   - Создание production build
   - Настройка environment variables
   - Конфигурация для деплоя

3. **Деплой**
   - Backend на Railway
   - Frontend на Vercel
   - Настройка доменов и CORS

## Скриншоты работающего приложения

<img width="1262" height="235" alt="Снимок экрана 2025-11-11 084523" src="https://github.com/user-attachments/assets/b8320949-9c64-452f-b518-db779bec8112" />


## Проблемы и их решение

### Проблема: CORS ошибки
*Решение:* Настройка правильного CORS origin в бэкенде


