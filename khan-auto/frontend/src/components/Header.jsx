import React from 'react'; 
import { Link } from 'react-router-dom'; 
import './Header.css'; 
 
function Header() { 
  return ( 
    <header className="header"> 
      <div className="container"> 
        <div className="logo"> 
          <Link to="/">Khan Auto</Link> 
        </div> 
        <nav className="nav"> 
          <Link to="/">Главная</Link> 
          <Link to="/catalog">Каталог</Link> 
          <Link to="/contacts">Контакты</Link> 
        </nav> 
        <div className="phone"> 
          <a href="tel:+78001234567">+7 (800) 123-45-67</a> 
        </div> 
      </div> 
    </header> 
  ); 
} 
 
export default Header; 
