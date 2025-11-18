# 🎨 AI Агент Платформа

Полноценная веб-платформа для управления AI-агентами с традиционным татарским стилем дизайна.

## ✨ Основные возможности

- 🤖 **Множественные AI-агенты** - Создание и управление несколькими агентами с индивидуальными настройками
- 📚 **База знаний** - Загрузка PDF, TXT, DOCX документов для создания embeddings
- 💬 **Интеллектуальный чат** - RAG (Retrieval-Augmented Generation) для точных ответов
- 🧠 **Выбор LLM** - Поддержка OpenAI, Anthropic, Llama и других моделей
- 📥 **Экспорт результатов** - Экспорт истории чата в PDF, TXT, JSON форматах
- 🎨 **Татарский стиль** - Уникальный дизайн с традиционными орнаментами и узорами
- 🔄 **Background Worker** - Автоматическая обработка embeddings в фоновом режиме
- 📊 **Swagger API** - Полная документация API

## 🏗️ Архитектура

### Backend (.NET 8)
- **ASP.NET Core Web API** - REST API с Swagger документацией
- **PostgreSQL + pgvector** - База данных с поддержкой векторного поиска
- **Entity Framework Core** - ORM для работы с БД
- **Background Services** - Фоновая обработка embeddings
- **LLM Integration** - Интеграция с OpenAI, Anthropic, Llama

### Frontend (Next.js 14)
- **Next.js 14 + TypeScript** - Современный React фреймворк
- **TailwindCSS** - Utility-first CSS фреймворк
- **Традиционный татарский дизайн** - Уникальные SVG орнаменты и анимации
- **Responsive Design** - Адаптивная вёрстка для всех устройств

### Infrastructure
- **Docker + Docker Compose** - Контейнеризация всех сервисов
- **Nginx** - Reverse proxy для frontend и backend
- **pgvector** - Векторное расширение для PostgreSQL

## 📋 Требования

- Docker и Docker Compose
- .NET 8 SDK (для локальной разработки)
- Node.js 20+ (для локальной разработки)
- PostgreSQL 16 с pgvector (автоматически через Docker)

## 🚀 Быстрый старт

### 1. Клонирование репозитория

```bash
git clone <repository-url>
cd ai-agent-platform
```

### 2. Настройка переменных окружения

Создайте файл `.env` в корне проекта:

```bash
cp .env.example .env
```

Отредактируйте `.env` и добавьте ваши API ключи:

```env
OPENAI_API_KEY=your_openai_api_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

### 3. Запуск с Docker Compose

```bash
docker-compose up -d
```

Это запустит все сервисы:
- PostgreSQL с pgvector на порту 5432
- Backend API на порту 5000
- Frontend на порту 3000
- Nginx на порту 80

### 4. Применение миграций базы данных

После первого запуска необходимо создать таблицы в базе данных:

```bash
cd backend/AIAgentPlatform.API
export PATH="$PATH:$HOME/.dotnet"
dotnet ef migrations add InitialCreate
dotnet ef database update
```

### 5. Доступ к приложению

- **Веб-приложение**: http://localhost или http://localhost:3000
- **Backend API**: http://localhost:5000
- **Swagger UI**: http://localhost:5000/swagger

## 🛠️ Локальная разработка

### Backend

```bash
cd backend/AIAgentPlatform.API

# Установка зависимостей (автоматически при build)
dotnet restore

# Запуск в режиме разработки
dotnet run
```

Backend будет доступен на http://localhost:5000

### Frontend

```bash
cd frontend

# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev
```

Frontend будет доступен на http://localhost:3000

## 📚 API Endpoints

### Agents
- `GET /api/agents` - Получить список всех агентов
- `GET /api/agents/{id}` - Получить агента по ID
- `POST /api/agents` - Создать нового агента
- `PUT /api/agents/{id}` - Обновить агента
- `DELETE /api/agents/{id}` - Удалить агента

### Chat
- `POST /api/chat/query` - Отправить запрос агенту
- `GET /api/chat/history/{agentId}` - Получить историю чата

### Knowledge Base
- `POST /api/agents/{agentId}/knowledge/upload` - Загрузить документ
- `GET /api/agents/{agentId}/knowledge` - Получить список документов
- `DELETE /api/agents/{agentId}/knowledge/{docId}` - Удалить документ

### Export
- `POST /api/export` - Экспортировать историю чата
- `GET /api/export/history` - Получить историю экспорта

### LLM
- `GET /api/llm/list` - Получить список доступных LLM

## 🎨 Дизайн

Платформа использует традиционный татарский стиль с:
- Геометрическими орнаментами в бирюзово-золотых тонах
- Декоративными рамками и линиями
- Фоновыми узорами (SVG)
- Плавными переходами и мягким свечением элементов
- Каллиграфическими акцентами
- Анимациями параллакса и hover-эффектами

### Цветовая палитра
- **Основной**: Teal (бирюзовый) - #0d9488
- **Акцент**: Amber (янтарный) - #f59e0b
- **Фон**: Градиенты от amber-50 до teal-50
- **Текст**: Teal-800 для заголовков, Gray-700 для основного текста

## 🔧 Конфигурация

### Backend (appsettings.json)

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=aiagentplatform;Username=postgres;Password=postgres"
  },
  "OpenAI": {
    "ApiKey": "your_openai_api_key"
  },
  "Anthropic": {
    "ApiKey": "your_anthropic_api_key"
  }
}
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 📦 Структура проекта

```
ai-agent-platform/
├── backend/
│   └── AIAgentPlatform.API/
│       ├── Controllers/          # API контроллеры
│       ├── Services/             # Бизнес-логика
│       ├── Models/               # Модели данных
│       ├── Data/                 # DbContext и конфигурация БД
│       ├── DTOs/                 # Data Transfer Objects
│       ├── BackgroundServices/   # Фоновые сервисы
│       └── Dockerfile
├── frontend/
│   ├── app/                      # Next.js App Router
│   │   ├── agents/              # Страница управления агентами
│   │   ├── chat/                # Страница чата
│   │   ├── llm/                 # Страница выбора LLM
│   │   └── export/              # Страница экспорта
│   ├── components/              # React компоненты
│   ├── lib/                     # Утилиты и API клиент
│   └── Dockerfile
├── docker/
│   └── nginx.conf               # Конфигурация Nginx
├── docker-compose.yml           # Docker Compose конфигурация
└── README.md
```

## 🧪 Тестирование

### Backend

```bash
cd backend/AIAgentPlatform.API
dotnet test
```

### Frontend

```bash
cd frontend
npm run test
```

## 🐛 Отладка

### Просмотр логов Docker

```bash
# Все сервисы
docker-compose logs -f

# Конкретный сервис
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
```

### Проверка состояния сервисов

```bash
docker-compose ps
```

### Перезапуск сервисов

```bash
docker-compose restart backend
docker-compose restart frontend
```

## 📝 Примеры использования

### Создание агента

```bash
curl -X POST http://localhost:5000/api/agents \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Помощник по программированию",
    "description": "AI-агент для помощи в программировании",
    "competence": "Python, JavaScript, C#",
    "selectedLLM": "openai",
    "settings": "{}"
  }'
```

### Загрузка документа

```bash
curl -X POST http://localhost:5000/api/agents/{agentId}/knowledge/upload \
  -F "file=@document.pdf"
```

### Отправка запроса агенту

```bash
curl -X POST http://localhost:5000/api/chat/query \
  -H "Content-Type: application/json" \
  -d '{
    "agentId": "agent-id-here",
    "message": "Как работает async/await в JavaScript?"
  }'
```

## 🔐 Безопасность

- API ключи хранятся в переменных окружения
- CORS настроен для разработки (требуется настройка для production)
- Рекомендуется использовать HTTPS в production
- Регулярно обновляйте зависимости

## 🚀 Деплой в Production

### Рекомендации

1. Используйте HTTPS (настройте SSL сертификаты в Nginx)
2. Настройте CORS для конкретных доменов
3. Используйте секреты для API ключей (Docker Secrets, Kubernetes Secrets)
4. Настройте резервное копирование PostgreSQL
5. Мониторинг и логирование (Prometheus, Grafana, ELK Stack)
6. Настройте rate limiting в Nginx
7. Используйте CDN для статических файлов

### Переменные окружения для Production

```env
ASPNETCORE_ENVIRONMENT=Production
POSTGRES_PASSWORD=strong_password_here
OPENAI_API_KEY=your_production_key
ANTHROPIC_API_KEY=your_production_key
```

## 🤝 Вклад в проект

1. Fork репозитория
2. Создайте feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit изменения (`git commit -m 'Add some AmazingFeature'`)
4. Push в branch (`git push origin feature/AmazingFeature`)
5. Откройте Pull Request

## 📄 Лицензия

Этот проект создан для демонстрационных целей.

## 👥 Авторы

- Создано с помощью Devin AI
- Дизайн вдохновлён традиционными татарскими орнаментами

## 🙏 Благодарности

- OpenAI за GPT-4 API
- Anthropic за Claude API
- Сообщество .NET и Next.js
- Разработчики pgvector

## 📞 Поддержка

Если у вас возникли вопросы или проблемы:
1. Проверьте документацию
2. Просмотрите логи Docker
3. Создайте Issue в репозитории

---

**Примечание**: Для полноценной работы LLM интеграции необходимо настроить API ключи OpenAI и/или Anthropic в файле `.env`.
