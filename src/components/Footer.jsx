/**
 * Footer — paginação customizada sem dependência do Mantine
 */
import './Footer.css';

const Footer = ({ total, value, onChange }) => {
  if (!total || total <= 1) return null;

  const pages = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <footer className="footer">
      {/* Botão anterior */}
      <button
        className="footer__btn footer__btn--nav"
        onClick={() => onChange(value - 1)}
        disabled={value === 1}
        aria-label="Página anterior"
      >
        ‹
      </button>

      {/* Números de página */}
      {pages.map((p) => (
        <button
          key={p}
          className={`footer__btn${value === p ? ' footer__btn--active' : ''}`}
          onClick={() => onChange(p)}
          aria-label={`Página ${p}`}
          aria-current={value === p ? 'page' : undefined}
        >
          {p}
        </button>
      ))}

      {/* Botão próximo */}
      <button
        className="footer__btn footer__btn--nav"
        onClick={() => onChange(value + 1)}
        disabled={value === total}
        aria-label="Próxima página"
      >
        ›
      </button>
    </footer>
  );
};

export default Footer;
