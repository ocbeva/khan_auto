const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const TelegramBot = require('./telegram-bot');
const axios = require('axios');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Настройки Telegram бота
const BOT_TOKEN = '8565868651:AAHsMaSnY7Y5cpkBDkPUxEail9R5TKPHBFs';
const JWT_SECRET = 'khan-auto-secret-key-2024';

// Функция для получения Chat ID
async function getChatId() {
  try {
    const response = await axios.get(`https://api.telegram.org/bot${BOT_TOKEN}/getUpdates`);
    
    if (response.data.result.length === 0) {
      console.log('⚠️  Вы не писали боту! Напишите @KhAan4utoBot в Telegram');
      return null;
    }
    
    const lastMessage = response.data.result[response.data.result.length - 1];
    const chatId = lastMessage.message.chat.id;
    console.log('✅ Найден Chat ID:', chatId);
    console.log('👤 Ваше имя:', lastMessage.message.chat.first_name || 'не указано');
    
    return chatId;
  } catch (error) {
    console.error('❌ Ошибка получения Chat ID:', error.message);
    return null;
  }
}

// Запускаем сервер с получением Chat ID
async function startServer() {
  // Получаем Chat ID
  const CHAT_ID = await getChatId();
  
  if (!CHAT_ID) {
    console.log('🚨 Сервер запущен, но Telegram отключен');
    console.log('👉 Напишите боту в Telegram чтобы включить уведомления');
  } else {
    console.log('🤖 Telegram бот подключен с Chat ID:', CHAT_ID);
  }
  
  // Создаем экземпляр бота
  const bot = new TelegramBot(BOT_TOKEN, CHAT_ID || '902554170');
  
  // Проверяем подключение
  bot.testConnection().then(isConnected => {
    if (isConnected) {
      console.log('✅ Бот @KhAan4utoBot доступен');
    }
  }).catch(() => {
    console.log('⚠️  Бот не отвечает');
  });
  
  // Подключение к MySQL (БЕЗ ПАРОЛЯ)
  const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // ← БЕЗ ПАРОЛЯ
    database: 'khan_auto'
  });
  
  db.connect((err) => {
    if (err) {
      console.error('❌ Ошибка MySQL:', err.message);
      console.log('⚠️  Заявки будут только в Telegram');
    } else {
      console.log('✅ MySQL подключена');
      
      // Проверяем сколько авто в базе
      db.query('SELECT COUNT(*) as count FROM cars', (error, results) => {
        if (!error) {
          console.log(`📊 В таблице cars: ${results[0].count} автомобилей`);
        }
      });
    }
  });
  
  // ==================== API ДЛЯ АВТОМОБИЛЕЙ ====================
  
  // 1. ПОЛУЧИТЬ ВСЕ АВТОМОБИЛИ
  app.get('/api/cars', (req, res) => {
    console.log('🚗 Запрос на получение автомобилей...');
    
    const query = `
      SELECT 
        id, brand, model, year, price, image, 
        description, mileage, fuel_type, transmission, color
      FROM cars 
      ORDER BY price DESC
    `;
    
    db.query(query, (error, results) => {
      if (error) {
        console.error('❌ Ошибка SQL:', error.message);
        return res.status(500).json({ 
          success: false,
          message: 'Ошибка базы данных'
        });
      }
      
      console.log(`✅ Отправлено ${results.length} автомобилей`);
      res.json(results); // Отправляем массив напрямую
    });
  });
  
  // 2. ПОЛУЧИТЬ ОДИН АВТОМОБИЛЬ ПО ID
  app.get('/api/cars/:id', (req, res) => {
    const carId = parseInt(req.params.id);
    
    if (isNaN(carId) || carId <= 0) {
      return res.status(400).json({ 
        error: true,
        message: 'Некорректный ID автомобиля'
      });
    }
    
    console.log(`🔍 Поиск авто ID: ${carId}`);
    
    const query = `
      SELECT 
        id, brand, model, year, price, image, 
        description, mileage, fuel_type, transmission, color
      FROM cars 
      WHERE id = ?
    `;
    
    db.query(query, [carId], (error, results) => {
      if (error) {
        console.error('❌ Ошибка SQL:', error.message);
        return res.status(500).json({ 
          error: true,
          message: 'Ошибка БД'
        });
      }
      
      if (results.length === 0) {
        return res.status(404).json({ 
          error: true,
          message: 'Автомобиль не найден'
        });
      }
      
      console.log(`✅ Найден: ${results[0].brand} ${results[0].model}`);
      res.json(results[0]);
    });
  });
  
  // 3. ПРОСТОЙ ТЕСТ БАЗЫ ДАННЫХ
  app.get('/api/test-cars', (req, res) => {
    console.log('🧪 Тестовый запрос к БД...');
    
    db.query('SELECT COUNT(*) as count, MAX(price) as max_price FROM cars', (error, results) => {
      if (error) {
        return res.json({
          status: 'error',
          message: 'Ошибка БД',
          error: error.message
        });
      }
      
      res.json({
        status: 'ok',
        database: 'khan_auto',
        total_cars: results[0].count,
        max_price: results[0].max_price,
        test_time: new Date().toLocaleString('ru-RU')
      });
    });
  });
  
  // 4. ПОЛУЧИТЬ БРЕНДЫ АВТОМОБИЛЕЙ
  app.get('/api/cars-brands', (req, res) => {
    db.query('SELECT DISTINCT brand FROM cars ORDER BY brand', (error, results) => {
      if (error) {
        return res.status(500).json({ error: true, message: 'Ошибка БД' });
      }
      
      const brands = results.map(item => item.brand);
      res.json(brands);
    });
  });
  
  // ==================== ФОРМЫ ====================
  
  // 5. ОТПРАВИТЬ ЗАЯВКУ НА АВТО
  app.post('/api/order', async (req, res) => {
    try {
      const { name, phone, carId, carBrand, carModel, message } = req.body;
      
      if (!name || !phone) {
        return res.status(400).json({ error: true, message: 'Укажите имя и телефон' });
      }
      
      // Сохраняем в БД (ТАБЛИЦА orders)
      const dbQuery = `
        INSERT INTO orders (name, phone, car_id, car_brand, car_model, message, type, status)
        VALUES (?, ?, ?, ?, ?, ?, 'car_order', 'new')
      `;
      
      db.query(dbQuery, [name, phone, carId || null, carBrand || null, carModel || null, message || null], 
        (dbError, dbResult) => {
          if (dbError) {
            console.error('❌ Ошибка сохранения в БД:', dbError);
          } else {
            console.log(`✅ Заявка #${dbResult.insertId} сохранена в таблицу orders`);
          }
        });
      
      // Отправляем в Telegram
      if (CHAT_ID) {
        try {
          const telegramMessage = `
🚗 <b>НОВАЯ ЗАЯВКА НА АВТОМОБИЛЬ</b>

👤 <b>Имя:</b> ${name}
📞 <b>Телефон:</b> <code>${phone}</code>
${carBrand ? `🏎️ <b>Автомобиль:</b> ${carBrand} ${carModel || ''}` : '🏎️ <b>Автомобиль:</b> не указан'}
${message ? `💬 <b>Сообщение:</b> ${message}` : ''}
⏰ <b>Время:</b> ${new Date().toLocaleString('ru-RU')}
          `;
          
          await bot.sendMessage(telegramMessage);
          console.log(`✅ Заявка отправлена в Telegram`);
          
        } catch (telegramError) {
          console.error('❌ Ошибка Telegram:', telegramError.message);
        }
      }
      
      // Ответ клиенту
      res.json({
        success: true,
        message: '✅ Заявка принята! Менеджер свяжется с вами.',
        telegram: CHAT_ID ? 'отправлено' : 'не отправлено'
      });
      
    } catch (error) {
      console.error('❌ Ошибка обработки заявки:', error);
      res.status(500).json({ 
        error: true, 
        message: 'Ошибка сервера при обработке заявки' 
      });
    }
  });
  
  // 6. ОТПРАВИТЬ КОНСУЛЬТАЦИЮ (форма "Напишите нам") - ТЕПЕРЬ ТОЖЕ В ORDERS
  app.post('/api/consultation', async (req, res) => {
    try {
      const { name, phone, email, type, message } = req.body;
      
      if (!name || !phone) {
        return res.status(400).json({ 
          error: true, 
          message: 'Укажите имя и телефон' 
        });
      }
      
      const requestId = Date.now();
      console.log(`📝 Консультация #${requestId}: ${name}, ${phone}`);
      
      // Сохраняем в БД (ТАБЛИЦА orders, поле type = 'consultation')
      const dbQuery = `
        INSERT INTO orders (name, phone, email, type, message, status)
        VALUES (?, ?, ?, ?, ?, 'new')
      `;
      
      db.query(dbQuery, [name, phone, email || null, type || 'consultation', message || null], 
        (dbError, dbResult) => {
          if (dbError) {
            console.error('❌ Ошибка сохранения в БД:', dbError);
          } else {
            console.log(`✅ Консультация #${dbResult.insertId} сохранена в таблицу orders (тип: consultation)`);
          }
        });
      
      // Отправляем в Telegram
      if (CHAT_ID) {
        try {
          const telegramMessage = `
📞 <b>НОВАЯ ЗАЯВКА НА КОНСУЛЬТАЦИЮ</b>

👤 <b>Имя:</b> ${name}
📞 <b>Телефон:</b> <code>${phone}</code>
${email ? `📧 <b>Email:</b> ${email}` : ''}
${type ? `📋 <b>Тип обращения:</b> ${type}` : '📋 <b>Тип обращения:</b> Консультация'}
${message ? `💬 <b>Сообщение:</b> ${message}` : '💬 <b>Сообщение:</b> не указано'}
⏰ <b>Время:</b> ${new Date().toLocaleString('ru-RU')}

📎 <i>Источник: форма "Напишите нам" на сайте</i>
          `;
          
          await bot.sendMessage(telegramMessage);
          console.log(`✅ Консультация отправлена в Telegram`);
          
        } catch (telegramError) {
          console.error('❌ Ошибка Telegram:', telegramError.message);
        }
      }
      
      // Ответ клиенту
      res.json({
        success: true,
        message: '✅ Спасибо! Мы свяжемся с вами в течение часа.',
        telegram: CHAT_ID ? 'отправлено' : 'не отправлено'
      });
      
    } catch (error) {
      console.error('❌ Ошибка обработки консультации:', error);
      res.status(500).json({ 
        error: true, 
        message: 'Ошибка сервера при обработке запроса' 
      });
    }
  });
  
  // ==================== АВТОРИЗАЦИЯ ====================
  
  // 7. Регистрация нового пользователя
  app.post('/api/auth/register', async (req, res) => {
    try {
      const { name, phone, email, password } = req.body;
      
      console.log(`📝 Регистрация: ${name}, ${phone}`);
      
      // Проверяем, есть ли пользователь
      db.query('SELECT id FROM users WHERE phone = ?', [phone], async (error, results) => {
        if (results.length > 0) {
          return res.status(400).json({ error: 'Пользователь уже существует' });
        }
        
        // Хэшируем пароль
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Создаем пользователя
        db.query(
          'INSERT INTO users (phone, email, password_hash, full_name, role) VALUES (?, ?, ?, ?, "client")',
          [phone, email || null, hashedPassword, name || null],
          (error, result) => {
            if (error) {
              console.error('❌ Ошибка регистрации:', error);
              return res.status(500).json({ error: 'Ошибка сервера' });
            }
            
            // Создаем токен
            const token = jwt.sign(
              { userId: result.insertId, phone: phone, role: 'client' },
              JWT_SECRET,
              { expiresIn: '30d' }
            );
            
            res.json({
              success: true,
              token,
              user: { id: result.insertId, phone, email, name, role: 'client' }
            });
          }
        );
      });
      
    } catch (error) {
      console.error('❌ Ошибка:', error);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  });
  
  // 8. Вход в систему
  app.post('/api/auth/login', async (req, res) => {
    try {
      const { login, password } = req.body;
      
      console.log(`🔐 Вход: ${login}`);
      
      // Ищем пользователя
      db.query(
        'SELECT id, phone, email, password_hash, full_name, role FROM users WHERE phone = ? OR email = ?',
        [login, login],
        async (error, results) => {
          if (results.length === 0) {
            return res.status(401).json({ error: 'Неверный логин или пароль' });
          }
          
          const user = results[0];
          
          // Проверяем пароль
          const validPassword = await bcrypt.compare(password, user.password_hash);
          if (!validPassword) {
            return res.status(401).json({ error: 'Неверный логин или пароль' });
          }
          
          // Создаем токен
          const token = jwt.sign(
            { userId: user.id, phone: user.phone, role: user.role },
            JWT_SECRET,
            { expiresIn: '30d' }
          );
          
          res.json({
            success: true,
            token,
            user: {
              id: user.id,
              phone: user.phone,
              email: user.email,
              name: user.full_name,
              role: user.role
            }
          });
        }
      );
      
    } catch (error) {
      console.error('❌ Ошибка входа:', error);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  });
  
  // 9. Проверка токена
  app.get('/api/auth/me', (req, res) => {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ error: 'Требуется авторизация' });
    }
    
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      
      db.query(
        'SELECT id, phone, email, full_name, role FROM users WHERE id = ?',
        [decoded.userId],
        (error, results) => {
          if (results.length === 0) {
            return res.status(404).json({ error: 'Пользователь не найден' });
          }
          
          res.json({ success: true, user: results[0] });
        }
      );
      
    } catch (error) {
      res.status(403).json({ error: 'Неверный токен' });
    }
  });
  
  // ==================== ТЕСТОВЫЕ ЭНДПОИНТЫ ====================
  
  app.get('/health', (req, res) => {
    res.json({
      status: 'ok',
      server: 'Khan Auto API',
      time: new Date().toLocaleString('ru-RU'),
      telegram: CHAT_ID ? 'подключен' : 'не подключен',
      mysql: db.state === 'authenticated' ? 'подключена' : 'ошибка'
    });
  });
  
  app.get('/api/test-form', (req, res) => {
    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Test API Khan Auto</title>
        <style>
          body { font-family: Arial; padding: 20px; }
          input, textarea { width: 300px; margin: 5px; padding: 8px; }
          button { padding: 10px 20px; background: #007bff; color: white; border: none; cursor: pointer; margin: 5px; }
          .result { margin: 10px 0; padding: 10px; background: #f5f5f5; border-radius: 5px; }
        </style>
      </head>
      <body>
        <h2>Тест API Khan Auto</h2>
        
        <h3>1. Проверка авто:</h3>
        <button onclick="testCars()">Загрузить автомобили</button>
        <div id="carsResult" class="result"></div>
        
        <h3>2. Тест формы заказа:</h3>
        <input id="name" placeholder="Имя" value="Иван"><br>
        <input id="phone" placeholder="Телефон" value="+79161234567"><br>
        <input id="carBrand" placeholder="Марка" value="Mercedes"><br>
        <button onclick="testOrder()">Отправить заявку</button>
        <div id="orderResult" class="result"></div>
        
        <h3>3. Тест консультации:</h3>
        <input id="consultName" placeholder="Имя" value="Анна"><br>
        <input id="consultPhone" placeholder="Телефон" value="+79167654321"><br>
        <button onclick="testConsultation()">Отправить консультацию</button>
        <div id="consultResult" class="result"></div>
        
        <h3>4. Тест авторизации:</h3>
        <button onclick="testAuth()">Тест регистрации</button>
        <div id="authResult" class="result"></div>
        
        <script>
          async function testCars() {
            try {
              const res = await fetch('http://localhost:5000/api/cars');
              const data = await res.json();
              document.getElementById('carsResult').innerHTML = 
                '<strong>' + data.length + ' автомобилей:</strong><br>' + 
                data.map(car => car.brand + ' ' + car.model + ' - ' + car.price + '₽').join('<br>');
            } catch (e) {
              document.getElementById('carsResult').innerHTML = 'Ошибка: ' + e;
            }
          }
          
          async function testOrder() {
            const data = {
              name: document.getElementById('name').value,
              phone: document.getElementById('phone').value,
              carBrand: document.getElementById('carBrand').value
            };
            
            try {
              const res = await fetch('http://localhost:5000/api/order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
              });
              const result = await res.json();
              document.getElementById('orderResult').innerHTML = 
                JSON.stringify(result, null, 2);
            } catch (e) {
              document.getElementById('orderResult').innerHTML = 'Ошибка: ' + e;
            }
          }
          
          async function testConsultation() {
            const data = {
              name: document.getElementById('consultName').value,
              phone: document.getElementById('consultPhone').value,
              type: 'Консультация'
            };
            
            try {
              const res = await fetch('http://localhost:5000/api/consultation', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
              });
              const result = await res.json();
              document.getElementById('consultResult').innerHTML = 
                JSON.stringify(result, null, 2);
            } catch (e) {
              document.getElementById('consultResult').innerHTML = 'Ошибка: ' + e;
            }
          }
          
          async function testAuth() {
            const data = {
              name: "Тестовый пользователь",
              phone: "+79990000000",
              password: "123456"
            };
            
            try {
              const res = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
              });
              const result = await res.json();
              document.getElementById('authResult').innerHTML = 
                JSON.stringify(result, null, 2);
            } catch (e) {
              document.getElementById('authResult').innerHTML = 'Ошибка: ' + e;
            }
          }
        </script>
      </body>
      </html>
    `);
  });
  
  // Запуск сервера
  app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log(`🚗 KHAN AUTO API SERVER`);
    console.log(`📍 Порт: ${PORT}`);
    console.log(`🤖 Бот: @KhAan4utoBot`);
    console.log(`👤 Chat ID: ${CHAT_ID || 'НЕ НАЙДЕН (напишите боту)'}`);
    console.log('─'.repeat(50));
    console.log(`🚗 Автомобили: http://localhost:${PORT}/api/cars`);
    console.log(`📦 Заявки: http://localhost:${PORT}/api/order`);
    console.log(`📞 Консультации: http://localhost:${PORT}/api/consultation`);
    console.log(`🔐 Авторизация: http://localhost:${PORT}/api/auth/register`);
    console.log(`🏥 Health: http://localhost:${PORT}/health`);
    console.log(`🧪 Тест форма: http://localhost:${PORT}/api/test-form`);
    console.log('='.repeat(50));
    console.log('✅ Сервер готов к работе!');
  });
}

// Обработка ошибок при завершении
process.on('SIGINT', () => {
  console.log('\n🛑 Остановка сервера...');
  if (db && db.end) db.end();
  process.exit(0);
});

// Запускаем сервер
startServer().catch(err => {
  console.error('❌ Критическая ошибка запуска сервера:', err);
  process.exit(1);
});