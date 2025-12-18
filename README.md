```markdown
 KHAN AUTO - Автомобильный брокер премиум авто

Веб-платформа для продажи эксклюзивных автомобилей премиум-класса с личным кабинетом, системой заявок и мгновенными Telegram-уведомлениями.

 ✨ Возможности

✅ Личный кабинет - Регистрация, вход, история заявок  
✅ Каталог авто - Премиальные автомобили с детальными характеристиками  
✅ Мгновенные уведомления - Telegram бот для менеджеров в реальном времени  
✅ Система заявок - Заявки на авто и консультации  
✅ Избранное - Сохранение понравившихся автомобилей  
✅ Минималистичный дизайн - Чёрно-белая элитная тема  
✅ Адаптивный интерфейс - Работает на всех устройствах  

 🚀 Быстрый запуск

 Предварительные требования
- Node.js 18+
- MySQL 8+
- Git
- Telegram аккаунт (для бота)

 Установка за 5 минут
 1. Клонируйте репозиторий
git clone https://github.com/ваш-username/khan-auto.git
cd khan-auto

 2. Настройте базу данных
mysql -u root -e "CREATE DATABASE khan_auto;"
mysql -u root khan_auto < backend/database/schema.sql

 3. Настройте Telegram бота
 - Откройте @BotFather в Telegram
 - Создайте бота командой /newbot
 - Получите токен и замените в backend/server.js

 4. Запустите бэкенд
cd backend
npm install
npm start
 Сервер запустится на http://localhost:5000

 5. Запустите фронтенд (новое окно терминала)
cd ../frontend
npm install
npm start
 Сайт откроется на http://localhost:3000
```

 👤 Личный кабинет

 Для клиентов:
- Регистрация по телефону/email
- Вход в систему
- История заявок - все отправленные заявки
- Избранное - сохраненные автомобили
- Профиль - редактирование данных

 Возможности после входа:
- Быстрая подача заявок (автозаполнение контактов)
- Отслеживание статуса заявок
- Сохранение автомобилей в избранное
- Получение персональных предложений

 🏗️ Структура проекта

```
khan-auto/
├── backend/                  Node.js + Express сервер
│   ├── server.js            Основной серверный файл
│   ├── telegram-bot.js      Telegram уведомления
│   ├── package.json
│   └── database/schema.sql  Структура БД
├── frontend/                React приложение
│   ├── src/
│   │   ├── pages/          Страницы сайта
│   │   │   ├── Home.js     Главная
│   │   │   ├── Catalog.js  Каталог
│   │   │   ├── Contacts.js Контакты
│   │   │   ├── LoginPage.js     Вход
│   │   │   ├── RegisterPage.js  Регистрация
│   │   │   └── Profile.js  Личный кабинет
│   │   ├── components/     UI компоненты
│   │   └── context/        Auth context
│   └── package.json
└── README.md               Этот файл
```

 🔧 Технологии

 Backend
- Node.js + Express - серверная часть
- MySQL - реляционная база данных
- JWT + bcryptjs - безопасная аутентификация
- Axios - HTTP клиент для Telegram API
- CORS - кросс-доменные запросы

 Frontend
- React 18 - пользовательский интерфейс
- React Router - навигация
- CSS Modules - стилизация
- Context API - управление состоянием

 База данных
```sql
Основные таблицы:
1. users      - пользователи системы
2. cars       - автомобили в каталоге
3. orders     - все заявки
4. favorites  - избранные автомобили
```

 📡 API Endpoints

 Автомобили
```
GET    /api/cars            Все автомобили
GET    /api/cars/:id        Авто по ID
GET    /api/cars-brands     Список брендов
```

 Заявки
```
POST   /api/order           Заявка на авто
POST   /api/consultation    Консультация
```

 Аутентификация
```
POST   /api/auth/register   Регистрация
POST   /api/auth/login      Вход
GET    /api/auth/me         Проверка токена
GET    /api/auth/orders     Заявки пользователя
POST   /api/auth/favorites  Добавить в избранное
GET    /api/auth/favorites  Получить избранное
```

 Сервисные
```
GET    /health             Проверка сервера
GET    /api/test-form      Тестовая форма
```

 🤖 Telegram интеграция

 Настройка бота
