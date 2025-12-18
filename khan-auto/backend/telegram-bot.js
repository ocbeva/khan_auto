const axios = require('axios');

class TelegramBot {
  constructor(botToken, chatId) {
    this.botToken = botToken;
    this.chatId = chatId;
    this.baseUrl = `https://api.telegram.org/bot${botToken}`;
  }

  // Отправка простого сообщения
  async sendMessage(text, options = {}) {
    try {
      const response = await axios.post(`${this.baseUrl}/sendMessage`, {
        chat_id: this.chatId,
        text: text,
        parse_mode: 'HTML',
        ...options
      });
      
      console.log('✅ Telegram сообщение отправлено');
      return response.data;
    } catch (error) {
      console.error('❌ Ошибка отправки в Telegram:', error.message);
      throw error;
    }
  }

  // Отправка уведомления о новой заявке
  async sendNewOrderNotification(order) {
    const message = this.formatOrderMessage(order);
    const keyboard = this.createOrderKeyboard(order);
    
    return this.sendMessage(message, {
      reply_markup: {
        inline_keyboard: keyboard
      }
    });
  }

  // Форматирование сообщения о заявке
  formatOrderMessage(order) {
    return `
🚗 <b>НОВАЯ ЗАЯВКА НА KHAN AUTO</b>

👤 <b>Клиент:</b> ${order.name}
📞 <b>Телефон:</b> <code>${order.phone}</code>
${order.carBrand ? `🏎️ <b>Автомобиль:</b> ${order.carBrand} ${order.carModel || ''}` : ''}
${order.message ? `💬 <b>Сообщение:</b> ${order.message}` : ''}
📅 <b>Дата:</b> ${new Date().toLocaleString('ru-RU')}

🆔 <b>ID заявки:</b> ${order.id || Date.now()}

✅ <b>Требуется срочный звонок!</b>
    `;
  }

  // Создание кнопок под сообщением
  createOrderKeyboard(order) {
    return [
      [
        {
          text: '📞 Позвонить клиенту',
          url: `tel:${order.phone}`
        },
        {
          text: '💬 Написать в WhatsApp',
          url: `https://wa.me/${order.phone.replace(/\D/g, '')}`
        }
      ],
      [
        {
          text: '📋 Посмотреть все заявки',
          callback_data: 'view_orders'
        },
        {
          text: '✅ Отметить как обработанную',
          callback_data: `mark_processed_${order.id || 'temp'}`
        }
      ]
    ];
  }

  // Отправка статистики
  async sendDailyStats(stats) {
    const message = `
📊 <b>Ежедневная статистика KHAN AUTO</b>

📅 <b>Дата:</b> ${new Date().toLocaleDateString('ru-RU')}
🚗 <b>Всего автомобилей:</b> ${stats.totalCars}
🆕 <b>Новых заявок:</b> ${stats.newOrders}
📞 <b>Обработанных:</b> ${stats.processedOrders}
💰 <b>Выручка за день:</b> ${stats.dailyRevenue || 0} ₽

✅ <b>Хорошего дня!</b>
    `;
    
    return this.sendMessage(message);
  }

  // Проверка работы бота
  async testConnection() {
    try {
      const response = await axios.get(`${this.baseUrl}/getMe`);
      console.log(`🤖 Бот: @${response.data.result.username}`);
      console.log(`👤 Имя: ${response.data.result.first_name}`);
      return true;
    } catch (error) {
      console.error('❌ Бот не работает:', error.message);
      return false;
    }
  }
}

module.exports = TelegramBot;