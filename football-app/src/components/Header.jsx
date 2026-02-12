import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-background"></div>
      <div className="container">
        <div className="header-content">
          <div className="logo-section">
            <div className="soccer-ball">⚽</div>
            <div>
              <h1 className="app-title">Football Stats</h1>
              <p className="app-subtitle">Datos en tiempo real de las mejores ligas</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
