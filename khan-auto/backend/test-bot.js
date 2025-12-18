const axios = require('axios');

// ВСТАВЬТЕ СЮДА ВАШ НОВЫЙ ТОКЕН ДЛЯ @khann4uto_bot
const BOT_TOKEN = 'НОВЫЙ_ТОКЕН';

async function checkBot() {
    console.log('🔍 Проверяем бота @khann4uto_bot...');
    
    try {
        // 1. Проверяем токен
        const botInfo = await axios.get(`https://api.telegram.org/bot${BOT_TOKEN}/getMe`);
        console.log('✅ Токен рабочий!');
        console.log(`   Бот: @${botInfo.data.result.username}`);
        console.log(`   Имя: ${botInfo.data.result.first_name}`);
        
        // 2. Напишите боту в Telegram СЕЙЧАС!
        console.log('\n📱 ДЕЙСТВИЕ:');
        console.log('   1. Откройте Telegram');
        console.log('   2. Найдите @khann4uto_bot');
        console.log('   3. Напишите "/start"');
        console.log('   4. Ждем 15 секунд...\n');
        
        await new Promise(resolve => setTimeout(resolve, 15000));
        
        // 3. Проверяем, писали ли вы боту
        const updates = await axios.get(`https://api.telegram.org/bot${BOT_TOKEN}/getUpdates`);
        
        if (updates.data.result.length > 0) {
            const chatId = updates.data.result[0].message.chat.id;
            console.log(`✅ Вы написали боту! Chat ID: ${chatId}`);
            console.log(`   Ваше имя: ${updates.data.result[0].message.chat.first_name}`);
            
            // 4. Пробуем отправить ответ
            console.log('\n✉️  Пробуем отправить тестовое сообщение...');
            const response = await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                chat_id: chatId,
                text: '✅ Привет! Бот @khann4uto_bot работает!'
            });
            
            console.log('🎉 УСПЕХ! Сообщение отправлено!');
            console.log('   Теперь можно запускать основной сервер.');
            
        } else {
            console.log('❌ Вы еще не написали боту @khann4uto_bot');
            console.log('👉 Напишите ему "/start" в Telegram и запустите этот тест снова');
        }
        
    } catch (error) {
        console.error('❌ Ошибка:', error.response?.data || error.message);
        
        if (error.response?.data?.error_code === 401) {
            console.log('\n👉 Токен неверный! Получите новый:');
            console.log('   1. Откройте @BotFather в Telegram');
            console.log('   2. /mybots → выберите @khann4uto_bot');
            console.log('   3. Нажмите "API Token" или введите /api');
            console.log('   4. Скопируйте новый токен');
        }
    }
}

checkBot();