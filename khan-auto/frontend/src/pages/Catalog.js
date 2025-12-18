import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './Catalog.css';

function Catalog() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Загружаем автомобили из БД
    loadCars();
  }, []);

  const loadCars = async () => {
    try {
      setLoading(true);
      console.log('🔄 Загружаю автомобили с API...');
      
      const response = await axios.get('http://localhost:5000/api/cars');
      console.log('✅ Получено автомобилей:', response.data.length);
      console.log('🚗 Первые 3 авто:', response.data.slice(0, 3));
      
      setCars(response.data);
      setError(null);
    } catch (error) {
      console.error('❌ Ошибка загрузки автомобилей:', error);
      setError('Не удалось загрузить автомобили');
      // Тестовые данные на случай ошибки
      setCars([
        { id: 1, brand: 'Mercedes', model: 'S-Class', price: 18500000 },
        { id: 2, brand: 'BMW', model: 'X7', price: 16800000 },
        { id: 3, brand: 'Porsche', model: '911', price: 24500000 }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Показываем загрузку
  if (loading) {
    return (
      <div className="catalog-page">
        <h1>Каталог автомобилей</h1>
        <div className="loading">
          <div className="spinner"></div>
          <p>Загрузка автомобилей из базы данных...</p>
        </div>
      </div>
    );
  }

  // Показываем ошибку
  if (error) {
    return (
      <div className="catalog-page">
        <h1>Каталог автомобилей</h1>
        <div className="error">
          <p>❌ {error}</p>
          <button onClick={loadCars}>Повторить попытку</button>
        </div>
      </div>
    );
  }

  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <h1>Коллекция автомобилей</h1>
        <p className="subtitle">
          Всего в наличии: <span className="count">{cars.length}</span> автомобилей
        </p>
      </div>
      
      {cars.length === 0 ? (
        <div className="no-cars">
          <p>Автомобилей не найдено</p>
        </div>
      ) : (
        <>
          <div className="cars-grid">
            {cars.map(car => (
              <div key={car.id} className="car-card">
                <div className="car-image">
                  <img 
                    src={car.image || 'https://via.placeholder.com/300x200?text=Auto'} 
                    alt={`${car.brand} ${car.model}`}
                    loading="lazy"
                  />
                </div>
                <div className="car-content">
                  <div className="car-header">
                    <h3 className="car-title">{car.brand} {car.model}</h3>
                    <span className="car-year">{car.year} год</span>
                  </div>
                  
                  <div className="car-specs">
                    <div className="spec-item">
                      <span className="spec-label">Двигатель:</span>
                      <span className="spec-value">{car.engine_volume || '4.0'} л</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-label">Мощность:</span>
                      <span className="spec-value">{car.power || '500'} л.с.</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-label">Коробка:</span>
                      <span className="spec-value">{car.transmission || 'Автомат'}</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-label">Цвет:</span>
                      <span className="spec-value">{car.color || 'Не указан'}</span>
                    </div>
                  </div>
                  
                  <div className="car-price">
                    {car.price.toLocaleString('ru-RU')} ₽
                  </div>
                  
                  <div className="car-actions">
                    <Link to={`/catalog/${car.id}`} className="btn-details">
                      Подробнее
                    </Link>
                    <button className="btn-order" onClick={() => alert(`Заказ: ${car.brand} ${car.model}`)}>
                      Заказать
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="catalog-footer">
            <p>Показано {cars.length} из 10 автомобилей</p>
          </div>
        </>
      )}
    </div>
  );
}

export default Catalog;