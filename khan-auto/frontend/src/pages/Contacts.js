import React, { useState } from 'react';
import axios from 'axios';
import './Contacts.css';

function Contacts() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    type: 'Тип обращения',
    message: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' или 'error'

  const contacts = [
    // ... ваш существующий массив contacts
  ];

  const team = [
    // ... ваш существующий массив team
  ];

  // Обработчик изменения полей формы
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Обработчик отправки формы
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Базовая валидация
    if (!formData.name.trim() || !formData.phone.trim()) {
      alert('Пожалуйста, заполните имя и телефон');
      return;
    }

    setIsLoading(true);
    setSubmitStatus(null);

    try {
      // Отправка на бэкенд
      const response = await axios.post('http://localhost:5000/api/consultation', formData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 200) {
        setSubmitStatus('success');
        alert('✅ Сообщение отправлено! Мы свяжемся с вами в течение часа.');
        
        // Сброс формы
        setFormData({
          name: '',
          phone: '',
          email: '',
          type: 'Тип обращения',
          message: ''
        });
      }
    } catch (error) {
      console.error('Ошибка отправки формы:', error);
      setSubmitStatus('error');
      
      if (error.response) {
        alert(`❌ Ошибка: ${error.response.data.error || error.response.statusText}`);
      } else if (error.request) {
        alert('❌ Сервер не отвечает. Проверьте подключение или попробуйте позже.');
      } else {
        alert('❌ Ошибка при отправке формы');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="contacts-page">
      {/* ... остальные секции без изменений ... */}

      {/* Форма обратной связи - ОБНОВЛЕННАЯ */}
      <section className="form-section">
        <div className="container">
          <div className="form-wrapper">
            <div className="form-header">
              <h2 className="form-title">Напишите нам</h2>
              <p className="form-subtitle">Заполните форму и мы свяжемся с вами в течение часа</p>
              
              {submitStatus === 'success' && (
                <div className="alert alert-success">
                  ✅ Сообщение успешно отправлено!
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="alert alert-error">
                  ❌ Ошибка отправки. Попробуйте позже.
                </div>
              )}
            </div>
            
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Ваше имя *"
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Телефон *"
                  className="form-input"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              
              <div className="form-group">
                <select 
                  name="type"
                  className="form-select"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option>Тип обращения</option>
                  <option>Консультация по автомобилю</option>
                  <option>Запись на тест-драйв</option>
                  <option>Сервисное обслуживание</option>
                  <option>Вопрос по заказу</option>
                  <option>Другое</option>
                </select>
              </div>
              
              <div className="form-group">
                <textarea 
                  name="message"
                  placeholder="Сообщение"
                  className="form-textarea"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="form-submit"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="submit-icon">⏳</span>
                    Отправка...
                  </>
                ) : (
                  <>
                    <span className="submit-icon">✉️</span>
                    Отправить сообщение
                  </>
                )}
              </button>
              
              <p className="form-note">
                * Обязательные для заполнения поля
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ... остальные секции без изменений ... */}
    </div>
  );
}

export default Contacts;