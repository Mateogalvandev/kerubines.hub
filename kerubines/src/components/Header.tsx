import { useState } from "react";

export const Header = ({ onToggleMenu }: { onToggleMenu: () => void }) => {
  return (
    <header className="header">
      <div className="header-content">
        <button
          className="menu-toggle"
          onClick={onToggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className="logo">
          <div className="logo-icon">K</div>
          <span className="logo-text">Kerubines App</span>
        </div>

        <div className="header-actions">
          <button className="icon-btn" aria-label="Notificaciones">
            <i className="bi bi-bell"></i>
            <span className="notification-badge">3</span>
          </button>
          <button className="icon-btn" aria-label="Perfil">
            <i className="bi bi-person-circle"></i>
          </button>
        </div>
      </div>
    </header>
  );
};
