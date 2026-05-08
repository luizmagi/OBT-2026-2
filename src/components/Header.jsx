/**
 * Header — barra de navegação espacial com logo, alerta e busca
 */
import './Header.css';

const Header = ({ onBusca }) => {
  return (
    <header className="header">
      {/* Logo */}
      <div className="header__logo">
        <div className="header__logo-icon">🐾</div>
        <div>
          <div className="header__logo-text">SOS Patinhas</div>
          <div className="header__logo-sub">ISS Recovery Mission</div>
        </div>
      </div>

      {/* Alerta de emergência */}
      <div className="header__alert">
        <span className="header__alert-dot" />
        METEORO DETECTADO — MISSÃO ATIVA
      </div>

      {/* Busca */}
      <div className="header__search-wrap">
        {/* Ícone de lupa inline SVG — sem dependência externa */}
        <svg className="header__search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          className="header__search-input"
          type="text"
          placeholder="Pesquisar projetos..."
          onChange={(e) => onBusca && onBusca(e.target.value)}
        />
      </div>
    </header>
  );
};

export default Header;
