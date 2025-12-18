import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import './App.css';

// Страницы
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Services from './pages/Services';
import About from './pages/About';
import Contacts from './pages/Contacts';
import CarPage from './pages/CarPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Компонент для кнопок авторизации
function AuthButtons() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const response = await fetch('http://localhost:5000/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await response.json();
        if (data.success) {
          setIsLoggedIn(true);
          setUser(data.user);
        }
      } catch (error) {
        console.error('Ошибка проверки авторизации:', error);
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setUser(null);
    navigate('/');
    window.location.reload();
  };

  if (isLoggedIn) {
    return (
      <div className="user-menu">
        <span className="user-icon">👤</span>
        <span className="user-name">{user?.name?.split(' ')[0] || user?.phone}</span>
        <button onClick={handleLogout} className="logout-btn">
          Выйти
        </button>
      </div>
    );
  }

  return (
    <div className="auth-buttons">
      <Link to="/login" className="auth-link">
        Войти
      </Link>
      <Link to="/register" className="auth-link register-link">
        Регистрация
      </Link>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="app">
        {/* Шапка сайта */}
        <header className="app-header">
          <div className="header-container">
            <Link to="/" className="app-logo">
              <span className="logo-symbol">K</span>
              <span className="logo-text">KHAN</span>
            </Link>
            
            <nav className="app-nav">
              <Link to="/" className="nav-link">
                <span className="nav-icon">⌂</span>
                <span className="nav-label">Главная</span>
              </Link>
              <Link to="/catalog" className="nav-link">
                <span className="nav-icon">⇲</span>
                <span className="nav-label">Каталог</span>
              </Link>
              <Link to="/services" className="nav-link">
                <span className="nav-icon">✧</span>
                <span className="nav-label">Услуги</span>
              </Link>
              <Link to="/about" className="nav-link">
                <span className="nav-icon">ⓘ</span>
                <span className="nav-label">О нас</span>
              </Link>
              <Link to="/contacts" className="nav-link">
                <span className="nav-icon">✆</span>
                <span className="nav-label">Контакты</span>
              </Link>
            </nav>
            
            {/* Кнопки авторизации */}
            <AuthButtons />
          </div>
        </header>

        {/* Основной контент */}
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/catalog/:id" element={<CarPage />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Routes>
        </main>

        {/* Подвал */}
        <footer className="app-footer">
          <div className="footer-container">
            <div className="footer-column">
              <div className="footer-logo">
                <span className="footer-logo-symbol">K</span>
                <span className="footer-logo-text">KHAN AUTO</span>
              </div>
              <p className="footer-tagline">Исключительные автомобили для избранных</p>
            </div>
            
            <div className="footer-column">
              <div className="footer-section">
                <h3 className="footer-title">⌕ Навигация</h3>
                <div className="footer-links">
                  <Link to="/catalog">Коллекция</Link>
                  <Link to="/services">Сервисы</Link>
                  <Link to="/about">О бренде</Link>
                  <Link to="/contacts">Консультация</Link>
                </div>
              </div>
            </div>
            
            <div className="footer-column">
              <div className="footer-section">
                <h3 className="footer-title">✆ Контакты</h3>
                <div className="footer-contacts">
                  <p>📍 Москва, ул. Пресненская, 12</p>
                  <p>☏ +7 (800) 123-45-67</p>
                  <p>✉ inquiry@khan-auto.ru</p>
                  <p>⌚ 10:00 - 22:00</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© 2024 KHAN AUTO. Все права защищены.</p>
            <p className="footer-legal">Политика конфиденциальности</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;