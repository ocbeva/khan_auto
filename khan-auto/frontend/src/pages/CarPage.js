import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './CarPage.css';

function CarPage() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/cars/${id}`)
      .then(response => {
        setCar(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Ошибка:', error);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="loading">Загрузка...</div>;
  if (!car) return <div className="not-found">Автомобиль не найден</div>;

  return (
    <div className="car-page">
      <div className="car-details">
        <div className="car-images">
          <img src={car.image} alt={car.brand} />
        </div>
        <div className="car-specs">
          <h1>{car.brand} {car.model}</h1>
          <div className="car-price">{car.price?.toLocaleString('ru-RU')} ₽</div>
          <table className="specs-table">
            <tbody>
              <tr><td>Год:</td><td>{car.year}</td></tr>
              <tr><td>Двигатель:</td><td>{car.features?.engine}</td></tr>
              <tr><td>Мощность:</td><td>{car.features?.power}</td></tr>
              <tr><td>Коробка:</td><td>{car.features?.transmission}</td></tr>
              <tr><td>Цвет:</td><td>{car.features?.color}</td></tr>
            </tbody>
          </table>
          <p className="description">{car.description}</p>
          <button className="order-btn">Заказать консультацию</button>
        </div>
      </div>
    </div>
  );
}

export default CarPage;