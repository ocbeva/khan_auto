const axios = require('axios');

const BOT_TOKEN = '8565868651:AAHsMaSnY7Y5cpkBDkPUxEail9R5TKPHBFs';

async function check() {
  console.log('🔍 Проверяем, писали ли вы боту...');
  
  try {
    // 1. Проверяем токен
    const botInfo = await axios.get(`https://api.telegram.org/bot${BOT_TOKEN}/getMe`);
    console.log(`✅ Бот: @${botInfo.data.result.username}`);
    
    // 2. Проверяем сообщения
    const updates = await axios.get(`https://api.telegram.org/bot${BOT_TOKEN}/getUpdates`);
    
    if (updates.data.result.length === 0) {
      console.log('❌ ВЫ НЕ ПИСАЛИ БОТУ!');
      console.log('\n👉 СДЕЛАЙТЕ СЕЙЧАС:');
      console.log('1. Откройте Telegram');
      console.log('2. Найдите @KhAan4utoBot');
      console.log('3. Нажмите "START"');
      console.log('4. Напишите "тест"');
      console.log('5. Запустите этот тест снова');
      return;
    }
    
    // 3. Показываем информацию
    const lastMessage = updates.data.result[updates.data.result.length - 1];
    console.log('✅ Вы писали боту!');
    console.log(`👤 Ваше имя: ${lastMessage.message.chat.first_name || 'не указано'}`);
    console.log(`🆔 Ваш Chat ID: ${lastMessage.message.chat.id}`);
    console.log(`💬 Сообщение: "${lastMessage.message.text}"`);
    
    // 4. Пробуем отправить ответ
    console.log('\n✉️  Пробуем отправить ответ...');
    
    const response = await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      chat_id: lastMessage.message.chat.id,
      text: '✅ Привет! Я получил ваше сообщение!',
      parse_mode: 'HTML'
    });
    
    console.log('🎉 БОТ РАБОТАЕТ! Сообщение отправлено.');
    console.log(`👉 Ваш правильный Chat ID: ${lastMessage.message.chat.id}`);
    
  } catch (error) {
    console.error('❌ Ошибка:', error.response?.data || error.message);
  }
}

check();
check();