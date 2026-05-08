/**
 * ProjetoCard — card individual com imagem, bandeira, título e status.
 * Props:
 *   projeto  — objeto com { titulo, bandeira, fotoProjeto, status, descricao }
 *   onClick  — callback ao clicar
 *   delay    — delay de animação (ms), para entrada escalonada
 */
import './ProjetoCard.css';

// Importa imagens de erro e bandeiras de forma dinâmica
const getImageSrc = (path) => {
  try {
    // Vite: importação estática para assets
    return new URL(`../../assets/projetos/${path}`, import.meta.url).href;
  } catch {
    return null;
  }
};

const getFlagSrc = (flag) => {
  try {
    return new URL(`../../assets/flag/${flag}`, import.meta.url).href;
  } catch {
    return null;
  }
};

const errSrc = new URL('../../assets/projetos/erroImage.jpg', import.meta.url).href;

const ProjetoCard = ({ projeto, onClick, delay = 0 }) => {
  const imageSrc  = projeto.fotoProjeto ? getImageSrc(projeto.fotoProjeto) : errSrc;
  const flagSrc   = projeto.bandeira    ? getFlagSrc(projeto.bandeira)    : null;
  const statusKey = projeto.status      ? 'intact'                        : 'damaged';
  const statusLabel = projeto.status    ? 'Intacto'                       : 'Avariado';

  return (
    <article
      className={`projeto-card projeto-card--${statusKey}`}
      onClick={() => onClick(projeto)}
      style={{ animationDelay: `${delay}ms` }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(projeto)}
      aria-label={`Ver detalhes: ${projeto.titulo}`}
    >
      {/* ---------- Imagem ---------- */}
      <div className="projeto-card__image-wrap">
        <img
          className="projeto-card__image"
          src={imageSrc}
          onError={(e) => { e.target.src = errSrc; }}
          alt={projeto.titulo}
          loading="lazy"
        />
        <div className="projeto-card__image-overlay" />

        {/* Badge status */}
        <span className={`projeto-card__status-badge projeto-card__status-badge--${statusKey}`}>
          <span className="projeto-card__status-dot" />
          {statusLabel}
        </span>
      </div>

      {/* ---------- Corpo ---------- */}
      <div className="projeto-card__body">
        <div className="projeto-card__header">
          <h3 className="projeto-card__title">{projeto.titulo}</h3>
          {flagSrc && (
            <img
              className="projeto-card__flag"
              src={flagSrc}
              onError={(e) => { e.target.style.display = 'none'; }}
              alt={`Bandeira de ${projeto.bandeira}`}
              loading="lazy"
            />
          )}
        </div>

        <div className="projeto-card__arrow">
          Ver detalhes
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </div>
      </div>
    </article>
  );
};

export default ProjetoCard;
