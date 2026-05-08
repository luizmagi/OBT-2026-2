/**
 * ProjetoDetails — página de detalhes com checklist interativa persistida no localStorage.
 * Props:
 *   titulo       — string
 *   bandeira     — nome do arquivo de bandeira (ex: "eua.png")
 *   fotoProjeto  — nome do arquivo de imagem (pode ser null)
 *   status       — boolean (true = intacto, false = avariado)
 *   descricao    — string
 *   onVoltar     — callback de navegação
 */
import { useState, useEffect, useCallback } from 'react';
import Header from '../../components/Header';
import './ProjetoDetails.css';

/* ── Helpers de asset ── */
const getImageSrc = (path) => {
  try { return new URL(`../../assets/projetos/${path}`, import.meta.url).href; }
  catch { return null; }
};
const getFlagSrc = (flag) => {
  try { return new URL(`../../assets/flag/${flag}`, import.meta.url).href; }
  catch { return null; }
};
const errSrc = new URL('../../assets/projetos/erroImage.jpg', import.meta.url).href;

/* ── Chave de localStorage ── */
const storageKey = (titulo) => `sos_tasks_${titulo.replace(/\s+/g, '_').toLowerCase()}`;

/* ── Tarefas padrão para projetos avariados ── */
const DEFAULT_TASKS = [
  'Avaliar o dano ao experimento e determinar o que foi afetado',
  'Identificar as peças que precisam ser reparadas ou substituídas',
  'Remover as peças danificadas com cuidado para não prejudicar ainda mais o experimento',
];

/* ═══════════════════════════════════════════════════ */
const ProjetoDetails = (props) => {
  const { titulo, bandeira, fotoProjeto, status, descricao, onVoltar } = props;
  const statusKey   = status ? 'intact' : 'damaged';
  const statusLabel = status ? 'Intacto' : 'Avariado';

  const imageSrc = fotoProjeto ? getImageSrc(fotoProjeto) : errSrc;
  const flagSrc  = bandeira    ? getFlagSrc(bandeira)    : null;

  /* ── Estado da imagem de bandeira (fade-in) ── */
  const [flagLoaded, setFlagLoaded] = useState(false);

  /* ── Checklist persistida no localStorage ── */
  const key = storageKey(titulo);

  const [tarefas, setTarefas] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) return JSON.parse(saved);
    } catch { /* ignorar */ }
    // padrão: só para projetos avariados
    return !status ? DEFAULT_TASKS.map((t) => ({ texto: t, feita: false })) : [];
  });

  const [novaTarefa, setNovaTarefa] = useState('');

  /* Persistir no localStorage toda vez que tarefas mudar */
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(tarefas)); }
    catch { /* ignorar quota errors */ }
  }, [tarefas, key]);

  /* ── Handlers checklist ── */
  const toggleTarefa = useCallback((idx) => {
    setTarefas((prev) =>
      prev.map((t, i) => i === idx ? { ...t, feita: !t.feita } : t)
    );
  }, []);

  const removerTarefa = useCallback((idx) => {
    setTarefas((prev) => prev.filter((_, i) => i !== idx));
  }, []);

  const adicionarTarefa = useCallback(() => {
    const texto = novaTarefa.trim();
    if (!texto) return;
    setTarefas((prev) => [...prev, { texto, feita: false }]);
    setNovaTarefa('');
  }, [novaTarefa]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') adicionarTarefa();
  };

  /* Progresso */
  const feitas = tarefas.filter((t) => t.feita).length;
  const progPct = tarefas.length > 0 ? Math.round((feitas / tarefas.length) * 100) : 0;

  return (
    <div className="details">
      <Header />

      <main className="details__main">
        {/* ── Coluna esquerda ── */}
        <div className="details__left">
          {/* Botão voltar */}
          <button className="details__back-btn" onClick={onVoltar}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M19 12H5" /><path d="m12 19-7-7 7-7" />
            </svg>
            Voltar aos projetos
          </button>

          {/* Imagem do projeto */}
          <div className="details__image-wrap">
            <img
              className="details__image"
              src={imageSrc}
              onError={(e) => { e.target.src = errSrc; }}
              alt={titulo}
              loading="lazy"
            />
            <div className="details__image-overlay" />
          </div>

          {/* Badge de status */}
          <div className="details__status-row">
            <span className={`details__status-badge details__status-badge--${statusKey}`}>
              <span className="details__status-dot" />
              {statusLabel}
            </span>
          </div>
        </div>

        {/* ── Coluna direita ── */}
        <div className="details__right">
          {/* Card de informações */}
          <div className={`details__info-card details__info-card--${statusKey}`}>
            {/* Título + Bandeira */}
            <div className="details__title-row">
              <h1 className="details__title">{titulo}</h1>
              {flagSrc && (
                <img
                  className={`details__flag${flagLoaded ? ' details__flag--loaded' : ''}`}
                  src={flagSrc}
                  onLoad={() => setFlagLoaded(true)}
                  onError={(e) => { e.target.style.display = 'none'; }}
                  alt={`Bandeira de ${bandeira}`}
                  loading="lazy"
                />
              )}
            </div>

            <div className="details__divider" />

            {/* Descrição */}
            <div className="details__section-label">Descrição</div>
            <p className="details__desc">
              {descricao && descricao.length > 0
                ? descricao
                : 'Descrição não disponível para este projeto.'}
            </p>
          </div>

          {/* ── Checklist de reparo (só para avariados) ── */}
          {!status && (
            <div className="details__checklist-card">
              <div className="details__checklist-header">
                <div className="details__checklist-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m9 11 3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                  Passo a passo para o reparo
                </div>
                <span className="details__checklist-progress">
                  {feitas}/{tarefas.length} concluídos
                </span>
              </div>

              {/* Barra de progresso */}
              <div className="details__progress-bar-wrap">
                <div
                  className="details__progress-bar-fill"
                  style={{ width: `${progPct}%` }}
                />
              </div>

              {/* Lista de tarefas */}
              <ul className="details__task-list">
                {tarefas.map((tarefa, idx) => (
                  <li
                    key={idx}
                    className={`details__task-item${tarefa.feita ? ' details__task-item--done' : ''}`}
                    style={{ animationDelay: `${idx * 50}ms` }}
                  >
                    {/* Checkbox */}
                    <div
                      className={`details__task-check${tarefa.feita ? ' details__task-check--checked' : ''}`}
                      onClick={() => toggleTarefa(idx)}
                      role="checkbox"
                      aria-checked={tarefa.feita}
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && toggleTarefa(idx)}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>

                    <span className="details__task-text">{tarefa.texto}</span>

                    {/* Deletar */}
                    <button
                      className="details__task-delete"
                      onClick={() => removerTarefa(idx)}
                      aria-label="Remover tarefa"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <path d="M10 11v6M14 11v6" />
                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>

              {/* Adicionar nova tarefa */}
              <div className="details__add-task">
                <input
                  className="details__add-task-input"
                  type="text"
                  placeholder="Adicionar novo passo..."
                  value={novaTarefa}
                  onChange={(e) => setNovaTarefa(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
                <button className="details__add-task-btn" onClick={adicionarTarefa}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Adicionar
                </button>
              </div>
            </div>
          )}

          {/* Nota para projetos intactos */}
          {status && (
            <div className="details__intact-note">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              Este projeto está intacto! Nenhuma ação de reparo necessária.
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProjetoDetails;