1. Создайте бота через [@BotFather](https://t.me/BotFather)
2. Получите токен вида: `1234567890:ABCdefGhIJKlmNoPQRsTUVwxyZ`
3. Замените токен в `backend/server.js`
4. Напишите боту `/start` для активации

 Уведомления приходят:
- При новой заявке на авто
- При запросе консультации
- При регистрации нового пользователя

 🎨 Дизайн

 Особенности:
- Чёрно-белая палитра - элитный минимализм
- Иконная навигация - ⌂ Главная, ⇲ Каталог, ✧ Услуги, ⓘ О нас, ✆ Контакты
- Адаптивный дизайн - mobile-first подход
- Шрифты - Helvetica Neue, Playfair Display

 Страницы сайта:
```
Главная → Каталог → Детали авто → Заявка
                ↘ Услуги → Консультация
                ↘ Контакты → Форма связи
                ↘ Войти/Регистрация → Личный кабинет
```

 🗄️ Структура базы данных

 Таблица users
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  phone VARCHAR(20) UNIQUE NOT NULL,
  email VARCHAR(100),
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100),
  role ENUM('client', 'manager', 'admin') DEFAULT 'client',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

 Таблица orders (все заявки)
```sql
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(100),
  car_id INT,
  car_brand VARCHAR(50),
  car_model VARCHAR(50),
  type ENUM('car_order', 'consultation') NOT NULL,
  message TEXT,
  status ENUM('new', 'processing', 'completed') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (car_id) REFERENCES cars(id) ON DELETE SET NULL
);
```

 Таблица cars
```sql
CREATE TABLE cars (
  id INT AUTO_INCREMENT PRIMARY KEY,
  brand VARCHAR(50) NOT NULL,
  model VARCHAR(50) NOT NULL,
  year INT NOT NULL,
  price DECIMAL(12,2) NOT NULL,
  image VARCHAR(255),
  description TEXT,
  mileage INT,
  fuel_type ENUM('petrol', 'diesel', 'electric', 'hybrid'),
  transmission ENUM('automatic', 'manual'),
  color VARCHAR(30),
  available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

 🚦 Команды разработки

 Backend
```bash
cd backend
npm start           Запуск сервера
npm run dev         Запуск с nodemon
npm test            Запуск тестов
```

 Frontend
```bash
cd frontend
npm start           Запуск dev сервера
npm run build       Сборка для production
npm test            Запуск тестов
```

 Утилиты
```bash
 Проверка Telegram бота
node backend/check-telegram.js

 Проверка базы данных
node backend/check-db.js

 Заполнение тестовыми данными
mysql -u root khan_auto < backend/database/seed.sql
```

 🐛 Решение проблем

 Telegram бот не отправляет сообщения
1. Проверьте что пользователь написал `/start` боту
2. Проверьте токен бота в server.js
3. Запустите проверку: `node backend/check-telegram.js`

 Ошибка подключения к MySQL
1. Убедитесь что MySQL запущен
2. Проверьте пароль (по умолчанию пустой)
3. Проверьте базу khan_auto
4. Запустите: `node backend/check-db.js`

 CORS ошибки
1. Проверьте что фронтенд на порту 3000
2. Проверьте настройки CORS в server.js
3. Очистите кэш браузера

 📱 Страницы сайта

 Главная (/) - Промо-страница с избранными авто
 Каталог (/catalog) - Все автомобили с фильтрами
 Контакты (/contacts) - Форма связи + контакты
 Вход (/login) - Страница входа
 Регистрация (/register) - Регистрация нового пользователя
 Личный кабинет (/profile) - История заявок, избранное, профиль

 👥 Пользовательские роли

 Клиент (client)
- Просмотр каталога
- Подача заявок
- Редактирование профиля
- Сохранение в избранное

 Менеджер (manager) - в разработке
- Просмотр всех заявок
- Изменение статусов
- Управление авто

 Администратор (admin) - в разработке
- Полный доступ
- Управление пользователями
- Добавление авто

 🔒 Безопасность

- JWT токены с expiration 30 дней
- Хэширование паролей bcrypt
- Валидация входных данных
- CORS только для trusted origins
- Защита от SQL-инъекций

 📄 Лицензия

Этот проект лицензирован под MIT License - смотрите файл LICENSE для деталей.

 📞 Контакты

- GitHub Issues: [Создать issue](https://github.com/ваш-username/khan-auto/issues)
- Telegram бот: @KhAan4utoBot (замените на своего)
- Email: support@khan-auto.ru
- Сайт: http://localhost:3000 (разработка)

 🎯 Дорожная карта

 ✅ Завершено
- Базовый функционал
- Каталог автомобилей
- Система заявок
- Telegram уведомления
- JWT авторизация
- Личный кабинет

 🔄 В разработке
- Админ-панель
- Система тест-драйвов
- Кредитный калькулятор
- Отзывы клиентов

 📅 Планируется
- Онлайн-оплата
- Мобильное приложение
- CRM интеграция
- Analytics dashboard

---

Разработано для ценителей премиальных автомобилей 🚗💨

Для вопросов и предложений создавайте Issues на GitHub
