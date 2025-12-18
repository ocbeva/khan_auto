import React from 'react';
import './About.css';

function About() {
  const milestones = [
    { year: '2010', event: 'Основание компании', details: 'Начало работы в сфере премиальных автомобилей' },
    { year: '2013', event: 'Открытие первого салона', details: 'Первый салон в центре Москвы' },
    { year: '2016', event: 'Сотый клиент', details: 'Достигнута отметка в 100 довольных клиентов' },
    { year: '2019', event: 'Сервисный центр', details: 'Запуск собственного сервисного центра' },
    { year: '2022', event: 'Международное признание', details: 'Выход на международный рынок' },
    { year: '2024', event: 'Обновление концепции', details: 'Запуск нового стандарта обслуживания' }
  ];

  const values = [
    { id: 1, title: 'Конфиденциальность', description: 'Полная анонимность и защита личных данных', icon: '🔒' },
    { id: 2, title: 'Профессионализм', description: 'Команда экспертов с многолетним опытом', icon: '👔' },
    { id: 3, title: 'Индивидуальность', description: 'Персональный подход к каждому клиенту', icon: '👤' },
    { id: 4, title: 'Прозрачность', description: 'Честность на всех этапах сотрудничества', icon: '🔍' }
  ];

  return (
    <div className="about-page">
      {/* Герой секция */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">О бренде KHAN</h1>
            <div className="hero-divider"></div>
            <p className="hero-subtitle">
              Более десяти лет мы создаем стандарты в мире премиальных автомобилей
            </p>
          </div>
        </div>
      </section>

      {/* История компании */}
      <section className="history-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Наша история</h2>
            <p className="section-subtitle">Путь становления и развития</p>
          </div>
          
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <h3 className="timeline-event">{milestone.event}</h3>
                  <p className="timeline-details">{milestone.details}</p>
                </div>
                <div className="timeline-marker"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Философия */}
      <section className="philosophy-section">
        <div className="container">
          <div className="philosophy-content">
            <div className="philosophy-header">
              <h2 className="philosophy-title">Наша философия</h2>
              <p className="philosophy-quote">
                "Автомобиль — не просто средство передвижения, 
                а продолжение личности его владельца"
              </p>
              <p className="philosophy-author">— Александр Кхан, основатель</p>
            </div>
            
            <div className="philosophy-text">
              <p>
                В мире, где массовое производство стало нормой, мы сохраняем верность 
                индивидуальному подходу. Каждый автомобиль в нашей коллекции проходит 
                тщательный отбор, а каждый клиент получает персональное внимание.
              </p>
              <p>
                Мы не просто продаем автомобили — мы создаем долгосрочные отношения, 
                основанные на доверии, профессионализме и взаимном уважении.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ценности */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Наши ценности</h2>
            <p className="section-subtitle">Принципы, которые определяют наш подход</p>
          </div>
          
          <div className="values-grid">
            {values.map(value => (
              <div key={value.id} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Станьте частью нашей истории</h2>
            <p className="cta-text">
              Присоединяйтесь к сообществу взыскательных автолюбителей, 
              ценящих качество и индивидуальность
            </p>
            <div className="cta-actions">
              <a href="/catalog" className="cta-button primary">
                <span>Исследовать коллекцию</span>
              </a>
              <a href="/contacts" className="cta-button secondary">
                <span>Записаться на встречу</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;